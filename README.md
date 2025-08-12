# HTML to PDF Converter

A command-line tool for converting HTML files to PDF using Puppeteer.

## Features

- Convert HTML files to PDF with high-quality rendering
- Support for CSS styling and JavaScript execution
- Configurable page break settings:
  - **A4**: Standard A4 page breaks with margins
  - **None**: Continuous single page without breaks
- Custom input/output file specification

## Installation

```bash
npm install
```

## Usage

### Basic Usage

Convert `input.html` to `output.pdf` with A4 page breaks (default):
```bash
node html2pdf.js
```

### Command Line Options

```
Options:
  -V, --version             output the version number
  -i, --input <file>        Input HTML file (default: "input.html")
  -o, --output <file>       Output PDF file (default: "output.pdf")
  -b, --page-breaks <type>  Page break setting: none, a4 (default: "a4")
  -h, --help                display help for command
```

### Examples

Convert with no page breaks (continuous page):
```bash
node html2pdf.js --page-breaks none
```

Convert with A4 page breaks:
```bash
node html2pdf.js --page-breaks a4
```

Specify custom input and output files:
```bash
node html2pdf.js -i myfile.html -o myfile.pdf
```

Combine options:
```bash
node html2pdf.js -i report.html -o report.pdf --page-breaks none
```

### NPM Scripts

Convenient npm scripts are available:

```bash
# Default conversion (A4 page breaks)
npm start
npm run convert

# No page breaks
npm run convert:no-breaks

# A4 page breaks (explicit)
npm run convert:a4
```

## Page Break Settings

### A4 Mode
- Uses standard A4 paper format (210mm × 297mm)
- Includes 20mm margins on all sides
- Respects CSS page-break properties in HTML
- Ideal for documents intended for printing

### None Mode
- Creates a continuous single page
- No automatic page breaks
- Uses a very long page height (100 inches)
- Ideal for web-style continuous scrolling PDFs

## HTML Features Supported

The converter supports:
- Full CSS styling (including CSS3)
- JavaScript execution
- External stylesheets and scripts
- Images and media
- Tables and complex layouts
- Custom fonts (if available on system)
- CSS page-break properties (in A4 mode)

## Requirements

- Node.js 12 or higher
- Chromium (automatically downloaded by Puppeteer)

## License

ISC