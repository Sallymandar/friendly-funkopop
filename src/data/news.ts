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

export const pulled = "13 Dec 2026";

export const brief =
  "Injustice 3 Collector’s Edition listings went live at GameStop and other retailers. Limited-edition drawing Pops including Stitch in Bath and Denethor appeared on the Funko shop. A potential white-suit Hitman variant was spotted from a Funko short, and Walmart listed an Avengers: Doomsday Beast exclusive.";

export const articles: Article[] = [
  {
    id: "injustice3-collectors-x",
    lane: "drops",
    where: "x",
    title: "Injustice 3 Collector’s Edition now live",
    source: "@FunkoPOPsNews",
    when: "13 Dec 2026",
    text: "Now live! Injustice 3 Collector’s Edition! GameStop below..",
    url: "https://x.com/FunkoPOPsNews/status/2131953551077470720",
    note: "Affiliate links. May include game and extras, not only Pop figures.",
  },
  {
    id: "injustice3-collectors-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Injustice 3 Collector’s Edition now live",
    source: "@funkonews.bsky.social",
    when: "13 Dec 2026",
    text: "Now live! Injustice 3 Collector’s Edition! GameStop below..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4jhx6nkyk2p",
    note: "Affiliate links.",
  },
  {
    id: "injustice3-standard-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Injustice 3 Standard and Premium editions at Amazon",
    source: "@funkonews.bsky.social",
    when: "12 Dec 2026",
    text: "Now live! Injustice 3 Standard and Premium editions also now at Amazon ~ Collectors Edition? Possibly in stores only for the USA ~ but has released online in Canada!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4ii2f5p7s2u",
    note: "Affiliate. Availability note from post.",
  },
  {
    id: "hitman-white-suit-x",
    lane: "limited",
    where: "x",
    title: "Possible white suit Hitman Pop 3D printing variant",
    source: "@DisTrackers",
    when: "13 Dec 2026",
    text: "There could be a white suit Hitman Pop 3D printing variant in the future! Funko posted this in a short on YouTube.",
    url: "https://x.com/DisTrackers/status/2131973786786472298",
    note: "Speculation based on Funko YouTube short; not confirmed as a retail Pop yet.",
  },
  {
    id: "stitch-bath-limited-x",
    lane: "limited",
    where: "x",
    title: "Pop! Stitch in Bath limited edition drawing",
    source: "@ToysTracker",
    when: "13 Dec 2026",
    text: "Funko [$19.99]: Pop! Stitch in Bath [Limited Edition Drawing - Supreme - pieces]",
    url: "https://x.com/ToysTracker/status/2131965601627390211",
    note: "Retail list price from tracker; affiliate. Limited edition drawing, stock may be limited.",
  },
  {
    id: "denethor-limited-x",
    lane: "limited",
    where: "x",
    title: "Pop! Denethor limited edition drawing",
    source: "@ToysTracker",
    when: "13 Dec 2026",
    text: "Funko [$19.99]: Pop! Denethor [Limited Edition Drawing - Supreme - pieces]",
    url: "https://x.com/ToysTracker/status/2131952801060454570",
    note: "Retail list price from tracker; affiliate. Limited edition drawing.",
  },
  {
    id: "doomsday-beast-walmart-x",
    lane: "drops",
    where: "x",
    title: "Walmart exclusive Avengers: Doomsday Beast Pop",
    source: "@ToysTracker",
    when: "13 Dec 2026",
    text: "Walmart [$14.88 42.51/ea]: Funko POP! Marvel: Avengers: Doomsday Beast Walmart Exclusive",
    url: "https://x.com/ToysTracker/status/2131957316425507149",
    note: "Price shown is retail listing; affiliate. Stock availability not confirmed.",
  },
  {
    id: "stormtrooper-walmart-x",
    lane: "drops",
    where: "x",
    title: "Star Wars Stormtrooper Pop at Walmart",
    source: "@ToysTracker",
    when: "13 Dec 2026",
    text: "Walmart [$14.88]: Funko Pop! Star Wars Stormtrooper Vinyl Figure, SWS13-StromtrooperBP",
    url: "https://x.com/ToysTracker/status/2132019319030620353",
    note: "Retail list price; affiliate. May be regular stock or restock.",
  },
  {
    id: "mihawk-ride-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Specialty Series exclusive Mihawk on Hitsugibune in stock",
    source: "@funkonews.bsky.social",
    when: "12 Dec 2026",
    text: "Now in stock! Specialty Series exclusive Mihawk on Hitsugibune Funko POP! Ride! 🗡️⛵ Shipping out below ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4h25ln5j22z",
    note: "Affiliate.",
  },
  {
    id: "scream-arriving-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Scream Funko POPs now arriving in store",
    source: "@funkonews.bsky.social",
    when: "12 Dec 2026",
    text: "Scream Funko POPs! Now arriving in store.. in hand below, head to the links to grab yours!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4go4ymzgs2s",
    note: "Affiliate.",
  },
  {
    id: "gloomy-bear-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Gloomy Bear collection now live",
    source: "@funkonews.bsky.social",
    when: "12 Dec 2026",
    text: "Now Live! Check out the new Gloomy Bear collection! 🐻🩸Cute yet violent ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4gzmurmak2z",
    note: "May include plush or other items; confirm Pop listings. Affiliate.",
  },
  {
    id: "hebru-winners-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Winners chosen for LE 1,200 Hebru Brand Funko POP 2-Pack",
    source: "@funkonews.bsky.social",
    when: "11 Dec 2026",
    text: "How did you do? All winners for the LE 1,200 Hebru Brand Funko POP! 2-Pack! 🥽✈️ Have been chosen ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4geg4a2h223",
    note: "Affiliate link. Draw closed.",
  },
];
