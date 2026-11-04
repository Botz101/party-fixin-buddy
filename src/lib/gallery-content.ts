import imgChairs from "@/assets/svc-chairs.jpg";
import imgTables from "@/assets/svc-tables.jpg";
import imgLinens from "@/assets/gal-linens.jpg";
import imgDanceFloor from "@/assets/svc-dancefloor.jpg";
import imgTents from "@/assets/svc-tents.jpg";
import imgWeddingTent from "@/assets/gal-wedding-tent.jpg";
import imgBackyard from "@/assets/gal-backyard-party.jpg";
import imgDelivery from "@/assets/svc-delivery.jpg";
import imgPlaceSetting from "@/assets/gal-place-setting.jpg";
import imgDancing from "@/assets/gal-dancing.jpg";
import imgTableware from "@/assets/svc-tableware.jpg";
import tent10x10 from "@/assets/tent-10x10.jpg.asset.json";
import tent20x30 from "@/assets/tent-20x30.jpg.asset.json";
import tent20x40 from "@/assets/tent-20x40.jpg.asset.json";
import tent20x20 from "@/assets/tent-20x20.jpg.asset.json";
import flatGoldHammered from "@/assets/131goldhammered-.jpg.asset.json";
import flatJasper from "@/assets/132-jasperflatwareweb-300x300.jpg.asset.json";
import flatAvalon from "@/assets/f-avalon-stainless-1-web-300x300.jpg.asset.json";
import flatBentley from "@/assets/f-bentley-silver-1-web-3-300x288.jpg.asset.json";
import flatBlackGold from "@/assets/f-black-gold-stiletto-1-web-2-300x300.jpg.asset.json";
import flatBlackSilver from "@/assets/f-black-silver-stiletto-1-web-2-300x300.jpg.asset.json";
import flatCroydon from "@/assets/f-croydon-flatware-2-web-300x300.jpg.asset.json";
import flatEmpire from "@/assets/f-empire-stainless-1-web-300x300.jpg.asset.json";
import flatFan from "@/assets/f-fan-stainless-1-web-300x300.jpg.asset.json";
import flatMilano from "@/assets/f-milano-stainless-1-web-2-300x300-2.jpg.asset.json";
import flatRattan from "@/assets/f-rattan-stainless-1-web-300x300.jpg.asset.json";
import flatRegencyGold from "@/assets/f-regency-gold-2-web-1-300x300.jpg.asset.json";
import flatVenice from "@/assets/f-venice-stainless-1-web-1-300x300.jpg.asset.json";
import flatBlackMatte from "@/assets/flatware-black-matte-1-web-1-1-300x300.jpg.asset.json";
import flatCopper from "@/assets/flatware-copper-1-web-1-300x300.jpg.asset.json";
import flatGoldParker from "@/assets/flatware-gold-parker-1-web-1-300x300.jpg.asset.json";
import flatHammeredStainless from "@/assets/hammered-stainless-silverware-1-web-2-300x300.jpg.asset.json";
import chairGoldChiavari from "@/assets/chair-gold-chiavari-resized.jpg.asset.json";
import chairMahoganyChiavari from "@/assets/chair-mahogany-chiavari-resized.jpg.asset.json";
import chairChiavariBallroom from "@/assets/chiavari-classic-ballroom-resized.jpg.asset.json";
import chairSilverChiavari from "@/assets/chair-Bar1.jpg.asset.json";
import chairBlackChiavari from "@/assets/chair-Bar3.jpg.asset.json";
import chairWhiteFolding from "@/assets/chair-pad1-fixed.jpg.asset.json";
import chairBlackFolding from "@/assets/chair-pad2.jpg.asset.json";
import chairMahoganyFolding from "@/assets/chair-pad3.jpg.asset.json";
import chairNaturalFolding from "@/assets/chair-pad4.jpg.asset.json";
import chairSamsonite from "@/assets/chair-samsonite-zoomed.jpg.asset.json";
import chairChildrensChiavari from "@/assets/chair-childrens-chiavari-zoomed.jpg.asset.json";
import tableBanquet from "@/assets/table-banquet.png.asset.json";
import tableCocktail from "@/assets/table-cocktail.png.asset.json";
import tableRound from "@/assets/table-round.png.asset.json";
import tableHalfRound from "@/assets/table-half-round-new.jpg.asset.json";
import tableConference from "@/assets/table-conference-new.jpg.asset.json";
import tableChildrens from "@/assets/table-childrens.png.asset.json";

export type GalleryCategory =
  | "Tents"
  | "Tables"
  | "Chairs"
  | "Tableware"
  | "Dance Floors"
  | "Delivery & Setup";

export type GalleryPhoto = {
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  link?: string;
  sizeColumns?: { label: string; sizes: string[] }[];
};

export const galleryCategories: GalleryCategory[] = [
  "Tents",
  "Tables",
  "Chairs",
  "Tableware",
  "Dance Floors",
  "Delivery & Setup",
];

export const galleryPhotos: GalleryPhoto[] = [
  {
    src: tent10x10.url,
    alt: "White 10x10 pop-up canopy tent set up on a lawn",
    caption: "Canopy\nSize: 10'x10''",
    category: "Tents",
  },
  {
    src: tent20x30.url,
    alt: "White 20x30 frame tent over a dance floor",
    caption: "Frame tent\nSize: 20'x30''",
    category: "Tents",
  },
  {
    src: tent20x40.url,
    alt: "White 20x40 frame tent set with tables and chairs",
    caption: "Frame tent\nSize: 20'x40''",
    category: "Tents",
  },
  {
    src: tent20x20.url,
    alt: "White 20x20 frame tent set up for an event",
    caption: "Frame tent\nSize: 20'x20''",
    category: "Tents",
  },
  {
    src: imgWeddingTent,
    alt: "Wedding reception under a white pole tent lit with string lights",
    caption: "Tented wedding reception in Stamford",
    category: "Tents",
  },
  {
    src: imgTents,
    alt: "White event tent set up on a green lawn",
    caption: "Frame tent ready for an afternoon celebration",
    category: "Tents",
  },
  {
    src: imgBackyard,
    alt: "Backyard birthday party with folding tables, colorful linens and balloons",
    caption: "Backyard birthday with tables, chairs and a canopy",
    category: "Tents",
  },
  {
    src: imgChairs,
    alt: "Rows of gold Chiavari chairs at an event",
    caption: "Chiavari chairs lined up for the ceremony",
    category: "Chairs",
  },
  {
    src: chairSilverChiavari.url,
    alt: "Silver Chiavari chair with elegant spindle back",
    caption: "White Chiavari classic ballroom\u00a0",
    category: "Chairs",
  },
  {
    src: chairBlackChiavari.url,
    alt: "Black Chiavari chair with elegant spindle back",
    caption: "Black Chiavari classic ballroom",
    category: "Chairs",
  },
  {
    src: chairGoldChiavari.url,
    alt: "Gold Chiavari chair with elegant spindle back",
    caption: "Gold Chiavari classic ballroom",
    category: "Chairs",
  },
  {
    src: chairMahoganyChiavari.url,
    alt: "Mahogany Chiavari chair with elegant spindle back",
    caption: "Mahogany Chiavari classic ballroom",
    category: "Chairs",
  },
  {
    src: chairChiavariBallroom.url,
    alt: "Chiavari ballroom chairs in gold, black, white, mahogany and silver",
    caption: "Chiavari classic ballroom",
    category: "Chairs",
  },
  {
    src: chairWhiteFolding.url,
    alt: "White resin padded folding chair",
    caption: "White padded folding chair",
    category: "Chairs",
  },
  {
    src: chairBlackFolding.url,
    alt: "Black resin padded folding chair",
    caption: "Black padded folding chair",
    category: "Chairs",
  },
  {
    src: chairMahoganyFolding.url,
    alt: "Mahogany wood padded folding chair",
    caption: "Mahogany padded folding chair",
    category: "Chairs",
  },
  {
    src: chairNaturalFolding.url,
    alt: "Natural wood padded folding chair",
    caption: "Natural padded folding chair",
    category: "Chairs",
  },
  {
    src: chairSamsonite.url,
    alt: "White plastic Samsonite folding chair",
    caption: "White Samsonite folding chair",
    category: "Chairs",
  },
  {
    src: chairChildrensChiavari.url,
    alt: "Children's white Chiavari ballroom chair",
    caption: "Children's white Chiavari ballroom chair",
    category: "Chairs",
  },
  {
    src: imgLinens,
    alt: "Round banquet table with elegant linens",
    caption: "Linens of all colors, fabric, & prints",
    category: "Tables",
    link: "https://fabric-collection.com/",
  },
  {
    src: imgTables,
    alt: "Round banquet tables dressed with white linens",
    caption: "Round banquet tables with crisp linens",
    category: "Tables",
  },
  {
    src: tableBanquet.url,
    alt: "Rectangular banquet folding table",
    caption: "Rectangular",
    category: "Tables",
    sizeColumns: [
      { label: "4'", sizes: ["4'x30''"] },
      { label: "6'", sizes: ["6'x24''", "6'x30''", "6'x36''", "6'x42''"] },
      { label: "8'", sizes: ["8'x18''", "8'x24''", "8'x30''", "8'x36''", "8'x42''"] },
    ],
  },
  {
    src: tableRound.url,
    alt: "Round wooden table tops in multiple sizes",
    caption: "Round\nSize: 30''; 36''; 42''; 48''; 54''; 60''; 66''; 72''; 84''",
    category: "Tables",
  },
  {
    src: tableCocktail.url,
    alt: "Cocktail tables with round tops",
    caption: "Cocktail\nSize: 24''; 30''; 36''\nHeight: 30''; 42''",
    category: "Tables",
  },
  {
    src: tableHalfRound.url,
    alt: "Nested half-round wooden folding tables in multiple sizes",
    caption: "Half-round\nSize: 42''; 48''; 60''; 72''; 84''",
    category: "Tables",
  },
  {
    src: tableConference.url,
    alt: "Long rectangular conference folding table with light wood top",
    caption: "Conference\nSize: 6'x18''; 8'x18''",
    category: "Tables",
  },
  {
    src: tableChildrens.url,
    alt: "Long children's folding table",
    caption: "Children's\nSize: 6'x30''",
    category: "Tables",
  },
  {
    src: imgPlaceSetting,
    alt: "Elegant place setting with gold flatware and glassware",
    caption: "Polished place settings down to the last fork",
    category: "Tableware",
  },
  {
    src: imgTableware,
    alt: "Close-up of plates, glassware and flatware on a table",
    caption: "Plates, glassware and serving pieces",
    category: "Tableware",
  },
  {
    src: imgDancing,
    alt: "Guests dancing on a wooden dance floor under string lights",
    caption: "Dance floor in full swing",
    category: "Dance Floors",
  },
  {
    src: imgDanceFloor,
    alt: "Portable wooden dance floor with string lights above",
    caption: "Portable dance floor installed and ready",
    category: "Dance Floors",
  },
  {
    src: flatGoldHammered.url,
    alt: "Gold hammered flatware set",
    caption: "Gold Hammered flatware",
    category: "Tableware",
  },
  {
    src: flatJasper.url,
    alt: "Jasper gold flatware set",
    caption: "Jasper gold flatware",
    category: "Tableware",
  },
  {
    src: flatAvalon.url,
    alt: "Avalon stainless flatware set",
    caption: "Avalon stainless flatware",
    category: "Tableware",
  },
  {
    src: flatBentley.url,
    alt: "Bentley silver flatware set",
    caption: "Bentley silver flatware",
    category: "Tableware",
  },
  {
    src: flatBlackGold.url,
    alt: "Black and gold Stiletto flatware set",
    caption: "Black & Gold Stiletto flatware",
    category: "Tableware",
  },
  {
    src: flatBlackSilver.url,
    alt: "Black and silver Stiletto flatware set",
    caption: "Black & Silver Stiletto flatware",
    category: "Tableware",
  },
  {
    src: flatCroydon.url,
    alt: "Croydon flatware set",
    caption: "Croydon flatware",
    category: "Tableware",
  },
  {
    src: flatEmpire.url,
    alt: "Empire stainless flatware set",
    caption: "Empire stainless flatware",
    category: "Tableware",
  },
  {
    src: flatFan.url,
    alt: "Fan stainless flatware set",
    caption: "Fan stainless flatware",
    category: "Tableware",
  },
  {
    src: flatMilano.url,
    alt: "Milano stainless flatware set",
    caption: "Milano stainless flatware",
    category: "Tableware",
  },
  {
    src: flatRattan.url,
    alt: "Rattan stainless flatware set",
    caption: "Rattan stainless flatware",
    category: "Tableware",
  },
  {
    src: flatRegencyGold.url,
    alt: "Regency gold ornate flatware set",
    caption: "Regency Gold flatware",
    category: "Tableware",
  },
  {
    src: flatVenice.url,
    alt: "Venice stainless flatware set",
    caption: "Venice stainless flatware",
    category: "Tableware",
  },
  {
    src: flatBlackMatte.url,
    alt: "Black matte flatware set",
    caption: "Black Matte flatware",
    category: "Tableware",
  },
  {
    src: flatCopper.url,
    alt: "Copper flatware set",
    caption: "Copper flatware",
    category: "Tableware",
  },
  {
    src: flatGoldParker.url,
    alt: "Gold Parker flatware set",
    caption: "Gold Parker flatware",
    category: "Tableware",
  },
  {
    src: flatHammeredStainless.url,
    alt: "Hammered stainless flatware set",
    caption: "Hammered Stainless flatware",
    category: "Tableware",
  },
  {
    src: imgDelivery,
    alt: "Rental equipment being unloaded from a delivery truck",
    caption: "Delivery and setup throughout Fairfield County",
    category: "Delivery & Setup",
  },
];
