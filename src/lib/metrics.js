// Simple, transparent scoring used only to personalize the narrative.
// Not a medical calculation of any kind.

function tier(score, [good, medium]) {
  if (score <= good) return 0;
  if (score <= medium) return 1;
  return 2;
}

export function computeMetrics(profile) {
  const durationSeverity = profile.duration ?? 1;
  const hungerSeverity = profile.hunger ?? 1;
  const energySeverity = profile.energy ?? 1;
  const bloatingSeverity = profile.bloating ?? 1;
  const sleepSeverity = profile.sleep ?? 1;
  const diedTried = profile.diets === 0 ? 2 : 0;
  const sugarCravings = profile.hunger === 2 ? 1 : 0;

  const blocageScore = durationSeverity * 2 + diedTried + sugarCravings;
  const blocageLevel = tier(blocageScore, [2, 5]);

  const inflammationScore = bloatingSeverity * 2 + sleepSeverity;
  const inflammationLevel = tier(inflammationScore, [2, 5]);

  const glp1Score = hungerSeverity + energySeverity;
  const glp1Level = tier(glp1Score, [1, 4]);

  const gipScore = bloatingSeverity + sugarCravings * 2 + sleepSeverity;
  const gipLevel = tier(gipScore, [1, 3]);

  const faimLevel = hungerSeverity;
  const energieLevel = energySeverity;

  return {
    blocageMetabolique: {
      label: ["Faible", "Modéré", "Élevé"][blocageLevel],
      level: blocageLevel,
    },
    inflammationIntestinale: {
      label: ["Faible", "Modérée", "Élevée"][inflammationLevel],
      level: inflammationLevel,
    },
    reponseGLP1: {
      label: ["Bonne", "Modérée", "Faible"][glp1Level],
      level: glp1Level,
    },
    reponseGIP: {
      label: ["Stable", "À surveiller", "Instable"][gipLevel],
      level: gipLevel,
    },
    stabiliteFaim: {
      label: ["Élevée", "Modérée", "Faible", "Très faible"][faimLevel],
      level: faimLevel >= 2 ? 2 : faimLevel,
    },
    niveauEnergie: {
      label: ["Bon", "Moyen", "Faible", "Très faible"][energieLevel],
      level: energieLevel >= 2 ? 2 : energieLevel,
    },
  };
}

export const levelStyles = [
  { bg: "bg-sage-soft", text: "text-forest" },
  { bg: "bg-sand-dark", text: "text-forest-dark" },
  { bg: "bg-forest-light", text: "text-white" },
];
