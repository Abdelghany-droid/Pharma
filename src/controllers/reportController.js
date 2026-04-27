const exceljs = require('exceljs');
const PDFDocument = require('pdfkit');

// Mock Data
const generatePdfReport = async (req, res, next) => {
  try {
    const doc = new PDFDocument();
    let buffers = [];
    doc.on('data', buffers.push.bind(buffers));
    doc.on('end', () => {
      let pdfData = Buffer.concat(buffers);
      res.writeHead(200, {
        'Content-Length': Buffer.byteLength(pdfData),
        'Content-Type': 'application/pdf',
        'Content-disposition': 'attachment;filename=report.pdf',
      }).end(pdfData);
    });

    doc.fontSize(25).text('Advanced Financial Report', 100, 100);
    doc.fontSize(14).text(`Generated at: ${new Date().toISOString()}`, 100, 150);
    doc.text('This is a dynamically generated PDF report for the Pharmacy System.', 100, 200);
    doc.end();
  } catch (err) {
    next(err);
  }
};

const generateExcelReport = async (req, res, next) => {
  try {
    const workbook = new exceljs.Workbook();
    const worksheet = workbook.addWorksheet('Sales Report');

    worksheet.columns = [
      { header: 'ID', key: 'id', width: 10 },
      { header: 'Item Name', key: 'name', width: 32 },
      { header: 'Qty', key: 'qty', width: 10 },
      { header: 'Revenue', key: 'revenue', width: 15 }
    ];

    worksheet.addRow({id: 1, name: 'Paracetamol', qty: 500, revenue: 2500});
    worksheet.addRow({id: 2, name: 'Amoxicillin', qty: 120, revenue: 1440});

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=sales_report.xlsx');

    await workbook.xlsx.write(res);
    res.end();
  } catch (err) {
    next(err);
  }
};

module.exports = {
  generatePdfReport,
  generateExcelReport
};
