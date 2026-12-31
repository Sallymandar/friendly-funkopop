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

export const pulled = "31 Dec 2026";

export const brief =
  "GameStop exclusive Misa Amane hit stock at the Funko Shop and GameStop, while the Entertainment Earth exclusive Bon Clay arrived in hand and out of box. The full Gachiakuta Pop wave was shown with purchase links, Wolverine Pops opened for preorder, and a Premium Ron Weasley with Sorting Hat (HBO) listed for preorder. Glow-in-the-dark Doc Brown & Einstein exclusive and metallic Master Chief retail exclusive also circulated among collectors.";

export const articles: Article[] = [
  {
    id: "misa-amane-gs-bsky",
    lane: "limited",
    where: "bluesky",
    title: "GameStop exclusive Misa Amane now live in stock",
    source: "@funkonews.bsky.social",
    when: "31 Dec 2026",
    text: "Now Live! GS exclusive Misa Amane POP! 📓🖤 In stock at the Funko Shop below ~ The one we’ve been waiting for..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5wutklqwk2n",
  },
  {
    id: "misa-amane-gs-x",
    lane: "limited",
    where: "x",
    title: "GS exclusive Misa Amane POP now live",
    source: "@FunkoPOPsNews",
    when: "31 Dec 2026",
    text: "Now Live! GS exclusive Misa Amane POP! 📓🖤 In stock at the Funko Shop below ~ The one we’ve been waiting for..",
    url: "https://x.com/FunkoPOPsNews/status/2138496698678653163",
  },
  {
    id: "bon-clay-ee-bsky",
    lane: "limited",
    where: "bluesky",
    title: "EE Exclusive Bon Clay Funko POP in hand",
    source: "@funkonews.bsky.social",
    when: "31 Dec 2026",
    text: "In hand and OOB with the new EE Exclusive Bon Clay Funko POP! Shipping out below ~ Thanks to @surplushive",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5wsx2p5hk2n",
  },
  {
    id: "bon-clay-ee-x",
    lane: "limited",
    where: "x",
    title: "EE Exclusive Bon Clay Funko POP in hand",
    source: "@FunkoPOPsNews",
    when: "31 Dec 2026",
    text: "In hand and OOB with the new EE Exclusive Bon Clay Funko POP! Shipping out below ~ Thanks to @surplushive",
    url: "https://x.com/FunkoPOPsNews/status/2138488186812678309",
  },
  {
    id: "gachiakuta-wave-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Full wave of Gachiakuta Funko POPs shown",
    source: "@funkonews.bsky.social",
    when: "31 Dec 2026",
    text: "Funko shows off the full wave of GACHIAKUTA POPs! Grab them below!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5wfohtagk2i",
  },
  {
    id: "wolverine-pops-x",
    lane: "drops",
    where: "x",
    title: "Updated glams of Wolverine Pops available for preorder",
    source: "@DisTrackers",
    when: "31 Dec 2026",
    text: "Updated glams look at the Wolverine Pops! Available for preorder!",
    url: "https://x.com/DisTrackers/status/2138605548484628617",
  },
  {
    id: "ron-weasley-premium-x",
    lane: "drops",
    where: "x",
    title: "Premium Ron Weasley with Sorting Hat (HBO) preorder",
    source: "@ToysTracker",
    when: "31 Dec 2026",
    text: "Funko [$19.99]: Pop! Premium Ron Weasley with Sorting Hat (HBO Original) [Pre-order]",
    url: "https://x.com/ToysTracker/status/2138549983200907651",
    note: "Retail list price from tracker; affiliate link. Pre-order.",
  },
  {
    id: "doc-brown-gitd-x",
    lane: "limited",
    where: "x",
    title: "My Plastic Empire exclusive Doc Brown & Einstein GitD glow",
    source: "@old1rty_",
    when: "31 Dec 2026",
    text: "Bigtime glow on the @myplasticempire exclusive Doc Brown & Einstein GitD Pop!",
    url: "https://x.com/old1rty_/status/2138497528824037861",
  },
  {
    id: "master-chief-metallic-x",
    lane: "limited",
    where: "x",
    title: "Metallic Master Chief with M6D Magnum retail exclusive",
    source: "@ToysTracker",
    when: "31 Dec 2026",
    text: "Funko [$14.99]: Pop! Master Chief with M6D Magnum (Metallic) [Retail Exclusive]",
    url: "https://x.com/ToysTracker/status/2138438309655244850",
    note: "Retail list price from tracker; affiliate link. Retail exclusive.",
  },
  {
    id: "misa-spotted-x",
    lane: "limited",
    where: "x",
    title: "GameStop Exclusive Death Note Misa Amane spotted",
    source: "@LVFunkoholics",
    when: "31 Dec 2026",
    text: "Spotted @gamestop Exclusive @OriginalFunko Pop Deathnote Misa Amane.",
    url: "https://x.com/LVFunkoholics/status/2138493128931975258",
  },
];
