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

export const pulled = "15 Dec 2026";

export const brief =
  "Funko shop opened pre-orders for Blaidd the Half-Wolf and Rudo with Vital Instrument at $14.99, plus a web exclusive Kimi Antonelli Pop. A Walmart exclusive Monkey D. Luffy with Momonosuke was spotted. Collector listings appeared for a limited Starfire Pop, while Target listed an NBA Pocket POP calendar and Simpsons mini figures went up as retail exclusives.";

export const articles: Article[] = [
  {
    id: "blaidd-preorder-x",
    lane: "drops",
    where: "x",
    title: "Pop! Blaidd the Half-Wolf pre-order on Funko",
    source: "@ToysTracker",
    when: "15 Dec 2026",
    text: "Funko [$14.99]: Pop! Blaidd the Half-Wolf [Pre-order]",
    url: "https://x.com/ToysTracker/status/2132806023165378703",
    note: "Retail list price from tracker; affiliate. Pre-order.",
  },
  {
    id: "rudo-preorder-x",
    lane: "drops",
    where: "x",
    title: "Pop! Rudo with Vital Instrument pre-order",
    source: "@ToysTracker",
    when: "15 Dec 2026",
    text: "Funko [$14.99]: Pop! Rudo with Vital Instrument [Pre-order]",
    url: "https://x.com/ToysTracker/status/2132702864480858330",
    note: "Retail list price from tracker; affiliate. Pre-order.",
  },
  {
    id: "kimi-antonelli-x",
    lane: "limited",
    where: "x",
    title: "Web exclusive Pop! Kimi Antonelli with Helmet",
    source: "@ToysTracker",
    when: "15 Dec 2026",
    text: "Funko [$14.99]: Pop! Kimi Antonelli with Helmet [Web Exclusive]",
    url: "https://x.com/ToysTracker/status/2132645970915795389",
    note: "Retail list price from tracker; affiliate. Web exclusive.",
  },
  {
    id: "simpsons-mini-x",
    lane: "limited",
    where: "x",
    title: "The Simpsons Mini Vinyl Figures retail exclusive",
    source: "@ToysTracker",
    when: "15 Dec 2026",
    text: "Funko [$4.99]: The Simpsons Mini Vinyl Figures [Retail Exclusive]",
    url: "https://x.com/ToysTracker/status/2132767817628012674",
    note: "Retail list price from tracker; affiliate.",
  },
  {
    id: "luffy-walmart-x",
    lane: "limited",
    where: "x",
    title: "Walmart exclusive Monkey D. Luffy with Momonosuke spotted",
    source: "@LVFunkoholics",
    when: "15 Dec 2026",
    text: "Spotted @Walmart Exclusive @OriginalFunko Pop Monkey D. Luffy with Momonosuke.",
    url: "https://x.com/LVFunkoholics/status/2132694879738454066",
    note: "Spotted in store; stock may vary.",
  },
  {
    id: "nba-calendar-x",
    lane: "drops",
    where: "x",
    title: "Target NBA Funko Pocket POP 14 Day Countdown Calendar",
    source: "@ToysTracker",
    when: "15 Dec 2026",
    text: "Target [$25.89]: NBA Funko Pocket POP 14 Day Countdown Calendar",
    url: "https://x.com/ToysTracker/status/2132758798263832786",
    note: "Retail list price from tracker; affiliate.",
  },
  {
    id: "starfire-wts-x",
    lane: "trades",
    where: "x",
    title: "WTS limited edition Starfire Funko Pop",
    source: "@takasubgi",
    when: "15 Dec 2026",
    text: "wts // want to sell starfire limited edition funko pop https://35O.OOO (harga termasuk packing, exclude ongkir).",
    url: "https://x.com/takasubgi/status/2132804413135913134",
    note: "Asking price only; Indonesian seller. Verify before buying.",
  },
  {
    id: "doomsday-carpet-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Peek from the Doomsday Premier\u2019s Green Carpet",
    source: "@funkonews.bsky.social",
    when: "15 Dec 2026",
    text: "Who will survive \ud83e\udd14 I wonder.. peek from the Doomsday Premier\u2019s Green Carpet ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4ogas75hs2v",
    note: "Peek at premiere; no specific Pop drop confirmed yet.",
  },
  {
    id: "mtg-collab-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Marvel X Magic the Gathering collab drops 12/16",
    source: "@funkonews.bsky.social",
    when: "15 Dec 2026",
    text: "Prepare for Doomsdrop ~ the new Marvel X Magic the Gathering collab drops 12/16!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4o3rzuwgk2t",
    note: "Collab drop date announced; details pending.",
  },
  {
    id: "britney-restock-x",
    lane: "drops",
    where: "x",
    title: "Restock of Britney Spears Oops I Did it Again Pop",
    source: "@Montittm",
    when: "15 Dec 2026",
    text: "\ud83d\udd01 RESTOCK \u00b7 Funko Pop Rocks Sayings: Britney Spears - Oops I Did it Again Distrito Max \u00b7 $319 MXN",
    url: "https://x.com/Montittm/status/2132629636244791664",
    note: "Mexican retailer restock; price in MXN.",
  },
  {
    id: "onepiece-bitty-x",
    lane: "limited",
    where: "x",
    title: "One Piece Bitty POP 4 Pack with chase chance on Amazon ES",
    source: "@cazandocholloss",
    when: "15 Dec 2026",
    text: "Funko Bitty POP! 4 Pack: One Piece - Nami,Arlong & More (Chase Chance) \u2705 10,40\u20ac \u26d4\ufe0f 13,00\u20ac",
    url: "https://x.com/cazandocholloss/status/2132755345915224371",
    note: "Discounted price on Amazon Spain; affiliate. Chase chance not guaranteed.",
  },
  {
    id: "thrilljoy-drop-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Thrilljoy latest drop now live",
    source: "@funkonews.bsky.social",
    when: "15 Dec 2026",
    text: "Now live! Thrilljoy fans, the latest drop is available at the links below! Head on over ~ good luck!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4nel6jn722w",
    note: "Thrilljoy PIX figures; affiliate links.",
  },
];
