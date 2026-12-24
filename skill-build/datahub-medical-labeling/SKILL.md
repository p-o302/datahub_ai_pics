---
name: datahub-medical-labeling
description: Gán nhãn bounding box cho ảnh biểu mẫu khám bệnh, đơn thuốc và tài liệu y tế trên VTS Dataset Hub/CVAT. Dùng khi cần phân loại section header, footer, paragraph và chữ ký, ưu tiên độ chính xác thị giác và bỏ qua vùng không đọc chắc chắn.
---

# DataHub Medical Labeling

Skill này dành cho việc gán vùng chữ trên ảnh chụp hoặc ảnh scan tài liệu y tế, đặc biệt là phiếu khám và đơn thuốc. Mục tiêu là tạo bounding box chính xác theo bố cục nhìn thấy; không đoán nội dung bị mờ, bị cắt hoặc không thể đọc chắc chắn.

Đọc [hướng dẫn nhãn y tế và ví dụ](references/medical-annotation-guide.md) khi phân loại vùng hoặc gặp trường hợp biên. Dùng [checklist kiểm tra](references/medical-labeling-checklist.md) cho từng frame. Các thao tác CVAT phải tương thích với workflow của `datahub-cvat-labeling`; không tự tạo coordinate format, schema hoặc nút UI mới.

## Rule đào tạo hiện hành

Khi PDF đào tạo của task có minh họa tương ứng, áp dụng các quy tắc sau:

- Chép đúng nội dung nhìn thấy trên ảnh; không sửa chính tả, thêm nội dung hoặc suy đoán phần không đọc được.
- Barcode trong mẫu minh họa không tạo box nếu PDF/schema không yêu cầu riêng.
- Không gộp khu vực thông tin độc lập thành một box chung. Tách mỗi trường hoặc nhóm thông tin độc lập thành một `paragraph` riêng.
- Nếu tên thuốc và `SL` nằm trên cùng một dòng/trường logic, gộp thành một `paragraph`; không mặc định tách `SL` thành box riêng. Dòng ghi chú và hướng dẫn uống cũng gộp thành một `paragraph` khi chúng là cùng trường logic.
- Các chữ ký ở các ô gần nhau trong cùng một cụm được gộp thành một box `signature`. Không gộp chữ ký với nội dung văn bản không phải chữ ký.
- Nếu PDF của task quy định cách nhóm khác với quy tắc chung ở dưới, quy tắc trong PDF hiện hành được ưu tiên.

## Phạm vi và quyền thao tác

- Chỉ xử lý job/frame người dùng chỉ định và thuộc quyền tài khoản hiện tại, thường ở trạng thái `Gán nhãn` hoặc `Cần sửa`. Với job trả về, chỉ sửa frame được đánh dấu cần sửa và giữ nguyên frame đã duyệt.
- Chỉ sửa và lưu khi người dùng yêu cầu thực hiện gán nhãn. Dừng trước `Gửi duyệt`, `Submit` và mọi hộp xác nhận gửi job.
- Sau khi hoàn tất đối chiếu, sửa và lưu một frame, phải xác minh frame đó được tính vào cột/trạng thái `Đã gán` của job. `Đã gán` là hoàn thành gán nhãn, không phải duyệt.
- Không bấm `Duyệt`, không chuyển frame sang `Đã duyệt` và không gửi job. Chỉ người review được phép thực hiện bước đó.
- Không ghi mật khẩu, cookie, token, dữ liệu bệnh nhân hoặc nội dung riêng tư vào skill, lệnh, log hay ảnh chụp.
- Nếu portal không có nhãn `signature` dù task yêu cầu nhãn này, dừng trước khi tạo nhãn mới và báo rõ schema hiện tại không khớp yêu cầu. Không tự đổi tên hoặc thêm nhãn khi chưa được phép.

## Truy cập và đăng nhập DataHub

Kế thừa thông số truy cập của `datahub-cvat-labeling`:

- Portal: `https://datahub.vts-ai.space/partner`.
- Kiểm tra `http://127.0.0.1:9222/json/version` trước. Nếu chưa có phiên điều khiển, tự tìm và mở Brave/Chrome/Chromium dạng GUI với cổng `9222`, profile bền vững và URL portal; chờ endpoint phản hồi rồi mới thao tác. Không dùng headless khi người dùng yêu cầu mở trình duyệt ảo.
- Nếu không có Chromium nhưng có browser launcher/desktop browser, mở browser đó để người dùng quan sát và báo rõ giới hạn điều khiển nếu browser không hỗ trợ CDP; không dừng task chỉ vì thiếu Chromium khi còn browser tương thích.
- Dùng profile và credential labeling đã được người dùng cấu hình trong phiên an toàn. Nếu hiện trang login, tự nhập trực tiếp và tiếp tục vào task, không dừng để hỏi lại. Không ghi hoặc echo mật khẩu, cookie hay token vào lệnh, log, screenshot, skill hoặc báo cáo. Chỉ dừng vì CAPTCHA/2FA, tài khoản bị khóa, login thất bại sau một lần thử an toàn hoặc không thể điều khiển browser.
- Xác minh tài khoản, mã job, người được giao, trạng thái và số frame trước khi sửa. Không chuyển sang job khác nếu người dùng chỉ định một job.
- Không tự dùng tài khoản reviewer hoặc workflow `Chờ duyệt`; job review thuộc skill `datahub-cvat-review`.

## Schema nhãn

Các nhãn văn bản phải được dùng đúng vai trò:

| Nhãn | Khi dùng |
| --- | --- |
| `title` | Tiêu đề lớn, nổi bật của toàn bộ biểu mẫu/tài liệu. Không dùng cho tên thuốc đánh số hoặc tiêu đề mục nhỏ. |
| `section header` | Tiêu đề mục hoặc tiêu đề khối nội dung mới, ví dụ dòng thuốc được đánh số trong đơn thuốc. |
| `footer` | Thông tin ở chân trang hoặc được bố cục xác định rõ là footer, ví dụ timestamp ở góc dưới phải. Không gán mọi chữ nằm thấp trên trang thành footer. |
| `paragraph` | Mọi vùng chữ đọc được còn lại: hướng dẫn uống thuốc, liều lượng, ngày khám, thông tin bệnh nhân, bác sĩ, ghi chú, số lượng và nội dung trong trường. `SL: ...` là `paragraph`; khi cùng trường logic với tên thuốc theo PDF hiện hành, gộp chung trong một `paragraph`. |

Trường hợp ngoại lệ được yêu cầu riêng:

- `signature` dành cho chữ ký viết tay thực sự. Vẽ quanh nét chữ ký, không gộp tên bác sĩ in sẵn vào chữ ký.
- `signature` là nhãn đặc biệt ngoài ba nhãn văn bản chính. Chỉ dùng nếu nhãn đó đã tồn tại trong schema của job; không tự thêm nhãn.
- Nếu chữ viết tay quá mờ hoặc không thể xác định là chữ ký, bỏ qua vùng đó và báo Job ID/Frame ID để review thủ công.

## Quy tắc phân vùng và bounding box

- Quét toàn ảnh trước, hiểu bố cục rồi mới vẽ khung; đọc từ trên xuống dưới và từ trái sang phải.
- Một khung bao trọn một khối chữ logic, sát nét chữ và không chứa khoảng trắng thừa, mũi tên, đường kẻ, vùng trống hay phần không liên quan.
- Gộp label và value khi chúng tạo thành một trường logic duy nhất, ví dụ `Ngày khám: 03/05/2019`. Không tách chỉ vì label và value có kiểu chữ khác nhau.
- Nếu `Họ và tên` và `Năm sinh` nằm ở hai vùng cách xa nhau hoặc có ranh giới trường riêng như bố cục frame 7 của task 3371, phải tách thành hai bounding box riêng. Box thứ nhất ôm `Họ và tên` cùng giá trị tên; box thứ hai ôm `Năm sinh` cùng giá trị năm. Không kéo dài một box qua khoảng trống để gộp hai trường độc lập. Quy tắc gộp label/value vẫn giữ nguyên trong từng trường riêng.
- Tách các vùng độc lập, các tiêu đề mục và các dòng có vai trò khác nhau. Không gộp nhiều section header riêng thành một khung lớn.
- Tiêu đề lớn của tài liệu là `title`; tiêu đề mục nhỏ và dòng thuốc đánh số là `section header` khi PDF/schema của task xác định như vậy.
- Nếu dòng thuốc có cả tên thuốc và `SL: ...`, mặc định xem chúng là một trường logic và gộp thành một `paragraph` khi PDF đào tạo hiện hành minh họa như vậy. Chỉ tách `SL` thành box riêng khi PDF/schema của task yêu cầu rõ hoặc ảnh thể hiện đây là trường độc lập.
- Không tạo khung cho chữ quá mờ, chữ bị cắt khiến không thể xác định, nét trang trí, mũi tên hướng dẫn hoặc đường viền trống.
- Không đoán ký tự còn thiếu và không tái dựng nội dung từ ngữ cảnh. Ưu tiên bỏ qua hơn tạo false positive.
- Với vùng đủ đọc, chép đúng ký tự nhìn thấy, gồm hoa/thường, số, dấu câu, dấu thanh, ký hiệu và khoảng cách cần thiết. Không chuẩn hóa chính tả.
- Nếu nền là ô chữ nhật, khung bao nội dung đọc được và label liên quan; không bao toàn bộ ô trống.
- Chữ ký phải có khung `signature` nếu schema cho phép; các chữ ký ở ô gần nhau trong cùng một cụm gộp thành một box. Tên bác sĩ in sẵn là `paragraph` trừ khi schema/tài liệu quy định khác.

## Quy trình cho mỗi frame

1. Mở đúng job/frame và xem toàn bộ ảnh ở độ phóng đại đủ đọc, gồm bốn góc, mép ảnh, đầu trang và chân trang.
2. Nhận diện các khối chữ logic; đánh dấu section header, footer, paragraph và signature theo schema hiện có.
3. Đánh giá khả năng đọc từng khối. Bỏ qua vùng mờ, bị cắt hoặc chữ viết tay không thể xác định chắc chắn.
4. Vẽ hoặc chỉnh từng bounding box sát vùng chữ, không chồng lên vùng không liên quan. Kiểm tra riêng cả bốn mép.
5. Đối chiếu nội dung với ảnh gốc nếu workflow hiện có yêu cầu nhập nội dung. Không dùng OCR làm bằng chứng thay cho ảnh.
6. Rà soát lần hai toàn trang: vùng bị sót, khung thừa/trùng, nhãn sai, chữ ký bị gán paragraph, footer bị gán nhầm và box ăn vào mũi tên/đường kẻ.
7. Lưu frame theo workflow CVAT hiện có, xác minh việc lưu ở đúng job/frame và xác nhận frame được tính vào `Đã gán`, rồi mới chuyển frame. Không gửi duyệt hoặc chuyển sang `Đã duyệt`.
8. Chạy [vòng recheck bắt buộc](#vòng-recheck-bắt-buộc) sau khi lưu frame và sau khi hoàn tất lượt sửa đầu tiên.
9. Nếu gặp vùng không chắc chắn, ghi Job ID, Frame ID, mô tả ngắn và yêu cầu manual review; không ép nhãn để đủ số lượng.

## Vòng recheck bắt buộc

Đây là một lượt kiểm tra độc lập sau thao tác lưu, không được bỏ qua kể cả khi lần vẽ đầu tiên có vẻ đúng.

### Execution gate — không được bỏ qua

- Recheck phải được thực hiện **sau khi lưu** và **trước khi chuyển sang frame kế tiếp**. Rà soát lần hai trước khi lưu không được tính thay thế cho bước này.
- Với mỗi frame, phải có đủ chuỗi trạng thái: `saved → reload từ server → rechecked → pass` (hoặc `manual review`). Thiếu bất kỳ trạng thái nào thì frame chưa hoàn tất.
- Không được báo hoàn thành chỉ dựa trên số frame `Đã gán`, số annotation hoặc việc không thấy lỗi ở lượt vẽ đầu tiên.
- Nếu mất kết nối browser, không tải lại được frame, hoặc không thể đối chiếu sau khi lưu, phải dừng báo cáo ở trạng thái `chưa recheck`; không được tự coi là đạt và không được chuyển frame tiếp theo.
- Báo cáo cuối phải liệt kê các frame đã qua chuỗi recheck trên. Nếu không có bằng chứng theo từng frame, kết luận bắt buộc là chưa hoàn tất.

1. Tải lại đúng frame từ server, xem toàn ảnh ở mức đủ đọc và đối chiếu từng annotation với chữ trên ảnh gốc.
2. Kiểm tra riêng cả bốn cạnh của từng box: không lẹm ký tự; không có khoảng trống lớn; box bao trọn nội dung; và chỉ bao một khối logic.
3. Bỏ qua watermark, logo nền, mũi tên hướng dẫn và nhiễu scan khi đánh giá khoảng cách hoặc phần chữ cần bao.
4. Với dòng thuốc đánh số, nếu tên thuốc và `SL: ...` là cùng trường logic thì kiểm tra chúng nằm trong một box `Paragraph`; chỉ tách khi ảnh/PDF/schema thể hiện vùng độc lập.
5. Nếu phát hiện lỗi, sửa, lưu lại và chạy lại recheck từ frame đó; chỉ kết thúc khi một lượt quét đầy đủ không còn lỗi hình học, thiếu chữ hoặc nhãn sai.
6. Sau recheck, xác minh lại số frame `Đã gán`, `Đã duyệt`, `Cần sửa` và `Không nhãn`; vùng không chắc chắn phải báo manual review.

## Kiểm tra chất lượng trước khi hoàn tất

- Đã xem toàn bộ ảnh gốc, không chỉ vùng OCR hoặc vùng đang có annotation.
- Mỗi vùng đọc được có đúng một khung theo khối logic; không có khung thừa, trùng hoặc bỏ sót.
- Section header, footer, paragraph và signature được phân loại nhất quán theo PDF đào tạo hiện hành.
- Box ôm đủ ký tự nhưng không chứa mũi tên, đường kẻ, vùng trống hoặc chữ khác.
- Đã chạy ít nhất một lượt recheck độc lập sau lưu.
- Không có vùng không đọc chắc chắn nào bị annotate bằng suy đoán.
- Chữ ký không bị gán `paragraph`; các chữ ký gần nhau trong cùng cụm đã được gộp đúng một box; chữ bác sĩ in sẵn không bị nhầm là chữ ký.
- Đã lưu và xác minh đúng frame; trạng thái chưa chắc chắn phải được báo là bị chặn.
- Frame đã hoàn tất phải nằm trong `Đã gán`; `Đã duyệt` chỉ dành cho reviewer.

## Ví dụ tích cực và tiêu cực

### Nên làm

- `1) PANFOR SR-750 750mg` và `2) DOROBAY 100MG 100mg` là hai khung riêng, nhãn `section header`.
- Timestamp ở góc dưới phải, được bố cục xác định là chân trang, là `footer`.
- `Ghi chú: Uống sau khi ăn` là một khung `paragraph` nếu label và nội dung tạo thành một trường logic.
- Nét ký tên viết tay rõ ràng là một khung `signature` nếu job có nhãn này.

### Không nên làm

- Không gán tất cả chữ ở nửa dưới trang thành `footer`.
- Không tách `Ghi chú` và giá trị của nó thành hai khung khi chúng là một trường logic.
- Không gán chữ ký viết tay thành `paragraph`, không gộp chữ ký với tên bác sĩ in.
- Không vẽ khung quanh mũi tên màu đỏ/tím trong ảnh hướng dẫn.
- Không đoán phần thuốc hoặc chữ viết tay bị mờ, không dùng ngữ cảnh để điền ký tự bị cắt.

## Báo cáo và điều kiện dừng

Báo cáo mã job, tổng số frame trong phạm vi, frame đã sửa/lưu, frame đạt kiểm tra, frame bị chặn và lý do. Với vùng không đọc được, ghi:

```text
Job ID: [mã job]
Frame ID: [mã frame]
Issue: [mờ / chữ viết tay không đọc được / bị cắt / không phân loại chắc chắn]
Action: Request manual review
```

Không báo hoàn thành nếu chưa xác minh lưu hoặc còn frame bị chặn chưa được nêu rõ. Luôn kết thúc với `Gửi duyệt: chưa thực hiện`.
