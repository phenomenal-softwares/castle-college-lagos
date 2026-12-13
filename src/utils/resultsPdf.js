import { schoolData } from "../data/schoolData";

const PAGE_MARGIN = 50;
const CONTENT_WIDTH = 495;
const SAMPLE_NOTICE = "SAMPLE ONLY - NOT AN OFFICIAL SCHOOL RECORD";
const CREATOR_WEBSITE_LABEL = "PHENOMENAL SOFTWARES NIG. LTD";

function sanitizeFileName(fileName) {
  return fileName.replace(/[^a-z0-9-_]+/gi, "-").replace(/^-+|-+$/g, "");
}

function createUniqueId() {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID().replace(/-/g, "");
  }

  const randomBytes = new Uint8Array(16);
  globalThis.crypto.getRandomValues(randomBytes);
  return Array.from(randomBytes, (byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function formatReportDate() {
  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
}

async function toJpegBytes(imageBlob) {
  const image = await createImageBitmap(imageBlob);
  const canvas = document.createElement("canvas");
  canvas.width = image.width;
  canvas.height = image.height;

  try {
    const context = canvas.getContext("2d", { alpha: false });
    if (!context) throw new Error("Could not prepare report-card images.");

    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0);

    const jpegBlob = await new Promise((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (blob) resolve(blob);
          else reject(new Error("Could not prepare report-card images."));
        },
        "image/jpeg",
        1,
      );
    });

    return new Uint8Array(await jpegBlob.arrayBuffer());
  } finally {
    image.close();
  }
}

function drawWatermark(doc) {
  const previousX = doc.x;
  const previousY = doc.y;
  const centerY = doc.page.height / 2;

  doc.save();
  doc.rotate(-32, { origin: [doc.page.width / 2, centerY] });
  doc
    .font("Helvetica-Bold")
    .fontSize(34)
    .fillColor("#b64747")
    .fillOpacity(0.15)
    .text("SAMPLE ONLY - NOT OFFICIAL", 25, centerY - 18, {
      width: doc.page.width - 50,
      align: "center",
      lineBreak: false,
    });
  doc.restore();
  doc.x = previousX;
  doc.y = previousY;
}

function drawPageBranding(doc, logo) {
  const previousX = doc.x;
  const previousY = doc.y;

  drawWatermark(doc);
  doc.image(logo, PAGE_MARGIN, 22, { fit: [50, 50] });
  doc
    .font("Helvetica-Bold")
    .fontSize(16)
    .fillColor("#142c35")
    .text(schoolData.name, 112, 25, { width: 290, lineBreak: false });
  doc
    .font("Helvetica")
    .fontSize(8)
    .fillColor("#527078")
    .text(schoolData.motto, 112, 46, { width: 290, lineBreak: false })
    .text(schoolData.address, 112, 59, { width: 290, lineBreak: false });
  doc
    .font("Helvetica-Bold")
    .fontSize(7)
    .fillColor("#a83f3f")
    .text(SAMPLE_NOTICE, 405, 35, {
      width: 140,
      align: "right",
      lineBreak: false,
    });
  doc
    .moveTo(PAGE_MARGIN, 82)
    .lineTo(PAGE_MARGIN + CONTENT_WIDTH, 82)
    .strokeColor("#d9a441")
    .lineWidth(1)
    .stroke();

  doc
    .font("Helvetica-Bold")
    .fontSize(7)
    .fillColor("#a83f3f")
    .text(SAMPLE_NOTICE, PAGE_MARGIN, doc.page.height - 66, {
      width: CONTENT_WIDTH,
      align: "center",
      lineBreak: false,
    });

  doc.x = previousX;
  doc.y = previousY;
}

function drawTermHeading(doc, details, term, reportDate, continuation = false) {
  const {
    studentName,
    admissionNumber,
    className,
    stream,
    session,
  } = details;
  const heading = `${term.term} REPORT CARD${continuation ? " - CONTINUED" : ""}`;

  doc
    .font("Helvetica-Bold")
    .fontSize(13)
    .fillColor("#176b68")
    .text(heading, PAGE_MARGIN, 94, {
      width: CONTENT_WIDTH,
      align: "center",
      lineBreak: false,
    });

  const infoRows = [
    [
      `Student: ${studentName}`,
      `Admission No.: ${admissionNumber}`,
    ],
    [
      `Class: ${className}`,
      `Stream: ${stream || "N/A"}`,
    ],
    [
      `Academic Session: ${session}`,
      `Report Date: ${reportDate}`,
    ],
  ];

  infoRows.forEach((row, index) => {
    const y = 120 + index * 17;
    doc
      .font("Helvetica")
      .fontSize(8.5)
      .fillColor("#142c35")
      .text(row[0], PAGE_MARGIN, y, { width: 245, lineBreak: false })
      .text(row[1], 310, y, { width: 235, lineBreak: false });
  });

  return 180;
}

function drawTableHeading(doc, y, widths) {
  const headings = ["Subject", "Score", "Grade", "Remark"];
  let x = PAGE_MARGIN;

  doc.rect(PAGE_MARGIN, y, CONTENT_WIDTH, 23).fill("#176b68");
  doc.font("Helvetica-Bold").fontSize(8.5).fillColor("#ffffff");
  headings.forEach((heading, index) => {
    doc.text(heading, x + 7, y + 7, {
      width: widths[index] - 14,
      align: index === 0 ? "left" : "center",
      lineBreak: false,
    });
    x += widths[index];
  });
}

function drawSubjectRows(doc, term, startY, details, reportDate) {
  const widths = [210, 65, 65, 155];
  const rowHeight = 23;
  let rowY = startY;

  drawTableHeading(doc, rowY, widths);
  rowY += rowHeight;

  term.subjects.forEach((subject, index) => {
    if (rowY + rowHeight + 320 > doc.page.height - 52) {
      doc.addPage();
      rowY = drawTermHeading(doc, details, term, reportDate, true);
      doc
        .font("Helvetica-Bold")
        .fontSize(9)
        .fillColor("#176b68")
        .text("SUBJECT RESULTS (CONTINUED)", PAGE_MARGIN, rowY, {
          lineBreak: false,
        });
      rowY += 15;
      drawTableHeading(doc, rowY, widths);
      rowY += rowHeight;
    }

    if (index % 2 === 0) {
      doc.rect(PAGE_MARGIN, rowY, CONTENT_WIDTH, rowHeight).fill("#f3f6f3");
    }
    doc
      .rect(PAGE_MARGIN, rowY, CONTENT_WIDTH, rowHeight)
      .strokeColor("#dfe7e4")
      .stroke();

    const cells = [
      subject.name,
      `${subject.score}%`,
      subject.grade,
      subject.remark,
    ];
    let cellX = PAGE_MARGIN;
    doc.font("Helvetica").fontSize(8).fillColor("#142c35");
    cells.forEach((cell, cellIndex) => {
      doc.text(String(cell), cellX + 7, rowY + 7, {
        width: widths[cellIndex] - 14,
        height: rowHeight - 5,
        align: cellIndex === 0 ? "left" : "center",
        lineBreak: false,
        ellipsis: true,
      });
      cellX += widths[cellIndex];
    });
    rowY += rowHeight;
  });

  return rowY;
}

function drawReportEssentials(doc, term, y) {
  const values = [
    ["ATTENDANCE", term.attendance || "58 / 60 school days"],
    ["PUNCTUALITY", term.punctuality || "Very good"],
    ["BEHAVIOUR", term.behaviour || "Excellent"],
    ["CLASS POSITION", term.classPosition || "4th of 28"],
  ];
  const boxWidth = (CONTENT_WIDTH - 8) / 2;
  const boxHeight = 32;

  doc
    .font("Helvetica-Bold")
    .fontSize(9)
    .fillColor("#142c35")
    .text("TERM OVERVIEW", PAGE_MARGIN, y, { lineBreak: false });

  values.forEach(([label, value], index) => {
    const column = index % 2;
    const row = Math.floor(index / 2);
    const x = PAGE_MARGIN + column * (boxWidth + 8);
    const boxY = y + 14 + row * (boxHeight + 5);

    doc.rect(x, boxY, boxWidth, boxHeight).fillAndStroke("#f3f6f3", "#dfe7e4");
    doc
      .font("Helvetica")
      .fontSize(6.5)
      .fillColor("#527078")
      .text(label, x + 8, boxY + 4, {
        width: boxWidth - 16,
        lineBreak: false,
      });
    doc
      .font("Helvetica-Bold")
      .fontSize(8.5)
      .fillColor("#142c35")
      .text(value, x + 8, boxY + 15, {
        width: boxWidth - 16,
        lineBreak: false,
        ellipsis: true,
      });
  });

  return y + 14 + 2 * boxHeight + 5;
}

function drawComment(doc, label, name, comment, y) {
  const blockHeight = 43;
  doc
    .rect(PAGE_MARGIN, y, CONTENT_WIDTH, blockHeight)
    .fillAndStroke("#ffffff", "#dfe7e4");
  doc
    .font("Helvetica-Bold")
    .fontSize(7)
    .fillColor("#176b68")
    .text(label, PAGE_MARGIN + 8, y + 5, {
      width: 220,
      lineBreak: false,
    });
  doc
    .font("Helvetica")
    .fontSize(7)
    .fillColor("#527078")
    .text(name, PAGE_MARGIN + 240, y + 5, {
      width: CONTENT_WIDTH - 248,
      align: "right",
      lineBreak: false,
    });
  doc
    .font("Helvetica")
    .fontSize(8)
    .fillColor("#142c35")
    .text(comment, PAGE_MARGIN + 8, y + 17, {
      width: CONTENT_WIDTH - 16,
      height: 21,
      ellipsis: true,
    });

  return y + blockHeight + 5;
}

function drawSampleSignature(doc, x, y, width, name, role, reportDate) {
  doc.save();
  doc
    .lineWidth(1.2)
    .strokeColor("#176b68")
    .moveTo(x + 10, y + 20)
    .bezierCurveTo(x + 23, y + 4, x + 31, y + 30, x + 43, y + 18)
    .bezierCurveTo(x + 51, y + 10, x + 57, y + 25, x + 67, y + 16)
    .bezierCurveTo(x + 76, y + 8, x + 83, y + 25, x + 96, y + 14)
    .stroke();
  doc.restore();

  doc
    .moveTo(x, y + 27)
    .lineTo(x + width, y + 27)
    .strokeColor("#9aa9a8")
    .lineWidth(0.6)
    .stroke();
  doc
    .font("Helvetica-Bold")
    .fontSize(6)
    .fillColor("#a83f3f")
    .text("SAMPLE SIGNATURE", x, y + 30, { width, lineBreak: false });
  doc
    .font("Helvetica-Bold")
    .fontSize(7)
    .fillColor("#142c35")
    .text(name, x, y + 40, { width, lineBreak: false, ellipsis: true });
  doc
    .font("Helvetica")
    .fontSize(6.5)
    .fillColor("#527078")
    .text(`${role} | ${reportDate}`, x, y + 51, {
      width,
      lineBreak: false,
      ellipsis: true,
    });
}

function drawSampleStamp(doc, x, y, size) {
  const centerX = x + size / 2;
  const centerY = y + size / 2;

  doc.save();
  doc.rotate(-8, { origin: [centerX, centerY] });
  doc
    .circle(centerX, centerY, size / 2 - 2)
    .lineWidth(2)
    .strokeColor("#a83f3f")
    .stroke();
  doc
    .circle(centerX, centerY, size / 2 - 7)
    .lineWidth(0.8)
    .strokeColor("#a83f3f")
    .stroke();
  doc
    .font("Helvetica-Bold")
    .fontSize(8)
    .fillColor("#a83f3f")
    .text("SAMPLE", x, centerY - 7, {
      width: size,
      align: "center",
      lineBreak: false,
    })
    .fontSize(5.5)
    .text("STAMP", x, centerY + 5, {
      width: size,
      align: "center",
      lineBreak: false,
    });
  doc.restore();
}

function drawSignOffs(doc, details, reportDate, qrImage, y) {
  const principal =
    schoolData.faculty.find((member) => member.role === "Principal")?.name ||
    "School Principal";
  const signatureY = y + 5;

  drawSampleSignature(
    doc,
    PAGE_MARGIN,
    signatureY,
    140,
    details.classTeacher || "Class Teacher",
    "Class Teacher",
    reportDate,
  );
  drawSampleSignature(
    doc,
    200,
    signatureY,
    145,
    principal,
    "Principal",
    reportDate,
  );
  drawSampleStamp(doc, 360, signatureY + 1, 68);
  doc.image(qrImage, 462, signatureY + 2, { width: 60, height: 60 });
  doc
    .font("Helvetica-Bold")
    .fontSize(5.5)
    .fillColor("#527078")
    .text(CREATOR_WEBSITE_LABEL, 444, signatureY + 64, {
      width: 96,
      align: "center",
      lineBreak: false,
    });
}

function drawTermReport(doc, term, details, reportDate, qrImage) {
  let y = drawTermHeading(doc, details, term, reportDate);
  y = drawSubjectRows(doc, term, y, details, reportDate);

  if (y + 300 > doc.page.height - 48) {
    doc.addPage();
    y = drawTermHeading(doc, details, term, reportDate, true);
    doc
      .font("Helvetica-Bold")
      .fontSize(9)
      .fillColor("#176b68")
      .text("TERM SUMMARY", PAGE_MARGIN, y, { lineBreak: false });
    y += 14;
  } else {
    y += 13;
  }

  y = drawReportEssentials(doc, term, y);
  y = drawComment(
    doc,
    "CLASS TEACHER COMMENT",
    details.classTeacher || "Class Teacher",
    term.classTeacherComment ||
      "Shows steady effort and a positive attitude to learning. Keep building consistent study habits.",
    y + 8,
  );
  y = drawComment(
    doc,
    "PRINCIPAL'S COMMENT",
    schoolData.faculty.find((member) => member.role === "Principal")?.name ||
      "School Principal",
    term.principalComment ||
      "A commendable term. Continue to show diligence, respect and curiosity.",
    y,
  );
  drawSignOffs(doc, details, reportDate, qrImage, y + 8);
}

export async function createResultsPdfBlob({
  title,
  studentName,
  admissionNumber,
  className,
  stream,
  classTeacher,
  session,
  terms,
}) {
  const [
    { default: PDFDocument, registerStdFonts },
    { toBlob },
    { default: Helvetica },
    { default: HelveticaBold },
    { default: QRCode },
  ] = await Promise.all([
    import("pdfkit"),
    import("pdfkit/output"),
    import("pdfkit/standard-fonts/Helvetica"),
    import("pdfkit/standard-fonts/HelveticaBold"),
    import("qrcode"),
  ]);
  registerStdFonts(Helvetica, HelveticaBold);

  const [logoResponse, qrDataUrl] = await Promise.all([
    fetch(`${import.meta.env.BASE_URL}logo.png`),
    QRCode.toDataURL(schoolData.creator.website, {
      errorCorrectionLevel: "H",
      margin: 1,
      width: 320,
      color: { dark: "#142c35", light: "#ffffff" },
      type: "image/jpeg",
      quality: 1,
    }),
  ]);
  if (!logoResponse.ok) {
    throw new Error(`Could not load the school logo (${logoResponse.status}).`);
  }

  const logo = await toJpegBytes(await logoResponse.blob());
  const qrResponse = await fetch(qrDataUrl);
  if (!qrResponse.ok) {
    throw new Error("Could not prepare the sample report QR code.");
  }
  const qrImage = await toJpegBytes(await qrResponse.blob());
  const reportDate = formatReportDate();
  const details = {
    studentName,
    admissionNumber,
    className,
    stream,
    classTeacher,
    session,
  };

  const doc = new PDFDocument({
    size: "A4",
    margin: PAGE_MARGIN,
    info: {
      Title: title,
      Author: schoolData.name,
      Subject: "Sample-only student report card - not an official school record",
    },
  });
  const blobPromise = toBlob(doc);
  doc.on("pageAdded", () => drawPageBranding(doc, logo));
  drawPageBranding(doc, logo);

  terms.forEach((term, termIndex) => {
    if (termIndex > 0) doc.addPage();
    drawTermReport(doc, term, details, reportDate, qrImage);
  });

  doc.end();
  return blobPromise;
}

export function downloadResultsPdf(blob, fileName) {
  const safeFileName = sanitizeFileName(fileName);
  const uniqueId = createUniqueId();
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${safeFileName || "student-results"}-${uniqueId}.pdf`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
