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

export const pulled = "20 Dec 2026";

export const brief =
  "Gachiakuta chase bundles for Zanka and Enjin went up for pre-order. Malenia, Blade of Miquella appeared as a $14.99 pre-order. A Funko Flora series with Super Aloe Vera exclusive is set to drop Monday. Target listed a Demon Slayer Tanjiro Pop, and Simpsons mini vinyl figures showed as a retail exclusive.";

export const articles: Article[] = [
  {
    id: "gachiakuta-zanka-x",
    lane: "limited",
    where: "x",
    title: "Gachiakuta Zanka chase bundle available",
    source: "@JonFunkos",
    when: "20 Dec 2026",
    text: "Available: Gachiakuta - Zanka [Chase Bundle]!",
    url: "https://x.com/JonFunkos/status/2134509357593239908",
    note: "Pre-order chase bundle via retailer link.",
  },
  {
    id: "gachiakuta-enjin-x",
    lane: "limited",
    where: "x",
    title: "Gachiakuta Enjin chase bundle available",
    source: "@JonFunkos",
    when: "20 Dec 2026",
    text: "Available: Gachiakuta - Enjin [Chase Bundle]!",
    url: "https://x.com/JonFunkos/status/2134507659990597650",
    note: "Pre-order chase bundle via retailer link.",
  },
  {
    id: "malenia-x",
    lane: "drops",
    where: "x",
    title: "Malenia, Blade of Miquella pre-order listed",
    source: "@ToysTracker",
    when: "20 Dec 2026",
    text: "Funko [$14.99]: Pop! Malenia, Blade of Miquella [Pre-order]",
    url: "https://x.com/ToysTracker/status/2134546497010115011",
    note: "Retail list price from tracker; affiliate. Pre-order.",
  },
  {
    id: "flora-drop-x",
    lane: "drops",
    where: "x",
    title: "Funko Flora plant series drop scheduled",
    source: "@TheeUncleJerry",
    when: "19 Dec 2026",
    text: "STOCK/DROP UPDATE!! Drop info.. Monday, 12/21/26 9am PST/12pm EST. Funko Flora • Pop! Super Aloe Vera (Funko Exclusive) • Pop! Aloe Vera • Pop! Spider Plant • Pop! African Violet (Flocked) • Pop! Jade Plant",
    url: "https://x.com/TheeUncleJerry/status/2134264727412830507",
    note: "Upcoming drop; affiliate links. Super Aloe Vera is Funko exclusive.",
  },
  {
    id: "tanjiro-target-x",
    lane: "drops",
    where: "x",
    title: "Target Demon Slayer Tanjiro Pop listed",
    source: "@ToysTracker",
    when: "20 Dec 2026",
    text: "Target [$10.49]: Funko POP! Animation: Demon Slayer • Tanjiro Kamado Vinyl Figure #2507",
    url: "https://x.com/ToysTracker/status/2134454142470963479",
    note: "Retail list price from tracker; affiliate.",
  },
  {
    id: "simpsons-mini-x",
    lane: "limited",
    where: "x",
    title: "Simpsons mini vinyl figures retail exclusive",
    source: "@ToysTracker",
    when: "20 Dec 2026",
    text: "Funko [$4.99]: The Simpsons Mini Vinyl Figures [Retail Exclusive]",
    url: "https://x.com/ToysTracker/status/2134615635858514405",
    note: "Retail list price from tracker; affiliate. Retail exclusive.",
  },
  {
    id: "doomsday-recap-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Doomsday Funko Pops recap",
    source: "@funkonews.bsky.social",
    when: "18 Dec 2026",
    text: "Doomsday recap! Here’s all the Funko POPs! So far .. who’s next? Available below ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4yghwlpsk2w",
    note: "Affiliate. Includes links to exclusives.",
  },
  {
    id: "okarun-live-bsky",
    lane: "limited",
    where: "bluesky",
    title: "BoxLunch exclusive Transformed Okarun now live",
    source: "@funkonews.bsky.social",
    when: "18 Dec 2026",
    text: "Now Live! Box Lunch exclusive Transformed Okarun Funko POP! 👻⚡ I'm gonna get my balls back..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4xjoqmvac2n",
    note: "Affiliate. BoxLunch exclusive.",
  },
  {
    id: "howard-duck-x",
    lane: "limited",
    where: "x",
    title: "Howard the Duck Power Cosmic Metallic limited edition drawing",
    source: "@ToysTracker",
    when: "19 Dec 2026",
    text: "Funko [$24.99]: Pop! Howard the Duck (Power Cosmic) (Metallic) with Pop! Protector [Limited Edition Drawing - Ultra - 5000 pieces]",
    url: "https://x.com/ToysTracker/status/2134252162154647599",
    note: "Retail list price from tracker; affiliate. Limited to 5000 pieces.",
  },
  {
    id: "stitch-bath-x",
    lane: "limited",
    where: "x",
    title: "Stitch in Bath limited edition drawing",
    source: "@ToysTracker",
    when: "19 Dec 2026",
    text: "Funko [$19.99]: Pop! Stitch in Bath [Limited Edition Drawing - Supreme -  pieces]",
    url: "https://x.com/ToysTracker/status/2134203669893767253",
    note: "Retail list price from tracker; affiliate. Limited edition drawing.",
  },
  {
    id: "doomsday-recap-x",
    lane: "drops",
    where: "x",
    title: "Doomsday Funko Pops recap with exclusives",
    source: "@FunkoPOPsNews",
    when: "19 Dec 2026",
    text: "Doomsday recap! Here’s all the Funko POPs! So far .. who’s next? Available below ~",
    url: "https://x.com/FunkoPOPsNews/status/2134108494148014583",
    note: "Affiliate. Lists several exclusives and some OOS.",
  },
  {
    id: "ken-carson-bsky",
    lane: "limited",
    where: "bluesky",
    title: "LE 500 Ken Carson Funko POP 3-Pack now live",
    source: "@funkonews.bsky.social",
    when: "18 Dec 2026",
    text: "Now live! And only $300 ~ The LE 500 Ken Carson Funko POP! 3 Pack!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4xmy2swi22q",
    note: "Listed price of $300; limited edition of 500.",
  },
];
