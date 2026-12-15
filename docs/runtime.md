# Chạy Java trong trình duyệt

[Worker cổ điển](../public/runner.js) nhận `{code, input}` (hai chuỗi), gửi tiến độ `{status}` rồi trả `{out, err}`. `out` là stdout; `err` chứa stderr, lỗi biên dịch hoặc lỗi chạy. Các yêu cầu chạy tuần tự. Mã nguồn và dữ liệu vào được xử lý tại máy, không gửi tới dịch vụ biên dịch.

- Viết một tệp `Main.java`, không khai báo package, có `public class Main` và `public static void main(String[] args)`. Có thể thêm lớp phụ không public. Nhập toàn bộ stdin trước khi chạy; hết chuỗi là EOF.
- OpenJDK javac biên dịch mã, TeaVM chuyển chương trình sang WebAssembly. Đây không phải JVM đầy đủ: không dựa vào Swing, JNI, nạp lớp động hay thư viện ngoài. Hệ thống tệp ảo không lưu lâu dài.
- Phục vụ qua HTTP(S), giữ cấu trúc thư mục `java/` bên cạnh worker, MIME `.wasm` là `application/wasm`. Cần trình duyệt hỗ trợ WebAssembly GC và Web Worker. Lần chạy đầu tải khoảng 8 MB chưa nén. Không cần CDN hoặc JDK trên máy.
- Giao diện cần gọi `worker.terminate()` khi quá hạn hoặc hủy: vòng lặp đồng bộ có thể chặn worker; in quá nhiều có thể hết bộ nhớ. Tạo worker mới để chạy lại sau khi hủy.

## Nguồn và giấy phép

[LiveCodes](https://github.com/live-codes/java), gói npm `@live-codes/java-wasm@0.1.0`: sao chép nguyên bản `dist/worker-java.js`, `dist/teavm/` và hai tệp giấy phép vào `public/java/`. LiveCodes và TeaVM dùng [Apache 2.0](../public/java/LICENSE). Các thành phần OpenJDK dùng GPLv2 với Classpath Exception. Xem [thông báo, điều khoản và nguồn tương ứng](../public/java/THIRD-PARTY-NOTICES.md); khi phân phối cần giữ thông báo và thực hiện nghĩa vụ cung cấp mã nguồn tương ứng.

## Kiểm tra

Đã chạy bằng Node 24 `worker_threads` với bộ nạp tệp cục bộ thay cho HTTP: `Scanner` đọc `12 30` và in `Tổng: 42`; `int x=;` báo lỗi dòng 1; stdout `Đại học` tách biệt stderr `warning`; `throw new RuntimeException("test");` trả `test` trong `err`. Kiểm tra CLI không xác nhận cấu hình máy chủ hoặc trình duyệt.

Chạy `node runtime.mjs` từ thư mục dự án để kiểm tra 33 ví dụ (bài 1 và 2 so với `outputs[0]` và `outputs[1]`, bài 3 chưa sửa so với `wrong`), lỗi Java, ngắt vòng lặp vô hạn sau 2 giây và chạy lại trên worker mới.
