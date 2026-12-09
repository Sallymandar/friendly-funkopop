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

export const pulled = "9 Dec 2026";

export const brief =
  "First looks and exclusives for Kimi Antonelli F1 Pop, Funko Shop Rilakkuma & Kiiroitori, and Supernatural Jack Kline and Meg Masters now in stock. Preorders open for Elden Ring Malenia and Alexander, plus Jack Skellington Diamond exclusive. Limited edition Red Guardian LE 9,500 in hand and Flyboy & Lil Mama drawings live.";

export const articles: Article[] = [
  {
    id: "kimi-antonelli-exclusive-x",
    lane: "limited",
    where: "x",
    title: "First look at Kimi Antonelli exclusive",
    source: "@DisTrackers",
    when: "9 Dec 2026",
    text: "First look at Kimi Antonelli exclusive!",
    url: "https://x.com/DisTrackers/status/2130570269165265400",
  },
  {
    id: "rilakkuma-kiiroitori-x",
    lane: "limited",
    where: "x",
    title: "Funko Shop exclusive Rilakkuma & Kiiroitori POP",
    source: "@FunkoPOPsNews",
    when: "9 Dec 2026",
    text: "Peep the cute new Funko Shop exclusive Rilakkuma & Kiiroitori POP!",
    url: "https://x.com/FunkoPOPsNews/status/2130517314961641894",
  },
  {
    id: "rilakkuma-kiiroitori-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Funko Shop exclusive Rilakkuma & Kiiroitori POP",
    source: "@funkonews.bsky.social",
    when: "9 Dec 2026",
    text: "Peep the cute new Funko Shop exclusive Rilakkuma & Kiiroitori POP!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n47j3ckxss2b",
  },
  {
    id: "jack-kline-in-stock-x",
    lane: "drops",
    where: "x",
    title: "In Stock: Funko exclusive Jack Kline",
    source: "@JonFunkos",
    when: "9 Dec 2026",
    text: "In Stock: Funko exclusive Jack Kline!",
    url: "https://x.com/JonFunkos/status/2130516425672454393",
  },
  {
    id: "meg-masters-in-stock-x",
    lane: "drops",
    where: "x",
    title: "In Stock: Funko exclusive Meg Masters",
    source: "@JonFunkos",
    when: "9 Dec 2026",
    text: "In Stock: Funko exclusive Meg Masters!",
    url: "https://x.com/JonFunkos/status/2130514769513718096",
  },
  {
    id: "malenia-preorder-x",
    lane: "drops",
    where: "x",
    title: "Pop! Malenia, Blade of Miquella Pre-order",
    source: "@ToysTracker",
    when: "9 Dec 2026",
    text: "Funko [$14.99]: Pop! Malenia, Blade of Miquella [Pre-order]",
    url: "https://x.com/ToysTracker/status/2130620150235668958",
    note: "Affiliate. Retail list price for preorder.",
  },
  {
    id: "jack-skellington-diamond-x",
    lane: "limited",
    where: "x",
    title: "Pop! and Buddy Jack Skellington with Zero (Diamond) Retail Exclusive",
    source: "@ToysTracker",
    when: "9 Dec 2026",
    text: "Funko [$14.99]: Pop! and Buddy Jack Skellington with Zero (Diamond) [Retail Exclusive]",
    url: "https://x.com/ToysTracker/status/2130614433340952835",
    note: "Affiliate. Retail list price shown; retail exclusive.",
  },
  {
    id: "alexander-preorder-x",
    lane: "drops",
    where: "x",
    title: "Pop! Alexander, Warrior Jar Pre-order",
    source: "@ToysTracker",
    when: "9 Dec 2026",
    text: "Funko [$14.99]: Pop! Alexander, Warrior Jar [Pre-order]",
    url: "https://x.com/ToysTracker/status/2130594187712057611",
    note: "Affiliate. Retail list price for preorder.",
  },
  {
    id: "red-guardian-le-bsky",
    lane: "limited",
    where: "bluesky",
    title: "In hand GameStop exclusive LE 9,500 Red Guardian",
    source: "@funkonews.bsky.social",
    when: "8 Dec 2026",
    text: "In hand and OOB with the new GameStop exclusive LE 9,500 Red Guardian Funko POP! 🛡️🏎️",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n473akcvrk2c",
    note: "Affiliate. In-hand photo of limited edition.",
  },
  {
    id: "flyboy-drawings-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Drawings open for LE 1,200 Exclusive Flyboy & Lil Mama 2-Pack",
    source: "@funkonews.bsky.social",
    when: "8 Dec 2026",
    text: "Now Live! Drawings open for the LE 1,200 Exclusive Flyboy & Lil Mama Funko POP! 2 Pack! 🥽✈️ Sky's the limit!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n46dhn7igc2b",
    note: "Affiliate. Limited edition drawing registration.",
  },
  {
    id: "michael-jordan-preorder-x",
    lane: "drops",
    where: "x",
    title: "Pop! Michael Jordan (Tune Squad Uniform) Pre-order",
    source: "@ToysTracker",
    when: "9 Dec 2026",
    text: "Funko [$14.99]: Pop! Michael Jordan (Tune Squad Uniform) [Pre-order]",
    url: "https://x.com/ToysTracker/status/2130513310336405975",
    note: "Affiliate. Retail list price for preorder.",
  },
];
