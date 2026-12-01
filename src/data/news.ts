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

export const pulled = "1 Dec 2026";

export const brief =
  "Hollywood exclusive Danny Trejo Pop in the Trejo's Taco Jacket became available online at Funko. First looks revealed the LE 1,200 Flyboy & Lil Mama 2-pack dropping 12/8 and a LE 2,500 Anthony Edwards as Ant-Man. Gold Mystery 2 and retail exclusives including Mira from HUNTR/X listed with buy more save more offers. Ice Age Boiling Point pre-orders including a flocked exclusive opened on the Funko web shop.";

export const articles: Article[] = [
  {
    id: "danny-trejo-hollywood-x",
    lane: "limited",
    where: "x",
    title: "Funko Hollywood exclusive Danny Trejo now available",
    source: "@FunkoPopHunters",
    when: "1 Dec 2026",
    text: "Funko Hollywood exclusive Danny Trejo (Trejo's Taco Jacket) Pop! now available online! #funko #dannytrejo #ad",
    url: "https://x.com/FunkoPopHunters/status/2127732003025903978",
    note: "Affiliate. Available on Funko.com.",
  },
  {
    id: "danny-trejo-in-stock-x",
    lane: "limited",
    where: "x",
    title: "Danny Trejo Hollywood exclusive in stock",
    source: "@DisTrackers",
    when: "1 Dec 2026",
    text: "Funko Hollywood exclusive Danny Trejo is in stock at Funko!",
    url: "https://x.com/DisTrackers/status/2127725906559135860",
    note: "Affiliate link to Funko.com.",
  },
  {
    id: "flyboy-lilmama-firstlook-x",
    lane: "limited",
    where: "x",
    title: "First look at Flyboy & Lil Mama 2 Pack LE 1200",
    source: "@FunkoPopHunters",
    when: "1 Dec 2026",
    text: "First look at Funko exclusive Flyboy & Lil Mama 2 Pack (1200 pcs) #funko #hebrubrand #flyboyandlilmama",
    url: "https://x.com/FunkoPopHunters/status/2127735825509367837",
    note: "Limited edition exclusive. Drops later.",
  },
  {
    id: "flyboy-lilmama-bsky",
    lane: "limited",
    where: "bluesky",
    title: "First Look! LE 1,200 Flyboy & Lil Mama 2-Pack",
    source: "@funkonews.bsky.social",
    when: "1 Dec 2026",
    text: "First Look! LE 1,200 Hebru Brand Flyboy & Lil Mama Funko POP! 2-Pack! 🥽✈️ Coming 12/8 to the link below ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3lqp43uss2i",
    note: "Affiliate. Limited to 1200 pieces, drops Dec 8.",
  },
  {
    id: "antman-edwards-bsky",
    lane: "limited",
    where: "bluesky",
    title: "First look at LE 2,500 Anthony Edwards as Ant-Man",
    source: "@funkonews.bsky.social",
    when: "1 Dec 2026",
    text: "First look! LE 2,500 Anthony Edwards as Ant Man Funko POP! Coming soon ..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3l4uyxonk2p",
    note: "Limited edition. No release date confirmed yet.",
  },
  {
    id: "gold-mystery-2-x",
    lane: "drops",
    where: "x",
    title: "Gold Mystery 2 Pop! Surprise now available",
    source: "@FunkoPopHunters",
    when: "1 Dec 2026",
    text: "Gold Mystery 2 Pop! Surprise now available! #funko #ad",
    url: "https://x.com/FunkoPopHunters/status/2127732648965820419",
    note: "Affiliate. Mystery box style.",
  },
  {
    id: "mira-retail-x",
    lane: "limited",
    where: "x",
    title: "Retail Exclusive Mira (HUNTR/X) with Buy More Save More",
    source: "@ToysTracker",
    when: "1 Dec 2026",
    text: "Funko [$Buy More Save More]: Pop! Mira (HUNTR/X) [Retail Exclusive]",
    url: "https://x.com/ToysTracker/status/2127755035727614108",
    note: "Affiliate. Buy more save more offer on Funko.com; no specific unit price listed in post.",
  },
  {
    id: "avida-web-x",
    lane: "limited",
    where: "x",
    title: "Web Exclusive Avida with Buy More Save More",
    source: "@ToysTracker",
    when: "1 Dec 2026",
    text: "Funko [$Buy More Save More]: Pop! Avida [Web Exclusive]",
    url: "https://x.com/ToysTracker/status/2127621116063866889",
    note: "Affiliate. Web exclusive on Funko.com.",
  },
  {
    id: "ice-age-preorder-x",
    lane: "drops",
    where: "x",
    title: "Ice Age Boiling Point pre-orders including flocked exclusive",
    source: "@TheeUncleJerry",
    when: "1 Dec 2026",
    text: "Pre order.. Ice Age (Boiling Point) at Funko web.. Pop! & Buddy Scrat with Baby Scrat (Flocked) [Funko Exclusive] and more. Estimated Ship Date: 01/04/27",
    url: "https://x.com/TheeUncleJerry/status/2127704859717570999",
    note: "Affiliate. Pre-order, estimated ship 4 Jan 2027.",
  },
  {
    id: "yarnaby-preorder-x",
    lane: "drops",
    where: "x",
    title: "Yarnaby pre-order listed at $14.99",
    source: "@ToysTracker",
    when: "1 Dec 2026",
    text: "Funko [$14.99]: Pop! Yarnaby [Pre-order]",
    url: "https://x.com/ToysTracker/status/2127652246254932417",
    note: "Affiliate. Listed retail price $14.99 on Funko.com.",
  },
  {
    id: "black-widow-archives-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Unboxed MCU Archives Black Widow Pop",
    source: "@funkonews.bsky.social",
    when: "1 Dec 2026",
    text: "Unboxed with the sweet new MCU Archives Black Widow Funko POP! Glad she lasted a while so everyone could snag one ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3l4dclzmk2p",
    note: "Collector unboxing of recent drop.",
  },
];
