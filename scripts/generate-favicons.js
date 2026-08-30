import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

function createPNG(width, height) {
  // Simple uncompressed/deflate PNG generator in pure Node.js
  const bytesPerPixel = 4; // RGBA
  const rowSize = width * bytesPerPixel;
  const rawData = Buffer.alloc((rowSize + 1) * height);

  // Background color #071526
  const bgR = 7, bgG = 21, bgB = 38;
  const cyanR = 0, cyanG = 194, cyanB = 255;
  const tealR = 0, tealG = 230, tealB = 210;

  for (let y = 0; y < height; y++) {
    const rowOffset = y * (rowSize + 1);
    rawData[rowOffset] = 0; // Filter type 0 (None)

    for (let x = 0; x < width; x++) {
      const pxOffset = rowOffset + 1 + x * bytesPerPixel;
      
      const nx = x / width;
      const ny = y / height;

      // Draw rounded rectangle card background with geometric DF pattern
      const margin = 0.12;
      const inBox = nx >= margin && nx <= (1 - margin) && ny >= margin && ny <= (1 - margin);

      let r = bgR, g = bgG, b = bgB, a = 255;

      // Draw stylized DF geometric emblem
      // D arc
      const dx = (nx - 0.45) / 0.35;
      const dy = (ny - 0.5) / 0.35;
      const distFromCenter = Math.sqrt(dx * dx + dy * dy);
      const isDArc = nx >= 0.3 && nx <= 0.8 && distFromCenter >= 0.7 && distFromCenter <= 1.05;
      
      // Vertical stem
      const isStem = nx >= 0.28 && nx <= 0.38 && ny >= 0.22 && ny <= 0.78;

      // F Bars
      const isTopBar = nx >= 0.38 && nx <= 0.75 && ny >= 0.32 && ny <= 0.42;
      const isMidBar = nx >= 0.38 && nx <= 0.65 && ny >= 0.48 && ny <= 0.58;

      if (isDArc || isStem) {
        r = cyanR; g = cyanG; b = cyanB;
      } else if (isTopBar || isMidBar) {
        r = tealR; g = tealG; b = tealB;
      } else if (!inBox) {
        // Rounded corner transparency outside rounded rect
        const cx = Math.max(margin * 1.5, Math.min(1 - margin * 1.5, nx));
        const cy = Math.max(margin * 1.5, Math.min(1 - margin * 1.5, ny));
        const cornerDist = Math.sqrt((nx - cx) ** 2 + (ny - cy) ** 2);
        if (cornerDist > 0.08) {
          a = 0;
        }
      }

      rawData[pxOffset] = r;
      rawData[pxOffset + 1] = g;
      rawData[pxOffset + 2] = b;
      rawData[pxOffset + 3] = a;
    }
  }

  // PNG Signature
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  // IHDR chunk
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // Bit depth
  ihdr[9] = 6; // Color type: RGBA
  ihdr[10] = 0; // Compression
  ihdr[11] = 0; // Filter
  ihdr[12] = 0; // Interlace

  const ihdrChunk = createChunk('IHDR', ihdr);

  // IDAT chunk
  const compressedData = zlib.deflateSync(rawData);
  const idatChunk = createChunk('IDAT', compressedData);

  // IEND chunk
  const iendChunk = createChunk('IEND', Buffer.alloc(0));

  return Buffer.concat([signature, ihdrChunk, idatChunk, iendChunk]);
}

function createChunk(type, data) {
  const length = data.length;
  const chunk = Buffer.alloc(12 + length);
  chunk.writeUInt32BE(length, 0);
  chunk.write(type, 4, 4, 'ascii');
  data.copy(chunk, 8);

  const crc = crc32(chunk.subarray(4, 8 + length));
  chunk.writeUInt32BE(crc >>> 0, 8 + length);
  return chunk;
}

// CRC32 implementation for PNG
function crc32(buf) {
  let table = crc32.table;
  if (!table) {
    table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) {
        c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      }
      table[i] = c;
    }
    crc32.table = table;
  }

  let crc = 0xFFFFFFFF;
  for (let i = 0; i < buf.length; i++) {
    crc = table[(crc ^ buf[i]) & 0xFF] ^ (crc >>> 8);
  }
  return crc ^ 0xFFFFFFFF;
}

const publicDir = path.resolve('public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

// Generate PNG sizes
const sizes = [
  { name: 'favicon-16x16.png', size: 16 },
  { name: 'favicon-32x32.png', size: 32 },
  { name: 'apple-touch-icon.png', size: 180 },
  { name: 'android-chrome-192x192.png', size: 192 },
  { name: 'android-chrome-512x512.png', size: 512 },
];

for (const s of sizes) {
  const png = createPNG(s.size, s.size);
  fs.writeFileSync(path.join(publicDir, s.name), png);
  console.log(`Generated ${s.name}`);
}

// Write basic ICO from 32x32
const icoHeader = Buffer.alloc(6);
icoHeader.writeUInt16LE(0, 0); // Reserved
icoHeader.writeUInt16LE(1, 2); // Type: ICO
icoHeader.writeUInt16LE(1, 4); // 1 Image

const png32 = createPNG(32, 32);
const icoEntry = Buffer.alloc(16);
icoEntry[0] = 32; // Width
icoEntry[1] = 32; // Height
icoEntry[2] = 0;  // Colors
icoEntry[3] = 0;  // Reserved
icoEntry.writeUInt16LE(1, 4);  // Color planes
icoEntry.writeUInt16LE(32, 6); // Bits per pixel
icoEntry.writeUInt32LE(png32.length, 8); // Image size
icoEntry.writeUInt32LE(22, 12); // Offset: 6 + 16 = 22

fs.writeFileSync(path.join(publicDir, 'favicon.ico'), Buffer.concat([icoHeader, icoEntry, png32]));
console.log('Generated favicon.ico');
