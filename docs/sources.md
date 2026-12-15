# Nguồn bổ sung FIT4007

Tra cứu ngày 15/12/2026 (UTC+7). Không có PDF của trường để xác nhận giáo trình bắt buộc. Các trang dưới đây được mở trực tiếp (HTTP 200, trừ chỗ ghi khác); đây là danh mục đối chiếu riêng, không thay đổi nhật ký truy cập các URL khác trong bài học.

## Thiết kế bài

- ACM/IEEE-CS/AAAI — [CS2023](https://csed.acm.org/), [báo cáo](https://csed.acm.org/wp-content/uploads/2025/11/CS2023-Report.htm): đọc SDF, FPL, SE để phân biệt kiến thức, kỹ năng và thái độ nghề nghiệp. Ví dụ: hiểu tham chiếu, tạo test bắt lỗi, giải thích cho người duyệt vì sao phải đổi thiết kế. Không quy đổi thành chứng nhận.
- Raspberry Pi Foundation — [PRIMM: encouraging talk in programming lessons](https://www.raspberrypi.org/app/uploads/2020/11/PRIMM-encouraging-talk-in-programming-lessons.pdf): đã tải được PDF; dùng tra cứu web về năm bước để chọn thời điểm dừng hỏi dự đoán, không trích trang.
- Đại học Helsinki — [Java Programming I và II](https://java-programming.mooc.fi/): tham khảo cách chia phần luyện tập; bài thư viện theo tình huống của học phần.
- Oracle — [General Tutorials](https://dev.java/learn/) để định hướng; [Java SE Specifications](https://docs.oracle.com/javase/specs/) để đối chiếu phiên bản.
- OMG — [UML](https://www.omg.org/spec/UML/) bị chặn HTTP 403, chưa xác minh trực tiếp các mục Activities, Interactions, Use Cases. Nguồn Java tuần 10–11 kiểm chứng hành vi, không quy định ký pháp UML.

## Đọc sâu theo tuần — Oracle, Java SE 17, 15/12/2026

Mỗi ô gồm tên mục và câu hỏi cần trả lời. JLS là The Java Language Specification. Mục Java Tutorials cũ nếu có trong bài chỉ dùng bổ trợ.

| Tuần | Nguồn thứ nhất | Nguồn thứ hai |
|---|---|---|
| 1 | [JLS §15.21.3 Reference Equality](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.21.3): == so sánh gì? | [String, equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html): hai mã có cùng nội dung khi nào? |
| 2 | [JLS §8.3 Fields](https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.3): ai giữ tồn kho? | [JLS §6.6 Access Control](https://docs.oracle.com/javase/specs/jls/se17/html/jls-6.html#jls-6.6): ai được ghi trường? |
| 3 | [JLS §4.3.1 Objects](https://docs.oracle.com/javase/specs/jls/se17/html/jls-4.html#jls-4.3.1): hai biến có thể trỏ cùng một bản? | [JLS §15.9 Class Instance Creation](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.9): khi nào có bản mới? |
| 4 | [JLS §8.8 Constructors](https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.8): this(false) gọi ai? | [JLS §14.9 if](https://docs.oracle.com/javase/specs/jls/se17/html/jls-14.html#jls-14.9): vì sao lượt hai không ghi lại trạng thái? |
| 5 | [JLS §8.1.1.1 Abstract Classes](https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.1.1.1): tạo Document trực tiếp được không? | [JLS §9.4 Interface Methods](https://docs.oracle.com/javase/specs/jls/se17/html/jls-9.html#jls-9.4): ai phải cung cấp label? |
| 6 | [JLS §5.1.6 Narrowing Reference Conversion](https://docs.oracle.com/javase/specs/jls/se17/html/jls-5.html#jls-5.1.6): khi nào ép xuống thất bại? | [JLS §15.12 Method Invocation](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.12): lúc nào chọn chữ ký, lúc nào chọn thân hàm? |
| 7 | [Map.get](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Map.html): null luôn là mã lạ? | [List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html) và [Set.add](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Set.html): vì sao số lượt khác số mã? |
| 8 | [JLS §11.2 Compile-Time Checking](https://docs.oracle.com/javase/specs/jls/se17/html/jls-11.html#jls-11.2): khi nào khai báo throws? | [Exception, constructors](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Exception.html): truyền thông điệp lỗi thế nào? |
| 9 | [OutputStreamWriter](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/io/OutputStreamWriter.html): ai mã hóa ký tự? | [InputStreamReader](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/io/InputStreamReader.html): vì sao phải chọn cùng bảng mã khi đọc? |
| 10 | [JLS §14.17 return](https://docs.oracle.com/javase/specs/jls/se17/html/jls-14.html#jls-14.17): nhánh từ chối dừng ở đâu? | [JLS §15.26 Assignment](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.26): cạnh nào dẫn đến ghi trạng thái? |
| 11 | [JLS §15.12.4.1 Target Reference](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.12.4.1): đối tượng nào nhận borrow? | [JLS §8.4 Method Declarations](https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.4): kiểu trả về trên sơ đồ có khớp mã? |

## Hạ tầng

- GitHub — [Using custom workflows with GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages), phần upload và deploy: quyền nào chỉ cần ở job triển khai?
- [TeaVM javac, README](https://github.com/konsoletyper/teavm-javac): phân biệt biên dịch trong trình duyệt với JDK cài máy. Bản đóng gói thực tế theo [thông báo đi kèm](../public/java/THIRD-PARTY-NOTICES.md): fork Vsprocessing d1514ab, TeaVM 0.14.1 (Apache 2.0), thành phần OpenJDK 25 (GPLv2 kèm Classpath Exception). Giữ thông báo, giấy phép và kiểm tra khả năng cung cấp mã nguồn tương ứng trước khi phân phối. Năm tệp trong thư mục teavm khoảng 7,73 MiB chưa nén; không phải kích thước truyền thực đo.
- W3C — [WCAG 2.2](https://www.w3.org/TR/WCAG22/), 1.4.1, 1.4.10, 2.1.1, 2.4.7: có đọc được phản hồi không cần màu, thu hẹp màn hình, điều khiển bằng bàn phím và nhìn thấy tiêu điểm không? Đây là tiêu chí kiểm tra, không tuyên bố đạt chuẩn.
