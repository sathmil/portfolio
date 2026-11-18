export const site = {
  name: "sathmi liyanage",
  identity: "computer science @ stanford. building and breaking the systems people depend on.",
  intro:
    "I’m interested in systems and security, especially empirical work on how attacks, abuse, and failures affect real people online. Before this, I did sleep research in a neuroscience lab and evaluated how automated systems hold up when their mistakes matter. Now I’m going deeper into the low-level side: how software actually runs, breaks, and can be made safer.",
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
