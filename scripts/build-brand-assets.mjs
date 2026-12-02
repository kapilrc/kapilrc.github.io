import { spawn } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const DEFAULT_CHROME_PATHS = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};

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

function readPngDimensions(filePath) {
  const buf = readFileSync(filePath);
  const pngSig = '89504e470d0a1a0a';
  if (buf.length < 24 || buf.subarray(0, 8).toString('hex') !== pngSig) {
    throw new Error(`Invalid PNG file: ${filePath}`);
  }
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20),
    bytes: buf.length,
  };
}

function buildDesktopMockupHtml() {
  // LinkedIn desktop profile card is 782px wide; 1584x396 banner renders at 782x195.5px.
  // Safe zone x >= 490px maps to 490 * (782 / 1584) = 241.9px from left edge.
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>LinkedIn Desktop Safe-Zone Proof</title>
    <style>
      @font-face {
        font-family: 'Space Grotesk Variable';
        font-style: normal;
        font-display: block;
        font-weight: 300 700;
        src: url('/node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2')
          format('woff2-variations');
      }
      @font-face {
        font-family: 'Inter Variable';
        font-style: normal;
        font-display: block;
        font-weight: 100 900;
        src: url('/node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2')
          format('woff2-variations');
      }
      @font-face {
        font-family: 'JetBrains Mono Variable';
        font-style: normal;
        font-display: block;
        font-weight: 100 800;
        src: url('/node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2')
          format('woff2-variations');
      }
      * { box-sizing: border-box; margin: 0; padding: 0; }
      html, body {
        width: 1120px;
        height: 580px;
        overflow: hidden;
        background: #f4f2ee;
        font-family: 'Inter Variable', -apple-system, BlinkMacSystemFont, sans-serif;
        color: #191919;
        -webkit-font-smoothing: antialiased;
      }
      .stage {
        width: 1120px;
        height: 580px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 14px;
        padding: 24px;
      }
      .proof-bar {
        width: 782px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-family: 'JetBrains Mono Variable', monospace;
        font-size: 11.5px;
        color: #334155;
      }
      .proof-pill {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        padding: 4px 10px;
        border-radius: 999px;
        background: #e2e8f0;
        color: #0f172a;
        font-weight: 600;
      }
      .proof-dot {
        width: 7px;
        height: 7px;
        border-radius: 999px;
        background: #15803d;
      }
      .li-card {
        width: 782px;
        background: #ffffff;
        border-radius: 10px;
        border: 1px solid #d6d3cd;
        box-shadow: 0 4px 20px rgba(15, 23, 42, 0.08);
        overflow: hidden;
        position: relative;
      }
      .banner-wrap {
        position: relative;
        width: 782px;
        height: 196px;
        overflow: hidden;
        background: #0b1220;
      }
      .banner-img {
        width: 782px;
        height: 196px;
        display: block;
        object-fit: cover;
      }
      /* Safe-zone reference guide at x = 490px in 1584px banner space => 241.9px */
      .safe-guide {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 242px;
        border-left: 1.5px dashed rgba(48, 201, 232, 0.85);
        pointer-events: none;
      }
      .safe-label {
        position: absolute;
        top: 6px;
        left: 248px;
        padding: 2px 6px;
        border-radius: 3px;
        background: rgba(11, 18, 32, 0.88);
        border: 1px solid rgba(48, 201, 232, 0.6);
        font-family: 'JetBrains Mono Variable', monospace;
        font-size: 9px;
        font-weight: 600;
        color: #30c9e8;
        letter-spacing: 0.06em;
      }
      .profile-body {
        position: relative;
        padding: 66px 24px 24px;
      }
      /* LinkedIn desktop circular avatar: 152px diameter, 4px white ring, overlaps bottom-left by 104px */
      .avatar {
        position: absolute;
        top: -104px;
        left: 24px;
        width: 152px;
        height: 152px;
        border-radius: 999px;
        border: 4px solid #ffffff;
        background: #0b1220;
        overflow: hidden;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.16);
      }
      .avatar img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .li-name {
        font-size: 24px;
        font-weight: 700;
        color: #191919;
        line-height: 1.25;
      }
      .li-headline {
        margin-top: 4px;
        font-size: 15px;
        color: #191919;
        line-height: 1.4;
      }
      .li-meta {
        margin-top: 8px;
        font-size: 13.5px;
        color: #666666;
      }
      .li-link {
        color: #0a66c2;
        font-weight: 600;
      }
      .li-actions {
        margin-top: 14px;
        display: flex;
        gap: 10px;
      }
      .btn-primary {
        padding: 7px 18px;
        border-radius: 999px;
        background: #0a66c2;
        color: #ffffff;
        font-size: 14px;
        font-weight: 600;
      }
      .btn-outline {
        padding: 7px 16px;
        border-radius: 999px;
        border: 1.5px solid #0a66c2;
        color: #0a66c2;
        font-size: 14px;
        font-weight: 600;
      }
      .proof-caption {
        width: 782px;
        display: flex;
        justify-content: space-between;
        font-family: 'JetBrains Mono Variable', monospace;
        font-size: 11px;
        color: #475569;
      }
    </style>
  </head>
  <body>
    <div class="stage">
      <div class="proof-bar">
        <span>LINKEDIN DESKTOP PROFILE PROOF · 782px CARD (1584x396 BANNER)</span>
        <span class="proof-pill"><span class="proof-dot"></span>ZERO AVATAR OVERLAP</span>
      </div>

      <article class="li-card">
        <div class="banner-wrap">
          <img class="banner-img" src="/docs/brand/linkedin-banner@2x.png" alt="LinkedIn Banner" />
          <div class="safe-guide"></div>
          <div class="safe-label">SAFE ZONE x &gt;= 490px</div>
        </div>

        <div class="profile-body">
          <div class="avatar">
            <img src="/client/public/kapil-avatar.png" alt="Kapil Choudhari" />
          </div>
          <h1 class="li-name">Kapil Choudhari</h1>
          <p class="li-headline">
            Principal Technical Architect | Web Platforms, Micro Frontends, Full-Stack Systems &amp; Spec-Driven Agentic AI
          </p>
          <p class="li-meta">
            Pune, Maharashtra, India · <span class="li-link">kapilrc.github.io</span>
          </p>
          <div class="li-actions">
            <span class="btn-primary">Open to</span>
            <span class="btn-outline">Add profile section</span>
          </div>
        </div>
      </article>

      <div class="proof-caption">
        <span>AVATAR FOOTPRINT: x 48..356px (LEFT TOPOLOGY ZONE)</span>
        <span>COPY &amp; CTA FOOTPRINT: x 536..1524px · y 44..352px</span>
      </div>
    </div>
  </body>
</html>`;
}

function buildMobileMockupHtml() {
  // LinkedIn mobile profile viewport: 390px wide; 1584x396 banner renders at 390x97.5px.
  // Mobile avatar: 108px diameter (with 4px white ring) at left: 16px, overlapping bottom-left by 64px.
  // Safe zone x >= 490px maps to 490 * (390 / 1584) = 120.6px from left edge.
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>LinkedIn Mobile Safe-Zone Proof</title>
    <style>
      @font-face {
        font-family: 'Space Grotesk Variable';
        font-style: normal;
        font-display: block;
        font-weight: 300 700;
        src: url('/node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2')
          format('woff2-variations');
      }
      @font-face {
        font-family: 'Inter Variable';
        font-style: normal;
        font-display: block;
        font-weight: 100 900;
        src: url('/node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2')
          format('woff2-variations');
      }
      @font-face {
        font-family: 'JetBrains Mono Variable';
        font-style: normal;
        font-display: block;
        font-weight: 100 800;
        src: url('/node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2')
          format('woff2-variations');
      }
      * { box-sizing: border-box; margin: 0; padding: 0; }
      html, body {
        width: 520px;
        height: 760px;
        overflow: hidden;
        background: #f4f2ee;
        font-family: 'Inter Variable', -apple-system, BlinkMacSystemFont, sans-serif;
        color: #191919;
        -webkit-font-smoothing: antialiased;
      }
      .stage {
        width: 520px;
        height: 760px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 14px;
        padding: 20px;
      }
      .proof-header {
        width: 414px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-family: 'JetBrains Mono Variable', monospace;
        font-size: 11px;
        color: #334155;
      }
      .proof-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 3px 9px;
        border-radius: 999px;
        background: #e2e8f0;
        color: #0f172a;
        font-weight: 600;
      }
      .proof-dot {
        width: 7px;
        height: 7px;
        border-radius: 999px;
        background: #15803d;
      }
      .phone {
        width: 414px;
        padding: 12px;
        border-radius: 38px;
        background: #0f172a;
        box-shadow: 0 18px 42px rgba(15, 23, 42, 0.25);
      }
      .screen {
        width: 390px;
        background: #ffffff;
        border-radius: 28px;
        overflow: hidden;
      }
      .status-bar {
        height: 36px;
        padding: 0 22px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 12px;
        font-weight: 600;
        background: #ffffff;
        color: #0f172a;
      }
      .search-bar {
        height: 44px;
        padding: 0 14px 8px;
        display: flex;
        align-items: center;
        gap: 10px;
        border-bottom: 1px solid #e5e7eb;
        background: #ffffff;
      }
      .search-pill {
        flex: 1;
        height: 30px;
        padding: 0 12px;
        border-radius: 6px;
        background: #eef3f8;
        display: flex;
        align-items: center;
        font-size: 13px;
        color: #475569;
      }
      .banner-wrap {
        position: relative;
        width: 390px;
        height: 98px;
        background: #0b1220;
        overflow: hidden;
      }
      .banner-img {
        width: 390px;
        height: 98px;
        display: block;
        object-fit: cover;
      }
      /* Safe-zone line at x = 490px in 1584px space => 120.6px */
      .safe-guide {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 121px;
        border-left: 1.5px dashed rgba(48, 201, 232, 0.9);
        pointer-events: none;
      }
      .profile-body {
        position: relative;
        padding: 54px 16px 24px;
      }
      /* Mobile LinkedIn circular avatar: 108px outer (with 4px white ring) at left: 12px => reaches x=120px (487px in banner space) */
      .avatar {
        position: absolute;
        top: -64px;
        left: 12px;
        width: 108px;
        height: 108px;
        border-radius: 999px;
        border: 4px solid #ffffff;
        background: #0b1220;
        overflow: hidden;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.16);
      }
      .avatar img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .li-name {
        font-size: 21px;
        font-weight: 700;
        color: #191919;
      }
      .li-headline {
        margin-top: 4px;
        font-size: 13.5px;
        color: #191919;
        line-height: 1.42;
      }
      .li-meta {
        margin-top: 8px;
        font-size: 12.5px;
        color: #666666;
      }
      .li-link {
        color: #0a66c2;
        font-weight: 600;
      }
      .li-actions {
        margin-top: 14px;
        display: flex;
        gap: 8px;
      }
      .btn-primary {
        flex: 1;
        text-align: center;
        padding: 8px 12px;
        border-radius: 999px;
        background: #0a66c2;
        color: #ffffff;
        font-size: 13.5px;
        font-weight: 600;
      }
      .btn-outline {
        flex: 1;
        text-align: center;
        padding: 8px 12px;
        border-radius: 999px;
        border: 1.5px solid #0a66c2;
        color: #0a66c2;
        font-size: 13.5px;
        font-weight: 600;
      }
      .zoom-box {
        margin-top: 16px;
        padding: 12px;
        border-radius: 10px;
        border: 1px solid #e2e8f0;
        background: #f8fafc;
        font-family: 'JetBrains Mono Variable', monospace;
        font-size: 10.5px;
        line-height: 1.55;
        color: #334155;
      }
      .zoom-title {
        font-weight: 700;
        color: #0f172a;
        margin-bottom: 4px;
      }
      .proof-footer {
        width: 414px;
        text-align: center;
        font-family: 'JetBrains Mono Variable', monospace;
        font-size: 10.5px;
        color: #475569;
      }
    </style>
  </head>
  <body>
    <div class="stage">
      <div class="proof-header">
        <span>MOBILE PROOF · 390px VIEWPORT</span>
        <span class="proof-pill"><span class="proof-dot"></span>ZERO CLIPPING</span>
      </div>

      <div class="phone">
        <div class="screen">
          <div class="status-bar">
            <span>9:41</span>
            <span>5G · 100%</span>
          </div>
          <div class="search-bar">
            <span style="font-size:16px;color:#475569;">&lt;</span>
            <div class="search-pill">Kapil Choudhari</div>
          </div>

          <div class="banner-wrap">
            <img class="banner-img" src="/docs/brand/linkedin-banner@2x.png" alt="LinkedIn Mobile Banner" />
            <div class="safe-guide"></div>
          </div>

          <div class="profile-body">
            <div class="avatar">
              <img src="/client/public/kapil-avatar.png" alt="Kapil Choudhari" />
            </div>
            <h1 class="li-name">Kapil Choudhari</h1>
            <p class="li-headline">
              Principal Technical Architect | Web Platforms, Micro Frontends, Full-Stack Systems &amp; Agentic AI
            </p>
            <p class="li-meta">
              Pune, Maharashtra, India · <span class="li-link">kapilrc.github.io</span>
            </p>
            <div class="li-actions">
              <span class="btn-primary">Open to</span>
              <span class="btn-outline">Add section</span>
            </div>

            <div class="zoom-box">
              <div class="zoom-title">SAFE-ZONE TELEMETRY (390px MOBILE)</div>
              <div>Avatar right edge: 120px (487px banner)</div>
              <div>Safe-zone dashed line: 121px (490px banner)</div>
              <div>Copy start: 132px (536px banner)</div>
              <div>Result: 100% headline, pills &amp; URL clear</div>
            </div>
          </div>
        </div>
      </div>

      <div class="proof-footer">
        1584x396 BANNER SCALED TO 390x98px · ALL COPY STRICTLY IN RIGHT SAFE ZONE
      </div>
    </div>
  </body>
</html>`;
}

function startStaticServer() {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const reqUrl = new URL(req.url ?? '/', 'http://127.0.0.1');
      const pathname = decodeURIComponent(reqUrl.pathname);

      if (pathname === '/__brand_mockup__/desktop.html') {
        const html = buildDesktopMockupHtml();
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(html);
        return;
      }

      if (pathname === '/__brand_mockup__/mobile.html') {
        const html = buildMobileMockupHtml();
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(html);
        return;
      }

      const resolved = path.resolve(rootDir, `.${pathname}`);
      if (!resolved.startsWith(rootDir)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }

      if (!existsSync(resolved) || statSync(resolved).isDirectory()) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }

      const ext = path.extname(resolved).toLowerCase();
      res.writeHead(200, {
        'Content-Type': MIME_TYPES[ext] ?? 'application/octet-stream',
        'Cache-Control': 'no-store',
      });
      res.end(readFileSync(resolved));
    });

    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      if (!address || typeof address === 'string') {
        reject(new Error('Failed to bind local preview server'));
        return;
      }
      resolve({ server, baseUrl: `http://127.0.0.1:${address.port}` });
    });
  });
}

function launchChromeWithCdp(chromePath) {
  return new Promise((resolve, reject) => {
    const proc = spawn(
      chromePath,
      [
        '--headless=new',
        '--remote-debugging-port=0',
        '--disable-gpu',
        '--no-first-run',
        '--no-default-browser-check',
        '--disable-extensions',
        '--hide-scrollbars',
        '--mute-audio',
        'about:blank',
      ],
      { stdio: ['ignore', 'pipe', 'pipe'] },
    );

    let stderrBuf = '';
    let settled = false;

    const timeout = setTimeout(() => {
      if (!settled) {
        settled = true;
        proc.kill('SIGKILL');
        reject(new Error(`Timed out waiting for Chrome DevTools endpoint.\n${stderrBuf}`));
      }
    }, 15000);

    proc.stderr.on('data', (chunk) => {
      stderrBuf += chunk.toString('utf8');
      const match = stderrBuf.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (match && !settled) {
        settled = true;
        clearTimeout(timeout);
        resolve({ proc, wsUrl: match[1] });
      }
    });

    proc.on('exit', (code) => {
      if (!settled) {
        settled = true;
        clearTimeout(timeout);
        reject(new Error(`Chrome exited prematurely with code ${code}.\n${stderrBuf}`));
      }
    });
  });
}

class CdpClient {
  constructor(ws) {
    this.ws = ws;
    this.nextId = 1;
    this.pending = new Map();
    this.eventWaiters = [];

    ws.addEventListener('message', (event) => {
      const msg = JSON.parse(String(event.data));
      if (typeof msg.id === 'number') {
        const entry = this.pending.get(msg.id);
        if (entry) {
          this.pending.delete(msg.id);
          if (msg.error) {
            entry.reject(new Error(`CDP error (${msg.error.code}): ${msg.error.message}`));
          } else {
            entry.resolve(msg.result);
          }
        }
      } else if (msg.method) {
        this.eventWaiters = this.eventWaiters.filter((waiter) => {
          if (
            waiter.method === msg.method &&
            (!waiter.sessionId || waiter.sessionId === msg.sessionId)
          ) {
            waiter.resolve(msg.params);
            return false;
          }
          return true;
        });
      }
    });
  }

  static async connect(wsUrl) {
    const ws = new WebSocket(wsUrl);
    await new Promise((resolve, reject) => {
      ws.addEventListener('open', resolve, { once: true });
      ws.addEventListener('error', reject, { once: true });
    });
    return new CdpClient(ws);
  }

  send(method, params = {}, sessionId = undefined) {
    const id = this.nextId++;
    const payload = sessionId ? { id, method, params, sessionId } : { id, method, params };
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify(payload));
    });
  }

  waitForEvent(method, sessionId, timeoutMs = 15000) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        reject(new Error(`Timed out waiting for CDP event ${method}`));
      }, timeoutMs);
      this.eventWaiters.push({
        method,
        sessionId,
        resolve: (params) => {
          clearTimeout(timer);
          resolve(params);
        },
      });
    });
  }

  close() {
    this.ws.close();
  }
}

async function renderTarget(cdp, { url, outputPath, width, height, deviceScaleFactor = 1 }) {
  const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await cdp.send('Target.attachToTarget', {
    targetId,
    flatten: true,
  });

  try {
    await cdp.send('Page.enable', {}, sessionId);
    await cdp.send(
      'Emulation.setDeviceMetricsOverride',
      {
        width,
        height,
        deviceScaleFactor,
        mobile: false,
      },
      sessionId,
    );

    const loadEvent = cdp.waitForEvent('Page.loadEventFired', sessionId);
    await cdp.send('Page.navigate', { url }, sessionId);
    await loadEvent;

    // Wait for self-hosted web fonts and image decoding before capture
    const evalResult = await cdp.send(
      'Runtime.evaluate',
      {
        awaitPromise: true,
        returnByValue: true,
        expression: `(async () => {
          await document.fonts.ready;
          const imgs = Array.from(document.images);
          await Promise.all(imgs.map((img) => img.decode ? img.decode().catch(() => {}) : Promise.resolve()));
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
          const loadedFonts = Array.from(document.fonts)
            .filter((f) => f.status === 'loaded')
            .map((f) => f.family.replace(/['"]/g, ''));
          return { loadedFonts: Array.from(new Set(loadedFonts)) };
        })()`,
      },
      sessionId,
    );

    const loadedFonts = evalResult?.result?.value?.loadedFonts ?? [];
    if (loadedFonts.length === 0) {
      throw new Error(`No self-hosted fonts loaded for ${url}`);
    }

    const { data } = await cdp.send(
      'Page.captureScreenshot',
      {
        format: 'png',
        clip: { x: 0, y: 0, width, height, scale: 1 },
        captureBeyondViewport: true,
      },
      sessionId,
    );

    mkdirSync(path.dirname(outputPath), { recursive: true });
    writeFileSync(outputPath, Buffer.from(data, 'base64'));

    const expectedWidth = Math.round(width * deviceScaleFactor);
    const expectedHeight = Math.round(height * deviceScaleFactor);
    const actual = readPngDimensions(outputPath);

    if (actual.width !== expectedWidth || actual.height !== expectedHeight) {
      throw new Error(
        `Dimension mismatch for ${outputPath}: expected ${expectedWidth}x${expectedHeight}, got ${actual.width}x${actual.height}`,
      );
    }

    const sizeKb = (actual.bytes / 1024).toFixed(1);
    console.log(
      `Built ${path.relative(rootDir, outputPath)} (${actual.width}x${actual.height}, ${sizeKb} kB, fonts: ${loadedFonts.join(', ')})`,
    );
  } finally {
    await cdp.send('Target.closeTarget', { targetId });
  }
}

async function buildBrandAssets() {
  const bannerHtml = path.join(rootDir, 'docs', 'brand', 'linkedin-banner.html');
  const ogHtml = path.join(rootDir, 'docs', 'brand', 'og-image.html');

  for (const required of [bannerHtml, ogHtml]) {
    if (!existsSync(required)) {
      throw new Error(`Required brand HTML source not found: ${required}`);
    }
  }

  const chromePath = resolveChromeBinary();
  const { server, baseUrl } = await startStaticServer();
  const { proc, wsUrl } = await launchChromeWithCdp(chromePath);
  const cdp = await CdpClient.connect(wsUrl);

  try {
    // 1. LinkedIn Banner (1x: 1584x396)
    await renderTarget(cdp, {
      url: `${baseUrl}/docs/brand/linkedin-banner.html`,
      outputPath: path.join(rootDir, 'docs', 'brand', 'linkedin-banner.png'),
      width: 1584,
      height: 396,
      deviceScaleFactor: 1,
    });

    // 2. LinkedIn Banner Retina (2x: 3168x792)
    await renderTarget(cdp, {
      url: `${baseUrl}/docs/brand/linkedin-banner.html`,
      outputPath: path.join(rootDir, 'docs', 'brand', 'linkedin-banner@2x.png'),
      width: 1584,
      height: 396,
      deviceScaleFactor: 2,
    });

    // 3. Portfolio Open Graph Social Card (1200x630 -> client/public/og-image.png)
    await renderTarget(cdp, {
      url: `${baseUrl}/docs/brand/og-image.html`,
      outputPath: path.join(rootDir, 'client', 'public', 'og-image.png'),
      width: 1200,
      height: 630,
      deviceScaleFactor: 1,
    });

    // 4. LinkedIn Desktop Safe-Zone Proof Mockup
    await renderTarget(cdp, {
      url: `${baseUrl}/__brand_mockup__/desktop.html`,
      outputPath: path.join(
        rootDir,
        'docs',
        'revamp',
        'screenshots',
        'brand',
        'linkedin-desktop-mockup.png',
      ),
      width: 1120,
      height: 580,
      deviceScaleFactor: 1,
    });

    // 5. LinkedIn Mobile Safe-Zone Proof Mockup
    await renderTarget(cdp, {
      url: `${baseUrl}/__brand_mockup__/mobile.html`,
      outputPath: path.join(
        rootDir,
        'docs',
        'revamp',
        'screenshots',
        'brand',
        'linkedin-mobile-mockup.png',
      ),
      width: 520,
      height: 760,
      deviceScaleFactor: 1,
    });
  } finally {
    cdp.close();
    proc.kill('SIGTERM');
    await new Promise((resolve) => server.close(resolve));
  }
}

buildBrandAssets().catch((error) => {
  console.error(
    'Failed to build brand assets:',
    error instanceof Error ? error.message : error,
  );
  process.exit(1);
});
