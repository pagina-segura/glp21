const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");
const { COLORS, PAGE_W, PAGE_H, MARGIN, attachHelpers } = require("./pdf-shared");

const OUT_DIR = path.join(__dirname, "..", "..", "deliverables");
if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });
const OUT_FILE = path.join(OUT_DIR, "GLP21-Bonus-Guide-Bariatrie-Maison.pdf");
const FOOTER_TITLE = "GLP21 — Bonus : Guide Bariatrie Maison";

const doc = new PDFDocument({ size: "A4", autoFirstPage: false, margin: MARGIN });
doc.pipe(fs.createWriteStream(OUT_FILE));

const { bgPage, whitePage, footer, heading, kicker, paragraph, bulletList, tag, numberedStep } =
  attachHelpers(doc);

// ---------- Page 1 : Couverture ----------
bgPage(COLORS.forest);
doc.circle(297.5, 300, 78).fill(COLORS.sage);
doc
  .path("M 0 470 C 90 430 150 490 250 450 C 340 415 400 470 500 435 C 550 415 570 440 595 428 L 595 842 L 0 842 Z")
  .fill(COLORS.forestLight);

doc
  .fillColor(COLORS.sand)
  .font("Helvetica-Bold")
  .fontSize(11)
  .text("BONUS GLP21", MARGIN, 120, { width: PAGE_W - MARGIN * 2, align: "center", characterSpacing: 3 });

doc
  .fillColor(COLORS.white)
  .font("Helvetica-Bold")
  .fontSize(32)
  .text("Guide Bariatrie", MARGIN, 600, { width: PAGE_W - MARGIN * 2, align: "center" });
doc.fillColor(COLORS.white).font("Helvetica-Bold").fontSize(32).text("Maison", { width: PAGE_W - MARGIN * 2, align: "center" });

doc.moveDown(0.6);
doc
  .fillColor(COLORS.sageLight)
  .font("Helvetica")
  .fontSize(12.5)
  .text("Organiser vos repas simplement, sans régime extrême", {
    width: PAGE_W - MARGIN * 2,
    align: "center",
  });

// ---------- Page 2 : Introduction ----------
whitePage();
kicker("Le principe");
heading("Emprunter une logique, pas une chirurgie");
paragraph(
  "Ce guide s'inspire des principes utilisés après une chirurgie bariatrique — non pas pour les reproduire, mais pour emprunter leur logique de simplicité : de petites portions, des repas structurés, et l'absence de grignotage entre les repas."
);
paragraph(
  "L'idée n'est pas de suivre un régime strict ou de compter chaque calorie, mais d'installer chez vous, à la maison, des habitudes simples qui soutiennent naturellement une meilleure régulation de la faim et de la satiété."
);
doc.moveDown(0.6);
doc.rect(MARGIN, doc.y, PAGE_W - MARGIN * 2, 1).fill(COLORS.sandDark);
doc.moveDown(1);
kicker("Ce que ce guide vous aide à faire");
bulletList([
  "Structurer trois repas simples et réguliers",
  "Réduire naturellement les portions sans frustration",
  "Anticiper les journées chargées sans improviser",
  "Sortir du grignotage automatique",
]);
footer(FOOTER_TITLE, "02");

// ---------- Page 3 : Le programme en 3 étapes ----------
whitePage();
kicker("Le programme en bref");
heading("Trois piliers simples");
paragraph("Ces trois piliers forment la base du Guide Bariatrie Maison. Ils s'appliquent progressivement, à votre rythme.");
doc.moveDown(0.4);

numberedStep(
  1,
  "Structurer",
  "Repas",
  "Organisez 3 repas fixes par jour, à heures régulières, sans grignotage entre eux. La régularité des horaires aide le corps à mieux anticiper la faim et la satiété."
);
numberedStep(
  2,
  "Réduire",
  "Portions",
  "Servez-vous dans une assiette plus petite. Ce simple changement de contenant aide à ajuster naturellement les quantités, sans avoir à peser ou compter."
);
numberedStep(
  3,
  "Anticiper",
  "Organisation",
  "Préparez à l'avance un repas simple pour les jours chargés, afin d'éviter les choix impulsifs ou le grignotage par manque de temps."
);
footer(FOOTER_TITLE, "03");

// ---------- Page 4 : Organiser son assiette ----------
whitePage();
kicker("Mise en pratique");
heading("Organiser une petite assiette");
paragraph(
  "Quelques repères concrets pour appliquer les trois piliers dès aujourd'hui, sans changer complètement votre façon de cuisiner."
);
doc.moveDown(0.3);
bulletList([
  "Utilisez une assiette de 20 à 22 cm de diamètre plutôt qu'une grande assiette",
  "Servez les légumes en premier, ils remplissent une bonne partie de l'assiette",
  "Mangez assise, sans écran, en prenant au moins 15 à 20 minutes",
  "Attendez quelques minutes avant de vous resservir : la satiété arrive avec un léger délai",
  "Gardez un verre d'eau à portée de main pendant le repas",
]);
doc.moveDown(1);
doc.roundedRect(MARGIN, doc.y, PAGE_W - MARGIN * 2, 84, 14).fill(COLORS.sageSoft);
doc
  .fillColor(COLORS.forest)
  .font("Helvetica-Bold")
  .fontSize(12)
  .text(
    "Astuce : préparez le dimanche 2 à 3 repas simples pour la semaine, à conserver au réfrigérateur.",
    MARGIN + 20,
    doc.y + 28,
    { width: PAGE_W - MARGIN * 2 - 40, align: "center" }
  );
footer(FOOTER_TITLE, "04");

// ---------- Page 5 : Checklist quotidienne ----------
whitePage();
kicker("Suivi quotidien");
heading("Votre checklist du jour");
paragraph("Cochez ces trois actions chaque jour dans votre espace GLP21, dans la section Bonus.");
doc.moveDown(0.5);

const checklist = [
  "Préparer des portions plus petites, servies dans une petite assiette",
  "Organiser 3 repas simples sans grignotage entre eux",
  "Préparer à l'avance un repas simple pour les jours chargés",
];
checklist.forEach((item) => {
  const y = doc.y;
  doc.rect(MARGIN, y, 18, 18).lineWidth(1.5).stroke(COLORS.sage);
  doc
    .fillColor(COLORS.forest)
    .font("Helvetica")
    .fontSize(11.5)
    .text(item, MARGIN + 30, y + 3, { width: PAGE_W - MARGIN * 2 - 30, lineGap: 3 });
  doc.y = y + 34;
});
doc.moveDown(1);
kicker("Rappel");
paragraph(
  "Il ne s'agit pas d'être parfaite chaque jour, mais de revenir à ces trois gestes le plus souvent possible pendant les 21 jours."
);
footer(FOOTER_TITLE, "05");

// ---------- Page 6 : Disclaimer / clôture ----------
bgPage(COLORS.forest);
doc.circle(297.5, 260, 70).fill(COLORS.sage);
doc
  .fillColor(COLORS.white)
  .font("Helvetica-Bold")
  .fontSize(20)
  .text("Un pas simple à la fois", MARGIN, 420, { width: PAGE_W - MARGIN * 2, align: "center" });
doc.moveDown(0.8);
doc
  .fillColor(COLORS.sageLight)
  .font("Helvetica")
  .fontSize(12)
  .text("Retrouvez ce bonus et sa checklist dans votre espace GLP21, section Bonus.", {
    width: PAGE_W - MARGIN * 2,
    align: "center",
    lineGap: 4,
  });

doc.moveDown(3);
doc.rect(MARGIN, doc.y, PAGE_W - MARGIN * 2, 1).fillOpacity(0.25).fill(COLORS.sand).fillOpacity(1);
doc.moveDown(1.2);
doc
  .fillColor(COLORS.sand)
  .font("Helvetica")
  .fontSize(9.5)
  .text(
    "GLP21 est un programme d'information et de suivi de routine. Il ne remplace pas un avis médical. En cas de condition médicale, de grossesse, d'allaitement ou de traitement en cours, consultez un professionnel de santé.",
    MARGIN + 20,
    doc.y,
    { width: PAGE_W - MARGIN * 2 - 40, align: "center", lineGap: 3 }
  );

doc.end();
doc.on("end", () => console.log("PDF généré :", OUT_FILE));
