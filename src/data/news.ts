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

export const pulled = "19 Dec 2026";

export const brief =
  "Dune: Part Three Funko Pops went live, including Paul Atreides and Hayt. BoxLunch exclusives for Transformed Okarun from Dandadan and GITD SSGSS Vegito dropped. Limited edition drawings appeared for Howard the Duck Power Cosmic Metallic (5000 pieces) and Stitch in Bath. A LE 500 Ken Carson 3-pack was listed, and Doomsday Funko Pop recaps with exclusives circulated.";

export const articles: Article[] = [
  {
    id: "dune-live-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Dune: Part Three Funko Pops now live",
    source: "@funkonews.bsky.social",
    when: "18 Dec 2026",
    text: "Now Live! Dune: Part Three Funko POPs! 🏜️🪱 Fear is the mind-killer.. No charge until ship, and free ship $79+ at EE!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4xiahzmjc27",
    note: "Affiliate links.",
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
    id: "vegito-live-bsky",
    lane: "limited",
    where: "bluesky",
    title: "BoxLunch exclusive GITD SSGSS Vegito now live",
    source: "@funkonews.bsky.social",
    when: "18 Dec 2026",
    text: "Now Live! Box Lunch exclusive GITD SSGSS Vegito Funko POP!⚡💙 Yosha! And this is... Vegito Blue!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4xikxzowc27",
    note: "Affiliate. BoxLunch exclusive glow-in-the-dark.",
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
  {
    id: "sauron-glow-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Glow check on new GIRD Sauron Funko POP",
    source: "@funkonews.bsky.social",
    when: "18 Dec 2026",
    text: "Glow check! With the awesome new GIRD Sauron Funko POP! Available below..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4y4jh7ryc2p",
    note: "Affiliate links.",
  },
  {
    id: "doomsday-recap-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Doomsday Funko Pops recap",
    source: "@funkonews.bsky.social",
    when: "19 Dec 2026",
    text: "Doomsday recap! Here’s all the Funko POPs! So far .. who’s next? Available below ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4yghwlpsk2w",
    note: "Affiliate. Includes links to exclusives.",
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
    id: "inosuke-gs-x",
    lane: "limited",
    where: "x",
    title: "GameStop exclusive flocked Inosuke Premium Pop",
    source: "@ToysTracker",
    when: "19 Dec 2026",
    text: "GameStop [$19.99]: Funko POP! Premium: Demon Slayer Inosuke Hashibira 4.8-in Flocked Vinyl Figure GameStop Exclusive",
    url: "https://x.com/ToysTracker/status/2134178888745886180",
    note: "Retail list price from tracker; affiliate. GameStop exclusive.",
  },
  {
    id: "luffy-chopper-x",
    lane: "drops",
    where: "x",
    title: "Target One Piece Luffy and Chopper 2pk",
    source: "@ToysTracker",
    when: "19 Dec 2026",
    text: "Target [$20.99]: Funko POP! One Piece • Monkey D. Luffy and Tony Chopper 2pk Vinyl Figures",
    url: "https://x.com/ToysTracker/status/2134264919943979519",
    note: "Retail list price from tracker; affiliate.",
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
    id: "ken-firstlook-x",
    lane: "limited",
    where: "x",
    title: "First look at all 3 new Ken Carson Funko Pops",
    source: "@99Centclubb",
    when: "19 Dec 2026",
    text: "🚨First Look at all 3 new Ken Carson Funko pop figures dropping Christmas 🔥⬇️",
    url: "https://x.com/99Centclubb/status/2134089881412317290",
  },
];
