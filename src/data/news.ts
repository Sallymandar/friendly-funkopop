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

export const pulled = "25 Dec 2026";

export const brief =
  "Christmas Day brought fresh limited and retail exclusives including a Limited Edition Drawing Stitch in Bath, Keldor retail exclusive, Target limited Godzilla Hedorah Flying Stage, and a Pokémon Pikachu & Eevee 2pk. Target exclusive Nico Robin Wanted Poster is coming soon. First in-hand looks at Demon Slayer Mysteries Tanjiro and Shinobu appeared alongside continuing preorders for Rudo with Chains. Bluesky tracked live Box Lunch, Pokémon Center, and other exclusives plus recent set drops.";

export const articles: Article[] = [
  {
    id: "stitch-bath-limited-x",
    lane: "limited",
    where: "x",
    title: "Limited Edition Drawing Stitch in Bath listed",
    source: "@ToysTracker",
    when: "25 Dec 2026",
    text: "Funko [$19.99]: Pop! Stitch in Bath [Limited Edition Drawing - Supreme - pieces]",
    url: "https://x.com/ToysTracker/status/2136449816611676574",
    note: "Retail list price from tracker; affiliate. Limited edition drawing.",
  },
  {
    id: "keldor-retail-x",
    lane: "limited",
    where: "x",
    title: "Keldor retail exclusive listed",
    source: "@ToysTracker",
    when: "25 Dec 2026",
    text: "Funko [$14.99]: Pop! Keldor [Retail Exclusive]",
    url: "https://x.com/ToysTracker/status/2136283592162738252",
    note: "Retail list price from tracker; affiliate. Retail exclusive.",
  },
  {
    id: "godzilla-hedorah-x",
    lane: "limited",
    where: "x",
    title: "Target limited edition Godzilla Hedorah Flying Stage listed",
    source: "@ToysTracker",
    when: "25 Dec 2026",
    text: "Target [$19.99]: Funko POP! Limited Edition: Godzilla • Hedorah (Flying Stage) Vinyl Figure #2125",
    url: "https://x.com/ToysTracker/status/2136302960837857548",
    note: "Retail list price from tracker; affiliate. Limited edition.",
  },
  {
    id: "pikachu-eevee-2pk-x",
    lane: "drops",
    where: "x",
    title: "Target Pikachu and Eevee 2pk listed",
    source: "@ToysTracker",
    when: "25 Dec 2026",
    text: "Target [$14.99]: Funko POP! Games: Pokémon • Pikachu and Eevee 2pk Vinyl Figures",
    url: "https://x.com/ToysTracker/status/2136451219216630255",
    note: "Retail list price from tracker; affiliate.",
  },
  {
    id: "nico-robin-wanted-x",
    lane: "limited",
    where: "x",
    title: "Target exclusive One Piece Nico Robin Wanted Poster coming soon",
    source: "@TheeUncleJerry",
    when: "25 Dec 2026",
    text: "Coming soon.. One Piece Pop! Wanted Poster: Nico Robin (Target Exclusive)",
    url: "https://x.com/TheeUncleJerry/status/2136304067798499553",
    note: "Coming soon; affiliate links. Target exclusive.",
  },
  {
    id: "rudo-chains-preorder-x",
    lane: "drops",
    where: "x",
    title: "Funko exclusive Rudo with Chains still available for preorder",
    source: "@JonFunkos",
    when: "25 Dec 2026",
    text: "Funko exclusive Rudo with Chains is still available for preorder!",
    url: "https://x.com/JonFunkos/status/2136279789652648040",
    note: "Preorder status; affiliate or direct link.",
  },
  {
    id: "tanjiro-shinobu-mysteries-x",
    lane: "drops",
    where: "x",
    title: "First in-hand peek of Tanjiro and Shinobu Funko POP! Mysteries",
    source: "@FunkoPOPsNews",
    when: "25 Dec 2026",
    text: "First peek in hand with Tanjiro and Shinobu Funko POP! Mysteries! These will be a cute addition ..",
    url: "https://x.com/FunkoPOPsNews/status/2136317726134059417",
    note: "In-hand first look; coming soon.",
  },
  {
    id: "tanjiro-sumiink-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Box Lunch exclusive Sumi-Ink Tanjiro now in stock",
    source: "@funkonews.bsky.social",
    when: "25 Dec 2026",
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
    when: "24 Dec 2026",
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
    when: "24 Dec 2026",
    text: "In hand and OOB with the awesome new Funko Shop exclusive Hanfu Maomao POP!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5edkci6sc2e",
    note: "Affiliate link. Funko Shop exclusive.",
  },
  {
    id: "choi-jongin-bsky",
    lane: "limited",
    where: "bluesky",
    title: "vR exclusive Choi Jong-In with GITD Chase now live",
    source: "@funkonews.bsky.social",
    when: "24 Dec 2026",
    text: "Now Live! vR exclusive Choi Jong-In Funko POP! w/ GITD Chase! Shipping now at the link below..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5d34w6uh22a",
    note: "Affiliate link. vR exclusive with GITD chase; noted OOS at vR in post.",
  },
  {
    id: "doc-brown-bsky",
    lane: "limited",
    where: "bluesky",
    title: "PE Exclusive GITD Doc Brown & Einstein now live",
    source: "@funkonews.bsky.social",
    when: "24 Dec 2026",
    text: "Now Live! PE Exclusive GITD Doc Brown & Einstein POP! In stock and shipping out below..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5d2ye7ovs2a",
    note: "Affiliate link. PE exclusive GITD.",
  },
];
