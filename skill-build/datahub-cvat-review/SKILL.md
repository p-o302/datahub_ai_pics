---
name: datahub-cvat-review
description: Review và chỉnh sửa job Chờ duyệt trên VTS Dataset Hub/CVAT bằng tài khoản reviewer nms191. Ưu tiên chính tả/nội dung, sau đó đậm-nghiêng-gạch chân, rồi mới chỉnh bounding box; chỉ lưu khi có thay đổi, để người dùng duyệt sau.
---

# DataHub CVAT Review — nms191

Skill này dành riêng cho tài khoản reviewer `nms191` trên `CVAT · Gán nhãn`. Đọc [quy trình review](references/review-operations.md) và [checklist review](references/review-checklist.md) trước khi xử lý. Không ghi mật khẩu, cookie hoặc token vào skill, lệnh, log hay báo cáo.

## Phạm vi bắt buộc

- Chỉ chọn job thuộc tài khoản reviewer `nms191`, người dùng đã cấp quyền cho phiên hiện tại, và đang ở trạng thái `Chờ duyệt`. Không xử lý job `Gán nhãn`, `Cần sửa`, `Chờ nghiệm thu` hoặc task của tài khoản khác.
- Tại `Công việc`, lọc `Trạng thái: Chờ duyệt`; dùng bộ lọc `Người gán nhãn` khi được yêu cầu và `Nhóm` nếu cần. Xác minh tài khoản đang hiển thị là `nms191` trước khi mở job.
- Reviewer được phép sửa annotation và lưu thay đổi. **Không bấm `Duyệt → Duyệt ảnh`, `Gửi duyệt` hoặc `Submit`**; người dùng sẽ tự kiểm tra và duyệt ảnh sau.

## Trình duyệt và phạm vi task

- Nếu chưa có phiên điều khiển, tự mở Brave với cổng `9222` và vào `https://datahub.vts-ai.space/partner`; dùng Chrome nếu Brave không có. Kiểm tra `http://127.0.0.1:9222/json/version`. Đăng nhập bằng thông tin người dùng đã cung cấp nhưng không ghi lại bí mật.
- Nếu người dùng chỉ định một task, chỉ xử lý task đó. Nếu người dùng yêu cầu tất cả task Chờ duyệt của `nms191`, xử lý tuần tự: mỗi lần một tab job, hoàn tất 10/10 ảnh hoặc ghi rõ bị chặn, đóng tab đó rồi mới mở task kế tiếp. Không chạy đồng thời và không chuyển nhầm sang task ngoài bộ lọc.
- Chỉ đóng tab do agent mở sau khi đã lưu/xác minh mọi thay đổi của task. Nếu còn thay đổi chưa lưu, lỗi lưu hoặc chưa xác minh, giữ tab và báo frame bị chặn.

## Quy trình review

1. Đăng nhập và lọc đúng `Chờ duyệt`; xác minh job, người gán nhãn, số ảnh và tài khoản reviewer `nms191`.
2. Mở job ở chế độ `Tiêu chuẩn`/Standard, chọn `Duyệt`, rồi bắt đầu từ ảnh đầu tiên.
3. Với từng ảnh, xem ảnh gốc ở độ phóng đại đủ đọc và rà toàn trang. Thực hiện sửa theo **đúng thứ tự ưu tiên**:
   - **Ưu tiên 1 — chính tả và nội dung:** đối chiếu từng ký tự, dấu thanh, hoa/thường, số, dấu câu, ký tự đầu đoạn và xuống dòng. Không sửa theo suy đoán hoặc tự chuẩn hóa văn bản.
   - **Ưu tiên 2 — định dạng chữ:** kiểm tra và sửa chính xác các đoạn `in nghiêng`, `in đậm`, `gạch chân`; chỉ áp dụng cho span nhìn thấy, không đổi cả khối nếu ảnh chỉ định dạng một phần.
   - **Ưu tiên 3 — bounding box:** sau khi nội dung và định dạng đúng, chỉnh cả bốn mép theo ảnh gốc với padding 0 px; khung phải ôm sát nét mực, dấu thanh, nét lên/xuống và gạch chân.
4. Sau **mỗi** thay đổi nội dung, định dạng, khung hoặc bảng, bấm `Lưu` và chờ tín hiệu lưu thành công trước khi tiếp tục. Nếu ảnh không thay đổi, không bấm `Lưu`. Nếu lưu lỗi, thử lại một lần; nếu vẫn lỗi, giữ ảnh ở trạng thái chờ và ghi rõ mã frame.
5. Khi ảnh đã đạt checklist, **không bấm `Duyệt ảnh`**. Giữ ảnh ở trạng thái `Chờ người duyệt` để người dùng kiểm tra và duyệt sau, rồi mới chuyển ảnh tiếp theo nếu không còn thay đổi chưa lưu.
6. Kết thúc job khi đủ 10/10 ảnh đã kiểm tra và các thay đổi (nếu có) đã lưu, hoặc có báo cáo chặn cụ thể. Không duyệt ảnh và không gửi job.

## Quy tắc annotation áp dụng khi review

- Dòng Header độc lập tách thành annotation riêng; không gộp nhiều dòng Header vào khung lớn.
- Tên người ký ngay dưới hoặc đi kèm chữ ký là `Stamp`, không phải `Paragraph`; chữ ký tay/ảnh chữ ký là `Signature`; Stamp/Signature để trống nội dung.
- Dấu đầu đoạn (`-`, `+`, `•`, `1.`, `a)` và tương tự) phải giữ nguyên trong nội dung/ô dữ liệu. Bảng phải giữ đúng hàng, cột, ô gộp, ô trống và dấu câu.
- Không dùng OCR, bộ đếm, pixel hoặc số annotation thay cho việc đọc ảnh gốc. Nếu ảnh không đủ rõ để xác minh, giữ frame chưa duyệt và báo lý do.

## Báo cáo

Báo tài khoản reviewer `nms191`, mã job, trạng thái ban đầu, tổng số ảnh, ảnh đã sửa/lưu, ảnh còn `Chờ người duyệt`, ảnh bị chặn và lý do. Ghi rõ các frame chưa thực hiện, `Duyệt ảnh: chưa thực hiện` và `Gửi duyệt: chưa thực hiện`.
