# Quyết định biên soạn FIT4007

## Ranh giới nguồn

Không có bản quét đề cương. Các cụm trong ngoặc kép dưới đây lấy từ yêu cầu, chưa xác nhận chúng xuất hiện trong đề cương hay ở trang nào. Không thay thế đề cương bằng slide cũ. Phạm vi từng tuần theo [ma trận](coverage.md); các mục Java dẫn theo [JLS 17](sources.md).

| Cụm cần đối chiếu | Cách dạy đề xuất | Giới hạn và phép thử |
|---|---|---|
| “hàm bạn/lớp bạn” | Tuần 4: so sánh private, quyền mặc định trong gói và phương thức công khai (§6.6). | Không có khai báo friend cấp quyền cho một lớp tùy chọn. Đặt lớp ngoài cùng khác trong cùng gói: không thể ghi trực tiếp trường private. Gọi borrow vẫn cần kiểm tra trạng thái. |
| “nạp chồng toán tử” | Tuần 4: hai constructor; tuần 6: hai phương thức label khác danh sách tham số (§8.4.9, §8.8.8, §15.12). | Java không cho người dùng định nghĩa toán tử mới hoặc nạp chồng toán tử. Dấu cộng nối chuỗi là quy tắc có sẵn. Chỉ đổi kiểu trả về không tạo được overload. |
| “template” | Tuần 7: generic và wildcard (§4.5–4.6); chuyển dữ liệu từ nguồn extends sang đích super. | Không đồng nhất với khuôn mẫu C++: có xóa kiểu; không viết được new T() chỉ từ tham số kiểu T. Không coi List<Book> là List<Document>. |
| “lớp ảo” | Tuần 5–6: phân biệt abstract class, interface và gọi phương thức đã ghi đè (§8.1.1.1, §9.4, §15.12.4). | Không có từ khóa virtual. Không thể new lớp trừu tượng; phương thức đối tượng có thể được chọn động ngay cả khi lớp cha cụ thể. Không áp dụng cho phương thức static. |
| “hủy đối tượng” | Tuần 3: bỏ một tham chiếu; tuần 9: đóng luồng với try-with-resources (§14.20.3). | Gán a = null không hủy đối tượng mà b còn trỏ đến. GC không bảo đảm thời điểm thu hồi; Java không có destructor như C++. Không dùng finalize để đóng tài nguyên. |

## Hoạt động và bằng chứng

- Thiết kế ngược (OBE): chọn hành vi quan sát được, đặt ca chứng minh và phản ví dụ rồi mới chọn cách dạy. Tuần 4, từ phân tích hai sơ đồ đến đánh giá một setter và tạo test đặt chỗ; đây là cách vận dụng Bloom sửa đổi, không phải nguyên văn LO.
- PRIMM: từng em dự đoán trước khi chạy, trao đổi tại dòng `if`, đổi duy nhất phép gán rồi tự viết nghiệp vụ mới. Hai đối tượng độc lập không chứng minh tính duy nhất của mã sách. Không lấy ví dụ thư viện làm đề tài bắt buộc.
- Ôn và điều chỉnh: tuần 5 ôn kết tập qua kệ sách trước khi chọn kế thừa; tuần 8 ôn tra cứu mã nhưng bổ sung lỗi có kiểu; tuần 10–11 dùng lại luật tuần 4 để kiểm chứng UML. Đây là đề xuất, chưa đủ dữ liệu kết luận bài thực hành nào lệch lịch. Nếu nhiều em nhầm, cho vẽ lại trạng thái trước khi gợi ý mã. Kiểm tra lại sau một tuần với số bản hoặc tác nhân khác.
- Minh chứng đề xuất cho nhóm LO3: ghi quyết định và phương án bị loại; bạn học chỉ ra dòng có nguy cơ sai; tác giả ghi dữ liệu tái hiện, kết quả trước/sau và lý do nhận hoặc không nhận góp ý. Không chấm thái độ bằng số lần bấm chạy.

## Phạm vi kỹ thuật và xuất bản

JDK 17 là mốc kiểm tra độc lập; bản web dùng worker của `@live-codes/java-wasm`, không phải JDK 17 đầy đủ. Luồng bộ nhớ tuần 9 không tạo tệp trên máy. Không suy ra khả năng dùng mọi API, mức cô lập hay tương thích trình duyệt chỉ từ kết quả chạy trên JDK.

Chỉ đưa nội dung dự án sạch vào gốc kho được phép, không đưa thư mục cha. Kiểm duyệt thủ công cả tài nguyên công khai và ghi chú: bộ lọc đuôi tệp không phát hiện mọi tài liệu nhạy cảm. Không đổi quyền riêng tư kho. Kiểm tra chưa có website khác, chọn Settings → Pages → Source → GitHub Actions. [Workflow](../.github/workflows/pages.yml) kích hoạt khi đẩy lên main hoặc chạy tay; chỉ main được triển khai. Cài sạch bằng Node 24, build và kiểm tra Java bằng Temurin 17 trước khi tải riêng dist. Chỉ job triển khai có quyền ghi Pages và yêu cầu token OIDC.

Chưa có kho đích. Sau khi cả hai job thành công, lấy URL từ môi trường github-pages; mở ẩn danh, tải lại đường dẫn tuần 4, thay dòng tạo b, chạy lại và thử trên điện thoại. Ghi URL, commit, thiết bị và kết quả thực trước khi thông báo đã xuất bản.
