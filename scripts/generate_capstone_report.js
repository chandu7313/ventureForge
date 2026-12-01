/**
 * Master Generator for VentureForge AI Capstone Project Report
 * Lovely Professional University (LPU) - CSE439
 * Target: Exactly 59 Pages
 */

const fs = require('fs');
const path = require('path');
const pdfMakeModule = require('pdfmake/build/pdfmake.js');
const pdfFonts = require('pdfmake/build/vfs_fonts.js');

const { getPages1To10 } = require('./report_data/pages_1_to_10');
const { getPages11To20 } = require('./report_data/pages_11_to_20');
const { getPages21To30 } = require('./report_data/pages_21_to_30');
const { getPages31To40 } = require('./report_data/pages_31_to_40');
const { getPages41To50 } = require('./report_data/pages_41_to_50');
const { getPages51To59 } = require('./report_data/pages_51_to_59');

const pdfMake = pdfMakeModule.default || pdfMakeModule;
pdfMake.vfs = pdfFonts.pdfMake ? pdfFonts.pdfMake.vfs : pdfFonts.vfs;

async function generateReport() {
  console.log('Assembling all 59 pages...');
  const allPages = [
    ...getPages1To10(),
    ...getPages11To20(),
    ...getPages21To30(),
    ...getPages31To40(),
    ...getPages41To50(),
    ...getPages51To59()
  ];

  console.log(`Loaded ${allPages.length} structured page blocks.`);

  const content = [];

  allPages.forEach((pg, index) => {
    if (index > 0) {
      // Force page break before subsequent pages
      content.push({
        text: '',
        pageBreak: 'before'
      });
    }
    pg.content.forEach(item => {
      content.push(item);
    });
  });

  const docDefinition = {
    pageSize: 'A4',
    pageMargins: [48, 38, 48, 42],
    content,
    footer: function(currentPage, pageCount) {
      return [
        {
          canvas: [{ type: 'line', x1: 48, y1: 0, x2: 547, y2: 0, lineWidth: 0.5, lineColor: '#94a3b8' }],
          margin: [48, 0, 48, 4]
        },
        {
          columns: [
            {
              text: 'School of Computer Science & Engineering | Lovely Professional University',
              fontSize: 7.8,
              color: '#64748b',
              alignment: 'left'
            },
            {
              text: `${currentPage}`,
              fontSize: 8.5,
              bold: true,
              color: '#0f172a',
              alignment: 'right'
            }
          ],
          margin: [48, 0, 48, 0]
        }
      ];
    },
    defaultStyle: {
      font: 'Roboto',
      fontSize: 9.3,
      lineHeight: 1.25,
      color: '#1e293b'
    }
  };

  console.log('Rendering PDF via pdfmake...');
  const pdfDocGen = pdfMake.createPdf(docDefinition);
  const blob = await pdfDocGen.getBlob();
  const arrayBuffer = await blob.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const outputPath = 'VENTUREFORGE_AI_CAPSTONE_PROJECT_REPORT.pdf';
  fs.writeFileSync(outputPath, buffer);
  console.log(`Report generated successfully at: ${outputPath} (${buffer.length} bytes)`);

  // Verify page count
  const pdfText = buffer.toString('latin1');
  const match = pdfText.match(/\/Type\s*\/Pages[^>]*\/Count\s+(\d+)/);
  const totalPages = match ? parseInt(match[1], 10) : 'Unknown';
  console.log(`=========================================`);
  console.log(`TOTAL PDF PAGES GENERATED: ${totalPages}`);
  console.log(`TARGET PAGES: 59`);
  console.log(`STATUS: ${totalPages === 59 ? 'SUCCESS - EXACT 59 PAGES!' : 'PAGE COUNT MISMATCH'}`);
  console.log(`=========================================`);
}

generateReport().catch(err => {
  console.error('Error generating report:', err);
  process.exit(1);
});
