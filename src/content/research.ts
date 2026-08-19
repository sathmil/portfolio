export type ResearchEntry = {
  title: string;
  affiliation: string;
  body: string[];
  link?: { label: string; to: string };
};

export const currentResearch: ResearchEntry[] = [
  {
    title: "sleep + computational research",
    affiliation: "Stanford Heller Laboratory · 2025 — present",
    body: [
      "Work on automated sleep staging: parsing EEG/EMG recordings, comparing automated Wake/NREM/REM classifications against human-corrected scores, and analyzing how classifier behavior shifts across experimental conditions.",
      "The current thread is validation — establishing where automated scores can be used directly, and where an experiment's interpretation would change if they were.",
    ],
    link: { label: "read the technical case study", to: "/work/somnivore" },
  },
];

export const previousResearch: ResearchEntry[] = [
  {
    title: "how representative is human biometric data?",
    affiliation: "University of Kelaniya · 2023 — 2025",
    body: [
      "Craniofacial variation among Sri Lanka's Indigenous Vedda community. I built and analyzed an original craniofacial dataset and examined how variation is distributed across the population.",
      "The work resulted in a first-author publication in the International Journal of Morphology. It was a morphology study, not a machine learning one — but the question of whose bodies end up inside reference datasets is part of why I still think about it.",
    ],
  },
  {
    title: "cultural anthropology",
    affiliation: "Sri Lanka · 2022 — 2024",
    body: [
      "Interviews with members of Sri Lanka's Indigenous population examining changes and continuities in religion and worldview, with accompanying autoethnographic and documentary work.",
    ],
  },
  {
    title: "anticancer research",
    affiliation: "computational chemistry · 2022",
    body: [
      "Computational study of arsenoplatins using SwissTargetPrediction and SwissADME to estimate solubility, pharmacokinetics, and plausible targets.",
    ],
  },
  {
    title: "earlier research",
    affiliation: "Illinois Institute of Technology · research internship",
    body: ["A summer research internship — the first place I worked in a lab at all."],
  },
];
