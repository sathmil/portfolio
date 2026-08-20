export type ResearchEntry = {
  title: string;
  affiliation: string;
  body: string[];
  link?: { label: string; to: string; external?: boolean };
};

export const currentResearch: ResearchEntry[] = [
  {
    title: "sleep + computational research",
    affiliation: "Stanford Heller Laboratory · April 2026 — present",
    body: [
      "Work on automated sleep staging and experimental EEG/EMG analysis, including parsing recordings, comparing automated Wake/NREM/REM classifications with human-corrected scores, and examining how classifier behavior shifts across experimental conditions.",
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
    link: {
      label: "read the paper",
      to: "https://intjmorphol.com/wp-content/uploads/2024/12/Art_24_426_2024.pdf",
      external: true,
    },
  },
  {
    title: "cultural anthropology",
    affiliation: "Sri Lanka · 2023 — 2025",
    body: [
      "Interviews with members of Sri Lanka's Indigenous Vedda community examining changes and continuities in religion and worldview, with accompanying ethnographic and autoethnographic work.",
    ],
  },
  {
    title: "anticancer research",
    affiliation: "Northeastern Illinois University · 2024 — 2025",
    body: [
      "Computational and chemistry work investigating arsenoplatins, including SwissTargetPrediction to explore potential targets and SwissADME to examine properties including solubility.",
    ],
  },
  {
    title: "earlier research",
    affiliation: "Illinois Institute of Technology · Summer 2022",
    body: [
      "A research internship in Food Science and Nutrition involving measurement of fasted blood glucose and exposure to wet-lab methods.",
    ],
  },
];
