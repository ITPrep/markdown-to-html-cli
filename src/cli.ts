#!/usr/bin/env node

import { program } from 'commander';
import { MarkdownConverter } from './converter';
import * as fs from 'fs';
import * as path from 'path';
import chalk from 'chalk';

const converter = new MarkdownConverter();

// Vietnamese messages
const messages = {
  converting: 'Đang chuyển đổi...',
  success: '✓ Chuyển đổi thành công!',
  output: 'Kết quả: ',
  error: '✗ Lỗi: ',
  noFiles: 'Không tìm thấy file markdown',
  convertingFiles: 'Đang chuyển đổi %d file(s)...',
  allCompleted: '✓ Tất cả file đã chuyển đổi xong!',
};

program
  .name('md2html')
  .description('Công cụ chuyển đổi file Markdown sang HTML')
  .version('1.0.0');

program
  .command('convert <input>')
  .description('Chuyển đổi một file markdown sang HTML')
  .option('-o, --output <file>', 'File HTML đầu ra')
  .option('-t, --theme <theme>', 'Chủ đề: light hoặc dark', 'light')
  .action(async (input: string, options: any) => {
    try {
      const inputFile = path.resolve(input);
      const outputFile = options.output
        ? path.resolve(options.output)
        : path.join(path.dirname(inputFile), `${path.basename(inputFile, '.md')}.html`);

      console.log(chalk.blue(messages.converting));
      await converter.convertFile({
        inputFile,
        outputFile,
        theme: options.theme,
      });

      console.log(chalk.green(messages.success));
      console.log(chalk.gray(`${messages.output}${outputFile}`));
    } catch (error) {
      console.error(chalk.red(messages.error), (error as Error).message);
      process.exit(1);
    }
  });

program
  .command('batch <inputDir>')
  .description('Chuyển đổi tất cả file markdown trong một thư mục')
  .option('-o, --output <dir>', 'Thư mục đầu ra')
  .option('-t, --theme <theme>', 'Chủ đề: light hoặc dark', 'light')
  .action(async (inputDir: string, options: any) => {
    try {
      const dir = path.resolve(inputDir);
      const outputDir = options.output ? path.resolve(options.output) : dir;

      if (!fs.existsSync(dir)) {
        throw new Error(`Không tìm thấy thư mục: ${dir}`);
      }

      const files = fs.readdirSync(dir).filter((f: string) => f.endsWith('.md'));

      if (files.length === 0) {
        console.log(chalk.yellow(messages.noFiles));
        return;
      }

      console.log(chalk.blue(messages.convertingFiles.replace('%d', files.length.toString())));

      for (const file of files) {
        const inputFile = path.join(dir, file);
        const outputFile = path.join(outputDir, `${path.basename(file, '.md')}.html`);

        await converter.convertFile({
          inputFile,
          outputFile,
          theme: options.theme,
        });

        console.log(chalk.green(`✓ ${file}`));
      }

      console.log(chalk.green(messages.allCompleted));
    } catch (error) {
      console.error(chalk.red(messages.error), (error as Error).message);
      process.exit(1);
    }
  });

program.parse(process.argv);
