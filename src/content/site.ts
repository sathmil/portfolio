import resumeAsset from "@/assets/resume.pdf.asset.json";

export const site = {
  name: "sathmi liyanage",
  identity: "computer science @ stanford. researcher, engineer, and occasional writer.",
  resumeUrl: resumeAsset.url,
  links: {
    github: "https://github.com/sathmiliyanage",
    linkedin: "https://www.linkedin.com/in/sathmiliyanage",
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
