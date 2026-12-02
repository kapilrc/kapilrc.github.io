import { execFile } from 'node:child_process';
import { existsSync, mkdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const inputHtml = path.join(rootDir, 'docs', 'resume', 'resume.html');
const outputPdf = path.join(
  rootDir,
  'client',
  'public',
  'Kapil_Choudhari_Principal_Architect_AI_Web.pdf',
);

const DEFAULT_CHROME_PATHS = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);

function resolveChromeBinary() {
  for (const candidate of DEFAULT_CHROME_PATHS) {
    if (existsSync(candidate)) {
      return candidate;
    }
  }
  throw new Error(
    `Google Chrome binary not found. Checked: ${DEFAULT_CHROME_PATHS.join(', ')}. Set CHROME_PATH to override.`,
  );
}

async function buildResume() {
  if (!existsSync(inputHtml)) {
    throw new Error(`Resume source HTML not found: ${inputHtml}`);
  }

  const chromePath = resolveChromeBinary();
  mkdirSync(path.dirname(outputPdf), { recursive: true });

  const fileUrl = pathToFileURL(inputHtml).href;
  const args = [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-extensions',
    '--allow-file-access-from-files',
    '--no-pdf-header-footer',
    `--print-to-pdf=${outputPdf}`,
    fileUrl,
  ];

  await execFileAsync(chromePath, args, {
    maxBuffer: 10 * 1024 * 1024,
  });

  if (!existsSync(outputPdf)) {
    throw new Error(`Expected output PDF was not created: ${outputPdf}`);
  }

  const { size } = statSync(outputPdf);
  if (size < 1024) {
    throw new Error(`Generated PDF is unexpectedly small (${size} bytes).`);
  }

  const sizeKb = (size / 1024).toFixed(1);
  console.log(
    `Built résumé PDF: ${path.relative(rootDir, outputPdf)} (${sizeKb} kB)`,
  );
}

buildResume().catch((error) => {
  console.error('Failed to build résumé PDF:', error instanceof Error ? error.message : error);
  process.exit(1);
});
