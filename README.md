# Markdown to HTML CLI - Chuyển Markdown sang HTML đẹp, nhanh, chuẩn

**Dự án được thực hiện bởi Team ITPrep** — Website: [https://itprep.com.vn/](https://itprep.com.vn/)

`markdown-to-html-cli` là công cụ dòng lệnh giúp **chuyển file Markdown sang HTML** với giao diện hiện đại, dễ đọc và hỗ trợ chủ đề sáng/tối. Dự án phù hợp cho viết tài liệu kỹ thuật, blog cá nhân, landing page nội bộ, và xuất bản nội dung nhanh từ `.md`.

## Vì sao nên dùng công cụ này?

- **Nhanh và gọn**: Chuyển đổi file markdown trong vài giây.
- **Đẹp và chuyên nghiệp**: HTML đầu ra có sẵn style hiện đại, responsive.
- **Dễ tự động hóa**: Dùng tốt trong workflow docs, CI/CD hoặc build script.
- **Linh hoạt**: Hỗ trợ chuyển 1 file hoặc cả thư mục markdown.
- **Thân thiện dev**: CLI đơn giản, dễ nhớ, dễ tích hợp.

## Tính năng nổi bật

- Chuyển đổi markdown sang HTML cho từng file riêng lẻ.
- Batch convert toàn bộ file `.md` trong thư mục.
- Hỗ trợ chủ đề `light` và `dark`.
- Tự tạo thư mục output nếu chưa tồn tại.
- Hỗ trợ các thành phần markdown phổ biến: heading, list, code block, table, blockquote, link...

## Cài đặt nhanh

```bash
npm install
npm run build
```

Chạy local bằng npm script:

```bash
npm start -- convert samples/sample.md -o samples/sample.html -t light
```

Cài global để dùng lệnh trực tiếp:

```bash
npm install -g .
md2html convert file.md
```

## Cách sử dụng

### 1) Chuyển đổi một file markdown

```bash
md2html convert input.md -o output.html -t light
```

### 2) Chuyển đổi hàng loạt trong thư mục

```bash
md2html batch ./markdown-files -o ./html-output -t dark
```

### Tùy chọn CLI

- `-o, --output <file|dir>`: File/thư mục đầu ra.
- `-t, --theme <theme>`: Chọn chủ đề `light` hoặc `dark` (mặc định: `light`).

## Ví dụ thực tế

```bash
# Chuyển README.md sang HTML mặc định
md2html convert README.md

# Chuyển một file docs với dark theme
md2html convert docs/guide.md -o docs/guide.html -t dark

# Chuyển toàn bộ markdown trong thư mục docs
md2html batch ./docs -o ./html-docs -t light
```

## Cấu trúc dự án

```text
markdown-to-html-cli/
├── src/
│   ├── converter.ts    # Logic chuyển đổi markdown → HTML
│   └── cli.ts          # Xử lý command-line với Commander.js
├── samples/            # File markdown mẫu để test nhanh
├── dist/               # JavaScript build output
├── package.json
├── tsconfig.json
└── README.md
```

## Lệnh phát triển

```bash
npm install
npm run build
npm run dev
npm test
npm run clean
```

## Markdown được hỗ trợ

- Headings (`H1`-`H6`)
- Đoạn văn bản, in đậm, in nghiêng
- Inline code và code block
- Danh sách có thứ tự/không thứ tự
- Bảng (table)
- Blockquote
- Liên kết
- Horizontal rule
- Ngắt dòng

## Gợi ý SEO khi dùng HTML đầu ra

- Đặt tiêu đề rõ ràng trong markdown (`#`, `##`) để tạo cấu trúc nội dung chuẩn.
- Chèn từ khóa chính vào heading và đoạn mở đầu.
- Dùng liên kết nội bộ/hữu ích để tăng trải nghiệm đọc.
- Chia nội dung thành đoạn ngắn, dễ scan trên mobile.

## Giấy phép

MIT
