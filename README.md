# FIT4007 · Lập trình hướng đối tượng với Java

Ứng dụng tĩnh React, TypeScript và Vite. Sinh viên chỉ cần trình duyệt hỗ trợ WebAssembly GC và Web Worker. Mã chạy tại máy. Chọn tuần, dự đoán rồi nhấn Chạy. Không dùng kết quả tự luyện làm điểm thi. Tiến độ và bản nháp không đồng bộ; dùng Tiến độ → Xuất JSON trước khi đổi máy.

## Chạy trên máy biên soạn
Dùng Node 24; riêng kiểm tra đối chứng cần JDK 17 trên PATH hoặc JAVA_HOME. Giải nén mã nguồn vào thư mục riêng, mở terminal tại nơi có package.json.

```sh
npm ci
npm run dev
```

Sau khi dừng máy chủ phát triển bằng Ctrl+C:

```sh
npm run check
npm test
npm run jdk
npm run build
npm run preview
```

Build kiểm dữ liệu và TypeScript trước khi tạo dist. Mở địa chỉ do Vite in ra, mặc định http://localhost:4173/fit4007/. Nếu chỉ dùng bản web đã đóng gói, giải nén rồi phục vụ thư mục chứa index.html qua HTTP(S), không mở bằng file://. Ví dụ với Python: `python -m http.server 8080 --bind 127.0.0.1`, mở http://127.0.0.1:8080/. Giữ nguyên cây java và MIME application/wasm.

## Giảng dạy
Từ tuần 4 chọn Giáo án hoặc Trình chiếu. Chia sẻ phần đuôi `#/tuan/04/slide/1` hoặc `#/tuan/04/lab/muon-sach`. Trong slide, dùng Mở Playground rồi Trở lại slide. Ghi chú hiển thị ngay trên màn hình chung, không phải chế độ bảo mật. Khi mất mạng, chạy bản tĩnh trên máy giảng viên hoặc dùng bản in; tải Java về tên Main.java, chạy `javac -encoding UTF-8 Main.java` rồi `java Main` trong thư mục riêng cho từng ví dụ.

## Biên soạn bài mới
Dùng src/w4 làm mẫu cấu trúc. Trong src/wN, viết lại data.json và ba chương trình độc lập 1.java, 2.java, 3.java. Mỗi chương trình có public class Main, không package. outputs gồm hai kết quả đúng và kỳ vọng sau sửa; wrong là đầu ra thực của ví dụ 3 trước sửa. quiz.correct đếm từ 0, why tương ứng từng lựa chọn. slides.line đếm từ 1 trong ví dụ 1 hoặc 0 khi không trích mã. Ghi ngày và trạng thái mở nguồn thật. Nếu thay số tuần, cập nhật số lượng và chương ở src/course.ts, biểu tượng, giới hạn nhập và tổng ở src/main.tsx, các vòng kiểm tra trong check.mjs, runtime.mjs, jdk.mjs và quy tắc sửa lỗi đối chứng. Cập nhật ma trận và chạy lại toàn bộ lệnh kiểm tra. Đổi phiên bản lưu nếu thay đổi ý nghĩa khóa.

## Xuất bản GitHub Pages
1. Chọn kho đích đã được phép, không có trang khác phải giữ. Không đổi quyền riêng tư. Kiểm tra chính sách truy cập Pages và nghĩa vụ cung cấp nguồn thành phần OpenJDK theo thông báo trong public/java trước khi phân phối công khai.
2. Chọn Settings → Pages → Build and deployment → Source → GitHub Actions. Đưa **nội dung** ZIP nguồn vào gốc kho, gồm .github/workflows/pages.yml. Không đưa thư mục giáo án cha, tài liệu gốc hay ZIP lên kho. Kiểm tra thay đổi và hợp nhất vào main.
3. Mở Actions → FIT4007 Pages. Chờ build và deploy thành công; nếu cần chạy lại, chọn Run workflow trên main. Chỉ dist được xuất bản. Lấy URL từ job deploy, không suy đoán tên tài khoản.
4. Trong cửa sổ ẩn danh kiểm tra trang chủ, tải lại đường dẫn sâu tuần 4, sửa mã và chạy như trong [QA](docs/qa.md), kiểm tra điện thoại trước khi phát URL.

[Ma trận](docs/coverage.md) · [Quyết định](docs/decisions.md) · [Nguồn](docs/sources.md) · [Runtime](docs/runtime.md) · [Kiểm thử](docs/qa.md)
