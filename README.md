# simple-qr-generator

A minimal QR code generator for Node.js. Generate QR codes from any text or URL and save as PNG or SVG. Use it from the command line or as a module.

## Install

```bash
npm install
```

Or install globally to use the `qrgen` command anywhere:

```bash
npm install -g .
```

## Usage

### CLI

```bash
# Output to qrcode.png (default)
node bin/cli.js "https://github.com"

# Custom output file (PNG or SVG)
node bin/cli.js "Hello, World!" output.png
node bin/cli.js "https://example.com" code.svg
```

With global install:

```bash
qrgen "https://github.com" my-qr.png
```

### API

```javascript
import { generateToFile, generateToBuffer } from "./src/index.js";

// Save to file (PNG or SVG by extension)
await generateToFile("https://example.com", "qrcode.png");
await generateToFile("Hello", "qrcode.svg");

// Optional: PNG size (module size in pixels)
await generateToFile("https://example.com", "large.png", { size: 10 });

// Get buffer without writing to disk
const pngBuffer = generateToBuffer("https://example.com", "png");
const svgBuffer = generateToBuffer("https://example.com", "svg");
```

## Requirements

- Node.js 14+

## License

MIT — see [LICENSE](LICENSE).

## Contributing

Contributions are welcome. Open an issue or submit a pull request on GitHub.
