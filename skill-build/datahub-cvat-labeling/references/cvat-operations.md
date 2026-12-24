# Thao tác và tình huống trên CVAT

Dựa trên PDF đào tạo đang áp dụng, đặc biệt các mục 2.3–2.9. Tên nút có thể khác theo ngôn ngữ hoặc phiên bản UI. Xác minh thao tác hiển thị trước khi bấm. Giữ mọi chỉnh sửa trong đúng job/frame được giao và dừng trước hành động gửi duyệt.

## Xem ảnh và gán đúng vùng

- Giữ chế độ `Tiêu chuẩn`/Standard. Dùng ô số frame rồi Enter hoặc nút chuyển ảnh để đến đúng trang. Lăn chuột để phóng to và kéo nền ảnh để xem cả mép, góc và từng cột. Tạm ẩn khung đang che dấu thanh khi cần và hiện lại để so kết quả.
- Trước tiên quét ảnh gốc để tìm vùng. Sau đó dùng tab `Đối tượng` để kiểm tra từng khung và ô `Nội dung`. Ghi lại bằng mã khung hoặc vị trí các chỗ cần chỉnh trong lượt đó.
- `Title` là tiêu đề chính, kể cả nhiều dòng liền nhau. `Section Header` là dòng đứng riêng giới thiệu phần bên dưới. Dòng đậm có thân bài ngay bên dưới có thể là `Section Header`; nếu thân bài nối trên cùng dòng hoặc dòng đứng riêng không giới thiệu phần nào thì dùng `Paragraph`.
- `Header` và `Footer` là nội dung lặp ở đầu/chân trang. Khi PDF/ảnh xác định Header, **mỗi dòng hiển thị độc lập ở đầu trang là một annotation riêng**; không gộp tên đơn vị, địa chỉ, tên báo cáo, kỳ/ngày hoặc dòng đơn vị thành một khối lớn. Khung chỉ ôm đúng nét mực của dòng đó. Chú thích riêng của hình thường là `Paragraph`. Số trang viết tay hoặc chú thích cuối trang có thể là `Footer` hoặc `Paragraph` theo PDF. Ôm riêng chữ cái đầu đoạn cỡ lớn nếu ảnh có.
- Dùng một khung riêng cho mỗi `Barcode`, `QR Code`, `Signature`, `Stamp` và `Image`, để trống nội dung, trừ khi PDF đào tạo hiện hành quy định khác. Với mẫu trong tài liệu đào tạo 24/12, barcode không tạo box; các chữ ký ở các ô gần nhau trong cùng cụm được gộp thành một `Signature`. Chữ in đè lên hình có thể có khung chữ riêng chồng hình. Chữ trong bản đồ đã được khung `Image` ôm trọn có thể thuộc chính hình theo ngoại lệ của PDF.
- Trong cụm ký tên, tên người ký nằm ngay bên dưới hoặc đi kèm chữ ký là `Stamp`, **không phải `Paragraph`**. Chữ ký tay/ảnh chữ ký là `Signature`; con dấu và tên người ký là các `Stamp` riêng nếu ảnh cho thấy hai vùng độc lập. Vẽ khung sát riêng cho tên người ký và để trống nội dung nhãn phi văn bản.
- Bỏ đường kẻ, dải gạch trang trí và chấm dẫn trang trí. Phân biệt chúng với gạch chân định dạng và dấu câu thực sự. Với vùng khó phân loại, dùng phương án gần nhất trong PDF và ghi mã job/frame nếu là ngoại lệ.

## Vẽ, chỉnh, gộp và tách khung

1. Chọn khung trên ảnh hoặc thẻ tương ứng ở `Đối tượng`. Mở khóa **khung cần sửa** nếu cần ở frame hợp lệ. Khi muốn giữ vị trí của mép đối diện, kéo tay nắm cạnh đang chỉnh thay vì kéo thân khung hoặc góc.
2. Với khung thiếu, chọn `Draw a rectangle → Label → By 2 Points → Shape`, rồi chọn hai góc đối diện. Để đổi loại khung, dùng ô chọn nhãn. Khi chuyển sang nhãn phi văn bản, xóa nội dung còn sót. Khi chuyển sang `Table`, dựng bảng như hướng dẫn bên dưới.
3. Tại độ phóng đại đủ rõ, kiểm tra riêng mép trên, dưới, trái và phải của cả khối theo dấu mực ngoài cùng trên ảnh gốc. Dùng 0 px padding. Giữ dấu thanh, nét xuống và gạch chân nguyên vẹn. Với khối chữ nghiêng hoặc nhiều dòng không thẳng đều, khoảng trắng nằm trong hình chữ nhật tối thiểu là phần tự nhiên của khung.
4. Chỉ gộp khi ảnh/PDF thể hiện các nét chữ là một vùng duy nhất. **Không gộp các dòng Header độc lập:** nếu một khung đang ôm nhiều dòng ở đầu trang, tách thành từng khung theo từng dòng, chỉnh cả bốn mép và nhập nội dung riêng cho từng khung. Nếu hai annotation thực sự là một khối, chọn một khung đại diện hoặc vẽ khung thay thế, ôm cả khối và nhập lại nội dung theo thứ tự dòng từ ảnh. Kiểm tra định dạng và khung mới trước khi xóa đúng khung dư bằng `Delete`. Ví dụ, hai khung riêng chứa hai dòng của một tiêu đề chính chỉ trở thành một `Title` có xuống dòng khi ảnh/PDF xác định đó là một tiêu đề nhiều dòng duy nhất; không áp dụng quy tắc này cho các dòng Header độc lập.
5. Nếu một khung chứa hai vùng khác vai trò hoặc hai vùng độc lập, xác định ranh giới trên ảnh, chỉnh khung giữ lại và tạo khung còn thiếu. Phân lại nội dung từ ảnh cho từng vùng. Ví dụ, tiêu đề mục đứng riêng và đoạn văn bên dưới có hai khung `Section Header` và `Paragraph`. Đậm và thường trên cùng dòng không phải lý do tách khung.

Khi PDF đào tạo hiện hành minh họa tên thuốc cùng `SL` hoặc ghi chú cùng hướng dẫn uống là một trường logic, gộp chúng vào một `Paragraph`; chỉ tách khi ảnh/PDF/schema thể hiện vùng độc lập.

## Sửa chữ và định dạng hỗn hợp

1. Dùng `Nội dung → Hiển thị`, phóng to ảnh và đối chiếu từng dòng từ trái sang phải. Chỉ nhập ký tự nhìn thấy. **Giữ nguyên mọi dấu/ký tự mở đầu đoạn trong cả vùng được gán nhãn và ô dữ liệu:** `-`, `+`, `•`, `▪`, `1.`, `a)`, ngoặc, `:`, `;` và khoảng cách nhìn thấy. Không lược bỏ hoặc đổi dấu theo thói quen. Ví dụ, ảnh ghi `- Tháng 4 (Tiếp theo)` thì dữ liệu phải bắt đầu bằng `- `; ảnh ghi `1. Nội dung` thì giữ `1.`. Nếu dấu là một cột độc lập trên ảnh, tạo vùng/cell tương ứng và vẫn chép nguyên dấu. Ảnh ghi `Tháng 4 (Tiếp theo)` thì giữ đúng cụm trong ngoặc, thay vì dùng phiên bản toàn chữ hoa từ OCR. Giữ lỗi chính tả vốn có trên ảnh.
2. Để sửa chữ đậm, nghiêng hoặc gạch chân, chọn chính xác đoạn ký tự rồi bấm `B`, `I` hoặc `U`. Dùng Enter cho ngắt dòng thật. Ví dụ, dòng **Lưu ý:** Văn bản có hiệu lực. là một `Paragraph`, chỉ phần in đậm nhận `B` nếu ảnh thể hiện như vậy.
3. Đọc lại kết quả ở `Hiển thị`, đặc biệt ở chỗ chuyển hoa/thường và đổi định dạng. Dùng `Raw (HTML)` khi cần kiểm tra markup hoặc ngắt dòng, rồi quay lại `Hiển thị` để xác nhận. Nếu trình soạn thảo không thể giữ kiểu chữ hỗn hợp, ghi cụ thể đoạn bị chặn thay vì đổi kiểu toàn khối hoặc tách khung theo kiểu chữ.
4. Nếu OCR và ảnh khác nhau, zoom hoặc đổi vị trí xem để đọc lại ký tự, dùng chính hình dạng ký tự và dấu trên ảnh làm căn cứ. Không áp dụng OCR hoặc đổi hoa/thường hàng loạt. Nếu đã xem nhưng không đọc chắc chắn cả khối, dùng `XXX` cho cả khối theo PDF. Nếu cả ảnh quá mờ, báo mã job/frame và giữ nguyên. Khi không có ảnh để xem, chưa có cơ sở để phân loại ảnh mờ.

## Sửa bảng và ô gộp

1. Nhận diện lưới từ viền thật hoặc từ vị trí căn hàng/cột lặp lại. Với bảng không kẻ, đối chiếu nhiều hàng để phân biệt một cột với khoảng cách trong cùng một ô. Một bảng có một khung `Table`. Bao hết nét viền và vừa sát mép ngoài với 0 px. Với bảng không có viền, dùng dấu mực ngoài cùng của các ô.
2. Mở `Nội dung → Sửa bảng`, hoặc `Tạo bảng` nếu khung chưa có nội dung. Dùng `Thu phóng` và `Toàn trang`/`Vùng bảng` nếu có. Đếm số hàng/cột nền, kể cả các hàng có ô gộp, và xác định ô trống thật. Nếu thiếu hoặc thừa hàng/cột, chọn ô ở vị trí liên quan rồi dùng `Chèn` hoặc `Xóa`; xem lại vị trí sau mỗi thao tác. `Xóa nội dung ô` giữ ô.
3. Để gộp, chọn ô đầu rồi giữ Shift và chọn ô góc đối diện của vùng hình chữ nhật, sau đó bấm `Gộp ô`. Ví dụ, một tên nhóm trải dọc hàng 2–3 trong cùng cột dùng đúng hai ô đó, không ăn sang cột mô tả. Một tiêu đề kéo ngang hai cột chỉ gộp trong hàng tiêu đề. Nếu UI đưa chữ về ô đầu hoặc nối chữ, sửa lại ô gộp theo ảnh. Để tách, chọn ô đã gộp và bấm `Tách ô`, rồi đưa chữ vào đúng các ô theo ảnh.
4. So lưới và nội dung theo từng hàng từ trái sang phải. Đối chiếu riêng giá trị số, mã, dấu phân cách, dấu âm, chữ viết tắt, hoa/thường, định dạng và tiêu đề nhiều dòng. Giữ ô in trống. Nếu ảnh có số thứ tự, giữ cột riêng cả khi cột không kẻ viền. Chép `1.` vào ô số, giữ dấu chấm, và đặt mô tả vào ô kế bên. Nếu có hàng tiêu đề nhưng ô đầu cột số thứ tự trống trên ảnh, giữ ô trống. Nếu không có hàng tiêu đề, không thêm hàng.
5. Bấm `Áp dụng`, rồi kiểm tra bản hiển thị trên trang trước khi lưu. `Ctrl+S` khi trình sửa bảng còn mở không lưu bảng. Chỉ dùng HTML `Raw` khi cần và khi hiểu cách UI xử lý `rowspan`/`colspan`. Luôn quay về `Hiển thị` để kiểm tra ô gộp và nội dung.

Các dạng bảng trong PDF:

- `tên : giá trị` canh cột rõ có thể là bảng hai cột hoặc `Paragraph` theo PDF. Nếu dựng bảng, đặt `:` ở cuối ô tên, mỗi cặp hai cột. Một dòng viết liền thường là `Paragraph`.
- Bảng mã dòng có cột mã và tối đa bảy cột giá trị theo ví dụ PDF. Điền từ trái sang phải theo mã, giữ dấu `-` nếu có. Khoảng trắng rộng giữa hai giá trị không tạo ô trống. Dòng không có mã nối vào ô mô tả của hàng trên bằng xuống dòng. Với dòng mô tả hoặc dòng chỉ có chữ, gộp đúng vùng cột như ví dụ PDF.
- Tiêu đề trong bảng dạng `---- CHROMATOGRAPH PPM ----` chỉ chép chữ, bỏ dải gạch và gộp đúng các cột được phủ. Giữ ô trống ở ngoài vùng gộp.

## Xác minh lưu và xử lý khi giao diện chưa cập nhật

- Sau vòng hai và sau khi áp dụng mọi bảng, bấm `Lưu` trên màn hình gán nhãn. Thao tác chuyển trang không lưu. Kiểm tra đúng frame, trạng thái `Đã sửa ảnh` hoặc tín hiệu lưu của UI, và không còn dấu chỉnh sửa chưa lưu khi UI có hiển thị. Nếu cần kiểm chứng thêm, chỉ mở lại frame sau khi đã xác nhận lưu và so lại điểm vừa chỉnh.
- Nếu UI báo lưu thành công nhưng bảng thu nhỏ vẫn cũ, kiểm tra đúng frame và mở `Sửa bảng` để so cấu trúc và ô đã chỉnh với ảnh. Khi thao tác lưu đã hoàn tất và không còn thay đổi chờ lưu, mở lại frame để phân biệt bản hiển thị chậm với dữ liệu chưa cập nhật. Nếu bảng đã áp dụng vẫn khác sau khi mở lại, đánh dấu chưa xác minh. Chỉ sửa lại sau khi biết rõ dữ liệu nào thực sự còn thiếu.
- Nếu frame đã được kiểm đầy đủ và không cần sửa, xác minh dấu `Đã kiểm tra` đã có hoặc dùng đúng `Duyệt → Xác nhận ảnh` cấp frame. Hộp xác nhận phải nói về một ảnh. Khi UI chỉ có thao tác gửi job, dừng và ghi chưa xác nhận.
- Nếu UI báo đang lưu, chờ kết quả và giữ nguyên frame. Nếu UI báo lỗi có thể thử lại, đọc lỗi, kiểm tra đúng job/frame và bảo đảm bảng đã áp dụng. Thử lại một lần nếu cùng lệnh lưu là an toàn. Nếu vẫn không có bằng chứng đã lưu, báo `chưa xác nhận lưu` và dừng ở frame đó. Tránh chỉnh lại cùng nội dung khi kết quả lưu trước còn chưa rõ.
- Nếu lỗi báo thay đổi người được giao hoặc thành viên frame, dừng thao tác. Xác minh lại trạng thái từ cổng và chỉ tải lại khi đã xử lý nguy cơ mất chỉnh sửa chưa lưu. Ưu tiên làm mới danh sách ở tab khác để giữ frame hiện tại. Nếu job hoặc frame đã ra khỏi phạm vi, không lưu lại vào đó.
