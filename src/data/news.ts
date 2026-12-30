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

export const pulled = "30 Dec 2026";

export const brief =
  "First looks rolled in for Ahsoka Season 2 figures including Sabine Wren (Peridea), Baylan Skoll (Peridea), Young Ahsoka Tano, and a GITD variant, alongside a Flocked Baby Hedwig from Harry Potter. Retail exclusives surfaced via trackers such as Misa Amane (Sitting), Keldor, and a 750-piece Iron God grail, while Hot Topic’s Diamond Coraline landed in hand and a Jinafire Long PIX with chase was previewed for January 15. Hatsune Miku Diner with glitter chase and additional Harry Potter HBO wave peeks rounded out the day.";

export const articles: Article[] = [
  {
    id: "sabine-wren-x",
    lane: "drops",
    where: "x",
    title: "First look at Sabine Wren (Peridea) Funko Pop",
    source: "@DisTrackers",
    when: "30 Dec 2026",
    text: "First look at Sabine Wren Pop! Credit @dabearscollection142 #Ahsoka #Sabine #StarWars #Funko #FunkoPop",
    url: "https://x.com/DisTrackers/status/2138083293086228923",
  },
  {
    id: "sabine-wren-pops-x",
    lane: "drops",
    where: "x",
    title: "First look at Ahsoka Season 2 Sabine Wren (Peridea) POP",
    source: "@POPs_Today",
    when: "30 Dec 2026",
    text: "First look at Ahsoka Season 2 Sabine Wren (Peridea) POP! (via @dabearscollection142 @DisTrackers)",
    url: "https://x.com/POPs_Today/status/2138151773781324116",
  },
  {
    id: "baylan-skoll-bsky",
    lane: "drops",
    where: "bluesky",
    title: "First look at Peridea Baylan Skoll Funko POP",
    source: "@funkonews.bsky.social",
    when: "30 Dec 2026",
    text: "First look! Peridea Baylan Skoll Funko POP! From Ahsoka Season 2 ~ Coming very soon! Thanks to Unknown",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5ta2k2y722s",
  },
  {
    id: "young-ahsoka-bsky",
    lane: "drops",
    where: "bluesky",
    title: "First look at Young Ahsoka Tano Season 2 Funko POP",
    source: "@funkonews.bsky.social",
    when: "30 Dec 2026",
    text: "First look! Young Ahsoka Tano Season 2 Funko POP! Landing soon.. Thanks to @hughiememes",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5rhuby7o227",
  },
  {
    id: "baby-hedwig-bsky",
    lane: "drops",
    where: "bluesky",
    title: "First look at Flocked Baby Hedwig Funko POP",
    source: "@funkonews.bsky.social",
    when: "30 Dec 2026",
    text: "First look! How adorable.. Harry Potter fans, check this new Flocked Baby Hedwig Funko POP! Coming soon.. Thanks to @theetccollector",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5t7v73vy22s",
  },
  {
    id: "misa-amane-x",
    lane: "limited",
    where: "x",
    title: "Retail exclusive Misa Amane (Sitting) Pop",
    source: "@ToysTracker",
    when: "30 Dec 2026",
    text: "Funko [$14.99]: Pop! Misa Amane (Sitting) [Retail Exclusive]",
    url: "https://x.com/ToysTracker/status/2138239945462755590",
    note: "Retail list price from tracker; affiliate link. Retail exclusive.",
  },
  {
    id: "keldor-x",
    lane: "limited",
    where: "x",
    title: "Retail exclusive Keldor Pop",
    source: "@ToysTracker",
    when: "30 Dec 2026",
    text: "Funko [$14.99]: Pop! Keldor [Retail Exclusive]",
    url: "https://x.com/ToysTracker/status/2138220278236717409",
    note: "Retail list price from tracker; affiliate link. Retail exclusive.",
  },
  {
    id: "iron-god-x",
    lane: "limited",
    where: "x",
    title: "Limited Edition Drawing Iron God Pop (750 pieces)",
    source: "@ToysTracker",
    when: "30 Dec 2026",
    text: "Funko [$49.99]: Pop! Iron God with Pop! Protector [Limited Edition Drawing - Grail - 750 pieces]",
    url: "https://x.com/ToysTracker/status/2138149403974328751",
    note: "Retail list price from tracker; affiliate link. Limited edition drawing / grail piece count.",
  },
  {
    id: "coraline-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Hot Topic exclusive Diamond Coraline w/ Button Box in hand",
    source: "@funkonews.bsky.social",
    when: "30 Dec 2026",
    text: "In hand with the new Hot Topic exclusive Diamond Coraline w/ Button Box Funko POP! 🪡🦋 Now landing.. Thanks to @mlfunko",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5tprbolzc25",
  },
  {
    id: "jinafire-pix-bsky",
    lane: "drops",
    where: "bluesky",
    title: "First peek at Jinafire Long PIX with C.A. Cupid Chase",
    source: "@funkonews.bsky.social",
    when: "30 Dec 2026",
    text: "First peek at the new Jinafire Long PIX! With C.A. Cupid Chase! 🐉 Dropping 1/15 .. 8AM PT! At the links below",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5u7vjs6qk2p",
  },
  {
    id: "miku-diner-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Hatsune Miku Diner Funko POP with Glitter Chase in hand",
    source: "@funkonews.bsky.social",
    when: "30 Dec 2026",
    text: "In hand with the cute new Hatsune Miku Diner Funko POP! w/ Glitter Chase! 🍔🛼 Available below.. Thanks to @chalice.glendalegalleria",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5rfib4pmk2e",
  },
  {
    id: "harry-potter-hbo-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Peek at next 6 HBO Harry Potter Funko POPs",
    source: "@funkonews.bsky.social",
    when: "30 Dec 2026",
    text: "Harry Potter fans.. yet to come! Here’s a peek at who will be the next 6 HBO Funko POPs! Links below..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5u5rdj7hs2m",
  },
];
