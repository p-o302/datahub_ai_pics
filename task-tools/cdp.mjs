#!/usr/bin/env node

import { writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { runCvatAudit } from './cvat-audit.mjs';

const endpoint = 'http://127.0.0.1:9222';
const help = [
  'node task-tools/cdp.mjs cvat-audit [--list] [--job ID] [--exclude ID]...',
  'node task-tools/cdp.mjs eval <expression> | screenshot <path> | method <name> [json]',
  '',
  'cvat-audit checks assigned jobs for structural anomalies in up to two temporary Chrome tabs.',
  '--list only lists matching jobs. --job limits the scan to one assigned job.',
  'Example: node task-tools/cdp.mjs cvat-audit --exclude 1402',
  'Use the results to guide visual comparison with the source images.',
].join('\n');

async function connect(cvatOnly) {
  const response = await fetch(`${endpoint}/json/list`, { signal: AbortSignal.timeout(5000) });
  if (!response.ok) throw new Error(`Chrome target list returned HTTP ${response.status}`);
  const targets = await response.json();
  const target = targets.find(({ type, url }) => type === 'page' && (
    cvatOnly ? url.startsWith('https://datahub.vts-ai.space/') : /^https?:/.test(url)
  ));
  if (!target) throw new Error(cvatOnly ? 'Open Dataset Hub in Chrome first' : 'No debuggable HTTP page found');

  const WebSocket = globalThis.WebSocket ?? (await import('/private/tmp/codex-cdp/node_modules/ws/index.js')).default;
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  const pending = new Map();
  let nextId = 0;

  function rejectPending() {
    for (const request of pending.values()) request.reject(new Error('Chrome disconnected'));
  }

  socket.addEventListener('message', ({ data }) => {
    const message = JSON.parse(data);
    const request = pending.get(message.id);
    if (!request) return;
    if (message.error) request.reject(new Error(message.error.message));
    else request.resolve(message.result);
  });
  socket.addEventListener('error', rejectPending);
  socket.addEventListener('close', rejectPending);

  try {
    await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error('Timed out connecting to Chrome')), 5000);
      socket.addEventListener('open', () => {
        clearTimeout(timeout);
        resolve();
      }, { once: true });
      socket.addEventListener('error', () => {
        clearTimeout(timeout);
        reject(new Error('Could not connect to Chrome'));
      }, { once: true });
    });
  } catch (error) {
    socket.close();
    throw error;
  }

  function command(method, params = {}, sessionId, timeoutMs = 15000) {
    const id = ++nextId;
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error(`Chrome command timed out: ${method}`)), timeoutMs);
      pending.set(id, { resolve, reject, timeout });
      socket.send(JSON.stringify({ id, method, params, sessionId }));
    }).finally(() => {
      clearTimeout(pending.get(id).timeout);
      pending.delete(id);
    });
  }

  return { command, close: () => socket.close() };
}

async function main([action, ...args]) {
  if (!action || action === '--help') {
    console.log(help);
    return;
  }
  if (!['eval', 'screenshot', 'method', 'cvat-audit'].includes(action)) throw new Error(help);

  const { command, close } = await connect(action === 'cvat-audit');
  try {
    if (action === 'cvat-audit') {
      const report = await runCvatAudit(command, args);
      console.log(JSON.stringify(report, null, 2));
      if (report.incomplete) process.exitCode = 1;
    } else if (action === 'eval') {
      const result = await command('Runtime.evaluate', {
        expression: args.join(' '), awaitPromise: true, returnByValue: true,
      });
      console.log(JSON.stringify(result.result?.value ?? result, null, 2));
    } else if (action === 'screenshot') {
      const [path] = args;
      if (!path) throw new Error('Screenshot path required');
      const result = await command('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
      await writeFile(path, Buffer.from(result.data, 'base64'));
      console.log(path);
    } else {
      const [method, params] = args;
      console.log(JSON.stringify(await command(method, params ? JSON.parse(params) : {}), null, 2));
    }
  } finally {
    close();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
