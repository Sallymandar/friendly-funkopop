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

export const pulled = "24 Dec 2026";

export const brief =
  "Funko listed several new retail and web exclusives plus pre-orders on Christmas Eve including Rides Deluxe Mihawk on Hitsugibune, Cooper Flagg Black City Edition, Starscourge Radahn Premium, and Scrat with Baby Scrat variants. Box Lunch exclusive Sumi-Ink Tanjiro is now in stock. Pokémon Center exclusive Pearlescent Ceruledge and Funko Shop exclusive Hanfu Maomao are live. Demon Slayer Mysteries first look and Assassin's Creed Black Flag Resynced sets also dropped.";

export const articles: Article[] = [
  {
    id: "mihawk-rides-deluxe-x",
    lane: "limited",
    where: "x",
    title: "Rides Deluxe Mihawk on Hitsugibune retail exclusive listed",
    source: "@ToysTracker",
    when: "24 Dec 2026",
    text: "Funko [$29.99]: Pop! Rides Deluxe Mihawk on Hitsugibune [Retail Exclusive]",
    url: "https://x.com/ToysTracker/status/2136090437463216551",
    note: "Retail list price from tracker; affiliate. Retail exclusive.",
  },
  {
    id: "scrat-preorder-x",
    lane: "drops",
    where: "x",
    title: "Scrat with Baby Scrat (Boiling Point) pre-order listed",
    source: "@ToysTracker",
    when: "24 Dec 2026",
    text: "Funko [$14.99]: Pop! and Buddy Scrat with Baby Scrat (Boiling Point) [Pre-order]",
    url: "https://x.com/ToysTracker/status/2136035061518782632",
    note: "Retail list price from tracker; affiliate. Pre-order.",
  },
  {
    id: "cooper-flagg-x",
    lane: "limited",
    where: "x",
    title: "Cooper Flagg Black City Edition Jersey retail exclusive listed",
    source: "@ToysTracker",
    when: "24 Dec 2026",
    text: "Funko [$14.99]: Pop! Cooper Flagg (Black City Edition Jersey) [Retail Exclusive]",
    url: "https://x.com/ToysTracker/status/2136001484965945345",
    note: "Retail list price from tracker; affiliate. Retail exclusive.",
  },
  {
    id: "radahn-premium-x",
    lane: "drops",
    where: "x",
    title: "Premium Starscourge Radahn pre-order listed",
    source: "@ToysTracker",
    when: "24 Dec 2026",
    text: "Funko [$19.99]: Pop! Premium Starscourge Radahn [Pre-order]",
    url: "https://x.com/ToysTracker/status/2135977547334586501",
    note: "Retail list price from tracker; affiliate. Pre-order.",
  },
  {
    id: "scrat-flocked-x",
    lane: "limited",
    where: "x",
    title: "Flocked Scrat with Baby Scrat (Boiling Point) web exclusive listed",
    source: "@ToysTracker",
    when: "24 Dec 2026",
    text: "Funko [$14.99]: Pop! and Buddy Scrat with Baby Scrat (Flocked) (Boiling Point) [Web Exclusive]",
    url: "https://x.com/ToysTracker/status/2135959311608340538",
    note: "Retail list price from tracker; affiliate. Web exclusive.",
  },
  {
    id: "kpop-demon-hunters-x",
    lane: "drops",
    where: "x",
    title: "Netflix K-POP Demon Hunters Mystery Pop at Target",
    source: "@ToysTracker",
    when: "24 Dec 2026",
    text: "Target [$14.99]: Funko POP! Mystery: Netflix K-POP Demon Hunters Vinyl Figure",
    url: "https://x.com/ToysTracker/status/2135952051674796429",
    note: "Retail list price from tracker; affiliate. Mystery series.",
  },
  {
    id: "tanjiro-sumiink-x",
    lane: "limited",
    where: "x",
    title: "Box Lunch exclusive Sumi-Ink Tanjiro now in stock",
    source: "@FunkoPOPsNews",
    when: "24 Dec 2026",
    text: "Now in stock! BL exclusive Sumi-Ink Tanjiro POP! Shipping out at the Funko Shop below ~",
    url: "https://x.com/FunkoPOPsNews/status/2136011756195496117",
    note: "Affiliate links. Box Lunch exclusive, now in stock.",
  },
  {
    id: "tanjiro-sumiink-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Box Lunch exclusive Sumi-Ink Tanjiro now in stock",
    source: "@funkonews.bsky.social",
    when: "24 Dec 2026",
    text: "Now in stock! BL exclusive Sumi-Ink Tanjiro POP! Shipping out at the Funko Shop below ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5fn3nrj6c2s",
    note: "Affiliate links. Box Lunch exclusive.",
  },
  {
    id: "ceruledge-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Pokémon Center exclusive Pearlescent Ceruledge now live",
    source: "@funkonews.bsky.social",
    when: "23 Dec 2026",
    text: "Now live! Pokémon Center exclusive Pearlescent Ceruledge Funko POP! Link below..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5ef2omwj22z",
    note: "Affiliate link. Pokémon Center exclusive.",
  },
  {
    id: "maomao-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Funko Shop exclusive Hanfu Maomao in hand",
    source: "@funkonews.bsky.social",
    when: "23 Dec 2026",
    text: "In hand and OOB with the awesome new Funko Shop exclusive Hanfu Maomao POP!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5edkci6sc2e",
    note: "Affiliate link. Funko Shop exclusive.",
  },
  {
    id: "demon-slayer-mysteries-bsky",
    lane: "drops",
    where: "bluesky",
    title: "First look at Demon Slayer Funko POP! Mysteries wave",
    source: "@funkonews.bsky.social",
    when: "23 Dec 2026",
    text: "Yay or nay? First look! Full wave of Demon Slayer Funko POP! Mysteries ~ coming soon .. Chase will be 1/72 Akaza ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5dypndylk2q",
    note: "First look; coming soon. Chase rate stated as 1/72.",
  },
  {
    id: "ac-blackflag-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Assassin's Creed: Black Flag Resynced Funko POPs now live",
    source: "@funkonews.bsky.social",
    when: "23 Dec 2026",
    text: "Now Live! Assassin's Creed: Black Flag Resynced Funko POPs! Shipping now at the link below..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5d37c7tw22a",
    note: "Affiliate link. Now live and shipping.",
  },
];
