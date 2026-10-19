export type ResearchEntry = {
  title: string;
  affiliation: string;
  body: string[];
  link?: { label: string; to: string; external?: boolean };
};

export type ResearchArea = {
  area: string;
  entries: ResearchEntry[];
};

export const researchAreas: ResearchArea[] = [
  {
    area: "machine learning in biomedical research",
    entries: [
      {
        title: "validating automated sleep-stage classification",
        affiliation: "Stanford Heller Laboratory · 2026",
        body: [
          "Evaluating the reliability of automated sleep-stage classification across experimental conditions. Developed a Python pipeline to validate more than 2 million sleep epochs, identifying model failures that aggregate performance metrics obscured.",
        ],
        link: { label: "read the technical case study", to: "/work/somnivore" },
      },
    ],
  },
  {
    area: "environmental health and kidney disease",
    entries: [
      {
        title: "chronic kidney disease of unknown etiology in sri lanka",
        affiliation: "Stanford Wu Tsai Human Performance Alliance · 2026",
        body: [
          "Research involving chronic kidney disease of unknown etiology in Sri Lanka, examining occupational heat exposure, physiological strain, and potential relationships with kidney health.",
        ],
      },
    ],
  },
  {
    area: "human variation and representation in research",
    entries: [
      {
        title: "how representative is human biometric data?",
        affiliation: "University of Kelaniya · 2023 — 2025",
        body: [
          "First-author research examining craniofacial variation among Sri Lanka's Indigenous Vedda community. I built and analyzed an original craniofacial dataset and examined how variation is distributed across the population.",
          "The work resulted in a first-author publication in the International Journal of Morphology. It shaped my interest in the representativeness of scientific datasets and the populations that research may overlook.",
        ],
        link: {
          label: "read the paper",
          to: "https://intjmorphol.com/wp-content/uploads/2024/12/Art_24_426_2024.pdf",
          external: true,
        },
      },
    ],
  },
];

export const earlierResearch: ResearchEntry[] = [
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
    title: "food science and nutrition internship",
    affiliation: "Illinois Institute of Technology · Summer 2022",
    body: [
      "A research internship in Food Science and Nutrition involving measurement of fasted blood glucose and exposure to wet-lab methods.",
    ],
  },
];
