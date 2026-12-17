#!/usr/bin/env node
/**
 * Super Site Master — Gerador Zero-Dependency de Pacote de Favicons & App Icons
 * Gera: favicon.svg, favicon.ico, favicon-32x32.png, apple-touch-icon.png (180x180),
 *       icon-192.png, icon-512.png e site.webmanifest usando apenas Node.js nativo.
 *
 * Uso:
 *   node generate-favicons.mjs --out ./public --name "Tátil" --short "Tátil" --bg "#0F2430" --fg "#F4F6F9" --accent "#C88A3B"
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import zlib from 'node:zlib';

function parseArgs(argv) {
  const args = {
    out: './public',
    name: 'Brand',
    short: 'Brand',
    bg: '#0E2430',
    fg: '#F4F6F9',
    accent: '#C88A3B',
  };
  for (let i = 2; i < argv.length; i += 2) {
    const key = argv[i]?.replace(/^--/, '');
    const val = argv[i + 1];
    if (key && val !== undefined && key in args) {
      args[key] = val;
    }
  }
  return args;
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '').trim();
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = Number.parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

// Tabela CRC32 para chunks PNG válidos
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
    raw[rowStart] = 0; // filtro None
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

// Rasteriza o emblema arquitetônico de 4 lâminas verticais com cantos arredondados e super-amostragem 4x
function renderBrandPng(size, bgHex, fgHex, accentHex) {
  const bg = hexToRgb(bgHex);
  const fg = hexToRgb(fgHex);
  const acc = hexToRgb(accentHex);
  const rgba = Buffer.alloc(size * size * 4);

  const bars = [
    { x0: 0.21, x1: 0.295, y0: 0.27, y1: 0.73, color: fg },
    { x0: 0.37, x1: 0.455, y0: 0.16, y1: 0.84, color: fg },
    { x0: 0.53, x1: 0.615, y0: 0.33, y1: 0.67, color: acc },
    { x0: 0.69, x1: 0.775, y0: 0.22, y1: 0.78, color: fg },
  ];

  const cornerR = 0.16;

  function inRoundedSquare(u, v) {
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

  const ss = 4; // 4x4 supersampling para bordas perfeitamente lisas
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
        rgba[idx + 3] = Math.round(aAcc * invTotal);
      }
    }
  }

  return encodePng(size, size, rgba);
}

// Empacota PNG 32x32 dentro de um contêiner ICO padrão moderno (Windows/Chrome/Safari)
function wrapPngAsIco(png32) {
  const header = Buffer.alloc(22);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type = 1 (ICO)
  header.writeUInt16LE(1, 4); // count = 1
  header[6] = 32; // width
  header[7] = 32; // height
  header[8] = 0; // palette
  header[9] = 0; // reserved
  header.writeUInt16LE(1, 10); // color planes
  header.writeUInt16LE(32, 12); // bpp
  header.writeUInt32LE(png32.length, 14); // image size
  header.writeUInt32LE(22, 18); // offset
  return Buffer.concat([header, png32]);
}

function buildFaviconSvg(bg, fg, accent) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" rx="11" fill="${bg}"/>
  <rect x="13.5" y="17.5" width="5.4" height="29" rx="2.7" fill="${fg}"/>
  <rect x="23.8" y="10.2" width="5.4" height="43.6" rx="2.7" fill="${fg}"/>
  <rect x="34.1" y="21.2" width="5.4" height="21.6" rx="2.7" fill="${accent}"/>
  <rect x="44.4" y="14.1" width="5.4" height="35.8" rx="2.7" fill="${fg}"/>
</svg>
`;
}

async function main() {
  const args = parseArgs(process.argv);
  const outDir = path.resolve(args.out);
  await fs.mkdir(outDir, { recursive: true });

  const png32 = renderBrandPng(32, args.bg, args.fg, args.accent);
  const png180 = renderBrandPng(180, args.bg, args.fg, args.accent);
  const png192 = renderBrandPng(192, args.bg, args.fg, args.accent);
  const png512 = renderBrandPng(512, args.bg, args.fg, args.accent);
  const ico = wrapPngAsIco(png32);
  const svg = buildFaviconSvg(args.bg, args.fg, args.accent);

  const manifest = {
    name: args.name,
    short_name: args.short,
    start_url: '/',
    display: 'standalone',
    background_color: args.bg,
    theme_color: args.bg,
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
    ],
  };

  await Promise.all([
    fs.writeFile(path.join(outDir, 'favicon.svg'), svg, 'utf8'),
    fs.writeFile(path.join(outDir, 'favicon-32x32.png'), png32),
    fs.writeFile(path.join(outDir, 'favicon.ico'), ico),
    fs.writeFile(path.join(outDir, 'apple-touch-icon.png'), png180),
    fs.writeFile(path.join(outDir, 'icon-192.png'), png192),
    fs.writeFile(path.join(outDir, 'icon-512.png'), png512),
    fs.writeFile(path.join(outDir, 'site.webmanifest'), JSON.stringify(manifest, null, 2) + '\n', 'utf8'),
  ]);

  console.log(`Favicons e ícones gerados com sucesso em ${outDir}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
