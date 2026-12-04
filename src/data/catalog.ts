export type Finish = "matte" | "metallic" | "flocked" | "glow" | "chrome";
export type ExclusiveKind = "none" | "retailer" | "convention" | "shared";
export type Condition = "Mint" | "Near Mint" | "Good" | "Damaged";
export type Platform = "eBay" | "Whatnot" | "Mercari" | "Shop" | "Other";
export type Production = "Vaulted" | "In production" | "Retired";

export type Sale = {
  date: string;
  price: number;
  condition: Condition;
  platform: Platform;
};

export type Palette = { head: string; body: string; accent: string };

export type Figure = {
  id: string;
  number: string;
  name: string;
  character: string;
  characterKey: string;
  series: string;
  line: "Pop!" | "Soda" | "Bitty Pop";
  license: string;
  year: number;
  country: string;
  familyId: string;
  variant: string;
  isChase: boolean;
  chaseRatio?: string;
  exclusiveKind: ExclusiveKind;
  retailer?: string;
  convention?: string;
  editionSize?: number;
  sticker?: string;
  upc?: string;
  boxStyle?: string;
  msrp: number;
  production: Production;
  finish: Finish;
  size: string;
  palette: Palette;
  notes: string;
  sales: Sale[];
};

export type SetList = {
  id: string;
  name: string;
  blurb: string;
  recordIds: string[];
};

export type FloorItem = {
  recordId: string;
  qty: number;
  box: Condition;
  paid: number;
  side: "have" | "want" | "sale";
  ask?: number;
};

export type SampleShelf = {
  id: string;
  name: string;
  place: string;
  note: string;
  items: FloorItem[];
};

type Draft = {
  id: string;
  number: string;
  name: string;
  character: string;
  characterKey: string;
  series: string;
  license: string;
  year: number;
  familyId: string;
  variant: string;
  finish: Finish;
  palette: Palette;
  notes: string;
  base: number;
  seed: number;
  isChase?: boolean;
  chaseRatio?: string;
  exclusiveKind?: ExclusiveKind;
  retailer?: string;
  convention?: string;
  editionSize?: number;
  sticker?: string;
  boxStyle?: string;
  msrp?: number;
  line?: "Pop!" | "Soda" | "Bitty Pop";
  country?: string;
  production?: Production;
  size?: string;
};

function fig(d: Draft): Figure {
  return {
    id: d.id,
    number: d.number,
    name: d.name,
    character: d.character,
    characterKey: d.characterKey,
    series: d.series,
    line: d.line ?? "Pop!",
    license: d.license,
    year: d.year,
    country: d.country ?? "United States",
    familyId: d.familyId,
    variant: d.variant,
    isChase: d.isChase ?? false,
    chaseRatio: d.chaseRatio,
    exclusiveKind: d.exclusiveKind ?? "none",
    retailer: d.retailer,
    convention: d.convention,
    editionSize: d.editionSize,
    sticker: d.sticker,
    boxStyle: d.boxStyle,
    msrp: d.msrp ?? 0,
    production: d.production ?? "Vaulted",
    finish: d.finish,
    size: d.size ?? "Standard",
    palette: d.palette,
    notes: d.notes,
    sales: [],
  };
}

export const figures: Figure[] = [
  // ... existing figures up to F000125 ...
  fig({
    id: "F000126",
    number: "1317",
    name: "Nuka Girl",
    character: "Nuka Girl",
    characterKey: "nuka-girl",
    series: "Games",
    license: "Fallout",
    year: 2026,
    familyId: "nuka-girl-fallout",
    variant: "Standard",
    finish: "matte",
    palette: { head: "#F5DEB3", body: "#FFFFFF", accent: "#FFA500" },
    base: 0,
    seed: 126,
    notes: "Pop! Games mold of Nuka Girl from Fallout, put on sale November 27 2026. Source: retailer announcements including EB Games and FunkoPOP News. Guide average is not a logged sale.",
    size: "Standard",
    production: "In production",
    msrp: 14.99,
    line: "Pop!",
  }),
  fig({
    id: "F000127",
    number: "1649",
    name: "Red Guardian",
    character: "Red Guardian",
    characterKey: "red-guardian",
    series: "Marvel",
    license: "Avengers: Doomsday",
    year: 2026,
    familyId: "red-guardian-doomsday",
    variant: "GameStop Exclusive",
    finish: "matte",
    palette: { head: "#8B0000", body: "#8B0000", accent: "#C0C0C0" },
    base: 0,
    seed: 127,
    notes: "GameStop exclusive limited edition Pop! Marvel mold of Red Guardian from Avengers: Doomsday, 9500 pieces, dropping November 28 2026. Source: FunkoPOP News and pops.today. Guide average is not a logged sale.",
    size: "Standard",
    production: "In production",
    msrp: 0,
    exclusiveKind: "retailer",
    retailer: "GameStop",
    editionSize: 9500,
    line: "Pop!",
  }),
  fig({
    id: "F000128",
    number: "2127",
    name: "Gaear Grimsrud",
    character: "Gaear Grimsrud",
    characterKey: "gaear-grimsrud",
    series: "Movies",
    license: "Fargo",
    year: 2026,
    familyId: "gaear-grimsrud-fargo",
    variant: "Standard",
    finish: "matte",
    palette: { head: "#D2B48C", body: "#F0E68C", accent: "#2F4F4F" },
    base: 0,
    seed: 128,
    notes: "Pop! Movies mold of Gaear Grimsrud from Fargo, put on sale around November 27 2026. Source: Funko shop and retailer announcements. Guide average is not a logged sale.",
    size: "Standard",
    production: "In production",
    msrp: 14.99,
    line: "Pop!",
  }),
  fig({
    id: "F000129",
    number: "2570",
    name: "Saul with Nico Robin",
    character: "Jaguar D. Saul",
    characterKey: "saul-nico-robin",
    series: "Animation",
    license: "One Piece",
    year: 2026,
    familyId: "saul-nico-robin-onepiece",
    variant: "Super",
    finish: "matte",
    palette: { head: "#FF8C00", body: "#F5DEB3", accent: "#000000" },
    base: 0,
    seed: 129,
    notes: "Pop! Super 6-inch Animation mold of Jaguar D. Saul holding young Nico Robin from One Piece, put on sale November 30 2026. Source: Funko shop, FYE, and retailer announcements. Guide average is not a logged sale.",
    size: "6-inch",
    production: "In production",
    msrp: 24.99,
    line: "Pop!",
  }),
  fig({
    id: "F000130",
    number: "2612",
    name: "Misa Amane (Sitting)",
    character: "Misa Amane",
    characterKey: "misa-amane-sitting",
    series: "Animation",
    license: "Death Note",
    year: 2026,
    familyId: "misa-amane-deathnote",
    variant: "GameStop Exclusive",
    finish: "matte",
    palette: { head: "#FFE4B5", body: "#000000", accent: "#8B0000" },
    base: 0,
    seed: 130,
    notes: "Pop! Animation mold of sitting Misa Amane from Death Note, GameStop exclusive put on sale November 30 2026. Source: GameStop and Funko announcements. Guide average is not a logged sale.",
    size: "Standard",
    production: "In production",
    msrp: 15.99,
    exclusiveKind: "retailer",
    retailer: "GameStop",
    line: "Pop!",
  }),
  fig({
    id: "F000131",
    number: "2581",
    name: "David Martinez with HJKE-11 Yukimura",
    character: "David Martinez",
    characterKey: "david-martinez",
    series: "Animation",
    license: "Cyberpunk Edgerunners",
    year: 2026,
    familyId: "david-martinez-cyberpunk",
    variant: "Toy Temple Exclusive",
    finish: "matte",
    palette: { head: "#FFDBAC", body: "#FFD700", accent: "#00FFFF" },
    base: 0,
    seed: 131,
    notes: "Pop! Animation mold of David Martinez with Yukimura from Cyberpunk Edgerunners, Toy Temple exclusive put on sale December 2 2026, with glow-in-the-dark chase. Source: Funko POP News. Guide average is not a logged sale.",
    size: "Standard",
    production: "In production",
    msrp: 0,
    exclusiveKind: "retailer",
    retailer: "Toy Temple",
    line: "Pop!",
  }),
  fig({
    id: "F000132",
    number: "2511",
    name: "Doma with War Fans",
    character: "Doma",
    characterKey: "doma",
    series: "Animation",
    license: "Demon Slayer",
    year: 2026,
    familyId: "doma-demon-slayer",
    variant: "Chalice Collectibles Exclusive",
    finish: "matte",
    palette: { head: "#FFFFFF", body: "#8B0000", accent: "#FFD700" },
    base: 0,
    seed: 132,
    notes: "Pop! Animation mold of Doma with War Fans from Demon Slayer, Chalice Collectibles exclusive put on sale December 2 2026, with glow-in-the-dark chase. Source: Funko POP News. Guide average is not a logged sale.",
    size: "Standard",
    production: "In production",
    msrp: 0,
    exclusiveKind: "retailer",
    retailer: "Chalice Collectibles",
    line: "Pop!",
  }),
  fig({
    id: "F000133",
    number: "n/a",
    name: "Roronoa Zoro in Crow's Nest",
    character: "Roronoa Zoro",
    characterKey: "roronoa-zoro-crows-nest",
    series: "Animation",
    license: "One Piece",
    year: 2026,
    familyId: "roronoa-zoro-onepiece",
    variant: "Nooks",
    finish: "matte",
    palette: { head: "#90EE90", body: "#FFFFFF", accent: "#000000" },
    base: 0,
    seed: 133,
    notes: "Pop! Nooks Animation mold of Roronoa Zoro in Crow's Nest from One Piece, available for preorder December 2 2026. Source: Funko POP News and One Piece Merch News. Guide average is not a logged sale.",
    size: "Standard",
    production: "In production",
    msrp: 0,
    line: "Pop!",
  }),
  fig({
    id: "F000134",
    number: "n/a",
    name: "General Franky and Franky",
    character: "Franky",
    characterKey: "franky-bitty",
    series: "Animation",
    license: "One Piece",
    year: 2026,
    familyId: "franky-onepiece",
    variant: "Bitty",
    finish: "matte",
    palette: { head: "#FFA500", body: "#0000FF", accent: "#FFFF00" },
    base: 0,
    seed: 134,
    notes: "Bitty Pop! mold of General Franky and Franky from One Piece, available for preorder December 2 2026. Source: Funko POP News and One Piece Merch News. Guide average is not a logged sale.",
    size: "Bitty",
    production: "In production",
    msrp: 0,
    line: "Bitty Pop",
  }),
  fig({
    id: "F000135",
    number: "n/a",
    name: "Glamrock Freddy with Gregory",
    character: "Glamrock Freddy",
    characterKey: "glamrock-freddy-gregory",
    series: "Games",
    license: "Five Nights at Freddy's",
    year: 2026,
    familyId: "glamrock-freddy-fnaf",
    variant: "Bitty",
    finish: "matte",
    palette: { head: "#FFD700", body: "#FF4500", accent: "#FFFFFF" },
    base: 0,
    seed: 135,
    notes: "Bitty Pop! mold of Glamrock Freddy with Gregory from Five Nights at Freddy's, available for preorder December 2 2026. Source: Funko POP News and public announcements. Guide average is not a logged sale.",
    size: "Bitty",
    production: "In production",
    msrp: 0,
    line: "Bitty Pop",
  }),
  fig({
    id: "F000136",
    number: "2473",
    name: "Son Goku (Frieza Saga)",
    character: "Son Goku",
    characterKey: "son-goku-frieza-saga",
    series: "Animation",
    license: "Dragon Ball",
    year: 2026,
    familyId: "goku-frieza-saga",
    variant: "Standard",
    finish: "matte",
    palette: { head: "#000000", body: "#FFA500", accent: "#0000FF" },
    base: 0,
    seed: 136,
    notes: "Pop! Animation mold of Son Goku from Dragon Ball Z Frieza Saga, put on sale at Funko shop December 2026. Source: Funko shop product page. Guide average is not a logged sale.",
    size: "Standard",
    production: "In production",
    msrp: 14.99,
    line: "Pop!",
  }),
  fig({
    id: "F000137",
    number: "2474",
    name: "Vegeta (Frieza Saga)",
    character: "Vegeta",
    characterKey: "vegeta-frieza-saga",
    series: "Animation",
    license: "Dragon Ball",
    year: 2026,
    familyId: "vegeta-frieza-saga",
    variant: "Standard",
    finish: "matte",
    palette: { head: "#000000", body: "#FFFFFF", accent: "#0000FF" },
    base: 0,
    seed: 137,
    notes: "Pop! Animation mold of Vegeta from Dragon Ball Z Frieza Saga, put on sale at Funko shop December 2026. Source: Funko shop product page. Guide average is not a logged sale.",
    size: "Standard",
    production: "In production",
    msrp: 14.99,
    line: "Pop!",
  }),
  fig({
    id: "F000138",
    number: "2475",
    name: "Son Gohan (Frieza Saga)",
    character: "Son Gohan",
    characterKey: "son-gohan-frieza-saga",
    series: "Animation",
    license: "Dragon Ball",
    year: 2026,
    familyId: "gohan-frieza-saga",
    variant: "Standard",
    finish: "matte",
    palette: { head: "#000000", body: "#FFA500", accent: "#0000FF" },
    base: 0,
    seed: 138,
    notes: "Pop! Animation mold of Son Gohan from Dragon Ball Z Frieza Saga, put on sale at Funko shop December 2026. Source: Funko shop product page. Guide average is not a logged sale.",
    size: "Standard",
    production: "In production",
    msrp: 14.99,
    line: "Pop!",
  }),
  fig({
    id: "F000139",
    number: "2476",
    name: "Frieza (Frieza Saga)",
    character: "Frieza",
    characterKey: "frieza-frieza-saga",
    series: "Animation",
    license: "Dragon Ball",
    year: 2026,
    familyId: "frieza-frieza-saga",
    variant: "Standard",
    finish: "matte",
    palette: { head: "#FFFFFF", body: "#FFFFFF", accent: "#800080" },
    base: 0,
    seed: 139,
    notes: "Pop! Animation mold of Frieza from Dragon Ball Z Frieza Saga, put on sale at Funko shop December 2026. Source: Funko shop product page. Guide average is not a logged sale.",
    size: "Standard",
    production: "In production",
    msrp: 14.99,
    line: "Pop!",
  }),
  fig({
    id: "F000140",
    number: "2477",
    name: "Krillin (Frieza Saga)",
    character: "Krillin",
    characterKey: "krillin-frieza-saga",
    series: "Animation",
    license: "Dragon Ball",
    year: 2026,
    familyId: "krillin-frieza-saga",
    variant: "Standard",
    finish: "matte",
    palette: { head: "#FFDBAC", body: "#FFA500", accent: "#000000" },
    base: 0,
    seed: 140,
    notes: "Pop! Animation mold of Krillin from Dragon Ball Z Frieza Saga, put on sale at Funko shop December 2026. Source: Funko shop product page. Guide average is not a logged sale.",
    size: "Standard",
    production: "In production",
    msrp: 14.99,
    line: "Pop!",
  }),
  fig({
    id: "F000141",
    number: "1336",
    name: "Baba Chops",
    character: "Baba Chops",
    characterKey: "baba-chops",
    series: "Games",
    license: "Poppy Playtime",
    year: 2026,
    familyId: "baba-chops-poppy",
    variant: "Web Exclusive",
    finish: "matte",
    palette: { head: "#FFFFFF", body: "#000000", accent: "#FF0000" },
    base: 0,
    seed: 141,
    notes: "Pop! Games mold of Baba Chops from Poppy Playtime, web exclusive put on sale at Funko shop December 2026. Source: Funko shop product page. Guide average is not a logged sale.",
    size: "Standard",
    production: "In production",
    msrp: 14.99,
    exclusiveKind: "retailer",
    retailer: "Funko Shop",
    line: "Pop!",
  }),
  fig({
    id: "F000142",
    number: "1567",
    name: "Luau Stitch (Diamond Collection)",
    character: "Stitch",
    characterKey: "luau-stitch-diamond",
    series: "Disney",
    license: "Lilo & Stitch",
    year: 2026,
    familyId: "luau-stitch-disney",
    variant: "Diamond Collection",
    finish: "chrome",
    palette: { head: "#1E90FF", body: "#1E90FF", accent: "#FF69B4" },
    base: 0,
    seed: 142,
    notes: "Pop! Disney mold of Luau Stitch Diamond Collection from Lilo & Stitch, previously Funko flagship exclusive now available online at Funko shop December 4 2026. Source: Funko Finderz posts and product images. Guide average is not a logged sale.",
    size: "Standard",
    production: "In production",
    msrp: 0,
    exclusiveKind: "retailer",
    retailer: "Funko Shop",
    line: "Pop!",
  }),
  fig({
    id: "F000143",
    number: "n/a",
    name: "Hatbox Ghost (Glow-in-the-Dark)",
    character: "Hatbox Ghost",
    characterKey: "hatbox-ghost-gitd",
    series: "Disney",
    license: "The Haunted Mansion",
    year: 2026,
    familyId: "hatbox-ghost-haunted",
    variant: "Glow-in-the-Dark",
    finish: "glow",
    palette: { head: "#E0FFFF", body: "#000000", accent: "#00FFFF" },
    base: 0,
    seed: 143,
    notes: "Pop! Disney mold of Hatbox Ghost Glow-in-the-Dark from The Haunted Mansion, Funko HQ exclusive now available online December 4 2026. Source: Funko POP Hunters and Funko Finderz. Guide average is not a logged sale.",
    size: "Standard",
    production: "In production",
    msrp: 0,
    exclusiveKind: "retailer",
    retailer: "Funko HQ",
    line: "Pop!",
  }),
  fig({
    id: "F000144",
    number: "n/a",
    name: "Doctor Doom (Doomsday)",
    character: "Doctor Doom",
    characterKey: "doctor-doom-doomsday-diecast",
    series: "Marvel",
    license: "Avengers: Doomsday",
    year: 2026,
    familyId: "doctor-doom-doomsday",
    variant: "Die-Cast Web Exclusive",
    finish: "metallic",
    palette: { head: "#C0C0C0", body: "#228B22", accent: "#000000" },
    base: 0,
    seed: 144,
    notes: "Pop! Die-Cast mold of Doctor Doom from Avengers: Doomsday, web exclusive available for pre-order at Funko shop December 4 2026 for $49.99. Source: Funko shop product page and Toys Tracker. Guide average is not a logged sale.",
    size: "Standard",
    production: "In production",
    msrp: 49.99,
    exclusiveKind: "retailer",
    retailer: "Funko Shop",
    line: "Pop!",
  }),
];

export const sets: SetList[] = [

  {
    id: "set-frieza-saga-2026",
    name: "Dragon Ball Z Frieza Saga Wave",
    blurb: "2026 Pop! Animation wave of Dragon Ball Z Frieza Saga figures including Goku, Vegeta, Gohan, Frieza, and Krillin.",
    recordIds: ["F000136", "F000137", "F000138", "F000139", "F000140"],
  },
];

// rest of the file
