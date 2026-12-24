# Quy trình review theo PDF hướng dẫn tài khoản review

Nguồn: `HƯỚNG DẪN SỬ DỤNG TÀI KHOẢN REVIEW.pdf` (3 trang).

## Luồng giao diện

1. Đăng nhập website bằng tài khoản reviewer được cấp.
2. Ở trang chủ lọc `Trạng thái: Chờ duyệt`; chọn `Người gán nhãn` theo yêu cầu và `Nhóm` nếu cần, rồi mở job.
3. Chọn loại `Tiêu chuẩn`, vào job và bấm `Duyệt`.
4. Rà từng ảnh. **Chỉ bấm `Lưu` khi đã thay đổi** nội dung, định dạng, khung hoặc bảng; không chuyển ảnh khi chưa có bằng chứng lưu thành công.
5. Khi ảnh đạt yêu cầu, không bấm `Duyệt ảnh`. Giữ trạng thái `Chờ người duyệt` để người dùng kiểm tra và duyệt sau, rồi chuyển ảnh kế tiếp.
6. Hoàn tất đủ ảnh của job rồi mới chuyển sang job khác nếu người dùng yêu cầu xử lý tất cả. Không bấm `Gửi duyệt`.

## Thứ tự sửa bắt buộc

1. Đọc và sửa chính tả/nội dung từ ảnh gốc.
2. Sửa định dạng từng span: đậm, nghiêng, gạch chân.
3. Cuối cùng chỉnh bounding box sát ảnh, padding 0 px.

Mỗi bước sửa đều phải lưu và kiểm tra lại ảnh hiển thị. Không thực hiện thao tác duyệt ảnh hoặc gửi job.
