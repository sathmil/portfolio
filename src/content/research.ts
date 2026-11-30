export type ResearchEntry = {
  title: string;
  affiliation: string;
  body: string[];
  link?: { label: string; to: string; external?: boolean };
  secondaryLink?: { label: string; to: string; external?: boolean };
};

export type ResearchArea = {
  area: string;
  entries: ResearchEntry[];
};

export const researchAreas: ResearchArea[] = [
  {
    area: "evaluating ai feedback in education",
    entries: [
      {
        title: "does an llm judge agree with expert teachers?",
        affiliation: "In progress · 2026",
        body: [
          "Building a rubric for tutoring feedback on buggy student code, and comparing LLM-judge scores against human grading to find where automated evaluation diverges from expert judgment.",
          "The longer-term question: when an LLM judges feedback on student code, does it agree with expert teachers, and does that feedback actually help students learn?",
        ],
      },
    ],
  },
  {
    area: "reliability of automated analysis",
    entries: [
      {
        title: "evaluating the reliability of automated sleep staging",
        affiliation: "Research Assistant, Stanford Heller Laboratory · april — september 2026",
        body: [
          "Built a Python pipeline to validate Somnivore, an ML-based sleep-stage classifier, against expert-corrected ground truth across 2.0M+ epochs from 47 recordings — 93.7% overall agreement, Cohen's κ of 0.88.",
          "Those aggregate numbers hid a dose-dependent failure: REM detection was stable from saline through 4 ng of apamin, then collapsed 32 points at 5 ng (77.9% → 45.7%), with REM misread as Wake rather than NREM. Raw automated scores alone would have flipped the study's conclusion at 2 ng and 5 ng.",
          "Presented at the Stanford Biology Summer Undergraduate Research Program (BSURP), with Elsa Pittaras and H. Craig Heller.",
          "The same question now drives my work on evaluating AI feedback in education.",
        ],
        link: { label: "read the technical case study", to: "/work/somnivore" },
        secondaryLink: { label: "view the research poster", to: "/somnivore-poster.pdf", external: true },
      },
    ],
  },
  {
    area: "environmental health and kidney disease",
    entries: [
      {
        title: "occupational heat exposure and kidney health in sri lanka",
        affiliation: "Stanford Center for Tubulointerstitial Kidney Disease · 2026 (completed)",
        body: [
          "Contributed to a Stanford–Sri Lanka research collaboration investigating chronic kidney disease of unknown etiology (CKDu) among agricultural workers in rural Sri Lanka.",
          "Participated in weekly research meetings and contributed to the design of a longitudinal study integrating occupational heat exposure, environmental measurements, wearable physiological monitoring, self-reported symptoms, and kidney biomarkers. Developed a proposal examining the relationship between heat exposure, physiological strain, and kidney health.",
          "This work strengthened my interest in using quantitative methods to investigate clinically important questions in populations often underrepresented in biomedical research.",
        ],
      },
    ],
  },
  {
    area: "human variation and the representativeness of research data",
    entries: [
      {
        title: "how representative is human biometric data?",
        affiliation: "University of Kelaniya · 2023 — 2025",
        body: [
          "First-author research examining craniofacial variation among Sri Lanka's Indigenous Vedda community. I built and analyzed an original set of craniofacial measurements and examined how variation is distributed across the population.",
          "The work resulted in a first-author publication in the International Journal of Morphology (2024) and was presented at the annual meeting of the American Association of Biological Anthropologists (AABA). It shaped my interest in how well scientific datasets represent the populations they describe, and in the people research may overlook.",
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
