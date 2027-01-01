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

export const pulled = "1 Jan 2027";

export const brief =
  "AE exclusive Keldor returned to stock at the Funko Shop. Space Sanrio Mystery Pops arrived in hand including the chase. Target listed the Bluey Pop, Ron Weasley with Wand opened for preorder, and Dungeons & Dragons Dragon Wyrmlings went up for preorder in Australia. Collectors shared New Year hopes for more grails in 2027.";

export const articles: Article[] = [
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
    id: "gachiakuta-wave-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Full wave of Gachiakuta Funko POPs shown",
    source: "@funkonews.bsky.social",
    when: "31 Dec 2026",
    text: "Funko shows off the full wave of GACHIAKUTA POPs! Grab them below!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5wfohtagk2i",
  },
  {
    id: "misa-amane-gs-bsky",
    lane: "limited",
    where: "bluesky",
    title: "GameStop exclusive Misa Amane now live in stock",
    source: "@funkonews.bsky.social",
    when: "31 Dec 2026",
    text: "Now Live! GS exclusive Misa Amane POP! 📓🖤 In stock at the Funko Shop below ~ The one we’ve been waiting for..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5wutklqwk2n",
  },
];
