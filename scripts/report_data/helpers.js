
// Helper formatting functions for VentureForge AI Capstone Report

function h1(text, margin = [0, 0, 0, 10]) {
  return { text, fontSize: 15, bold: true, color: '#000000', margin };
}

function h2(text, margin = [0, 10, 0, 6]) {
  return { text, fontSize: 12, bold: true, color: '#111827', margin };
}

function h3(text, margin = [0, 8, 0, 4]) {
  return { text, fontSize: 10.5, bold: true, color: '#1f2937', margin };
}

function p(text, margin = [0, 0, 0, 7], alignment = 'justify') {
  return { text, fontSize: 9.3, lineHeight: 1.28, color: '#1f2937', margin, alignment };
}

function bullet(text, margin = [0, 1, 0, 3]) {
  return {
    columns: [
      { text: '•', width: 10, fontSize: 10, bold: true, color: '#111827' },
      { text, width: '*', fontSize: 9.2, lineHeight: 1.25, color: '#1f2937' }
    ],
    margin
  };
}

function codeBlock(codeText, margin = [0, 4, 0, 8]) {
  return {
    table: {
      widths: ['*'],
      body: [
        [
          {
            text: codeText,
            fontSize: 7.6,
            font: 'Roboto',
            color: '#0f172a',
            fillColor: '#f8fafc',
            margin: [6, 5, 6, 5]
          }
        ]
      ]
    },
    layout: {
      hLineWidth: () => 0.5,
      vLineWidth: () => 0.5,
      hLineColor: () => '#cbd5e1',
      vLineColor: () => '#cbd5e1'
    },
    margin
  };
}

const fs = require('fs');
const path = require('path');

function figureBox(title, subtext, margin = [0, 6, 0, 8]) {
  return {
    table: {
      widths: ['*'],
      body: [
        [
          {
            stack: [
              { text: title, fontSize: 9.5, bold: true, color: '#0f172a', alignment: 'center', margin: [0, 4, 0, 2] },
              { text: subtext, fontSize: 8.2, color: '#64748b', alignment: 'center', margin: [0, 0, 0, 4] }
            ],
            fillColor: '#f1f5f9',
            margin: [8, 8, 8, 8]
          }
        ]
      ]
    },
    layout: {
      hLineWidth: () => 0.5,
      vLineWidth: () => 0.5,
      hLineColor: () => '#94a3b8',
      vLineColor: () => '#94a3b8'
    },
    margin
  };
}

function imageBox(imageRelPath, caption, width = 440, margin = [0, 4, 0, 6]) {
  const fullPath = path.isAbsolute(imageRelPath)
    ? imageRelPath
    : path.join(__dirname, '..', '..', imageRelPath);

  if (fs.existsSync(fullPath)) {
    const base64Data = fs.readFileSync(fullPath).toString('base64');
    return {
      stack: [
        {
          image: `data:image/png;base64,${base64Data}`,
          width: width,
          alignment: 'center',
          margin: [0, 2, 0, 3]
        },
        {
          text: caption,
          fontSize: 8,
          italics: true,
          color: '#475569',
          alignment: 'center',
          margin: [0, 0, 0, 2]
        }
      ],
      margin
    };
  } else {
    return figureBox(caption, `[File not found: ${imageRelPath}]`, margin);
  }
}

module.exports = { h1, h2, h3, p, bullet, codeBlock, figureBox, imageBox };

