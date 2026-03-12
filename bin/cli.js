#!/usr/bin/env node
/**
 * Simple QR Generator — CLI
 * Usage: qrgen <text-or-url> [output-file]
 *        node bin/cli.js "https://example.com" qr.png
 */

import { generateToFile } from "../src/index.js";

const args = process.argv.slice(2);
const text = args[0];
const output = args[1] || "qrcode.png";

if (!text) {
  console.error("Usage: qrgen <text-or-url> [output-file]");
  console.error("Example: qrgen \"https://github.com\" my-qr.png");
  process.exit(1);
}

generateToFile(text, output)
  .then((path) => {
    console.log("QR code saved to:", path);
  })
  .catch((err) => {
    console.error("Error:", err.message);
    process.exit(1);
  });
