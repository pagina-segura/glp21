const base = [
  "Boire un grand verre d'eau au réveil",
  "Suivre la routine matinale GLP21",
  "Attendre 15 minutes avant le petit-déjeuner",
];

const closing = "Compléter le suivi du jour";

const raw = [
  [
    "Activation",
    "Aujourd'hui, l'objectif est de commencer doucement et d'observer comment votre corps réagit à la routine matinale.",
    "Observer votre niveau de faim",
  ],
  [
    "Stabilisation",
    "Votre corps commence à reconnaître la routine. Restez régulière, sans rien forcer.",
    "Respecter les mêmes horaires de repas",
  ],
  [
    "Réponse intestinale",
    "Le microbiote a besoin de régularité. Chaque petit geste soutient votre équilibre intestinal.",
    "Ajouter une portion de légumes verts",
  ],
  [
    "Contrôle de la faim",
    "Aujourd'hui, portez attention aux signaux de faim et de satiété tout au long de la journée.",
    "Manger lentement, sans écran",
  ],
  [
    "Énergie matinale",
    "Une routine matinale stable favorise une énergie plus régulière dès les premières heures.",
    "Faire 5 minutes d'étirements doux",
  ],
  [
    "Réduction du gonflement",
    "Certains gestes simples peuvent soutenir le confort digestif et réduire la sensation de ventre gonflé.",
    "Boire une infusion au gingembre",
  ],
  [
    "Première évaluation",
    "Une semaine vient de s'écouler. Prenez un moment pour observer ce qui a changé.",
    "Relire votre semaine dans le suivi",
  ],
  [
    "Ajustement",
    "Chaque parcours demande des ajustements. Adaptez la routine à ce qui vous convient le mieux.",
    "Adapter une habitude qui vous pèse",
  ],
  [
    "Régularité",
    "La régularité compte plus que l'intensité. Continuez à votre rythme.",
    "Garder les mêmes horaires que d'habitude",
  ],
  [
    "Focus métabolique",
    "Aujourd'hui, on revient à l'essentiel : des repas simples et une routine stable.",
    "Privilégier un repas simple et complet",
  ],
  [
    "Satiété",
    "Une bonne satiété aide à espacer naturellement les repas et les envies.",
    "Ajouter une source de protéines au repas",
  ],
  [
    "Confiance",
    "Vous avez tenu presque deux semaines. Cette régularité mérite d'être reconnue.",
    "Noter une réussite de la semaine",
  ],
  [
    "Rythme",
    "Un bon rythme s'installe quand la routine devient automatique, sans effort supplémentaire.",
    "Marcher 10 minutes après un repas",
  ],
  [
    "Deuxième évaluation",
    "Deuxième point d'étape : comparez votre ressenti à celui du premier jour.",
    "Comparer votre ressenti à la semaine 1",
  ],
  [
    "Accélération",
    "La routine est bien installée. C'est le moment d'affiner encore un peu plus.",
    "Réduire une collation du soir",
  ],
  [
    "Stabilité",
    "Maintenir le cap, sans rien changer, est aussi une forme de progrès.",
    "Maintenir votre routine sans changement",
  ],
  [
    "Discipline simple",
    "Une discipline simple et sans exception aide à ancrer durablement la routine.",
    "Suivre la routine sans exception aujourd'hui",
  ],
  [
    "Équilibre",
    "L'équilibre se construit repas après repas, jour après jour.",
    "Équilibrer votre assiette en trois parties",
  ],
  [
    "Transformation",
    "Prenez un instant pour observer le chemin parcouru depuis le premier jour.",
    "Observer les changements depuis le jour 1",
  ],
  [
    "Préparation finale",
    "Le protocole touche à sa fin. Préparez-vous à faire le bilan de ces 21 jours.",
    "Préparer votre bilan des 21 jours",
  ],
  [
    "Bilan GLP21",
    "Félicitations pour être allée jusqu'au bout. Prenez le temps de faire le bilan complet de votre parcours.",
    "Relire l'ensemble de votre parcours",
  ],
];

export const days = raw.map(([title, intro, themed], i) => ({
  day: i + 1,
  title: `Jour ${i + 1} — ${title}`,
  intro,
  checklist: [...base, themed, closing],
}));

export const getDay = (n) => days.find((d) => d.day === n);
