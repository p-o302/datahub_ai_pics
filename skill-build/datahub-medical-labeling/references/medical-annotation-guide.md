# Hướng dẫn nhãn y tế và ví dụ

## Ưu tiên bằng chứng thị giác

Ảnh gốc là nguồn quyết định. OCR, prelabel hoặc suy luận từ mẫu đơn chỉ dùng để khoanh vùng; không dùng để tự điền ký tự không nhìn thấy. Khi chất lượng ảnh không đủ, bỏ qua vùng và báo manual review.

## Phân biệt nhãn

- `title`: tiêu đề lớn, nổi bật của toàn bộ tài liệu.
- `section header`: dòng tiêu đề giới thiệu một phần nội dung mới. Tên thuốc được đánh số ở đầu từng khối thuốc là ví dụ điển hình.
- `footer`: thông tin ở chân trang theo cấu trúc tài liệu, như timestamp ở góc cuối trang. Vị trí thấp một mình không đủ để quyết định.
- `paragraph`: khối chữ còn lại, gồm nội dung trong trường, label và value liên quan, ghi chú, ngày tháng và thông tin bác sĩ.
- `SL: ...` là `paragraph`; nếu cùng trường logic với tên thuốc theo PDF đào tạo hiện hành thì gộp trong cùng một `paragraph`. Chỉ tách box khi ảnh/PDF/schema thể hiện `SL` là vùng độc lập.
- `signature`: nét ký tay thực sự, chỉ dùng khi job đã có nhãn này.

## Gộp và tách

Gộp label với value khi chúng cùng một trường logic và cùng vùng thông tin. Tách khi hai vùng là các khối độc lập hoặc có vai trò khác nhau. Không gộp section header với phần hướng dẫn bên dưới chỉ vì chúng gần nhau.

## Các lỗi cần tránh

| Tình huống | Cách xử lý |
| --- | --- |
| Mũi tên màu đỏ/tím trong ảnh mẫu | Không annotate mũi tên hoặc màu của mũi tên. |
| Chữ viết tay mờ | Bỏ qua, ghi Job ID/Frame ID để manual review. |
| Text bị crop mất phần quan trọng | Không vẽ box nếu không thể xác định chắc chắn vùng. |
| Tên bác sĩ in cạnh chữ ký | Tách theo vùng nhìn thấy; tên in không phải `signature`. |
| Nhiều dòng nội dung trong một ô | Giữ một box nếu là một trường logic; không bao phần trống của ô. |
| Tên thuốc và `SL: ...` cùng một hàng | Ưu tiên gộp thành một `paragraph` nếu PDF đào tạo hiện hành thể hiện cùng trường logic; chỉ tách khi PDF/schema yêu cầu hoặc ảnh cho thấy hai vùng độc lập. |
