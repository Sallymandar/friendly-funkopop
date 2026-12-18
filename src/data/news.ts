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

export const pulled = "18 Dec 2026";

export const brief =
  "First looks arrived for Dune: Part Three Funko Pops featuring Paul Atreides and Hayt, set to go live at 9AM PT tomorrow. BoxLunch exclusives for Transformed Okarun from Dandadan and SSGSS Vegito were announced with expected drop times. Target exclusive Flocked Bullseye as Yoda and GameStop exclusive Ace from One Piece went live. A metallic Chase Dalek from Doctor Who is landing, and Premium Starscourge Radahn is available for pre-order on Funko.";

export const articles: Article[] = [
  {
    id: "dune-bsky",
    lane: "drops",
    where: "bluesky",
    title: "First Look at Dune: Part Three Funko Pops",
    source: "@funkonews.bsky.social",
    when: "18 Dec 2026",
    text: "First Look! Dune: Part Three Funko POPs! 🏜️🪱 He who controls the spice controls the universe.. tomorrow 9AM PT!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4w52x7w2s2a",
    note: "Affiliate links. Going live tomorrow at 9AM PT.",
  },
  {
    id: "dalek-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Metallic Chase Dalek Funko Pop now landing",
    source: "@funkonews.bsky.social",
    when: "18 Dec 2026",
    text: "Closer look at the new Metallic Chase Dalek Funko POP! Now landing .. available below ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4w3r3vxxk2d",
    note: "Affiliate. Doctor Who metallic chase.",
  },
  {
    id: "ace-bsky",
    lane: "limited",
    where: "bluesky",
    title: "GameStop Exclusive Ace One Piece Funko Pop now live",
    source: "@funkonews.bsky.social",
    when: "17 Dec 2026",
    text: "Now Live! GameStop Exclusive Ace One Piece Funko POP! 🔥🏴‍☠️ I'm going to live a life with no regrets!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4v34svy5k2b",
    note: "Affiliate. GameStop exclusive.",
  },
  {
    id: "yoda-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Target Exclusive Flocked Bullseye Yoda Funko Pop now live",
    source: "@funkonews.bsky.social",
    when: "17 Dec 2026",
    text: "Now Live! Target Exclusive Flocked Bullseye Yoda Funko POP! 🎯✨ Do or do not..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4uye2kfus2s",
    note: "Affiliate. Target exclusive flocked version.",
  },
  {
    id: "okarun-x",
    lane: "limited",
    where: "x",
    title: "First look at BoxLunch exclusive Transformed Okarun",
    source: "@FunkoPOPsNews",
    when: "18 Dec 2026",
    text: "First look! Box Lunch exclusive Transformed Okarun Funko POP! 👻⚡ What a drag... Going live soon!",
    url: "https://x.com/FunkoPOPsNews/status/2133775481099206825",
    note: "Affiliate. BoxLunch exclusive.",
  },
  {
    id: "vegito-x",
    lane: "drops",
    where: "x",
    title: "BoxLunch exclusive SSGSS Vegito expected to drop tomorrow",
    source: "@DisTrackers",
    when: "18 Dec 2026",
    text: "Good news! BoxLunch exclusive SSGSS Vegito is expected to drop online tomorrow at 8AM PT! Link will show Pop at drop time.",
    url: "https://x.com/DisTrackers/status/2133771216548950231",
    note: "Affiliate. Expected drop time.",
  },
  {
    id: "dune-x",
    lane: "drops",
    where: "x",
    title: "First Look at Dune Part Three Pops including Paul Atreides and Hayt",
    source: "@FunkoPOPsNews",
    when: "18 Dec 2026",
    text: "First Look! Dune: Part Three Funko POPs! 🏜️🪱 He who controls the spice controls the universe.. tomorrow 9AM PT!",
    url: "https://x.com/FunkoPOPsNews/status/2133778010742366412",
    note: "Affiliate. Going live tomorrow at 9AM PT.",
  },
  {
    id: "yoda-preorder-x",
    lane: "limited",
    where: "x",
    title: "Target Exclusive Bullseye as Yoda available for preorder",
    source: "@LVFunkoholics",
    when: "18 Dec 2026",
    text: "Available for Preorder Target Exclusive Bullseye as Yoda.",
    url: "https://x.com/LVFunkoholics/status/2133910404627890550",
  },
  {
    id: "radahn-x",
    lane: "drops",
    where: "x",
    title: "Pop! Premium Starscourge Radahn pre-order on Funko",
    source: "@ToysTracker",
    when: "18 Dec 2026",
    text: "Funko [$19.99]: Pop! Premium Starscourge Radahn [Pre-order]",
    url: "https://x.com/ToysTracker/status/2133908560463716581",
    note: "Retail list price from tracker; affiliate. Pre-order.",
  },
  {
    id: "okarun-pops-x",
    lane: "limited",
    where: "x",
    title: "First look at BoxLunch exclusive Okarun (Transformed) Dandadan",
    source: "@POPs_Today",
    when: "18 Dec 2026",
    text: "First look at BoxLunch exclusive Okarun (Transformed) Dandadan POP! available tomorrow",
    url: "https://x.com/POPs_Today/status/2133785346014060563",
    note: "Via DisTrackers. Affiliate.",
  },
];
