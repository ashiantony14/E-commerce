export const slides = [
  { title: ["Your Everyday", "Dose of Creativity."], text: "Thoughtfully curated stationery for dreamers, planners and creators.", image: "/images/diary.jpeg" },
  { title: ["Beautiful Pages,", "Endless Possibilities."], text: "Notebooks and journals for all your thoughts.", image: "/images/notebook.webp" },
  { title: ["Add Colour", "To Your Ideas."], text: "Everything you need to create something wonderful.", image: "/images/pen.webp" ,size: "fit"},
];

// `id` must match product.category in products.js
export const shopCategories = [
  ["note", "Notebooks & Journals", "/images/note-logo.jpeg"],
  ["pencil", "Pens & Pencils", "/images/pen-logo.jpeg"],
  ["highlighters", "Highlighters", "/images/highlighter-logo.jpeg"],
  ["stickynotes", "Sticky Notes", "/images/stickynote-logo.jpeg"],
  ["art", "Art Supplies", "/images/art-logo.jpeg"],
  ["pouch", "Pencil Pouches", "/images/pouch-logo.jpeg"],
  ["desk", "Desk Accessories", "/images/desk-logo.jpeg"],
  ["school", "School Supplies", "/images/write-logo.jpeg"],
  ["stickers", "Stickers", "/images/stickers-logo.jpeg"],
  ["planner", "Planners & Diaries", "/images/planners-logo.jpeg"],
  ["gift", "Gift Sets", "/images/gift-logo.jpeg"],
].map(([id, label, image]) => ({ id, label, image }));

export const palette = [
  ["rose", "#bd7377"], ["sage", "#737a62"], ["lilac", "#b7a1c2"],
  ["cream", "#f8e3c8"], ["blue", "#9fb6cf"], ["wine", "#6b2f38"],
].map(([id, hex]) => ({ id, hex }));

export const moods = [
  { label: "Study Mode", category: "note", image: "/images/study.jpeg" },
  { label: "Cute Vibes", category: "stickers", image: "/images/cute.jpeg" },
  { label: "Artistic Soul", category: "art", image: "/images/artistic.jpeg" },
  { label: "Desk Glow", category: "desk", image: "/images/glow.jpeg" },
];

export const reviews = [
  { name: "Priya S.", text: "Scriblo has the cutest stationery ever! Love the quality." },
  { name: "Ananya K.", text: "Super fast delivery and such adorable packaging!" },
  { name: "Meera T.", text: "Finally a stationery store that feels aesthetic." },
];
