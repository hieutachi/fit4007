# QA cục bộ · 15/12/2026

Windows, Node 24.21.0, Amazon Corretto 17.0.21.1, trình duyệt tích hợp, Vite preview tại http://127.0.0.1:4173/fit4007/. Chưa có kho đích hoặc bằng chứng Pages.

|Thao tác tái hiện|Kết quả quan sát|
|---|---|
|npm run build|Kiểm dữ liệu, TypeScript strict và build thành công. Cảnh báo chỉ thị use client của lucide-react không chặn build. 11 tuần, 9 chương, 159 slide, 55 câu hỏi, 11 lab và 11 bài độc lập.|
|npm run jdk|45/45: 22 mẫu đúng, 11 lỗi logic, 11 bản sửa, 1 biến thể tuần 4.|
|npm test|Worker qua Node: 33/33 đúng đầu ra kể cả lỗi chủ ý. Kiểm tra thêm lỗi cú pháp dòng 1, stderr, Unicode, stdin, ngoại lệ và hủy vòng lặp sau 2 giây rồi tạo worker mới. Không phải kiểm thử tất cả các ca đó trong UI.|
|Mở từng tuần 01–11, /giao-an, /slide/1|Đã hiển thị 11 bài, 11 giáo án, 11 bộ slide; thử 45 phút/tiết ở tuần 4. Trang chủ, dự án, thuật ngữ, tiến độ, tìm kiếm và đổi lưới/danh sách hoạt động. Không ghi nhận lỗi console hay HTTP từ 400 trong 50 yêu cầu theo dõi.|
|Tuần 4 → Chạy → đổi BookCopy b = a; thành BookCopy b = new BookCopy(); → Chạy → Khôi phục → Chạy test|true/false → true/true → true/false, đạt mẫu.|
|Tuần 7–11: chọn lần lượt ba ví dụ mỗi tuần|15 lượt chạy: 10 ví dụ đúng khớp; 5 mẫu lỗi bị báo lệch như dự kiến. Tuần 9 in đúng Dế Mèn; tuần 10 có LOCKED, OK, BUSY; tuần 11 có thông điệp Desk → BookCopy.|
|Tuần 5 slide 12 và tuần 11 slide 1 → Playground → Trở lại|Về đúng số slide. Đã kiểm nút và CSS in A4, 320×180 mm; chưa đối chiếu từng trang PDF thực.|
|Đánh dấu hoàn thành, tải lại, xóa có xác nhận|Lưu và xóa được. Sau sửa, bộ đếm cập nhật ngay 0/11 → 1/11 → 0/11 không chuyển trang.|
|360×800: trang chủ, bài/lab/giáo án/slide tuần 4, dự án, thuật ngữ và tiến độ|Tab bài, mã, kết quả hoạt động. Sửa ô nhập JSON từ 375 xuống 311 px; kiểm tra lại không tràn ngang.|

## Phạm vi chưa xác nhận
Không coi kiểm tra định dạng URL là mở thành công tài liệu ngoài. Một số nguồn chỉ tra cứu qua tìm kiếm. Chưa có PDF gốc để kiểm số mục, LO và thời lượng. Chưa kiểm đủ mọi trình duyệt, máy chiếu thực, luồng chỉ dùng bàn phím, nhập lại JSON và mọi bài tập UML. Chưa chứng nhận WCAG. Nút test so khớp stdout của bộ dữ liệu mẫu, không phải trình chấm đa ca ẩn. Giới hạn hiển thị 16.384 ký tự mỗi luồng không giới hạn bộ nhớ trong worker; chưa xác minh cô lập mọi quyền với mã bất kỳ. Xem runtime.md trước khi phát hành.
