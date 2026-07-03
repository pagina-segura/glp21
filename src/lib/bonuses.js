export const bonuses = [
  {
    id: "ventre-plat",
    title: "Défi Ventre Plat",
    description:
      "Une routine légère de 15 minutes par jour pour renforcer la posture, activer le corps et accompagner votre protocole.",
    icon: "sparkles",
    intro:
      "Ce défi ne remplace pas une activité physique complète : c'est une routine courte, pensée pour réveiller le corps en douceur et soutenir votre posture pendant les 21 jours.",
    program: [
      { title: "Échauffement", duration: "3 min", detail: "Rotation des épaules, du bassin et respiration profonde." },
      { title: "Activation du centre", duration: "7 min", detail: "Gainage doux, pont fessier, respiration abdominale." },
      { title: "Retour au calme", duration: "5 min", detail: "Étirements du dos et de la posture, respiration lente." },
    ],
    checklist: [
      "5 minutes de respiration abdominale",
      "5 minutes de gainage doux",
      "5 minutes d'étirements de posture",
    ],
  },
  {
    id: "bariatrie-maison",
    title: "Guide Bariatrie Maison",
    description:
      "Un guide pratique avec des stratégies simples pour organiser vos repas sans régime extrême.",
    icon: "book",
    intro:
      "Inspiré des principes utilisés après une chirurgie bariatrique — non pas pour les reproduire, mais pour emprunter leur logique de simplicité : petites portions, repas structurés, sans grignotage.",
    program: [
      { title: "Structurer", duration: "Repas", detail: "3 repas fixes par jour, à heures régulières, sans grignotage entre eux." },
      { title: "Réduire", duration: "Portions", detail: "Servir dans une assiette plus petite pour ajuster naturellement les quantités." },
      { title: "Anticiper", duration: "Organisation", detail: "Préparer à l'avance un repas simple pour les jours chargés." },
    ],
    checklist: [
      "Préparer des portions plus petites, servies dans une petite assiette",
      "Organiser 3 repas simples sans grignotage entre eux",
      "Préparer à l'avance un repas simple pour les jours chargés",
    ],
  },
  {
    id: "anti-firmicutes",
    title: "Liste Anti-Firmicutes",
    description:
      "Une liste simple d'aliments et habitudes qui peuvent aider à soutenir l'équilibre intestinal.",
    icon: "leaf",
    intro:
      "Certaines familles de bactéries intestinales (dont les Firmicutes) sont associées à un microbiote moins équilibré. Ces choix simples peuvent aider à soutenir un meilleur équilibre au quotidien.",
    program: [
      { title: "Fermentés", duration: "Chaque jour", detail: "Yaourt nature, choucroute douce, kéfir si toléré." },
      { title: "Fibres", duration: "Chaque repas", detail: "Légumes verts, légumineuses, fruits rouges." },
      { title: "Sucres raffinés", duration: "À réduire", detail: "Limiter les sucres et farines très raffinées sur la journée." },
    ],
    checklist: [
      "Ajouter une portion de légumes fermentés (yaourt nature, choucroute douce)",
      "Réduire les sucres raffinés sur une journée",
      "Ajouter une source de fibres à chaque repas principal",
    ],
  },
  {
    id: "sommeil-metabolisme",
    title: "Routine Sommeil & Métabolisme",
    description:
      "Quelques habitudes nocturnes pour améliorer le repos et soutenir votre énergie le lendemain.",
    icon: "moon",
    intro:
      "Un sommeil de meilleure qualité soutient l'équilibre hormonal et l'énergie du lendemain. Cette routine du soir prépare le corps à un repos plus profond.",
    program: [
      { title: "Déconnexion", duration: "30 min avant", detail: "Éteindre les écrans, tamiser les lumières." },
      { title: "Dîner léger", duration: "Le soir", detail: "Éviter les repas lourds ou tardifs." },
      { title: "Régularité", duration: "Chaque soir", detail: "Se coucher à une heure stable, même le week-end." },
    ],
    checklist: [
      "Éteindre les écrans 30 minutes avant le coucher",
      "Éviter les repas lourds en soirée",
      "Se coucher à une heure régulière ce soir",
    ],
  },
];

export const getBonus = (id) => bonuses.find((b) => b.id === id);
