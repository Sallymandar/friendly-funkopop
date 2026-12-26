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

export const pulled = "26 Dec 2026";

export const brief =
  "Saturday brought a surprise Funko Exclusive Harry Potter Pop! drop featuring Wormtail and Lord Voldemort. A Web Exclusive Nemesis Q from Psyren listed at retail $14.99 on Funko. Amazon was reported to have restocked the Ultra LE Avengers: Doomsday Mystique. Bluesky tracked a Mephiles restock of about 250, a first look at the exclusive Steve Irwin with Koala, and in-hand arrivals of the Golden Anime of the Year Deku.";

export const articles: Article[] = [
  {
    id: "hp-wormtail-voldemort-x",
    lane: "drops",
    where: "x",
    title: "Surprise Saturday drop of Funko Exclusive Harry Potter with Wormtail and Lord Voldemort",
    source: "@funkofinderz",
    when: "26 Dec 2026",
    text: "Surprise Saturday drop for Harry Potter fans! The Funko Exclusive Harry Potter Pop! featuring Wormtail and Lord Voldemort drops today at 9 AM PT / 12 PM ET!",
    url: "https://x.com/funkofinderz/status/2136761418183737723",
    note: "Affiliate link. Drop time announced.",
  },
  {
    id: "nemesis-q-web-x",
    lane: "limited",
    where: "x",
    title: "Web Exclusive Pop! Nemesis Q listed",
    source: "@ToysTracker",
    when: "26 Dec 2026",
    text: "Funko [$14.99]: Pop! Nemesis Q [Web Exclusive]",
    url: "https://x.com/ToysTracker/status/2136710320274174122",
    note: "Retail list price from tracker; affiliate. Web exclusive.",
  },
  {
    id: "mystique-le-restock-x",
    lane: "limited",
    where: "x",
    title: "Amazon reported restock of Ultra LE Avengers Doomsday Mystique",
    source: "@theresellingguy",
    when: "25 Dec 2026",
    text: "Amazon just restocked the Ultra LE Avengers: Doomsday Mystique Funko Pop (#1647, LE 5,000) for $24.99 (ASIN B0GT5HNY2M). They're selling for $90 to $110 on eBay right now, with recent US sales hitting $90 and $109.99.",
    url: "https://x.com/theresellingguy/status/2136554956568101013",
    note: "Restock claim by reseller; secondary eBay prices reported, not verified sales here. Ultra limited edition.",
  },
  {
    id: "hp-exclusive-drop-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Funko Shop exclusive Harry Potter POPs dropping Saturday",
    source: "@funkonews.bsky.social",
    when: "24 Dec 2026",
    text: "The new Funko Shop exclusive Harry Potter POPs! Will be dropping this Saturday, link below ~ ⚡🪄",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5gxtggers25",
    note: "Affiliate link. Drop announced for Saturday.",
  },
  {
    id: "mephiles-restock-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Mephiles Funko POP! restock of about 250",
    source: "@funkonews.bsky.social",
    when: "24 Dec 2026",
    text: "Mail call! Mephiles Funko POP! Arrived, hope you caught that restock we posted 15 mins early ~ about 250 of them dropped!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5gtixcyn22d",
    note: "Restock quantity reported by account.",
  },
  {
    id: "steve-irwin-exclusive-bsky",
    lane: "limited",
    where: "bluesky",
    title: "First look at exclusive Steve Irwin with Koala Funko POP!",
    source: "@funkonews.bsky.social",
    when: "24 Dec 2026",
    text: "First look! Exclusive Steve Irwin w/ Koala Funko POP! Coming soon..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5gnjo46ks2w",
    note: "Coming soon; exclusive.",
  },
  {
    id: "golden-deku-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Golden Anime of the Year Deku Funko POP! arriving, first in-hand peek",
    source: "@funkonews.bsky.social",
    when: "24 Dec 2026",
    text: "Here he comes ~ Golden Anime of the Year Deku Funko POP! Now arriving! First peek in hand..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5h6q7wxm22u",
    note: "In-hand first look; arrivals noted.",
  },
];
