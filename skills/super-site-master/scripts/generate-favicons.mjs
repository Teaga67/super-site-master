#!/usr/bin/env node
/**
 * Super Site Master — Zero-Dependency Favicon & PWA App Icon Pack Generator
 *
 * Generates:
 *   - favicon.svg           (with @media (prefers-color-scheme: dark) support)
 *   - favicon.ico           (32x32 ICO container)
 *   - favicon-32x32.png     (32x32 transparent rounded badge)
 *   - apple-touch-icon.png  (180x180 opaque full-bleed for iOS — no black corners)
 *   - icon-192.png          (192x192 purpose: "any")
 *   - icon-512.png          (512x512 purpose: "any")
 *   - icon-512-maskable.png (512x512 opaque full-bleed with 80% safe-zone padding)
 *   - site.webmanifest      (complete W3C Web App Manifest with id, lang, description)
 *
 * Note: Uses a clean 4-bar geometric emblem as a production-ready default.
 * Replace the generated icons with your brand's custom artwork when available.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import zlib from 'node:zlib';

const HEX_RE = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
const ALLOWED_FLAGS = new Set([
  'out',
  'name',
  'short',
  'description',
  'lang',
  'bg',
  'fg',
  'accent',
  'bg-dark',
  'fg-dark',
]);

const HELP_TEXT = `Usage:
  node generate-favicons.mjs [options]

Options:
  --out <dir>            Output directory (default: ./public)
  --name <string>        Full app/site name (default: Brand)
  --short <string>       Short name for PWA homescreen (default: Brand)
  --description <text>   Manifest description (default: "<name> web application")
  --lang <bcp47>         Manifest language tag (default: en)
  --bg <#hex>            Primary background hex color (default: #0D1E26)
  --fg <#hex>            Primary foreground hex color (default: #F4F6F9)
  --accent <#hex>        Accent bar hex color (default: #DAA65E)
  --bg-dark <#hex>       Dark-mode SVG background hex (default: #F4F6F9)
  --fg-dark <#hex>       Dark-mode SVG foreground hex (default: #0D1E26)
  -h, --help             Show this help message and exit
`;

function parseArgs(argv) {
  const args = {
    out: './public',
    name: 'Brand',
    short: 'Brand',
    description: '',
    lang: 'en',
    bg: '#0D1E26',
    fg: '#F4F6F9',
    accent: '#DAA65E',
    'bg-dark': '#F4F6F9',
    'fg-dark': '#0D1E26',
  };

  const seen = new Set();
  for (let i = 2; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === '-h' || token === '--help') {
      return { help: true };
    }
    if (!token.startsWith('--')) {
      throw new Error(`Unexpected positional argument: "${token}". Use --help for usage.`);
    }
    const key = token.slice(2);
    if (!ALLOWED_FLAGS.has(key)) {
      throw new Error(`Unknown option: "--${key}". Use --help to see supported options.`);
    }
    if (seen.has(key)) {
      throw new Error(`Duplicate option: "--${key}".`);
    }
    seen.add(key);
    const val = argv[i + 1];
    if (val === undefined || val.startsWith('--')) {
      throw new Error(`Option "--${key}" requires a value.`);
    }
    args[key] = val;
    i += 1;
  }

  for (const [textKey, maxLen] of [['out', 260], ['name', 120], ['short', 40], ['lang', 20]]) {
    if (!args[textKey] || !args[textKey].trim()) {
      throw new Error(`Option "--${textKey}" must be a non-empty string.`);
    }
    args[textKey] = args[textKey].trim();
    if (args[textKey].length > maxLen) {
      throw new Error(`Option "--${textKey}" exceeds maximum length (${maxLen}).`);
    }
  }

  for (const colorKey of ['bg', 'fg', 'accent', 'bg-dark', 'fg-dark']) {
    if (!HEX_RE.test(args[colorKey])) {
      throw new Error(
        `Invalid hex color for "--${colorKey}": "${args[colorKey]}". Expected #RGB or #RRGGBB.`,
      );
    }
  }

  if (!args.description.trim()) {
    args.description = `${args.name} web application`;
  } else {
    args.description = args.description.trim();
  }

  return { help: false, args };
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '').trim();
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = Number.parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

// CRC32 lookup table for valid PNG chunks
const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n += 1) {
  let c = n;
  for (let k = 0; k < 8; k += 1) {
    c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  CRC_TABLE[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const crcInput = Buffer.concat([typeBuf, data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([len, typeBuf, data, crc]);
}

function encodePng(width, height, rgba) {
  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y += 1) {
    const rowStart = y * (stride + 1);
    raw[rowStart] = 0;
    rgba.copy(raw, rowStart + 1, y * stride, (y + 1) * stride);
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idat),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

/**
 * Renders the 4-bar emblem with 4x4 supersampling.
 * - fullBleed: true  -> opaque square canvas (required for apple-touch-icon and maskable PWA icons)
 * - fullBleed: false -> rounded badge with transparent corners (for standard browser favicons)
 * - safeScale: scales the inner emblem (0.76 for maskable keeps art well inside the 80% safe circle)
 */
function renderBrandPng(size, bgHex, fgHex, accentHex, { fullBleed = false, safeScale = 1.0 } = {}) {
  const bg = hexToRgb(bgHex);
  const fg = hexToRgb(fgHex);
  const acc = hexToRgb(accentHex);
  const rgba = Buffer.alloc(size * size * 4);

  const scaleBar = (b) => ({
    x0: 0.5 + (b.x0 - 0.5) * safeScale,
    x1: 0.5 + (b.x1 - 0.5) * safeScale,
    y0: 0.5 + (b.y0 - 0.5) * safeScale,
    y1: 0.5 + (b.y1 - 0.5) * safeScale,
    color: b.color,
  });

  const bars = [
    { x0: 0.21, x1: 0.295, y0: 0.27, y1: 0.73, color: fg },
    { x0: 0.37, x1: 0.455, y0: 0.16, y1: 0.84, color: fg },
    { x0: 0.53, x1: 0.615, y0: 0.33, y1: 0.67, color: acc },
    { x0: 0.69, x1: 0.775, y0: 0.22, y1: 0.78, color: fg },
  ].map(scaleBar);

  const cornerR = 0.16;

  function inRoundedSquare(u, v) {
    if (fullBleed) return true;
    const dx = Math.max(Math.abs(u - 0.5) - (0.5 - cornerR), 0);
    const dy = Math.max(Math.abs(v - 0.5) - (0.5 - cornerR), 0);
    return dx * dx + dy * dy <= cornerR * cornerR;
  }

  function inCapsule(u, v, b) {
    const r = (b.x1 - b.x0) * 0.5;
    const cx = (b.x0 + b.x1) * 0.5;
    const cy = Math.max(b.y0 + r, Math.min(b.y1 - r, v));
    const dx = u - cx;
    const dy = v - cy;
    return dx * dx + dy * dy <= r * r;
  }

  const ss = 4;
  const invTotal = 1 / (ss * ss);

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      let rAcc = 0;
      let gAcc = 0;
      let bAcc = 0;
      let aAcc = 0;

      for (let sy = 0; sy < ss; sy += 1) {
        for (let sx = 0; sx < ss; sx += 1) {
          const u = (x + (sx + 0.5) / ss) / size;
          const v = (y + (sy + 0.5) / ss) / size;
          if (!inRoundedSquare(u, v)) continue;

          let col = bg;
          for (const bar of bars) {
            if (inCapsule(u, v, bar)) {
              col = bar.color;
              break;
            }
          }
          rAcc += col[0];
          gAcc += col[1];
          bAcc += col[2];
          aAcc += 255;
        }
      }

      const idx = (y * size + x) * 4;
      if (aAcc > 0) {
        const samples = aAcc / 255;
        rgba[idx] = Math.round(rAcc / samples);
        rgba[idx + 1] = Math.round(gAcc / samples);
        rgba[idx + 2] = Math.round(bAcc / samples);
        rgba[idx + 3] = fullBleed ? 255 : Math.round(aAcc * invTotal);
      }
    }
  }

  return encodePng(size, size, rgba);
}

function wrapPngAsIco(png32) {
  const header = Buffer.alloc(22);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  header[6] = 32;
  header[7] = 32;
  header[8] = 0;
  header[9] = 0;
  header.writeUInt16LE(1, 10);
  header.writeUInt16LE(32, 12);
  header.writeUInt32LE(png32.length, 14);
  header.writeUInt32LE(22, 18);
  return Buffer.concat([header, png32]);
}

function buildFaviconSvg(bg, fg, accent, bgDark, fgDark) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <style>
    .bg { fill: ${bg}; }
    .fg { fill: ${fg}; }
    .ac { fill: ${accent}; }
    @media (prefers-color-scheme: dark) {
      .bg { fill: ${bgDark}; }
      .fg { fill: ${fgDark}; }
    }
  </style>
  <rect class="bg" width="64" height="64" rx="11"/>
  <rect class="fg" x="13.5" y="17.5" width="5.4" height="29" rx="2.7"/>
  <rect class="fg" x="23.8" y="10.2" width="5.4" height="43.6" rx="2.7"/>
  <rect class="ac" x="34.1" y="21.2" width="5.4" height="21.6" rx="2.7"/>
  <rect class="fg" x="44.4" y="14.1" width="5.4" height="35.8" rx="2.7"/>
</svg>
`;
}

async function main() {
  const parsed = parseArgs(process.argv);
  if (parsed.help) {
    process.stdout.write(HELP_TEXT);
    return;
  }

  const { args } = parsed;
  const outDir = path.resolve(args.out);
  await fs.mkdir(outDir, { recursive: true });

  const png32 = renderBrandPng(32, args.bg, args.fg, args.accent, { fullBleed: false });
  const png180 = renderBrandPng(180, args.bg, args.fg, args.accent, { fullBleed: true, safeScale: 0.88 });
  const png192 = renderBrandPng(192, args.bg, args.fg, args.accent, { fullBleed: false });
  const png512 = renderBrandPng(512, args.bg, args.fg, args.accent, { fullBleed: false });
  const png512Maskable = renderBrandPng(512, args.bg, args.fg, args.accent, {
    fullBleed: true,
    safeScale: 0.74,
  });
  const ico = wrapPngAsIco(png32);
  const svg = buildFaviconSvg(args.bg, args.fg, args.accent, args['bg-dark'], args['fg-dark']);

  const manifest = {
    id: '/',
    name: args.name,
    short_name: args.short,
    description: args.description,
    lang: args.lang,
    start_url: '/',
    display: 'standalone',
    background_color: args.bg,
    theme_color: args.bg,
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };

  await Promise.all([
    fs.writeFile(path.join(outDir, 'favicon.svg'), svg, 'utf8'),
    fs.writeFile(path.join(outDir, 'favicon-32x32.png'), png32),
    fs.writeFile(path.join(outDir, 'favicon.ico'), ico),
    fs.writeFile(path.join(outDir, 'apple-touch-icon.png'), png180),
    fs.writeFile(path.join(outDir, 'icon-192.png'), png192),
    fs.writeFile(path.join(outDir, 'icon-512.png'), png512),
    fs.writeFile(path.join(outDir, 'icon-512-maskable.png'), png512Maskable),
    fs.writeFile(path.join(outDir, 'site.webmanifest'), JSON.stringify(manifest, null, 2) + '\n', 'utf8'),
  ]);

  console.log(`Generated 8 favicon/PWA assets in ${outDir}`);
}

main().catch((err) => {
  console.error(`Error: ${err.message}`);
  process.exit(1);
});
