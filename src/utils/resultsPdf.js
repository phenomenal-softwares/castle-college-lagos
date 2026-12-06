import { schoolData } from "../data/schoolData";

function sanitizeFileName(fileName) {
  return fileName.replace(/[^a-z0-9-_]+/gi, "-").replace(/^-+|-+$/g, "");
}

export async function createResultsPdfBlob({
  title,
  studentName,
  admissionNumber,
  className,
  stream,
  session,
  terms,
}) {
  const [
    { default: PDFDocument, registerStdFonts },
    { toBlob },
    { default: Helvetica },
    { default: HelveticaBold },
  ] = await Promise.all([
    import("pdfkit"),
    import("pdfkit/output"),
    import("pdfkit/standard-fonts/Helvetica"),
    import("pdfkit/standard-fonts/HelveticaBold"),
  ]);
  registerStdFonts(Helvetica, HelveticaBold);

  const doc = new PDFDocument({
    size: "A4",
    margin: 50,
    info: {
      Title: title,
      Author: schoolData.name,
      Subject: "Student academic results",
    },
  });
  const blobPromise = toBlob(doc);

  doc
    .font("Helvetica-Bold")
    .fontSize(20)
    .fillColor("#142c35")
    .text(schoolData.name, { align: "center" })
    .moveDown(0.2)
    .font("Helvetica")
    .fontSize(10)
    .fillColor("#527078")
    .text(schoolData.motto, { align: "center" })
    .text(schoolData.address, { align: "center" })
    .moveDown(1);

  doc
    .font("Helvetica-Bold")
    .fontSize(16)
    .fillColor("#142c35")
    .text(title, { align: "left" })
    .moveDown(0.35);

  doc
    .font("Helvetica")
    .fontSize(10)
    .fillColor("#527078")
    .text(`Student: ${studentName}`)
    .text(`Admission number: ${admissionNumber}`)
    .text(`Class: ${className}${stream ? ` | Stream: ${stream}` : ""}`)
    .text(`${session} Academic Session`)
    .text(
      `Generated: ${new Intl.DateTimeFormat("en-NG", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(new Date())}`,
    );

  terms.forEach((term, termIndex) => {
    if (termIndex > 0) {
      doc.addPage();
      doc
        .font("Helvetica-Bold")
        .fontSize(14)
        .fillColor("#142c35")
        .text(schoolData.name, { align: "center" })
        .moveDown(0.35)
        .font("Helvetica")
        .fontSize(9)
        .fillColor("#527078")
        .text(
          `${studentName} | ${admissionNumber} | ${className}${stream ? ` ${stream}` : ""}`,
          { align: "center" },
        )
        .text(`${session} Academic Session`, { align: "center" })
        .moveDown(0.8);
    }

    const tableTop = doc.y + 24;
    const left = 50;
    const widths = [230, 72, 72, 121];
    const rowHeight = 28;

    doc
      .font("Helvetica-Bold")
      .fontSize(12)
      .fillColor("#176b68")
      .text(`${term.term} Report`, left, tableTop)
      .moveDown(0.8);

    const headingY = doc.y;
    doc.rect(left, headingY, widths.reduce((sum, width) => sum + width, 0), rowHeight)
      .fill("#176b68");

    const headings = ["Subject", "Score", "Grade", "Remark"];
    let headingX = left;
    doc.fillColor("#ffffff").font("Helvetica-Bold").fontSize(9);
    headings.forEach((heading, index) => {
      doc.text(heading, headingX + 8, headingY + 9, {
        width: widths[index] - 16,
        align: index === 0 ? "left" : "center",
      });
      headingX += widths[index];
    });

    let rowY = headingY + rowHeight;
    term.subjects.forEach((subject, rowIndex) => {
      if (rowY + rowHeight > 790) {
        doc.addPage();
        rowY = 60;
      }

      const tableWidth = widths.reduce((sum, width) => sum + width, 0);
      if (rowIndex % 2 === 0) {
        doc.rect(left, rowY, tableWidth, rowHeight).fill("#f3f6f3");
      }
      doc.rect(left, rowY, tableWidth, rowHeight).strokeColor("#dfe7e4").stroke();

      let cellX = left;
      const cells = [
        subject.name,
        `${subject.score}%`,
        subject.grade,
        subject.remark,
      ];
      doc.fillColor("#142c35").font("Helvetica").fontSize(9);
      cells.forEach((cell, index) => {
        doc.text(cell, cellX + 8, rowY + 9, {
          width: widths[index] - 16,
          align: index === 0 ? "left" : "center",
        });
        cellX += widths[index];
      });
      rowY += rowHeight;
    });

    doc
      .moveTo(left, rowY + 18)
      .lineTo(left + widths.reduce((sum, width) => sum + width, 0), rowY + 18)
      .strokeColor("#d9a441")
      .stroke();
  });

  doc.end();
  return blobPromise;
}

export function downloadResultsPdf(blob, fileName) {
  const safeFileName = sanitizeFileName(fileName);
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${safeFileName || "student-results"}.pdf`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
