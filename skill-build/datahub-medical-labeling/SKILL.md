---
name: datahub-medical-labeling
description: Gán nhãn bounding box cho ảnh biểu mẫu khám bệnh, đơn thuốc và tài liệu y tế trên VTS Dataset Hub/CVAT. Dùng khi cần phân loại section header, footer, paragraph và chữ ký, ưu tiên độ chính xác thị giác và bỏ qua vùng không đọc chắc chắn.
---

# DataHub Medical Labeling

Skill này dành cho việc gán vùng chữ trên ảnh chụp hoặc ảnh scan tài liệu y tế, đặc biệt là phiếu khám và đơn thuốc. Mục tiêu là tạo bounding box chính xác theo bố cục nhìn thấy; không đoán nội dung bị mờ, bị cắt hoặc không thể đọc chắc chắn.

Đọc [hướng dẫn nhãn y tế và ví dụ](references/medical-annotation-guide.md) khi phân loại vùng hoặc gặp trường hợp biên. Dùng [checklist kiểm tra](references/medical-labeling-checklist.md) cho từng frame. Các thao tác CVAT phải tương thích với workflow của `datahub-cvat-labeling`; không tự tạo coordinate format, schema hoặc nút UI mới.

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
- Ưu tiên Brave với cổng điều khiển `9222`; nếu không có thì dùng Chrome tương tự. Kiểm tra `http://127.0.0.1:9222/json/version` trước khi điều khiển trình duyệt.
- Dùng profile trình duyệt và phiên đăng nhập hiện có. Nếu cần đăng nhập, dùng thông tin người dùng đã cung cấp trong phiên an toàn; không đưa bí mật vào câu lệnh hoặc ghi lại.
- Xác minh tài khoản, mã job, người được giao, trạng thái và số frame trước khi sửa. Không chuyển sang job khác nếu người dùng chỉ định một job.
- Không tự dùng tài khoản reviewer hoặc workflow `Chờ duyệt`; job review thuộc skill `datahub-cvat-review`.

Thông tin đăng nhập labeling được người dùng cấp:

- Tên đăng nhập: `nms103`
- Mật khẩu: `nms103@2026`
- Chỉ nhập trực tiếp trên trang đăng nhập CVAT; không ghi mật khẩu vào log, ảnh chụp, báo cáo hoặc lệnh shell.

## Schema nhãn

Ba nhãn văn bản chính phải được dùng đúng vai trò:

| Nhãn | Khi dùng |
| --- | --- |
| `section header` | Tiêu đề mục hoặc tiêu đề khối nội dung mới, ví dụ dòng thuốc được đánh số trong đơn thuốc. |
| `footer` | Thông tin ở chân trang hoặc được bố cục xác định rõ là footer, ví dụ timestamp ở góc dưới phải. Không gán mọi chữ nằm thấp trên trang thành footer. |
| `paragraph` | Mọi vùng chữ đọc được còn lại: hướng dẫn uống thuốc, liều lượng, ngày khám, thông tin bệnh nhân, bác sĩ, ghi chú, số lượng và nội dung trong trường. |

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
- Không tạo khung cho chữ quá mờ, chữ bị cắt khiến không thể xác định, nét trang trí, mũi tên hướng dẫn hoặc đường viền trống.
- Không đoán ký tự còn thiếu và không tái dựng nội dung từ ngữ cảnh. Ưu tiên bỏ qua hơn tạo false positive.
- Với vùng đủ đọc, chép đúng ký tự nhìn thấy, gồm hoa/thường, số, dấu câu, dấu thanh, ký hiệu và khoảng cách cần thiết. Không chuẩn hóa chính tả.
- Nếu nền là ô chữ nhật, khung bao nội dung đọc được và label liên quan; không bao toàn bộ ô trống.
- Chữ ký phải có khung riêng và nhãn `signature` nếu schema cho phép. Tên bác sĩ in sẵn là `paragraph` trừ khi schema/tài liệu quy định khác.

## Quy trình cho mỗi frame

1. Mở đúng job/frame và xem toàn bộ ảnh ở độ phóng đại đủ đọc, gồm bốn góc, mép ảnh, đầu trang và chân trang.
2. Nhận diện các khối chữ logic; đánh dấu section header, footer, paragraph và signature theo schema hiện có.
3. Đánh giá khả năng đọc từng khối. Bỏ qua vùng mờ, bị cắt hoặc chữ viết tay không thể xác định chắc chắn.
4. Vẽ hoặc chỉnh từng bounding box sát vùng chữ, không chồng lên vùng không liên quan. Kiểm tra riêng cả bốn mép.
5. Đối chiếu nội dung với ảnh gốc nếu workflow hiện có yêu cầu nhập nội dung. Không dùng OCR làm bằng chứng thay cho ảnh.
6. Rà soát lần hai toàn trang: vùng bị sót, khung thừa/trùng, nhãn sai, chữ ký bị gán paragraph, footer bị gán nhầm và box ăn vào mũi tên/đường kẻ.
7. Lưu frame theo workflow CVAT hiện có, xác minh việc lưu ở đúng job/frame và xác nhận frame được tính vào `Đã gán`, rồi mới chuyển frame. Không gửi duyệt hoặc chuyển sang `Đã duyệt`.
8. Nếu gặp vùng không chắc chắn, ghi Job ID, Frame ID, mô tả ngắn và yêu cầu manual review; không ép nhãn để đủ số lượng.

## Kiểm tra chất lượng trước khi hoàn tất

- Đã xem toàn bộ ảnh gốc, không chỉ vùng OCR hoặc vùng đang có annotation.
- Mỗi vùng đọc được có đúng một khung theo khối logic; không có khung thừa, trùng hoặc bỏ sót.
- Section header, footer, paragraph và signature được phân loại nhất quán.
- Box ôm đủ ký tự nhưng không chứa mũi tên, đường kẻ, vùng trống hoặc chữ khác.
- Không có vùng không đọc chắc chắn nào bị annotate bằng suy đoán.
- Chữ ký không bị gán `paragraph`; chữ bác sĩ in sẵn không bị nhầm là chữ ký.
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
