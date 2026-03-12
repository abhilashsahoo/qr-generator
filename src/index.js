/**
 * Simple QR Generator — API
 * Generate QR codes from text or URLs. Save as PNG or SVG.
 */

import qr from "qr-image";
import fs from "fs";
import path from "path";

/**
 * Generate a QR code and save to a file.
 *
 * @param {string} text - Text or URL to encode
 * @param {string} outputPath - File path (e.g. 'qrcode.png' or 'qrcode.svg')
 * @param {object} [options] - Optional: { size: number } for PNG (module size in pixels)
 * @returns {Promise<string>} Resolved with the absolute output path
 */
export function generateToFile(text, outputPath, options = {}) {
  return new Promise((resolve, reject) => {
    const ext = path.extname(outputPath).toLowerCase();
    const absolutePath = path.resolve(outputPath);

    try {
      if (ext === ".svg") {
        const svg = qr.imageSync(text, { type: "svg", ...options });
        fs.writeFile(absolutePath, svg, (err) => {
          if (err) return reject(err);
          resolve(absolutePath);
        });
      } else {
        // PNG (default)
        const size = options.size ?? 5;
        const stream = qr.image(text, { type: "png", size });
        const out = fs.createWriteStream(absolutePath);
        stream.pipe(out);
        out.on("finish", () => resolve(absolutePath));
        out.on("error", reject);
        stream.on("error", reject);
      }
    } catch (err) {
      reject(err);
    }
  });
}

/**
 * Generate QR code as a buffer (PNG or SVG) without writing to disk.
 *
 * @param {string} text - Text or URL to encode
 * @param {'png'|'svg'} [format='png'] - Output format
 * @param {object} [options] - Optional: { size: number } for PNG
 * @returns {Buffer}
 */
export function generateToBuffer(text, format = "png", options = {}) {
  if (format === "svg") {
    return qr.imageSync(text, { type: "svg", ...options });
  }
  return qr.imageSync(text, { type: "png", size: options.size ?? 5, ...options });
}

export default { generateToFile, generateToBuffer };
