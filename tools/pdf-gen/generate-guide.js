const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");
const { COLORS, PAGE_W, PAGE_H, MARGIN, attachHelpers } = require("./pdf-shared");

const OUT_DIR = path.join(__dirname, "..", "..", "deliverables");
if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });
const OUT_FILE = path.join(OUT_DIR, "GLP21-Guide-Alimentaire-et-Protocole.pdf");
const FOOTER_TITLE = "GLP21 — Guide Alimentaire & Protocole 21 Jours";

const doc = new PDFDocument({ size: "A4", autoFirstPage: false, margin: MARGIN });
doc.pipe(fs.createWriteStream(OUT_FILE));

const { bgPage, whitePage, footer, heading, kicker, paragraph, pill, bulletList, tag, wrapTags } =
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
  .fontSize(13)
  .text("G L P 2 1", MARGIN, 110, { width: PAGE_W - MARGIN * 2, align: "center", characterSpacing: 4 });

doc
  .fillColor(COLORS.white)
  .font("Helvetica-Bold")
  .fontSize(34)
  .text("Guide Alimentaire", MARGIN, 600, { width: PAGE_W - MARGIN * 2, align: "center" });
doc
  .fillColor(COLORS.white)
  .font("Helvetica-Bold")
  .fontSize(34)
  .text("& Protocole 21 Jours", { width: PAGE_W - MARGIN * 2, align: "center" });

doc.moveDown(0.6);
doc
  .fillColor(COLORS.sageLight)
  .font("Helvetica")
  .fontSize(13)
  .text("Votre accompagnement métabolique personnalisé", {
    width: PAGE_W - MARGIN * 2,
    align: "center",
  });

// ---------- Page 2 : Introduction ----------
whitePage();
kicker("Bienvenue");
heading("Votre protocole métabolique de 21 jours");
paragraph(
  "GLP21 vous accompagne pendant 21 jours avec une routine matinale simple, un suivi quotidien et ce guide alimentaire. L'objectif n'est pas de suivre un régime strict, mais de soutenir en douceur votre équilibre : microbiote, satiété, énergie et confort digestif."
);
paragraph(
  "Chaque jour du protocole s'appuie sur des mécanismes naturels du corps féminin : l'équilibre du microbiote intestinal, la réponse des hormones de satiété (GLP-1 et GIP), et le rythme de la faim et de l'énergie tout au long de la journée."
);
paragraph(
  "Ce guide n'a pas vocation à remplacer un avis médical ni à promettre un résultat garanti. Il propose des repères simples, à adapter à votre rythme et à vos besoins, pendant les 21 jours de votre protocole."
);
doc.moveDown(1);
doc.rect(MARGIN, doc.y, PAGE_W - MARGIN * 2, 1).fill(COLORS.sandDark);
doc.moveDown(1);
kicker("Ce que soutient votre routine");
bulletList([
  "Un microbiote intestinal plus équilibré",
  "Une meilleure stabilité de la faim et de la satiété",
  "Une énergie plus régulière au fil de la journée",
  "Un confort digestif retrouvé, jour après jour",
]);
footer(FOOTER_TITLE, "02");

// ---------- Page 3 : Principe de l'assiette ----------
whitePage();
kicker("Repère visuel");
heading("Le principe de l'assiette GLP21");
paragraph(
  "Pas de pesée ni de calcul complexe : à chaque repas principal, composez votre assiette selon ces trois grandes parts. Ce repère simple aide à structurer les repas sans réduire l'alimentation à des chiffres."
);
doc.moveDown(0.5);

const pillY = doc.y;
const pillW = (PAGE_W - MARGIN * 2 - 24) / 3;
pill(MARGIN, pillY, pillW, 76, COLORS.sageSoft, COLORS.forest, "Légumes", "50%");
pill(MARGIN + pillW + 12, pillY, pillW, 76, COLORS.sand, COLORS.forestLight, "Protéines", "25%");
pill(MARGIN + (pillW + 12) * 2, pillY, pillW, 76, COLORS.sandDark, COLORS.forestLight, "Féculents", "25%");
doc.y = pillY + 100;

doc.moveDown(0.6);
kicker("Pourquoi cette répartition");
bulletList([
  "Les légumes apportent des fibres qui soutiennent le microbiote et la satiété",
  "Les protéines favorisent une sensation de satiété plus stable",
  "Les féculents en quantité modérée soutiennent l'énergie sans excès",
]);
footer(FOOTER_TITLE, "03");

// ---------- Page 4 : Aliments favorables / à limiter ----------
whitePage();
kicker("Vos repères alimentaires");
heading("Aliments favorables & aliments à limiter");
doc.moveDown(0.2);

doc.fillColor(COLORS.forest).font("Helvetica-Bold").fontSize(13).text("Aliments favorables");
doc.moveDown(0.4);
wrapTags(
  ["Légumes verts", "Œufs", "Poisson", "Yaourt nature", "Fruits rouges", "Thé vert", "Gingembre", "Cannelle"],
  COLORS.sageSoft,
  COLORS.forest
);

doc.moveDown(0.6);
doc.fillColor(COLORS.forestLight).font("Helvetica-Bold").fontSize(13).text("À limiter pendant le protocole");
doc.moveDown(0.4);
wrapTags(
  ["Aliments ultra-transformés", "Sucre excessif", "Boissons sucrées", "Pain blanc en excès", "Grignotage nocturne"],
  COLORS.sandDark,
  COLORS.forestLight
);

doc.moveDown(0.8);
kicker("Bon à savoir");
paragraph(
  "« Limiter » ne veut pas dire « interdire ». L'objectif est de réduire la fréquence de ces aliments pendant les 21 jours, sans culpabilité, pour laisser à votre corps le temps de retrouver son équilibre."
);
footer(FOOTER_TITLE, "04");

// ---------- Page 5 : Exemple de journée ----------
whitePage();
kicker("Journée type");
heading("Exemple de journée type");
paragraph("Un repère simple, à adapter à votre rythme et à vos préférences.");
doc.moveDown(0.4);

const meals = [
  ["Petit-déjeuner", "7h – 9h", "Œufs ou yaourt nature, fruits rouges, thé vert"],
  ["Déjeuner", "12h – 13h30", "Poisson ou volaille, légumes verts, une portion de féculents"],
  ["Collation (si besoin)", "16h – 17h", "Une poignée d'oléagineux ou un fruit"],
  ["Dîner", "19h – 20h", "Repas léger : légumes, protéine simple, infusion au gingembre"],
];

meals.forEach(([label, time, items]) => {
  const y = doc.y;
  doc.roundedRect(MARGIN, y, PAGE_W - MARGIN * 2, 62, 10).fill(COLORS.sand);
  doc.fillColor(COLORS.forest).font("Helvetica-Bold").fontSize(12.5).text(label, MARGIN + 16, y + 12, { lineBreak: false });
  const timeW = doc.widthOfString(time, { font: "Helvetica", size: 10 }) + 20;
  tag(PAGE_W - MARGIN - timeW - 16, y + 10, time, COLORS.sageSoft, COLORS.forest);
  doc
    .fillColor(COLORS.stone)
    .font("Helvetica")
    .fontSize(10.5)
    .text(items, MARGIN + 16, y + 32, { width: PAGE_W - MARGIN * 2 - 32 });
  doc.y = y + 74;
});
footer(FOOTER_TITLE, "05");

// ---------- Page 6 : Conseils simples ----------
whitePage();
kicker("Habitudes simples");
heading("Conseils pour accompagner votre protocole");
paragraph("Quelques habitudes simples à intégrer progressivement, sans viser la perfection.");
doc.moveDown(0.3);
bulletList([
  "Mangez lentement, en prenant le temps de mâcher",
  "Buvez de l'eau régulièrement tout au long de la journée",
  "Évitez les excès alimentaires le soir",
  "Priorisez des repas simples plutôt que des préparations complexes",
  "Ne cherchez pas la perfection : la régularité compte plus que l'exactitude",
]);
doc.moveDown(1.2);
doc.roundedRect(MARGIN, doc.y, PAGE_W - MARGIN * 2, 90, 14).fill(COLORS.forest);
doc
  .fillColor(COLORS.sand)
  .font("Helvetica-Bold")
  .fontSize(12.5)
  .text("« La régularité est plus importante que la perfection. »", MARGIN + 20, doc.y + 34, {
    width: PAGE_W - MARGIN * 2 - 40,
    align: "center",
  });
footer(FOOTER_TITLE, "06");

// ---------- Page 7 : Disclaimer / clôture ----------
bgPage(COLORS.forest);
doc.circle(297.5, 260, 70).fill(COLORS.sage);
doc
  .fillColor(COLORS.white)
  .font("Helvetica-Bold")
  .fontSize(22)
  .text("Merci de faire confiance à GLP21", MARGIN, 420, { width: PAGE_W - MARGIN * 2, align: "center" });
doc.moveDown(0.8);
doc
  .fillColor(COLORS.sageLight)
  .font("Helvetica")
  .fontSize(12)
  .text(
    "Retrouvez votre suivi quotidien, votre routine du jour et votre progression directement dans votre espace GLP21.",
    { width: PAGE_W - MARGIN * 2, align: "center", lineGap: 4 }
  );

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
