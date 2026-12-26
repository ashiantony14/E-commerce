// Put real photos in /public/images and set `image: "/images/mug.jpg"`.
// Without an image, the card shows a colour placeholder based on `tone`.
export const products = [
  {
    id: 1,
    name: "Cute Pink Rose & Butterfly  Black Gel Pens ",
    price: 99,
    
    category: "pencil",
    badge: "Bestseller",
    tone: "pen",
    image: "/images/pen2.webp",
  },
  {
    id: 2,
    name: "Cute Erasable Gel Pens",
    price:99,
    
    category: "pencil",
    badge: "",
    tone: "pen",
    image: "/images/pen.webp",
  },
  {
    id: 3,
    name: " Unicorn Dream HB Pencil  ",
    price: 198,
    
    category: "pencil",
    badge: "New",
    tone: "pencil",
    image: "/images/pencil.webp",
  },
  {
    id: 4,
    name: "Cute Bunny Magic Writing Pencil",
    price: 248,
  
    category: "pencil",
    badge: "",
    tone: "pencil",
    image: "/images/pencil2.webp",
  },
  {
    id: 5,
    name: "Cute Transparent Little White Cat Diary  ",
    price:399,
    
    category: "note",
    
    tone: "note",
    image: "/images/notebook.webp",
  },
  {
    id: 6,
    name: " Dot Grid Notebook Spiral ",
    price: 448,
    
    category: "note",
    badge: "",
    tone: "notebook",
    image: "/images/notebook2.webp",
  },
  {
    id: 7,
    name: "Cubic Multicolour Sticky Notes",
    price: 168,
    
    category: "stickynotes",
    badge: "",
    tone: "stickynotes",
    image: "/images/stickynote.webp",
  },
  {
    id: 8,
    name: "Sticky Notes Set Multicolour",
    price: 120,
    
    category: "stickynotes",
   
    tone: "stickynotes",
    image: "/images/stickynotes2.webp",
  }
];
export default products;
export const categories = [
  
  { id: "note", label: "Notebooks & Journals" },
  { id: "pencil", label: "Pens & Pencils" },
  { id: "art", label: "Art Supplies" },
  { id: "highlighters", label: "Highlighters" },
  {id:"stickynotes",label:"Sticky Notes"},
  {id:"desk",label:"Desk Accessories"},
  {id:"pouch",label:"Pencil Pouches"},
  {id:"stickers",label:"Stickers"},
  {id:"planner",label:"Planners & Diaries"},
  {id:"gift",label:"Gift Sets"}
];
