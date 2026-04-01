import { marked } from 'marked';
import * as fs from 'fs';
import * as path from 'path';

export interface ConvertOptions {
  inputFile: string;
  outputFile?: string;
  theme?: 'light' | 'dark';
}

export class MarkdownConverter {
  private marked = marked;

  constructor() {
    // Configure marked options
    this.marked.setOptions({
      breaks: true,
      gfm: true,
    });
  }

  async convertFile(options: ConvertOptions): Promise<string> {
    const { inputFile, outputFile, theme = 'light' } = options;

    // Read markdown file
    if (!fs.existsSync(inputFile)) {
      throw new Error(`File not found: ${inputFile}`);
    }

    const markdown = fs.readFileSync(inputFile, 'utf-8');
    const html = await this.convertMarkdown(markdown, theme);

    // Write to output file if specified
    if (outputFile) {
      const dir = path.dirname(outputFile);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(outputFile, html, 'utf-8');
    }

    return html;
  }

  async convertMarkdown(markdown: string, theme: 'light' | 'dark' = 'light'): Promise<string> {
    const htmlContent = await this.marked.parse(markdown);
    return this.wrapWithHTML(htmlContent as string, theme);
  }

  private wrapWithHTML(content: string, theme: 'light' | 'dark'): string {
    const styles = this.getStyles(theme);
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Markdown Document</title>
  <style>
${styles}
  </style>
</head>
<body>
  <div class="container">
${content}
  </div>
</body>
</html>`;
  }

  private getStyles(theme: 'light' | 'dark'): string {
    if (theme === 'dark') {
      return `    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      background-color: #1e1e1e;
      color: #e0e0e0;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
      line-height: 1.6;
    }
    
    .container {
      max-width: 900px;
      margin: 0 auto;
      padding: 40px 20px;
    }
    
    h1, h2, h3, h4, h5, h6 {
      margin: 24px 0 16px 0;
      color: #bb86fc;
      font-weight: 600;
    }
    
    h1 { font-size: 2.5em; }
    h2 { font-size: 2em; }
    h3 { font-size: 1.75em; }
    h4 { font-size: 1.5em; }
    h5 { font-size: 1.25em; }
    h6 { font-size: 1em; }
    
    p {
      margin: 16px 0;
      color: #e0e0e0;
    }
    
    a {
      color: #bb86fc;
      text-decoration: none;
    }
    
    a:hover {
      text-decoration: underline;
    }
    
    code {
      background-color: #2d2d2d;
      color: #bb86fc;
      padding: 2px 6px;
      border-radius: 3px;
      font-family: 'Courier New', monospace;
      font-size: 0.9em;
    }
    
    pre {
      background-color: #2d2d2d;
      color: #e0e0e0;
      padding: 16px;
      border-radius: 8px;
      overflow-x: auto;
      margin: 16px 0;
    }
    
    pre code {
      background-color: transparent;
      color: inherit;
      padding: 0;
    }
    
    blockquote {
      border-left: 4px solid #bb86fc;
      padding-left: 16px;
      margin: 16px 0;
      color: #b0b0b0;
      font-style: italic;
    }
    
    ul, ol {
      margin: 16px 0;
      padding-left: 32px;
    }
    
    li {
      margin: 8px 0;
    }
    
    table {
      border-collapse: collapse;
      width: 100%;
      margin: 16px 0;
    }
    
    table th, table td {
      border: 1px solid #3d3d3d;
      padding: 12px;
      text-align: left;
    }
    
    table th {
      background-color: #2d2d2d;
      color: #bb86fc;
      font-weight: 600;
    }
    
    table tr:nth-child(even) {
      background-color: #262626;
    }`;
    } else {
      return `    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      background-color: #ffffff;
      color: #333333;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
      line-height: 1.6;
    }
    
    .container {
      max-width: 900px;
      margin: 0 auto;
      padding: 40px 20px;
    }
    
    h1, h2, h3, h4, h5, h6 {
      margin: 24px 0 16px 0;
      color: #2c5aa0;
      font-weight: 600;
    }
    
    h1 { font-size: 2.5em; }
    h2 { font-size: 2em; }
    h3 { font-size: 1.75em; }
    h4 { font-size: 1.5em; }
    h5 { font-size: 1.25em; }
    h6 { font-size: 1em; }
    
    p {
      margin: 16px 0;
      color: #333333;
    }
    
    a {
      color: #2c5aa0;
      text-decoration: none;
    }
    
    a:hover {
      text-decoration: underline;
    }
    
    code {
      background-color: #f5f5f5;
      color: #d73a49;
      padding: 2px 6px;
      border-radius: 3px;
      font-family: 'Courier New', monospace;
      font-size: 0.9em;
    }
    
    pre {
      background-color: #f5f5f5;
      color: #333333;
      padding: 16px;
      border-radius: 8px;
      overflow-x: auto;
      margin: 16px 0;
      border: 1px solid #e0e0e0;
    }
    
    pre code {
      background-color: transparent;
      color: inherit;
      padding: 0;
    }
    
    blockquote {
      border-left: 4px solid #2c5aa0;
      padding-left: 16px;
      margin: 16px 0;
      color: #666666;
      font-style: italic;
    }
    
    ul, ol {
      margin: 16px 0;
      padding-left: 32px;
    }
    
    li {
      margin: 8px 0;
    }
    
    table {
      border-collapse: collapse;
      width: 100%;
      margin: 16px 0;
    }
    
    table th, table td {
      border: 1px solid #e0e0e0;
      padding: 12px;
      text-align: left;
    }
    
    table th {
      background-color: #f5f5f5;
      color: #2c5aa0;
      font-weight: 600;
    }
    
    table tr:nth-child(even) {
      background-color: #fafafa;
    }`;
    }
  }
}
