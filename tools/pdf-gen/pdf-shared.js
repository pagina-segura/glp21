const COLORS = {
  forest: "#1F3A2E",
  forestLight: "#2F5344",
  sage: "#8FB79B",
  sageLight: "#C9DFCC",
  sageSoft: "#E4F0E3",
  sand: "#F6F1E7",
  sandDark: "#EDE4D3",
  stone: "#6B7268",
  white: "#FFFFFF",
};

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN = 56;

function attachHelpers(doc) {
  function bgPage(color) {
    // addPage() options fully replace the document defaults rather than merging
    // with them, so "size" must be repeated here or pages silently fall back to Letter.
    doc.addPage({ size: "A4", margin: MARGIN });
    doc.rect(0, 0, PAGE_W, PAGE_H).fill(color);
  }

  function whitePage() {
    doc.addPage({ size: "A4", margin: MARGIN });
  }

  function footer(title, pageLabel) {
    // Writing this close to the bottom edge sits outside the normal margin box,
    // so pdfkit's overflow check would insert a spurious extra page unless we
    // temporarily disable the bottom margin for this call.
    const bottom = doc.page.margins.bottom;
    doc.page.margins.bottom = 0;
    doc
      .fontSize(8.5)
      .fillColor(COLORS.stone)
      .font("Helvetica")
      .text(title, MARGIN, PAGE_H - 40, {
        width: PAGE_W - MARGIN * 2 - 60,
        lineBreak: false,
      });
    doc.text(pageLabel, PAGE_W - MARGIN - 60, PAGE_H - 40, {
      width: 60,
      align: "right",
      lineBreak: false,
    });
    doc.page.margins.bottom = bottom;
  }

  function heading(text, opts = {}) {
    doc
      .fillColor(COLORS.forest)
      .font("Helvetica-Bold")
      .fontSize(opts.size || 22)
      .text(text, { align: opts.align || "left" });
    doc.moveDown(opts.gap ?? 0.8);
  }

  function kicker(text) {
    doc
      .fillColor(COLORS.sage)
      .font("Helvetica-Bold")
      .fontSize(10.5)
      .text(text.toUpperCase(), { characterSpacing: 1.4 });
    doc.moveDown(0.4);
  }

  function paragraph(text, opts = {}) {
    doc
      .fillColor(opts.color || COLORS.stone)
      .font("Helvetica")
      .fontSize(opts.size || 11.5)
      .text(text, { align: "left", lineGap: 4 });
    doc.moveDown(opts.gap ?? 1);
  }

  function pill(x, y, w, h, color, textColor, label, value) {
    doc.roundedRect(x, y, w, h, 12).fill(color);
    doc
      .fillColor(textColor)
      .font("Helvetica-Bold")
      .fontSize(20)
      .text(value, x, y + 16, { width: w, align: "center" });
    doc
      .fillColor(textColor)
      .font("Helvetica")
      .fontSize(10)
      .text(label, x, y + 42, { width: w, align: "center" });
  }

  function bulletList(items, opts = {}) {
    const dotColor = opts.dotColor || COLORS.forest;
    items.forEach((item) => {
      const y = doc.y;
      doc.circle(MARGIN + 4, y + 6, 3).fill(dotColor);
      doc
        .fillColor(COLORS.forest)
        .font("Helvetica")
        .fontSize(11.5)
        .text(item, MARGIN + 16, y, { width: PAGE_W - MARGIN * 2 - 16, lineGap: 3 });
      doc.moveDown(0.35);
    });
  }

  function tag(x, y, text, bg, textColor) {
    const w = doc.widthOfString(text, { font: "Helvetica", size: 10 }) + 20;
    doc.roundedRect(x, y, w, 20, 10).fill(bg);
    doc.fillColor(textColor).font("Helvetica").fontSize(10).text(text, x + 10, y + 5.5, { lineBreak: false });
    return w;
  }

  function wrapTags(items, bg, textColor) {
    let x = MARGIN;
    let y = doc.y;
    const maxX = PAGE_W - MARGIN;
    items.forEach((item) => {
      const w = doc.widthOfString(item, { font: "Helvetica", size: 10 }) + 20;
      if (x + w > maxX) {
        x = MARGIN;
        y += 30;
      }
      tag(x, y, item, bg, textColor);
      x += w + 8;
    });
    doc.y = y + 34;
  }

  function numberedStep(index, title, duration, detail) {
    const y = doc.y;
    doc.circle(MARGIN + 10, y + 10, 10).fill(COLORS.forest);
    doc
      .fillColor(COLORS.white)
      .font("Helvetica-Bold")
      .fontSize(10.5)
      .text(String(index), MARGIN + 10 - 5, y + 5, { lineBreak: false });
    doc
      .fillColor(COLORS.forest)
      .font("Helvetica-Bold")
      .fontSize(12.5)
      .text(title, MARGIN + 32, y, { continued: false, lineBreak: false });
    if (duration) {
      const w = doc.widthOfString(duration, { font: "Helvetica", size: 10 }) + 20;
      tag(PAGE_W - MARGIN - w, y - 2, duration, COLORS.sageSoft, COLORS.forest);
    }
    doc.y = y + 18;
    doc
      .fillColor(COLORS.stone)
      .font("Helvetica")
      .fontSize(10.5)
      .text(detail, MARGIN + 32, doc.y, { width: PAGE_W - MARGIN * 2 - 32, lineGap: 3 });
    doc.moveDown(0.9);
  }

  return {
    bgPage,
    whitePage,
    footer,
    heading,
    kicker,
    paragraph,
    pill,
    bulletList,
    tag,
    wrapTags,
    numberedStep,
  };
}

module.exports = { COLORS, PAGE_W, PAGE_H, MARGIN, attachHelpers };
