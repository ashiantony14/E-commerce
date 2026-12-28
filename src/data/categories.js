// Put in src/data/categories.js
// Each filter "key" must match a property name in your products.
export const categories = {
  "notebooks-journals": { name: "Notebooks & Journals", filters: [
    { key: "size", label: "Size", options: ["A4", "A5", "A6"] },
    { key: "paper", label: "Page type", options: ["Ruled", "Dotted", "Plain"] },
    { key: "cover", label: "Cover", options: ["Hardcover", "Softcover", "Spiral"] } ] },
  "pens-pencils": { name: "Pens & Pencils", filters: [
    { key: "type", label: "Type", options: ["Gel pen", "Ball pen", "Fountain pen", "Mechanical pencil","Brush pen","wooden pencil"] },
    { key: "ink", label: "Ink colour", options: ["Black", "Blue", "Multicolour"] },
    { key: "tip", label: "Tip size", options: ["0.38 mm", "0.5 mm", "0.7 mm"] } ] },
  "highlighters": { name: "Highlighters", filters: [
    { key: "shade", label: "Shade", options: ["Pastel", "Neon", "Vintage"] },
    { key: "tip", label: "Tip", options: ["Chisel", "Dual tip"] },
    { key: "pack", label: "Pack size", options: ["Single", "Set of 6", "Set of 12"] } ] },
  "sticky-notes": { name: "Sticky Notes", filters: [
    { key: "shape", label: "Shape", options: ["Square", "Cartoon", "Page flags"] },
    { key: "theme", label: "Theme", options: ["Animals", "Fruits", "Plain pastel"] } ] },
  "art-supplies": { name: "Art Supplies", filters: [
    { key: "type", label: "Type", options: ["Markers", "Paints", "Colour pencils", "Washi tape","Brushes","Watercolours","Acrylic paints","canvas"] },
    { key: "level", label: "Skill level", options: ["Beginner", "Artist"] } ] },
  "pencil-pouches": { name: "Pencil Pouches", filters: [
    { key: "material", label: "Material", options: ["Canvas", "PU leather", "Plush"] },
    { key: "capacity", label: "Capacity", options: ["Small", "Medium", "Large"] } ] },
  "desk-accessories": { name: "Desk Accessories", filters: [
    { key: "type", label: "Type", options: ["Organiser", "Pen stand", "Stapler", "Tape dispenser"] },
    { key: "colour", label: "Colour", options: ["Pink", "Blue", "White"] } ] },
  "stickers": { name: "Stickers", filters: [
    { key: "theme", label: "Theme", options: ["Floral", "Animals", "Vintage"] },
    { key: "finish", label: "Finish", options: ["Matte", "Glossy", "Transparent"] } ] },
  "planners-diaries": { name: "Planners & Diaries", filters: [
    { key: "layout", label: "Layout", options: ["Daily", "Weekly", "Monthly"] },
    { key: "dated", label: "Dating", options: ["Dated", "Undated"] } ] },
  "gift-sets": { name: "Gift Sets", filters: [
    { key: "occasion", label: "Occasion", options: ["Birthday", "Back to school", "Festive"] },
    { key: "recipient", label: "For", options: ["Kids", "Teens", "Adults"] } ] },
  "school-supplies": { name: "School Supplies", filters: [
    { key: "type", label: "Type", options: [ "Eraser", "Ruler"] },
    { key: "colour", label: "Colour", options: ["Pink", "Blue", "White"] } ] },
};
import { CATEGORIES } from "./catalog";

export function filtersFor(params) {
  const selected = params.getAll("category");
  if (selected.length !== 1) return [];
  const name = CATEGORIES.find((c) => c.slug === selected[0])?.name.trim();
  return Object.values(categories).find((c) => c.name === name)?.filters ?? [];
}