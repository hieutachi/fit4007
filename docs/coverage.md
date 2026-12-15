# FIT4007 — ma trận bằng chứng

**Chưa đối chiếu PDF.** Nguồn phạm vi: bảng tuần và tóm tắt trong yêu cầu. Các dải trang sau do người giao việc cung cấp, không phải trích dẫn từ bản quét.

- Tr. 1–2: 3 tín chỉ; mã chuẩn toàn học phần LO1.1, LO1.2, LO1.3, LO2.1, LO2.2, LO2.3, LO3.1, LO3.2. Chưa xác định nguyên văn, liên kết LO gốc từng hàng, mục tiêu chung và giáo trình bắt buộc. Cột mục tiêu dưới đây chỉ áp dụng cho bài học.
- Tr. 3–14: toàn bộ hàng tuần dưới đây. Số chương theo yêu cầu, chưa rõ số tiểu mục, trang riêng, hàng nối trang, hoạt động và tiết LT/TH/tự học gốc. Khi có bản quét cần tách lại từng hàng, đối chiếu cả hai mép trang và cộng lại từng tuần trước khi thay lịch đề xuất.
- Tr. 15–17: chuyên cần 10%, hai thuyết trình giữa kỳ 15% mỗi lần, bài tập lớn cuối kỳ 60%. Mỗi thuyết trình và bài tập lớn có rubric hình thức 15%, nội dung 50%, kỹ năng 25%, thời gian 10%. Hai hệ tỷ lệ đều cộng thành 100%, không cộng chéo. Báo cáo tối thiểu 25 trang theo yêu cầu; cần kiểm tra ngữ cảnh, điều kiện dự học, hình thức cá nhân/nhóm và danh mục sản phẩm nộp. Không suy ra lịch thi, hạn nộp hay điểm từ quiz.

## Ma trận theo tuần

Nối phần hash vào URL gốc SPA. Thêm `/slide/1` để trình chiếu hoặc `/lab/muon-sach` để mở ví dụ. Số trong ngoặc là điểm dừng đề xuất. Nguồn từng hàng: bảng tuần tương ứng, dữ liệu bài liên kết và [đọc sâu cùng số tuần](sources.md). Cột LO gốc ghi “?” khi chưa có PDF, không suy đoán từ mục tiêu bài.

| Tuần · chương | URL · LO gốc | Sau bài này, em có thể… | Slide · hoạt động | Lab · minh chứng và tiêu chí đạt |
|---|---|---|---|---|
| [01 · Ch.1](../src/w1/data.json) | `#/tuan/01` · ? | liệt kê và đếm đúng bản sách còn sẵn, kể cả khi kệ trống. | 1–14 (6) Chỉ còn hai trạng thái cho ba mã thì sao? | Vẽ bốn cột i, codes[i], available[i], count sau lượt. Điền cho ba bản rồi chạy ví dụ 1 để đối chiếu cả thứ tự mã và tổng. **Minh chứng:** Bảng kiểm kê có số đếm 1, 1, 2; hai mảng rỗng cho 0 và lệch độ dài cho INVALID. Bản sửa vượt ba ca quét, nhật ký nêu đúng lý do == sai. Bài phòng máy in P01, P03, 2 trên ba dòng và không đọc quá giới hạn. |
| [02 · Ch.2](../src/w2/data.json) | `#/tuan/02` · ? | so sánh hai cách cho mượn sách và chỉ ra ai được sửa số bản còn lại. | 1–14 (5) Vì sao phải chặn cả −1? | Chạy hai ví dụ đầu với cùng dữ liệu. Ghi tên biến chứa số bản và chỉ ra mọi dòng ghi vào nó. Thử thay riêng lượt đầu bằng 1 ở cả hai bản, dự đoán rồi so sánh. **Minh chứng:** Hai bản cho cùng kết quả; em xác định được ai giữ và ai ghi số dư. Năm ca sửa lỗi đều khớp cả quyết định lẫn số dư. Bài in có dãy số dư 2, 2, 2, 0, 0; nhật ký nêu một phản ví dụ và cách ngăn nó. |
| [03 · Ch.3](../src/w3/data.json) | `#/tuan/03` · ? | tạo hai bản sách cùng tựa, khác mã và lần theo từng phép gán. | 1–15 (6) Vẽ BookCopy thành mấy khung lớp khi có hai cuốn? | Vẽ khung lớp BookCopy của ví dụ 1. Bên cạnh lập bảng dòng \| a \| b \| scan \| mã #1 \| mã #2. Ghi lại sau mỗi phép gán ở dòng 13–20; dùng dấu gạch cho biến chưa khai báo. **Minh chứng:** Khung lớp khớp tên, kiểu và phương thức; bảng đúng sau cả tám dòng 13–20; sửa ví dụ 3 không thay lệnh in, mã đầu vẫn 31 khi đổi mã sau; giải thích được vì sao hai tựa giống nhau không chứng minh cùng đối tượng. |
| [04 · Ch.3](../src/w4/data.json) | `#/tuan/04` · ? | ngăn mượn trùng, khởi tạo bản sách và kiểm thử mượn lại sau khi trả. | 1–15 (7) Đổi đúng một dòng để cả hai mượn được? | Ở ví dụ 1, ghi dự đoán và vẽ mũi tên trước khi chạy. Đối chiếu hai dòng in với giá trị borrowed sau từng lần gọi. **Minh chứng:** Vẽ đúng hai trường hợp một và hai đối tượng; giải thích được hai lần từ chối ở ví dụ kệ; tự viết test làm lộ lỗi mượn lại, sửa để cả năm kết quả đúng và trình bày lý do cho bạn học. |
| [05 · Ch.4](../src/w5/data.json) | `#/tuan/05` · ? | mô hình hóa sách, tạp chí và kệ; chọn đúng quan hệ kế thừa hoặc chứa. | 1–14 (6) Đường nào đi tới Labelled? | Vẽ hai nhánh từ Book và Magazine lên Document. Ghi kết quả dự đoán cho S1 và T2 rồi chạy ví dụ 1 để đối chiếu. **Minh chứng:** Hai tam giác kế thừa hướng về Document, đường thực hiện giao diện đúng nét; ba loại tài liệu dùng chung label(); T2 và T9 in đúng sau sửa. Giải thích được trường hợp kệ rỗng và ghi lại một góp ý của bạn kèm thay đổi tương ứng. |
| [06 · Ch.5](../src/w6/data.json) | `#/tuan/06` · ? | dự đoán hạn mượn qua biến kiểu cha và sửa phép ép kiểu sai. | 1–14 (7) Ai quyết định thân hàm days() được chạy? | Chạy ví dụ 1 sau khi ghi dự đoán. Đổi riêng label(x) ở dòng 18 thành label((Book) x). Ghi phần thay đổi và giải thích vì sao không thể lặp lại phép ép ở dòng 20. **Minh chứng:** Đạt khi giải thích đúng cả nhãn lẫn số ngày của ba hàng, phân biệt ba kết quả của ticket, lưu được bằng chứng tạp chí sai 7 rồi đúng 3 và tính đúng tổng 6, 4, 0 giờ mà không ép kiểu để gọi hours(). |
| [07 · Ch.6](../src/w7/data.json) | `#/tuan/07` · ? | tra cứu sách theo mã, giữ lịch sử quét và lọc bản trùng. | 1–15 (6) Hai lần add B2 trả về giống nhau không? | Mở ví dụ 1. Kẻ bảng gồm mã, tựa tra được, kết quả add, kích thước seen. Dự đoán bốn dòng in rồi chạy để đối chiếu. **Minh chứng:** Nộp bảng bốn lượt và mã đã sửa vượt qua cả ca rỗng, mã lạ, mã lặp, khác mã cùng tựa. Bài phòng máy giữ 5 lượt, in M2, M1, M3 và chuyển đủ 3 mã. Giải thích cho bạn vì sao đích nhận được String nhưng đọc ra chỉ chắc là Object. |
| [08 · Ch.7](../src/w8/data.json) | `#/tuan/08` · ? | từ chối mã sách lạ mà không làm mất lượt mượn. | 1–14 (7) Có throws thì A1 cũng thất bại? | Mở ví dụ 3. Kẻ bốn cột: mã, lượt trước, phản hồi, lượt sau. Điền kết quả mong muốn cho X9, A1, A1 khi chỉ còn một lượt. **Minh chứng:** Chỉ ra đúng dòng ném, chữ ký chuyển tiếp và khối bắt. Bản sửa cho số lượt 1, 0, 0 với đúng một lần mượn thành công. Phòng in còn 5, 5, 3, 0, 0 tờ; phân biệt được hai lý do từ chối và ghi lại một góp ý đã kiểm tra. |
| [09 · Ch.8](../src/w9/data.json) | `#/tuan/09` · ? | đọc lại đúng tên sách tiếng Việt, phát hiện bản ghi hỏng và demo tiến độ dự án. | 1–15 (7) Lớp nào đọc lại dấu tiếng Việt? | Chạy ví dụ 1 sau khi ghi dự đoán cho cả ba dòng. Đối chiếu tên bằng equals và giải thích vì sao không so bằng ==. **Minh chứng:** Đọc đủ hai tựa đúng dấu và thứ tự; phân biệt dòng trắng, hết luồng, số âm và thiếu byte; trả đúng hai cặp (17, 2), (41, 0). Trình diễn chức năng thật, nộp nhật ký có phản hồi và ca thử tiếp theo. |
| [10 · Ch.9](../src/w10/data.json) | `#/tuan/10` · ? | vẽ luồng mượn sách và dùng Java kiểm chứng hai nhánh từ chối. | 1–14 (6) Thẻ khóa đi theo cạnh nào? | Viết UC-10 trong năm dòng: vai trò, điều kiện đầu, luồng chính, hai lý do từ chối và hậu điều kiện. Sắp xếp các bước đường thành công rồi vẽ thêm hai lối thoát. **Minh chứng:** Đạt khi đặt đúng tác nhân ngoài khung, vẽ đủ ba lối ra, bốn ca đều đúng cả mã lẫn trạng thái và giải thích được vì sao ca thẻ khóa trên bản rảnh không phát hiện lỗi xóa lượt mượn. |
| [11 · Ch.9](../src/w11/data.json) | `#/tuan/11` · ? | lần theo thông điệp mượn sách, sửa UML lệch mã và bảo vệ thiết kế bằng test. | 1–15 (6) Ai nhận thông điệp borrow()? | Với ví dụ 1, sắp xếp thông điệp của lượt east, rồi vẽ thêm lượt west. Ghi borrowed trước và sau từng lượt; chạy đối chiếu. **Minh chứng:** Xếp đúng bốn thông điệp; đặt borrow ở BookCopy và ghi đúng kiểu trả về; chứng minh thẻ sai không chiếm sách bằng chuỗi INVALID, OK, BUSY; giải thích bằng một phản ví dụ vì sao không giữ trạng thái riêng ở quầy và ghi phản hồi của bạn. |

## Kiểm tra thời lượng đề xuất

Theo [giáo án](../src/Teach.tsx), mỗi tuần trên lớp: nhớ lại 0,25 + dự đoán 0,25 + chạy 0,5 + giải thích 0,5 + biến đổi 0,5 + thực hành 0,75 + tạo mới 1 + chốt 0,25 = 4 tiết. Tự học: 1 trước + 3 sau = 4 tiết. Chưa phân loại các hoạt động kết hợp thành LT/TH chính thức. Phút/tiết tùy cấu hình.

| Tuần | Giới thiệu | Hoạt động tại lớp khác | Tự học | Tổng tiết |
|---|---:|---:|---:|---:|
| 1 | 1 | 4 | 4 | 9 |
| 2 | 0 | 4 | 4 | 8 |
| 3 | 0 | 4 | 4 | 8 |
| 4 | 0 | 4 | 4 | 8 |
| 5 | 0 | 4 | 4 | 8 |
| 6 | 0 | 4 | 4 | 8 |
| 7 | 0 | 4 | 4 | 8 |
| 8 | 0 | 4 | 4 | 8 |
| 9 | 0 | 4 | 4 | 8 |
| 10 | 0 | 4 | 4 | 8 |
| 11 | 0 | 4 | 4 | 8 |
| Cộng | 1 | 44 | 44 | 89 |

Tuần 1 dành riêng 1 tiết để thử môi trường và phân biệt tự kiểm với điểm học phần. Tuần 9 báo cáo tiến độ trong 0,5 tiết của phần tạo mới, không cộng lần hai. Không quy đổi các tổng này thành định mức tín chỉ. Xem [quyết định và giới hạn](decisions.md).
