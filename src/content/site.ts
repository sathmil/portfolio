export const site = {
  name: "sathmi liyanage",
  identity: "computer science @ stanford. building and studying intelligent systems that people can trust.",
  intro:
    "I'm interested in machine learning, information retrieval, and how computational tools shape decisions — particularly in healthcare. My work spans search infrastructure, clinical research, and evaluating automated systems when their failures have real consequences.",
  resumeUrl: "/resume.pdf",
  links: {
    github: "https://github.com/sathmil",
    linkedin: "https://linkedin.com/in/sathmi",
    email: "mailto:sathmi@stanford.edu",
  },
};

export const nav = [
  { label: "work", to: "/work" },
  { label: "research", to: "/research" },
  { label: "writing", to: "/writing" },
  { label: "about", to: "/about" },
  { label: "now", to: "/now" },
] as const;
