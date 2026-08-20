import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { cache } from "react";
import type { GalleryImageAsset } from "@/data/gallery-types";

const GALLERY_DIRECTORY = path.join(process.cwd(), "public", "images", "gallery");
const IMAGE_EXTENSIONS = new Set([".avif", ".gif", ".jpeg", ".jpg", ".png", ".webp"]);

function jpegDimensions(buffer: Buffer) {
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

function dimensionsFor(extension: string, buffer: Buffer) {
  if (extension === ".jpg" || extension === ".jpeg") return jpegDimensions(buffer);
  if (extension === ".png" && buffer.length >= 24) return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
  if (extension === ".gif" && buffer.length >= 10) return { width: buffer.readUInt16LE(6), height: buffer.readUInt16LE(8) };
  if (extension === ".webp" && buffer.length >= 30 && buffer.toString("ascii", 12, 16) === "VP8X") {
    return { width: 1 + buffer.readUIntLE(24, 3), height: 1 + buffer.readUIntLE(27, 3) };
  }
  return null;
}

export const getGalleryImages = cache(async (): Promise<GalleryImageAsset[]> => {
  const entries = await readdir(GALLERY_DIRECTORY, { withFileTypes: true });
  const fileNames = entries
    .filter((entry) => entry.isFile() && IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase()))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));

  return Promise.all(fileNames.map(async (fileName, index) => {
    const extension = path.extname(fileName).toLowerCase();
    const buffer = await readFile(path.join(GALLERY_DIRECTORY, fileName));
    const dimensions = dimensionsFor(extension, buffer) ?? { width: 4, height: 3 };

    return {
      id: `gallery-${index + 1}`,
      fileName,
      src: `/images/gallery/${encodeURIComponent(fileName)}`,
      ...dimensions,
    };
  }));
});
