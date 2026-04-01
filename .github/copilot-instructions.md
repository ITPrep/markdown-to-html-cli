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

## Key Features

1. **Single File Conversion**: Convert individual markdown files to HTML
2. **Batch Processing**: Convert all markdown files in a directory
3. **Theme Support**: Light (blue accent) and dark (purple accent) themes
4. **Responsive Design**: Mobile-friendly HTML output
5. **Full Markdown Support**: Headings, lists, code blocks, tables, blockquotes, and more

## Supported Markdown Features

- Headings (H1-H6)
- Bold, italic, bold-italic text
- Inline code
- Code blocks with language support
- Unordered and ordered lists
- Blockquotes
- Tables
- Links
- Horizontal lines
- Line breaks

## Development

Dependencies:
- `marked` - Markdown parsing
- `commander` - CLI argument parsing
- `chalk` - Colored terminal output
- `typescript` - TypeScript support
- `@types/node` - Node.js type definitions

## Commands Reference

- `npm install` - Install dependencies
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run CLI tool
- `npm run dev` - Run with ts-node in development
- `npm run clean` - Remove dist directory
- `npm test` - Run tests (when configured)

## Example: Creating a New Sample

1. Create a new markdown file in `samples/`
2. Run the conversion:
   ```bash
   npm start convert samples/yourfile.md -o samples/yourfile.html -t dark
   ```
3. View the generated HTML in your browser

## Notes

- Output files default to the same directory as input with .html extension
- If output directory doesn't exist, it will be created automatically
- Themes affect styling only - HTML structure remains the same
