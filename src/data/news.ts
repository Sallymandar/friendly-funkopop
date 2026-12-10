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

export const pulled = "10 Dec 2026";

export const brief =
  "Hololive Production Pops of Hakos Baelz, Ninomae Ina'nis, and Houshou Marine announced for next week, with first wave already listing on retailers. Target exclusive Andy Cohen Pop from Watch What Happens Live opened for preorder. Psyren Nemesis Q Funko Shop exclusive and Hell's Paradise Gabimaru & Chobe with Chase hit stock. Hitman Pop teased as coming soon.";

export const articles: Article[] = [
  {
    id: "hololive-next-week-x",
    lane: "drops",
    where: "x",
    title: "Brand new Hololive Funko POPs landing next week",
    source: "@FunkoPOPsNews",
    when: "10 Dec 2026",
    text: "Konpeko, konpeko, konpeko! 🎲🐙 Brand new Hololive Funko POPs! Landing next week .. ~ Hakos Baelz ~ Ninomae Ina'nis ~ Houshou Marine",
    url: "https://x.com/FunkoPOPsNews/status/2130876405009272971",
  },
  {
    id: "hololive-next-week-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Brand new Hololive Funko POPs landing next week",
    source: "@funkonews.bsky.social",
    when: "10 Dec 2026",
    text: "Konpeko, konpeko, konpeko! 🎲🐙 Brand new Hololive Funko POPs! Landing next week .. ~ Hakos Baelz ~ Ninomae Ina'nis ~ Houshou Marine",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4bysh3uis2h",
  },
  {
    id: "andy-cohen-target-x",
    lane: "limited",
    where: "x",
    title: "Target exclusive Andy Cohen Pop now available to preorder",
    source: "@FunkoPopHunters",
    when: "10 Dec 2026",
    text: "Target exclusive Watch What Happens Live - Andy Cohen Pop! now available to preorder!",
    url: "https://x.com/FunkoPopHunters/status/2131015272089989175",
    note: "Affiliate link. Retail preorder listing.",
  },
  {
    id: "andy-cohen-target-finderz-x",
    lane: "limited",
    where: "x",
    title: "Target Exclusive Andy Cohen Funko Pop available now",
    source: "@funkofinderz",
    when: "10 Dec 2026",
    text: "Target Exclusive Watch What Happens Live with Andy Cohen Funko Pop! is available now!",
    url: "https://x.com/funkofinderz/status/2131014208041189643",
    note: "Affiliate link. Retail listing.",
  },
  {
    id: "psyren-nemesis-q-x",
    lane: "limited",
    where: "x",
    title: "Psyren Nemesis Q Funko Shop Exclusive available now",
    source: "@fncfandoms",
    when: "10 Dec 2026",
    text: "Available Now at the Funko Shop Funko Pop! Animation: Psyren: Nemesis Q (Funko Shop Exclusive)",
    url: "https://x.com/fncfandoms/status/2130934358605222358",
    note: "Affiliate. Funko Shop exclusive.",
  },
  {
    id: "hells-paradise-gabimaru-x",
    lane: "drops",
    where: "x",
    title: "Hell's Paradise Gabimaru & Chobe with Chase now live",
    source: "@FunkoPOPsNews",
    when: "9 Dec 2026",
    text: "Now Live! Hell's Paradise Gabimaru & Chobe with Chase Funko POPs! 🔥⚔️ The search for the Elixir of Life begins!",
    url: "https://x.com/FunkoPOPsNews/status/2130712388861120849",
    note: "Affiliate links to retailers. Chase variant included.",
  },
  {
    id: "hololive-first-wave-x",
    lane: "drops",
    where: "x",
    title: "Hololive first wave available at retailers",
    source: "@FunkoPOPsNews",
    when: "10 Dec 2026",
    text: "First wave ~ Available below.. what's left at least! Fastest option is Amazon, unless they restock them..",
    url: "https://x.com/FunkoPOPsNews/status/2130925028376244474",
    note: "Affiliate. Stock status as of post; check current availability.",
  },
  {
    id: "hitman-tease-x",
    lane: "drops",
    where: "x",
    title: "Funko teases new Hitman POP coming soon",
    source: "@FunkoPOPsNews",
    when: "9 Dec 2026",
    text: "Funko teases the new Hitman POP! Coming soon..",
    url: "https://x.com/FunkoPOPsNews/status/2130754606636339229",
  },
  {
    id: "death-becomes-her-x",
    lane: "drops",
    where: "x",
    title: "Death Becomes Her Funko Pops revealed",
    source: "@DreadCentral",
    when: "9 Dec 2026",
    text: "Who the hell thought we’d get ‘DEATH BECOMES HER’ Funko Pops? Madeline, Helen and Lisle are getting figures, including Helen with that enormous hole through her torso.",
    url: "https://x.com/DreadCentral/status/2130679724678451697",
  },
];
