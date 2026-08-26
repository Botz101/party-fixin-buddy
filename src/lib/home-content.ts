import {
  Tent,
  Armchair,
  Table2,
  UtensilsCrossed,
  Music,
  Truck,
} from "lucide-react";

import imgTents from "@/assets/svc-tents.jpg";
import imgChairs from "@/assets/svc-chairs.jpg";
import imgTables from "@/assets/svc-tables.jpg";
import imgTableware from "@/assets/svc-tableware.jpg";
import imgDanceFloor from "@/assets/svc-dancefloor.jpg";
import imgDelivery from "@/assets/svc-delivery.jpg";

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Check Dates", href: "#booking" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export const services = [
  {
    image: imgTents,
    icon: Tent,
    title: "Tents & Canopies",
    galleryCategory: "Tents",
    description:
      "Elegant frame and pole tents in a range of sizes to keep your guests comfortable rain or shine.",
  },
  {
    image: imgChairs,
    icon: Armchair,
    title: "Chairs",
    galleryCategory: "Tables & Chairs",
    description:
      "Folding chairs, Chiavari chairs, and padded seating options to match any event style.",
  },
  {
    image: imgTables,
    icon: Table2,
    title: "Tables & Linens",
    galleryCategory: "Tables & Chairs",
    description:
      "Round, rectangular, and cocktail tables with crisp linens in classic and festive colors.",
  },
  {
    image: imgTableware,
    icon: UtensilsCrossed,
    title: "Tableware",
    galleryCategory: "Tableware",
    description:
      "Plates, flatware, glassware, and serving pieces so every place setting looks polished.",
  },
  {
    image: imgDanceFloor,
    icon: Music,
    title: "Dance Floors",
    galleryCategory: "Dance Floors",
    description:
      "Portable dance floors and staging to create a dedicated space for toasts and dancing.",
  },
  {
    image: imgDelivery,
    icon: Truck,
    title: "Delivery & Setup",
    galleryCategory: "Delivery & Setup",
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
