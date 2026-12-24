# Checklist từng frame

Khởi tạo lại ở **0/10** khi bắt đầu mỗi frame trong phạm vi. Tăng một điểm khi tiêu chí đã được kiểm tra và đạt trên toàn trang. Mục chưa xem, còn lỗi, hoặc chưa xác minh thì để trống. Với mục phụ thuộc loại nội dung như bảng, chỉ đánh dấu sau khi đã quét toàn trang và xác nhận loại nội dung đó không có trên ảnh. Ghi lý do nếu không đạt.

1. [ ] Đã xem toàn bộ ảnh gốc ở độ phóng đại đủ đọc, gồm cả những phần phải cuộn hoặc kéo ảnh mới thấy.
2. [ ] Đã rà vùng thiếu và khung thừa/trùng, gồm số trang, đầu/chân trang, góc, chú thích và chữ nhỏ. Mỗi dòng Header độc lập có annotation riêng, không có khung Header lớn gộp nhiều dòng. Tên người ký ngay dưới/đi kèm chữ ký là `Stamp`, không phải `Paragraph`. Số annotation khớp với số vùng cần gán sau khi thêm, xóa, gộp hoặc tách.
3. [ ] Chữ, số, dấu thanh, dấu câu, **dấu/ký tự đầu đoạn** và xuống dòng khớp từng ký tự với ảnh; các dấu đó xuất hiện y nguyên trong nội dung/ô dữ liệu tương ứng. Mọi trường hợp `XXX` đã được xác định từ ảnh theo PDF.
4. [ ] Cả bốn mép khung bám sát vùng tương ứng với padding 0 px trên ảnh gốc, bao đủ dấu thanh, gạch chân và viền bảng.
5. [ ] Mọi vùng có đúng nhãn theo vai trò. Nội dung nhãn phi văn bản để trống.
6. [ ] Hoa/thường đúng ở từng ký tự, gồm tiêu đề, cụm trong ngoặc, viết tắt và từng ô bảng.
7. [ ] Đậm, nghiêng, gạch chân đúng từng đoạn ký tự và từng ô.
8. [ ] Bảng đúng số hàng/cột, ô gộp ngang/dọc, ô trống, cột thứ tự, tiêu đề nhiều dòng và nội dung từng ô.
9. [ ] Đã rà lại độc lập toàn trang sau khi chỉnh, đọc kết quả hiển thị và so lại với ảnh gốc. Đã kiểm tra cả các vùng không chỉnh.
10. [ ] Đã lưu frame đã sửa hoặc xác nhận frame đạt sẵn, với bằng chứng ở đúng job/frame. Nếu thông báo lưu mâu thuẫn với dữ liệu hiển thị, để mục này trống cho đến khi kiểm chứng lại bản đã lưu.

Chỉ xếp **hoàn thành** khi đạt 10/10. Đọc được 10 frame qua công cụ, có 10 ảnh ở cột `Đã gán`, hoặc thấy đủ số annotation đều là chỉ số riêng. Không dùng chúng làm điểm checklist. Khi thiếu ảnh, ghi rõ `chờ đối chiếu ảnh`, không ghi `XXX` hoặc xác nhận frame.

## Mẫu báo cáo

| Thông tin | Giá trị cần ghi |
| --- | --- |
| Job và trạng thái | Mã job, trạng thái cổng, tổng số ảnh |
| Phạm vi | Mã frame hoặc dải frame cần làm, ghi rõ frame bắt đầu từ 0 nếu UI dùng cách đánh số đó |
| Đã chỉnh và lưu | Số và mã frame đạt 10/10 sau khi chỉnh |
| Đã đối chiếu, không cần sửa | Số và mã frame đạt 10/10 sau khi xác nhận ảnh hoặc xác minh dấu xác nhận đã có |
| Bị chặn | Mã frame, mục checklist còn thiếu và lý do, ví dụ ảnh mờ, không xem được ảnh, bảng chưa xác minh hoặc lỗi lưu |
| Chưa thực hiện | Mã hoặc dải frame chưa bắt đầu |
| Ngoài phạm vi | Frame đã duyệt hoặc loại trừ theo yêu cầu |
| Gửi duyệt | Chưa gửi duyệt |

Bốn nhóm đã chỉnh, đạt sẵn, bị chặn và chưa thực hiện phải cộng đúng số frame trong phạm vi. Nếu có kết quả rà cấu trúc hoặc OCR, báo ở dòng riêng và ghi rõ độ chắc chắn. Báo lỗi bằng mã job/frame/khung hoặc ô bảng thay vì trích nội dung riêng tư.
