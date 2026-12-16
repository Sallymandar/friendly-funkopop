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

export const pulled = "16 Dec 2026";

export const brief =
  "Microsoft exclusive metallic Master Chief with M6D Magnum went live on the Funko shop for Halo's 25th anniversary. Target exclusive Cooper Flagg Black City Edition jersey Pop is available from Funko after selling out in stores. First looks dropped for Hololive, Ozzy Osbourne Birmingham 25, and Dungeons & Dragons Pops landing today, while Blue Exorcist figures were announced for next month.";

export const articles: Article[] = [
  {
    id: "masterchief-x",
    lane: "limited",
    where: "x",
    title: "Microsoft exclusive metallic Master Chief with M6D Magnum now available",
    source: "@funkofinderz",
    when: "16 Dec 2026",
    text: "The Microsoft Exclusive 25th Anniversary Master Chief with M6D Magnum (Metallic) Funko Pop! is available NOW directly from Funko!",
    url: "https://x.com/funkofinderz/status/2133147839215874143",
    note: "Affiliate link. Retail exclusive.",
  },
  {
    id: "masterchief-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Xbox exclusive metallic Master Chief in stock at Funko Shop",
    source: "@funkonews.bsky.social",
    when: "16 Dec 2026",
    text: "Now in stock! X-Box exclusive Metallic Master Chief w/ M6D Magnum POP! Link below at the Funko Shop..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4rk5bq54c2b",
    note: "Affiliate. Xbox/Microsoft exclusive.",
  },
  {
    id: "cooperflagg-x",
    lane: "limited",
    where: "x",
    title: "Target exclusive Cooper Flagg Black City Edition available on Funko",
    source: "@funkofinderz",
    when: "16 Dec 2026",
    text: "SOLD OUT at Target, but available NOW directly from Funko! The Target Exclusive Cooper Flagg (Black City Edition Jersey) Funko Pop! is up for grabs!",
    url: "https://x.com/funkofinderz/status/2133146885208551701",
    note: "Affiliate. Target exclusive; was sold out in stores.",
  },
  {
    id: "batmanbeyond-x",
    lane: "drops",
    where: "x",
    title: "Target lists Batman Beyond The Joker Pop #638 at $10.49",
    source: "@ToysTracker",
    when: "16 Dec 2026",
    text: "Target [$10.49]: Funko POP! Heroes: Batman Beyond The Joker Vinyl Figure #638",
    url: "https://x.com/ToysTracker/status/2133170382395920695",
    note: "Retail list price from tracker; affiliate.",
  },
  {
    id: "hololive-bsky",
    lane: "drops",
    where: "bluesky",
    title: "First look at Hololive Hakos Baelz, Ina, and Marine Pops",
    source: "@funkonews.bsky.social",
    when: "16 Dec 2026",
    text: "First Look! Hololive Hakos Baelz, Ninomae Ina'nis, & Houshou Marine Funko POPs! Going live Wednesday 9am PT!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4qrzmkyac2n",
    note: "Affiliate links. Going live today.",
  },
  {
    id: "ozzy-bsky",
    lane: "drops",
    where: "bluesky",
    title: "First look at Ozzy Osbourne Birmingham 25 Pop",
    source: "@funkonews.bsky.social",
    when: "16 Dec 2026",
    text: "First Look! Ozzy Osbourne Birmingham 25 Funko POP! Going live Wednesday, 9am PT!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4qrtekgu22n",
    note: "Affiliate. Going live today.",
  },
  {
    id: "dnd-bsky",
    lane: "drops",
    where: "bluesky",
    title: "First look at new Dungeons & Dragons Funko Pops",
    source: "@funkonews.bsky.social",
    when: "16 Dec 2026",
    text: "First Look! New Dungeons & Dragons Funko POPs! Going live Wednesday at 9am PT!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4qro4ltkc2n",
    note: "Affiliate. Going live today.",
  },
  {
    id: "blueexorcist-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Blue Exorcist Pops announced for next month",
    source: "@funkonews.bsky.social",
    when: "16 Dec 2026",
    text: "Blue Exorcist Funko POPs! Going live next month.. Rin Okumura w/ Chase, Shiemi Moriyama w/ Nee, Izumo Kamiki, Yukio Okumura",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4r263qjz22u",
  },
  {
    id: "howardduck-x",
    lane: "limited",
    where: "x",
    title: "Limited edition drawing for metallic Howard the Duck",
    source: "@TheeUncleJerry",
    when: "16 Dec 2026",
    text: "Limited Edition drawing is open for Marvel Pop! Howard the Duck (Power Cosmic) (Metallic) with Pop! Protector. 1,508 stock available. Drawing Closes 18/12/26",
    url: "https://x.com/TheeUncleJerry/status/2133181822112600262",
    note: "Affiliate. Limited edition drawing; stock figure from post.",
  },
  {
    id: "lotr-web",
    lane: "drops",
    where: "web",
    title: "Funko unveils new Lord of the Rings Pops for Sam, Sauron and Balrog",
    source: "@flickeringmyth",
    when: "16 Dec 2026",
    text: "Funko unveils new The Lord of the Rings Pop! Vinyl figures for Sam, Sauron and the Balrog",
    url: "https://x.com/flickeringmyth/status/2133154777512943743",
  },
  {
    id: "starfire-trade",
    lane: "trades",
    where: "x",
    title: "WTS limited edition Starfire Funko Pop",
    source: "@takasubgi",
    when: "15 Dec 2026",
    text: "wts // want to sell starfire limited edition funko pop https://35O.OOO (harga termasuk packing, exclude ongkir).",
    url: "https://x.com/takasubgi/status/2132804413135913134",
    note: "Asking price only; Indonesian seller. Verify before buying. From previous day.",
  },
];
