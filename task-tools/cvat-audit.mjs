import { setTimeout as delay } from 'node:timers/promises';

const portal = 'https://datahub.vts-ai.space/partner';

function parseOptions(args) {
  const options = { excluded: new Set(), job: null, list: false };
  for (let index = 0; index < args.length; index++) {
    const flag = args[index];
    if (flag === '--list') {
      options.list = true;
      continue;
    }
    if (flag !== '--job' && flag !== '--exclude') throw new Error('Expected --list, --job ID or --exclude ID');
    const id = args[++index];
    if (!/^[1-9]\d*$/.test(id ?? '')) throw new Error(`${flag} requires a numeric job ID`);
    if (flag === '--exclude') options.excluded.add(id);
    else if (options.job) throw new Error('--job accepts one job ID');
    else options.job = id;
  }
  if (options.excluded.has(options.job)) throw new Error('Selected job is also excluded');
  return options;
}

// Serialized into Chrome. These helpers keep document content inside the tab.
async function collectJobs() {
  const account = document.querySelector('.cvat-header-menu-user-dropdown-user')?.textContent.trim();
  if (!account) return { error: 'No signed-in labeling account detected' };
  const rows = () => [...document.querySelectorAll('tbody tr[data-row-key]')];
  const pageKey = () => rows().map((row) => row.dataset.rowKey).join(',');
  const jobs = new Map();

  const firstPage = document.querySelector('.ant-pagination-item-1');
  if (firstPage && !firstPage.classList.contains('ant-pagination-item-active')) {
    if (!(await turnPage(firstPage))) return { error: 'Job list page 1 did not load' };
  }

  while (true) {
    for (const row of rows()) {
      const id = row.dataset.rowKey;
      const status = row.querySelector('.partner-status')?.textContent.trim();
      const assignee = row.querySelector('.partner-assignee .ant-select-selection-item')?.title;
      const link = row.querySelector('a[data-testid^="engagement-job-link-"]');
      if (!['Gán nhãn', 'Cần sửa'].includes(status) || assignee !== account) continue;
      const path = link?.pathname;
      if (!/^\/tasks\/\d+\/jobs\/[1-9]\d*$/.test(path ?? '') || !path.endsWith(`/${id}`)) continue;
      const frames = Number(row.querySelector('[data-kind="images"]')?.textContent);
      jobs.set(id, { id, status, path, frames });
    }
    const next = document.querySelector('.ant-pagination-next:not(.ant-pagination-disabled)');
    if (!next) return { jobs: [...jobs.values()] };
    if (!(await turnPage(next))) return { error: 'Job list pagination did not advance' };
  }

  async function turnPage(control) {
    const previous = pageKey();
    control.click();
    const deadline = performance.now() + 6000;
    while (performance.now() < deadline) {
      const current = pageKey();
      if (current && current !== previous) return true;
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
    return false;
  }
}

function createFrameScanner() {
  const player = '.cvat-player-frame-selector input';
  const filename = '.cvat-player-filename-wrapper';
  const annotations = '.cvat-objects-sidebar-state-item';
  const sidebar = '.cvat-objects-sidebar-states-list';
  const canvas = '#cvat_canvas_background';
  const boxes = '#cvat_canvas_content .cvat_canvas_shape';
  const get = (selector) => document.querySelector(selector);
  const frameNumber = () => Number(get(player)?.value);
  const frameName = () => get(filename)?.textContent.trim();
  const textLabels = new Set(['Title', 'Section Header', 'Header', 'Footer', 'Paragraph']);
  const objectLabels = new Set(['Barcode', 'QR Code', 'Signature', 'Stamp', 'Image']);
  const first = Number(get(player)?.getAttribute('aria-valuemin') ?? NaN);
  const last = Number(get(player)?.getAttribute('aria-valuemax') ?? NaN);
  let target;
  let previous;
  let moving;
  let updated;
  const observer = new MutationObserver(() => { updated = performance.now(); });
  return { first, last, readFrame };

  function readFrame(frame) {
    if (frame !== target) {
      target = frame;
      previous = frameName();
      moving = frameNumber() !== frame;
      updated = performance.now();
      const observeOptions = { attributes: true, childList: true, subtree: true, characterData: true };
      for (const node of [get(canvas)?.parentElement, get(sidebar)?.parentElement, get(filename)]) {
        if (node) observer.observe(node, observeOptions);
      }
      if (moving) get(frame === first ? '.cvat-player-first-button' : '.cvat-player-next-button')?.click();
    }
    if (frameNumber() !== frame || !frameName() || (moving && frameName() === previous) ||
        !get(sidebar) || !get(canvas)?.width || !get(canvas)?.height ||
        performance.now() - updated < 90) return null;
    observer.disconnect();
    return summarize(frame);
  }

  function summarize(frame) {
    const cards = [...document.querySelectorAll(annotations)];
    const image = get(canvas);
    const area = image.getBoundingClientRect();
    const issues = [];
    let tables = 0;
    if (!cards.length) issues.push({ type: 'empty-frame' });
    cards.forEach((card, index) => {
      const object = index + 1;
      const label = card.querySelector('.ant-select-selection-item')?.title;
      const content = card.querySelector('.cvat-annotation-content');
      const hasText = Boolean(content?.textContent.trim());
      if (label === 'Table') {
        const table = content?.querySelector('table');
        if (!table?.rows.length || !table.querySelector('td, th')) issues.push({ type: 'invalid-table', object });
        else tables++;
      } else if (objectLabels.has(label)) {
        if (hasText || content?.querySelector('table')) issues.push({ type: 'unexpected-content', object });
      } else if (textLabels.has(label)) {
        if (!hasText) issues.push({ type: 'missing-text', object });
      } else {
        issues.push({ type: 'unknown-label', object });
      }
    });

    const shapes = [...document.querySelectorAll(boxes)];
    if (shapes.length !== cards.length) issues.push({ type: 'shape-count-mismatch', shapes: shapes.length });
    if (!area.width || !area.height) issues.push({ type: 'geometry-unavailable' });
    else {
      const scaleX = image.width / area.width;
      const scaleY = image.height / area.height;
      const seen = [];
      for (const shape of shapes) {
        const id = Number(shape.getAttribute('clientID'));
        const rect = shape.getBoundingClientRect();
        if (rect.width * scaleX < 12 || rect.height * scaleY < 12) issues.push({ type: 'small-box', id });
        if ((area.left - rect.left) * scaleX > 2 || (rect.right - area.right) * scaleX > 2 ||
            (area.top - rect.top) * scaleY > 2 || (rect.bottom - area.bottom) * scaleY > 2) {
          issues.push({ type: 'outside-image', id });
        }
        const duplicate = seen.find(({ bounds }) => overlap(rect, bounds) > 0.95);
        if (duplicate) issues.push({ type: 'nearly-duplicate-boxes', ids: [duplicate.id, id] });
        seen.push({ id, bounds: rect });
      }
    }
    return { frame, objects: cards.length, tables, issues };
  }

  function overlap(a, b) {
    const width = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
    const height = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
    const intersection = width * height;
    return intersection / (a.width * a.height + b.width * b.height - intersection);
  }
}

async function scanJob(send, expectedFrames) {
  const frames = [];
  const scanner = await send('Runtime.evaluate', { expression: `(${createFrameScanner.toString()})()` });
  if (scanner.exceptionDetails || !scanner.result.objectId) return { frames, error: 'Could not initialize frame scan' };
  const { objectId } = scanner.result;
  const call = async (functionDeclaration, args = []) => {
    const result = await send('Runtime.callFunctionOn', {
      objectId, functionDeclaration, arguments: args.map((value) => ({ value })), returnByValue: true,
    }, 5000);
    if (result.exceptionDetails) throw new Error('Could not inspect frame');
    return result.result.value;
  };
  try {
    const { first, last } = await call('function () { return { first: this.first, last: this.last }; }');
    if (!Number.isInteger(first) || !Number.isInteger(last) ||
        !Number.isInteger(expectedFrames) || expectedFrames < 1 || last - first + 1 !== expectedFrames) {
      return { frames, error: 'Frame range differs from the job list' };
    }
    for (let frame = first; frame <= last; frame++) {
      const deadline = Date.now() + 12000;
      let snapshot = null;
      while (Date.now() < deadline && !snapshot) {
        try {
          snapshot = await call('function (frame) { return this.readFrame(frame); }', [frame]);
        } catch (error) {
          if (error.message !== 'Chrome command timed out: Runtime.callFunctionOn') throw error;
        }
        if (!snapshot) await delay(45);
      }
      if (!snapshot) return { frames, error: `Frame ${frame} did not settle` };
      frames.push(snapshot);
    }
    return { frames };
  } catch (error) {
    if (error.message === 'Chrome command timed out: Runtime.callFunctionOn') {
      return { frames, error: 'Chrome did not respond to the frame scanner' };
    }
    return { frames, error: 'Chrome interrupted the frame scan' };
  }
}

export async function runCvatAudit(command, args) {
  const options = parseOptions(args);
  const started = Date.now();
  const tabs = [];
  async function createTab() {
    const { targetId } = await command('Target.createTarget', { url: 'about:blank', background: true });
    tabs.push(targetId);
    const { sessionId } = await command('Target.attachToTarget', { targetId, flatten: true });
    const send = (method, params, timeout) => command(method, params, sessionId, timeout);
    async function evaluate(expression, timeout) {
      const result = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }, timeout);
      if (result.exceptionDetails) throw new Error('Chrome could not read the CVAT page');
      return result.result.value;
    }
    async function open(url, readySelector) {
      const { pathname } = new URL(url);
      const { errorText } = await send('Page.navigate', { url });
      if (errorText) throw new Error(`Chrome could not open ${pathname}`);
      const selector = JSON.stringify(readySelector);
      const expected = JSON.stringify(pathname);
      const deadline = Date.now() + 15000;
      while (Date.now() < deadline) {
        try {
          if (await evaluate(`location.origin === "https://datahub.vts-ai.space" &&
              location.pathname === ${expected} && !!document.querySelector(${selector})`, 2000)) return;
        } catch (error) {
          if (!/context|navigated|timed out/i.test(error.message)) throw error;
        }
        await delay(100);
      }
      throw new Error(`CVAT page did not load: ${pathname}`);
    }
    return { send, evaluate, open };
  }

  try {
    const portalTab = await createTab();
    await portalTab.open(portal, 'tbody tr[data-row-key], .ant-table-placeholder .ant-empty');
    const { jobs, error } = await portalTab.evaluate(`(${collectJobs.toString()})()`, 60000);
    if (error) throw new Error(error);
    const selected = jobs.filter(({ id }) => !options.excluded.has(id) && (!options.job || id === options.job));
    if (options.job && !selected.length) throw new Error(`Job ${options.job} is not assigned or actionable`);

    let summary = selected.map(({ id, status, frames }) => ({ id, status, frames }));
    if (!options.list && selected.length) {
      summary = Array(selected.length);
      const workers = selected.length > 1 ? [portalTab, await createTab()] : [portalTab];
      let next = 0;
      async function inspect(tab, index) {
        const { id, status, path, frames } = selected[index];
        try {
          await tab.open(new URL(path, portal).href, '.cvat-player-frame-selector input');
          const scanned = await scanJob(tab.send, frames);
          return { id, status, expectedFrames: frames, ...scanned };
        } catch {
          return { id, status, expectedFrames: frames, frames: [], error: 'Could not read job in Chrome' };
        }
      }
      await Promise.all(workers.map(async (tab) => {
        while (next < selected.length) {
          const index = next++;
          summary[index] = await inspect(tab, index);
        }
      }));
      if (workers.length > 1) {
        for (let index = 0; index < summary.length; index++) {
          if (!summary[index].error) continue;
          const retry = await inspect(portalTab, index);
          if (!retry.error || retry.frames.length >= summary[index].frames.length) summary[index] = retry;
        }
      }
    }
    return {
      mode: options.list ? 'list' : 'structural-audit',
      jobs: summary,
      incomplete: summary.some((job) => Boolean(job.error)),
      elapsedMs: Date.now() - started,
    };
  } finally {
    await Promise.allSettled(tabs.map((targetId) => command('Target.closeTarget', { targetId })));
  }
}
