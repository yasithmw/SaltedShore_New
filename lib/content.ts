// Single source of truth for editable site content.
// Swap copy / flavors here without touching the section components.

export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: "Flavors", href: "#flavors" },
  { label: "Our Story", href: "#about" },
  { label: "Visit", href: "#visit" },
];

export type Flavor = {
  id: string;
  name: string;
  badge: string;
  tags: string[];
  desc: string;
  price: string;
  placeholder: string;
};

export const flavors: Flavor[] = [
  {
    id: "c2-f1",
    name: "King Coconut",
    badge: "vegan!",
    tags: ["Dairy free", "Best seller"],
    desc: "Thambili churned silky-smooth with a pinch of sea salt. Tastes like the beach.",
    price: "Rs 650",
    placeholder: "Flavor photo",
  },
  {
    id: "c2-f2",
    name: "Mango Surf",
    badge: "juicy",
    tags: ["Vegan", "Gluten free"],
    desc: "Ripe island mango and a squeeze of lime. Sunshine in a cone, basically.",
    price: "Rs 650",
    placeholder: "Flavor photo",
  },
  {
    id: "c2-f3",
    name: "Salted Caramel",
    badge: "gooey",
    tags: ["Gluten free"],
    desc: "Slow-cooked kithul caramel with flaky sea salt. Dangerously good.",
    price: "Rs 720",
    placeholder: "Flavor photo",
  },
];

export type AboutPoint = {
  title: string;
  body: string;
  cap: string;
  icon: "clock" | "drop" | "wave";
};

export const aboutPoints: AboutPoint[] = [
  {
    title: "Churned daily",
    body: "Made fresh each morning before we open the doors. Never yesterday's batch.",
    cap: "every morning!",
    icon: "clock",
  },
  {
    title: "Real island fruit",
    body: "Mango, coconut, passionfruit — straight from growers down the road, never a tin.",
    cap: "grown nearby",
    icon: "drop",
  },
  {
    title: "Steps from the surf",
    body: "Grab a cone, cross the road, dig your toes in the sand. That's the whole plan.",
    cap: "by the waves",
    icon: "wave",
  },
];

export const marqueeItems: string[] = [
  "King Coconut",
  "Sea Salt Caramel",
  "Mango Surf",
  "Passionfruit Tide",
  "Lime & Mint Breeze",
  "Watermelon Wave",
];

export const shop = {
  where: ["Mirissa–Weligama Rd", "Weligama 81700"],
  hours: "Daily · 10am — 10pm",
  social: "@saltedshore.lk",
};

export type FooterSticker = { label: string; href: string };

export const footerStickers: FooterSticker[] = [
  { label: "Flavors", href: "#flavors" },
  { label: "Our Story", href: "#about" },
  { label: "Find More Breeze", href: "#flavors" },
  { label: "Visit", href: "#visit" },
  { label: "Open 10–10", href: "#visit" },
  { label: "@saltedshore.lk", href: "#top" },
];
