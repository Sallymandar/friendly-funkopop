export type Lane = "drops" | "limited" | "trades";
export type Where = "x" | "bluesky" | "web";

export type Article = {
  id: string;
  lane: Lane;
  where: Where;
  title: string;
  source: string;
  when: string;
  text: string;
  url: string;
  note?: string;
};

export const pulled = "2 Jan 2027";

export const brief =
  "Metallic Star Wars Funko Pops including Battle Droid with C-3PO and flying R2-D2 were announced to go live next week. A 25th Anniversary limited edition Cinnamoroll Pop of 5,000 is set to drop on January 20. Helluva Boss Pops are landing next week with reveals coming soon. Target listed the Bluey Pop, Dungeons & Dragons Dragon Wyrmlings opened for preorder in Australia, and a Dragon Ball Super Saiyan 3 Goku glow chase exclusive was previewed.";

export const articles: Article[] = [
  {
    id: "metallic-starwars-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Metallic Star Wars Funko Pops going live next week",
    source: "@funkonews.bsky.social",
    when: "1 Jan 2027",
    text: "These are the metallic droids you're looking for! New Star Wars Funko POPs! Going live next week.. ~ Metallic Battle Droid & C-3PO ~ Metallic K-3PO ~ Metallic R5-D4 w/ Mouse Droid ~ Metallic R2-D2 Flying",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5z7avvmgk2u",
  },
  {
    id: "cinnamoroll-le-bsky",
    lane: "limited",
    where: "bluesky",
    title: "25th Anniversary LE 5,000 Cinnamoroll Funko POP dropping 1/20",
    source: "@funkonews.bsky.social",
    when: "1 Jan 2027",
    text: "In hand with the adorable new 25th Anniversary LE 5,000 Cinnamoroll Funko POP! Dropping 1/20 ~ Thanks to @funkovuha",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5yx4vnrrc2q",
  },
  {
    id: "helluva-boss-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Helluva Boss Funko Pops landing next week",
    source: "@funkonews.bsky.social",
    when: "31 Dec 2026",
    text: "Here they come.. Helluva Boss Funko POPs! Landing next week .. reveals in a few days ~ ~ Blitzø ~ Millie ~ Moxxie ~ Stolas ~ Loona",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5ykyj4sdk2p",
  },
  {
    id: "bluey-target-x",
    lane: "drops",
    where: "x",
    title: "Bluey Pop available at Target",
    source: "@ToysTracker",
    when: "1 Jan 2027",
    text: "Target [$14.99]: Funko POP! Animation: Bluey • Bluey Vinyl Figure #2524",
    url: "https://x.com/ToysTracker/status/2138960774844575759",
    note: "Retail list price from tracker; affiliate link.",
  },
  {
    id: "dnd-wyrmlings-x",
    lane: "drops",
    where: "x",
    title: "D&D Dragon Wyrmlings open for preorder",
    source: "@titanpopculture",
    when: "1 Jan 2027",
    text: "New Dungeons & Dragons Funko Pop! Dragon Wyrmlings are open for PRE-ORDER! Red Dragon Wyrmling – AU$23.99 Black Dragon Wyrmling – AU$37.99 ETA 31 Jan 2027",
    url: "https://x.com/titanpopculture/status/2138953471814516887",
    note: "Australian prices; pre-order. Free shipping on orders from $100.",
  },
  {
    id: "ss3-goku-glow-x",
    lane: "limited",
    where: "x",
    title: "Dragon Ball Z SS3 Goku glow chase exclusive pre-release",
    source: "@MarcTheLlama91",
    when: "2 Jan 2027",
    text: "Dragon Ball Z Super Saiyan 3 Goku 2659 Glow Chase Funko Pop! @ToyTempleAz Toy Exclusive Pre Release! Is it worth picking up? Check out the glow and UV light test!",
    url: "https://x.com/MarcTheLlama91/status/2139179879346184282",
    note: "Pre-release preview; YouTube video linked in original post.",
  },
  {
    id: "keldor-ae-x",
    lane: "limited",
    where: "x",
    title: "AE exclusive Keldor now in stock",
    source: "@JonFunkos",
    when: "1 Jan 2027",
    text: "In Stock: AE exclusive Keldor! https://funko.com/pop-keldor/96761.html #Funko #MOTU",
    url: "https://x.com/JonFunkos/status/2138877673594314875",
  },
  {
    id: "sanrio-mystery-x",
    lane: "limited",
    where: "x",
    title: "Space Sanrio Mystery Pops in hand including chase",
    source: "@FunkoPOPsNews",
    when: "1 Jan 2027",
    text: "In hand and OOB with the new Space Sanrio Mystery Funko POPs! Including the chase! Available below..",
    url: "https://x.com/FunkoPOPsNews/status/2138844003235926209",
    note: "Affiliate links in original post.",
  },
  {
    id: "pop-in-stock-x",
    lane: "trades",
    where: "x",
    title: "New Pop In Stock marketplace launched for collectors",
    source: "@HoardioHQ",
    when: "2 Jan 2027",
    text: "Introducing the New Pop In Stock! A new public marketplace where collectors and independent sellers can create their own stores, list their items, and connect with potential buyers.",
    url: "https://x.com/HoardioHQ/status/2139244522596905462",
    note: "Platform connects buyers and sellers; transactions handled directly between parties.",
  },
  {
    id: "year-end-sale-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Funko’s Year-End Sale now live",
    source: "@funkonews.bsky.social",
    when: "31 Dec 2026",
    text: "Now live! Funko’s Year-End Sale! Head to the links below.. All ~ fnkpp.com/FSS Exclusives ~ fnkpp.com/FSExS Loungefly ~ fnkpp.com/LSS",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5ydr6evas2e",
    note: "Affiliate links in original post.",
  },
  {
    id: "mecha-godzilla-ebay-x",
    lane: "trades",
    where: "x",
    title: "Metallic Mechagodzilla EE Exclusive listed on eBay",
    source: "@4STEK",
    when: "2 Jan 2027",
    text: "SKREEEEONK but in metallic. Check out Funko Pop! Movies Godzilla Mechagodzilla #1564 EE Exclusive Limited Edition NIB",
    url: "https://x.com/4STEK/status/2139248175152054288",
    note: "Asking price on eBay listing; screenshot or link in original post.",
  },
  {
    id: "ron-weasley-pre-x",
    lane: "drops",
    where: "x",
    title: "Ron Weasley with Wand (HBO) preorder",
    source: "@ToysTracker",
    when: "1 Jan 2027",
    text: "Funko [$14.99]: Pop! Ron Weasley with Wand (HBO Original) [Pre-order]",
    url: "https://x.com/ToysTracker/status/2138845486341623976",
    note: "Retail list price from tracker; affiliate link. Pre-order.",
  },
];
