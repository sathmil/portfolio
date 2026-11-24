export const site = {
  name: "sathmi liyanage",
  identity: "computer science @ stanford. testing whether the automated systems people depend on actually work.",
  intro:
    "Sathmi studies how automated systems fail when their mistakes matter, from AI that gives students feedback to the software and security systems people rely on. In a neuroscience lab, she found that a sleep-scoring classifier with high overall agreement broke down silently under specific conditions. Now she’s asking the same question of educational AI: when an LLM judges feedback on student code, does it agree with expert teachers, and does that feedback actually help students learn?",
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
