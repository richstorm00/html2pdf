#!/usr/bin/env node

const puppeteer = require('puppeteer');
const { program } = require('commander');
const fs = require('fs').promises;
const path = require('path');

program
  .version('1.0.0')
  .description('HTML to PDF converter')
  .option('-i, --input <file>', 'Input HTML file', 'input.html')
  .option('-o, --output <file>', 'Output PDF file', 'output.pdf')
  .option('-b, --page-breaks <type>', 'Page break setting: none, a4', 'a4')
  .parse(process.argv);

const options = program.opts();

async function convertHtmlToPdf() {
  try {
    // Check if input file exists
    const inputPath = path.resolve(options.input);
    try {
      await fs.access(inputPath);
    } catch (error) {
      console.error(`Error: Input file '${options.input}' not found`);
      process.exit(1);
    }

    // Read HTML content
    const htmlContent = await fs.readFile(inputPath, 'utf8');

    // Launch Puppeteer
    console.log('Launching browser...');
    const browser = await puppeteer.launch({
      headless: 'new'
    });

    const page = await browser.newPage();

    // Set content with proper base URL for relative paths
    const fileUrl = `file://${inputPath}`;
    await page.goto(fileUrl, {
      waitUntil: 'networkidle0'
    });

    // Prepare PDF options based on page break settings
    let pdfOptions = {
      path: options.output,
      printBackground: true,
      preferCSSPageSize: false
    };

    if (options.pageBreaks === 'none') {
      // No page breaks - continuous single page
      pdfOptions = {
        ...pdfOptions,
        width: '8.5in',
        height: '100in', // Very long page to avoid breaks
        margin: {
          top: '0.5in',
          right: '0.5in',
          bottom: '0.5in',
          left: '0.5in'
        }
      };
      console.log('Generating PDF with no page breaks...');
    } else if (options.pageBreaks === 'a4') {
      // A4 page breaks
      pdfOptions = {
        ...pdfOptions,
        format: 'A4',
        margin: {
          top: '20mm',
          right: '20mm',
          bottom: '20mm',
          left: '20mm'
        }
      };
      console.log('Generating PDF with A4 page breaks...');
    } else {
      console.error(`Error: Invalid page-breaks option '${options.pageBreaks}'. Use 'none' or 'a4'.`);
      await browser.close();
      process.exit(1);
    }

    // Generate PDF
    await page.pdf(pdfOptions);

    await browser.close();
    
    console.log(`✅ PDF successfully created: ${options.output}`);
    console.log(`   Input: ${options.input}`);
    console.log(`   Page breaks: ${options.pageBreaks}`);

  } catch (error) {
    console.error('Error converting HTML to PDF:', error.message);
    process.exit(1);
  }
}

// Run the converter
convertHtmlToPdf();