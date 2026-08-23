import {
  Tent,
  Armchair,
  Table2,
  UtensilsCrossed,
  Music,
  Truck,
} from "lucide-react";

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Check Dates", href: "#booking" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export const services = [
  {
    icon: Tent,
    title: "Tents & Canopies",
    description:
      "Elegant frame and pole tents in a range of sizes to keep your guests comfortable rain or shine.",
  },
  {
    icon: Armchair,
    title: "Chairs",
    description:
      "Folding chairs, Chiavari chairs, and padded seating options to match any event style.",
  },
  {
    icon: Table2,
    title: "Tables & Linens",
    description:
      "Round, rectangular, and cocktail tables with crisp linens in classic and festive colors.",
  },
  {
    icon: UtensilsCrossed,
    title: "Tableware",
    description:
      "Plates, flatware, glassware, and serving pieces so every place setting looks polished.",
  },
  {
    icon: Music,
    title: "Dance Floors",
    description:
      "Portable dance floors and staging to create a dedicated space for toasts and dancing.",
  },
  {
    icon: Truck,
    title: "Delivery & Setup",
    description:
      "Reliable delivery, professional setup, and prompt breakdown throughout Fairfield County.",
  },
];

export const reviews = [
  {
    text: "We had a very good experience renting chairs and tables for our church function.",
    author: "Google Reviewer",
    rating: 5,
  },
];
