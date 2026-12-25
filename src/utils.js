const NAMES = [
  "Samira Moss",
  "Maya Patel",
  "Jules Lee",
  "Ari Nguyen",
  "Rina Morales",
  "Noor Khan",
  "Theo Brown",
  "Lena Ortiz",
  "Kofi Mensah",
  "Dana Cruz",
];
const TAGS = ["React", "Field notes", "JavaScript", "CSS"];

export const authorOf = (p) => p.author || NAMES[p.id % NAMES.length];
export const tagOf = (p) =>
  p.tags && p.tags[0]
    ? p.tags[0].charAt(0).toUpperCase() + p.tags[0].slice(1)
    : TAGS[p.id % TAGS.length];
export const initials = (n) =>
  n
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
export const readTime = (p) =>
  `${Math.max(1, Math.round(p.body.split(" ").length / 40))} min read`;
export const pretty = (s) => s.charAt(0).toUpperCase() + s.slice(1);
