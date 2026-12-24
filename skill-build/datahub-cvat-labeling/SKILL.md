---
name: datahub-cvat-labeling
description: Gán nhãn và sửa job được giao trên VTS Dataset Hub/CVAT. Đối chiếu ảnh gốc với khung, chữ, định dạng và bảng, kiểm tra từng trang rồi lưu. Dừng trước Gửi duyệt.
---

# DataHub CVAT Labeling Pro

Làm việc ở cổng `CVAT · Gán nhãn`. Đọc [hướng dẫn thao tác CVAT](references/cvat-operations.md) khi mở job và tra mục tương ứng khi sửa khung, chữ hoặc bảng. Dùng [checklist 10 điểm](references/labeling-checklist.md) cho từng frame và khi chốt báo cáo.

Nếu người dùng đăng nhập bằng tài khoản reviewer `nms191` và yêu cầu xử lý job `Chờ duyệt`, dùng skill `datahub-cvat-review` để áp dụng quy trình review; skill này giữ cho job gán nhãn của tài khoản labeling.

## Phạm vi và quyền thao tác

- Chỉ làm job được yêu cầu, thuộc tài khoản được giao và đang ở `Gán nhãn` hoặc `Cần sửa`. Với job bị trả về, chỉ sửa frame có trạng thái `Ảnh cần sửa`. Giữ nguyên các frame đã duyệt.
- Chỉ sửa và lưu khi yêu cầu của người dùng bao gồm thực hiện gán nhãn. Tuyệt đối dừng trước `Gửi duyệt`, `Submit` và hộp xác nhận gửi job. `Xác nhận ảnh` chỉ là thao tác đánh dấu một frame đã kiểm tra, theo điều kiện ở bước 9.
- Sau khi hoàn tất đối chiếu, sửa và lưu một frame, phải xác minh frame đó được tính vào cột/trạng thái `Đã gán` của job. `Đã gán` là hoàn thành gán nhãn, không phải duyệt.
- Không bấm `Duyệt`, không chuyển frame sang `Đã duyệt` và không gửi job. Chỉ người review được phép thực hiện bước đó.
- Giữ ảnh gốc trong kênh xem được phép. Không ghi thông tin đăng nhập, cookie, token, dữ liệu ảnh hoặc nội dung riêng tư vào nhật ký, ảnh chụp, tài liệu hướng dẫn hoặc mã nguồn.

## Vòng đời trình duyệt và giới hạn một task

- Trước khi thao tác, kiểm tra `http://127.0.0.1:9222/json/version`. Nếu endpoint đã hoạt động thì dùng đúng phiên đó.
- Nếu chưa có phiên điều khiển, tự tìm và mở một trình duyệt Chromium GUI có hỗ trợ CDP theo thứ tự `brave-browser`/`brave`, `google-chrome`/`google-chrome-stable`, `chromium`/`chromium-browser`; nếu máy có đường dẫn cài đặt khác thì dùng executable Chromium tương ứng. Khởi chạy với cổng `9222`, profile riêng bền vững và URL `https://datahub.vts-ai.space/partner`, sau đó chờ endpoint phản hồi trước khi điều khiển. Không dùng headless khi người dùng yêu cầu mở trình duyệt ảo.
- Nếu không tìm thấy executable Chromium nào nhưng môi trường có browser launcher/desktop browser, mở browser đó để người dùng có thể quan sát; đồng thời báo rõ không thể điều khiển tự động nếu browser không cung cấp CDP. Không tự cài phần mềm hoặc dừng task chỉ vì thiếu Chromium nếu đã có browser tương thích khác.
- Dùng profile trình duyệt đã cấu hình để tận dụng phiên đăng nhập. Nếu portal hiện trang đăng nhập, tự nhập tài khoản labeling đã được người dùng cấu hình trong phiên an toàn và tiếp tục vào task; không dừng để hỏi lại thông tin đăng nhập. Không echo hoặc ghi mật khẩu, cookie hay token vào lệnh, log, screenshot, skill hoặc báo cáo. Chỉ dừng khi gặp CAPTCHA/2FA, tài khoản bị khóa, hoặc login thất bại sau một lần thử an toàn.
- Sau khi đăng nhập, xác minh tài khoản, portal và mã task/job rồi tiếp tục toàn bộ quy trình trong cùng phiên; không dừng ở bước “đã mở trình duyệt” hay “đang ở trang login”.
- Nếu người dùng chỉ định một mã task/job, **khóa phạm vi vào đúng task đó** trong lượt chạy và không chuyển sang task khác. Nếu người dùng yêu cầu `tất cả task`/`các task còn lại`, xử lý tuần tự từng task đủ điều kiện (`Gán nhãn` hoặc `Cần sửa`): mỗi lần chỉ mở một tab task, hoàn tất lưu/xác minh, đóng tab đó rồi mới mở task kế tiếp. Không chạy đồng thời, không bỏ qua task đủ điều kiện và dừng trước `Gửi duyệt`.
- Chỉ đóng tab điều khiển riêng do agent mở sau khi task đã được lưu và xác minh trạng thái cuối cùng. Không đóng tab khác của người dùng. Nếu còn thay đổi chưa lưu, lỗi lưu hoặc chưa xác minh được, giữ tab để tránh mất dữ liệu và báo rõ frame bị chặn.

## Thông tin đăng nhập

- Dùng tài khoản labeling đã được người dùng cung cấp và lưu trong profile/phiên an toàn hiện tại; chỉ nhập trực tiếp trên trang đăng nhập `CVAT · Gán nhãn` khi portal yêu cầu.
- Không hard-code hoặc đưa mật khẩu vào source Git, lệnh shell, log, ảnh chụp, báo cáo hay nội dung annotation. Nếu profile không còn phiên đăng nhập, dùng credential đã có trong ngữ cảnh bảo mật của phiên làm việc; không dừng chỉ để hỏi lại.

## 1. Đọc PDF đào tạo

Xác định và đọc toàn bộ PDF hiện hành do người dùng cung cấp, gồm cả ví dụ minh họa. Dùng PDF để quyết định nhãn, cách nhóm vùng, cách chép và cấu trúc bảng. Quy tắc hình học của skill là **padding 0 px trên ảnh gốc**. Nếu thiếu PDF, yêu cầu tài liệu trước khi sửa. Nếu không xem được ví dụ cần thiết cho một trường hợp cụ thể, đánh dấu trường hợp đó còn chờ đối chiếu.

### Rule từ tài liệu đào tạo 24/12

- Chép đúng nội dung đang nhìn thấy trên ảnh; không tự sửa, bổ sung hoặc suy diễn nội dung.
- Barcode trong mẫu minh họa không tạo bounding box. Chỉ tạo box cho barcode khi schema hoặc PDF của task hiện hành yêu cầu rõ.
- Không gộp các khu vực thông tin độc lập thành một box lớn. Các trường độc lập phải tách thành các `Paragraph` riêng, kể cả khi chúng nằm gần nhau.
- Gộp các dòng thành một `Paragraph` khi ảnh thể hiện chúng là cùng một trường logic: ví dụ dòng tên thuốc cùng `SL`, hoặc dòng ghi chú cùng hướng dẫn uống. Không tách chỉ vì các phần có kiểu chữ khác nhau.
- Các chữ ký ở những ô gần nhau trong cùng một cụm được gộp thành một box `Signature`; không tạo nhiều box chữ ký riêng nếu chúng thuộc cùng cụm theo minh họa.
- Khi quy tắc PDF của task cụ thể khác quy tắc tổng quát, ưu tiên quy tắc trong PDF hiện hành và ghi nhận cách áp dụng trong báo cáo.

## 2. Kiểm tra công việc

Mở `Công việc` và bấm `Làm mới`. Xác minh đúng tài khoản, mã job, người được giao, trạng thái, số ảnh và tập frame nằm trong yêu cầu. Nếu chỉ có một mã job thì phạm vi chỉ gồm mã đó. Với `Cần sửa`, xem lý do tại `Duyệt` và `Lịch sử duyệt ảnh` để xác định từng frame bị trả. Nếu cổng và màn hình job mâu thuẫn về quyền hoặc trạng thái, làm mới và xác minh lại trước khi sửa.

## 3. Phân tích ảnh gốc

Đi từng frame theo thứ tự. Mở ảnh gốc, phóng to để đọc được chữ, rồi quét từ trên xuống dưới và qua từng cột. Trước khi sửa, nhận diện các vùng chữ, bảng, hình, mã vạch/QR, chữ ký và dấu. So các vùng trên ảnh với annotation hiện có để phân biệt vùng thiếu, khung thừa/trùng, khung sai vai trò và nội dung lệch. So riêng đầu trang, chân trang, bốn góc, số trang, số thứ tự, chữ nhỏ và chú thích.

Nếu phiên làm việc không cho xem ảnh ở độ rõ cần thiết qua kênh được phép, ghi rõ frame bị chặn. Thống kê pixel, OCR, kiểm tra cấu trúc và bộ đếm của portal chỉ giúp khoanh vùng. Chúng không xác minh chữ, định dạng, bảng hoặc mép khung, và không đủ để chỉnh, lưu hay xác nhận frame. Thiếu quyền xem khác với ảnh gốc bị mờ.

**Quy tắc vùng ký tên:** Trong cụm chữ ký, tên người ký nằm ngay bên dưới hoặc đi kèm chữ ký phải gán nhãn `Stamp`, **không phải `Paragraph`**. Chữ ký tay/ảnh chữ ký là `Signature`; con dấu và tên người ký trong cụm ký là `Stamp`. Nếu tên người ký là vùng nhìn thấy độc lập, vẽ khung riêng sát chữ đó; để trống nội dung của `Stamp` theo quy tắc nhãn phi văn bản. Không gộp tên người ký vào `Paragraph` hoặc khung chữ ký.

## 4. Chỉnh bounding box

Dùng hình chữ nhật thẳng, nhỏ nhất mà vẫn bao trọn vùng trên ảnh gốc. Phóng to và chỉnh **cả bốn mép độc lập**. Trên và dưới lần lượt chạm nét cao nhất và thấp nhất của cả khối, trái và phải chạm hai biên ngang ngoài cùng. Bao đủ dấu thanh, nét lên/xuống và gạch chân, với **0 px padding**. Giữ khung thẳng kể cả khi chữ nghiêng. Chỉ để khung chồng khi hai vùng thật sự chồng trên ảnh.

**Quy tắc bắt buộc cho Header:** Mỗi dòng chữ nhìn thấy độc lập ở đầu trang phải là **một annotation riêng**, kể cả tên đơn vị, địa chỉ, tên báo cáo, kỳ/ngày và dòng đơn vị. Không gộp nhiều dòng Header liền nhau thành một khung lớn. Mép trên/dưới của từng khung chỉ ôm dòng đó, không ăn sang dòng kế cận; mép trái/phải chỉ ôm nét mực của dòng đó. Chỉ gộp khi ảnh thực sự thể hiện một dòng duy nhất bị xuống dòng nội tại của cùng một vùng và PDF quy định đó là một khối. Không coi mọi chữ ở đầu trang là `Header`: dùng đúng loại `Title`, `Section Header`, `Paragraph` hoặc `Header` theo vai trò trong PDF.

Gộp các dòng liền nhau cùng vai trò và cùng khối **chỉ khi quy tắc trên và ảnh/PDF cho thấy chúng là một vùng duy nhất**. Tách khi ảnh cho thấy vùng khác vai trò hoặc độc lập. Dùng một khung `Table` cho toàn bảng và áp dụng 0 px sát mép ngoài của viền hoặc dấu mực ngoài cùng nếu bảng không kẻ.

## 5. Chép nội dung

Đọc lại nguồn ở mức ký tự trước khi sửa. Giữ nguyên lỗi chính tả của tác giả, dấu thanh, dấu câu, ký hiệu, số, tên, viết tắt và chỗ xuống dòng thật. **Dấu hoặc ký tự ở đầu đoạn là một phần của nội dung bắt buộc:** giữ nguyên đúng loại, số lượng, vị trí và khoảng cách nhìn thấy, gồm `-`, `+`, `•`, `▪`, `1.`, `a)`, ngoặc, dấu hai chấm, chấm phẩy và các dấu mở đầu khác. Không tự bỏ dấu, đổi dấu, chuẩn hóa dấu, thêm dấu hoặc đổi `-` thành bullet. Nếu dấu nằm trong cùng vùng chữ thì phải nằm trong cả khung và ô dữ liệu; nếu là cột/ký hiệu độc lập trên ảnh thì tách theo đúng ranh giới ảnh nhưng vẫn chép nguyên dấu vào vùng tương ứng. Chỉ đổi OCR/prelabel khi nhìn thấy ký tự trên ảnh khác với nhãn. Chữ viết tay đọc được thì chép đúng như viết. Dùng `XXX` cho **cả khối chữ** khi đã xem ảnh nhưng không đọc chắc chắn được toàn khối. Nếu cả ảnh quá mờ để gán, giữ nguyên frame và báo mã job/frame. Để trống nội dung của nhãn phi văn bản.

## 6. Định dạng

So hoa/thường độc lập với đậm, nghiêng và gạch chân. Trong một khối có nhiều kiểu chữ, chỉ chọn và áp dụng định dạng cho đúng đoạn ký tự. Không tách khung chỉ vì đổi kiểu chữ. Tiêu đề đậm nối tiếp thân bài trên cùng dòng là một `Paragraph` có định dạng hỗn hợp. Với Header, kiểm tra **từng dòng và từng khung riêng**, cùng hoa/thường, dấu đầu dòng, cụm ngắn trong ngoặc, từng ô số và dấu câu.

## 7. Dựng và sửa bảng

Xác định bảng có viền, viền một phần hay không kẻ. Đếm hàng/cột từ ảnh, lập sơ đồ ô gộp ngang/dọc và giữ ô trống đúng vị trí. Chép theo thứ tự hàng và cột, kiểm tra cả dấu câu và định dạng của từng ô. Số thứ tự có trên ảnh thuộc cột riêng, giữ cả dấu như `1.`. Chỉ ghi header `STT` khi ảnh in chữ đó. Tra [cách sửa bảng và ô gộp trên CVAT](references/cvat-operations.md#sửa-bảng-và-ô-gộp).

## 8. Kiểm tra chất lượng hai vòng

**Vòng 1** xử lý từng vùng theo bước 3–7. **Vòng 2** rà lại toàn trang từ đầu, dựa trực tiếp vào ảnh gốc và kết quả đã hiển thị, kể cả vùng không sửa. Kiểm tra khung, loại nhãn, từng ký tự, định dạng, cấu trúc bảng, vùng nhỏ và số annotation. Đối chiếu số lượng theo các vùng đã thêm, xóa, gộp hoặc tách. Xác nhận mỗi dòng Header độc lập không bị gộp vào khung khác, và mọi dấu đầu đoạn trong ảnh xuất hiện y nguyên trong nội dung/ô dữ liệu của annotation tương ứng. Nếu thấy sai, sửa rồi kiểm tra lại phần bị ảnh hưởng và quét lại toàn trang trước khi lưu.

## 9. Lưu, đánh dấu Đã gán và xác minh

Hoàn tất 9 mục đối chiếu đầu tiên của checklist trước khi lưu. Nếu đang sửa bảng, bấm `Áp dụng` và kiểm tra bảng hiển thị. Bấm `Lưu` trên màn hình gán nhãn sau khi sửa mỗi trang. Nếu trang đối chiếu đầy đủ và không cần sửa, kiểm tra dấu `Đã kiểm tra`. Nếu chưa có, dùng `Duyệt → Xác nhận ảnh` khi UI có đúng thao tác cấp ảnh như PDF mô tả. Kiểm tra trạng thái hoặc mở lại đúng frame sau khi đã xác nhận lưu để kiểm chứng thay đổi. Nếu lưu lỗi hoặc chưa xác nhận được, giữ frame ở trạng thái chờ và xử lý theo hướng dẫn khôi phục. Không chuyển trang hoặc tải lại khi dữ liệu chưa được xác nhận lưu.

Sau khi lưu thành công, kiểm tra danh sách job/cột đếm để bảo đảm frame đã nằm trong `Đã gán`. Đây là bước xác nhận hoàn thành gán nhãn của labeling. Không dùng nút hoặc workflow `Duyệt` để đạt trạng thái này; `Đã duyệt` phải giữ nguyên cho reviewer.

## 10. Báo cáo và dừng

Chỉ tính hoàn thành khi frame đạt **10/10** checklist. Báo mã job, tổng số ảnh, tập frame trong phạm vi, số frame đã sửa và lưu, số frame đạt và đã xác nhận, số frame bị chặn hoặc chưa thực hiện, cùng mã frame và lý do cụ thể. Với job trả về, ghi số frame đã duyệt được bỏ qua. Phân biệt lượt rà cấu trúc với lượt đối chiếu ảnh và ghi rõ job chưa gửi duyệt.
