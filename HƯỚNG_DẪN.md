# Markdown to HTML CLI - Hướng Dẫn Dự Án

## Tổng Quan Dự Án
markdown-to-html-cli là một công cụ dòng lệnh chuyển đổi file Markdown thành tài liệu HTML được định dạng đẹp mắt với hỗ trợ các chủ đề sáng và tối.

## Bắt Đầu Nhanh

### Xây Dựng Dự Án
```bash
npm run build
```

### Chạy Lệnh

Chuyển đổi một file duy nhất:
```bash
npm start convert samples/sample.md -o samples/sample.html -t light
```

Chuyển đổi hàng loạt một thư mục:
```bash
npm start batch ./markdown-files -o ./html-output -t dark
```

### Chạy ở Chế Độ Phát Triển
```bash
npm run dev
```

## Cấu Trúc Dự Án

- `src/converter.ts` - Logic chuyển đổi markdown sang HTML cốt lõi với hỗ trợ chủ đề
- `src/cli.ts` - Giao diện dòng lệnh với Commander.js
- `samples/` - File markdown mẫu
- `dist/` - Đầu ra JavaScript được biên dịch (được tạo bởi `npm run build`)

## Các Tính Năng Chính

1. **Chuyển đổi File Đơn**: Chuyển đổi các file markdown riêng lẻ sang HTML
2. **Xử Lý Hàng Loạt**: Chuyển đổi tất cả file markdown trong một thư mục
3. **Hỗ Trợ Chủ Đề**: Chủ đề sáng (điểm nhấn xanh) và tối (điểm nhấn tím)
4. **Thiết Kế Đáp Ứng**: Đầu ra HTML thân thiện với thiết bị di động
5. **Hỗ Trợ Markdown Đầy Đủ**: Tiêu đề, danh sách, khối mã, bảng, trích dẫn, v.v.

## Các Tính Năng Markdown được Hỗ Trợ

- Tiêu đề (H1-H6)
- Văn bản đậm, in nghiêng, đậm-in nghiêng
- Mã nội tuyến
- Khối mã với hỗ trợ ngôn ngữ
- Danh sách không có thứ tự và có thứ tự
- Trích dẫn
- Bảng biểu
- Liên kết
- Đường kẻ ngang
- Ngắt dòng

## Phát Triển

Phụ thuộc:
- `marked` - Phân tích Markdown
- `commander` - Phân tích đối số CLI
- `chalk` - Đầu ra terminal có màu
- `typescript` - Hỗ trợ TypeScript
- `@types/node` - Định nghĩa kiểu Node.js

## Tham Chiếu Lệnh

- `npm install` - Cài đặt phụ thuộc
- `npm run build` - Biên dịch TypeScript sang JavaScript
- `npm start` - Chạy công cụ CLI
- `npm run dev` - Chạy với ts-node ở chế độ phát triển
- `npm run clean` - Xóa thư mục dist
- `npm test` - Chạy các bài kiểm tra (khi được cấu hình)

## Ví Dụ: Tạo Mẫu Mới

1. Tạo file markdown mới trong `samples/`
2. Chạy chuyển đổi:
   ```bash
   npm start convert samples/yourfile.md -o samples/yourfile.html -t dark
   ```
3. Xem HTML được tạo trong trình duyệt của bạn

## Ghi Chú

- File đầu ra mặc định ở cùng thư mục với đầu vào có phần mở rộng .html
- Nếu thư mục đầu ra không tồn tại, nó sẽ được tạo tự động
- Chủ đề chỉ ảnh hưởng đến kiểu dáng - cấu trúc HTML vẫn giữ nguyên
