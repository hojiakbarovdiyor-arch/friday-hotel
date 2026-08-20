import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { cache } from "react";
import type { SecondBannerImage } from "@/data/second-banner-types";

const SECOND_BANNER_DIRECTORY = path.join(process.cwd(), "public", "images", "gallery", "second banner");
const VALID_EXTENSIONS = new Set([".avif", ".gif", ".jpeg", ".jpg", ".png", ".webp"]);

function readJpegDimensions(buffer: Buffer) {
  if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8) return null;
  let offset = 2;

  while (offset + 8 < buffer.length) {
    if (buffer[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    while (buffer[offset] === 0xff) offset += 1;
    const marker = buffer[offset];
    offset += 1;
    if (marker === 0xd8 || marker === 0xd9 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue;
    if (offset + 2 > buffer.length) break;

    const segmentLength = buffer.readUInt16BE(offset);
    const isStartOfFrame = [0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf].includes(marker);
    if (isStartOfFrame && offset + 7 <= buffer.length) {
      return { height: buffer.readUInt16BE(offset + 3), width: buffer.readUInt16BE(offset + 5) };
    }
    if (segmentLength < 2) break;
    offset += segmentLength;
  }
  return null;
}

export const getSecondBannerImages = cache(async (): Promise<SecondBannerImage[]> => {
  const entries = await readdir(SECOND_BANNER_DIRECTORY, { withFileTypes: true });
  const files = entries
    .filter((entry) => entry.isFile() && VALID_EXTENSIONS.has(path.extname(entry.name).toLowerCase()))
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: "base" }));

  const images = await Promise.all(files.map(async (file, index) => {
    const buffer = await readFile(path.join(SECOND_BANNER_DIRECTORY, file.name));
    const dimensions = readJpegDimensions(buffer) ?? { width: 4, height: 3 };
    return {
      id: `second-banner-${index + 1}`,
      src: `/images/gallery/second%20banner/${encodeURIComponent(file.name)}`,
      ...dimensions,
    };
  }));

  return images.sort((a, b) => Number(b.height > b.width) - Number(a.height > a.width));
});
