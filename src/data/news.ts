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

export const pulled = "12 Dec 2026";

export const brief =
  "First looks at The Hobbit Funko Pops appeared, with Bilbo flagged as Funko exclusive and listings set for Monday. Specialty Series Mihawk Ride and exclusive Maomao Dancing reached stock. A flocked Scrat Buddy web exclusive listed at retail, while a limited Hebru Brand 2-Pack draw closed and a flocked Barney order saw refunds.";

export const articles: Article[] = [
  {
    id: "hobbit-firstlook-x",
    lane: "drops",
    where: "x",
    title: "First Look at The Hobbit Funko POPs",
    source: "@FunkoPOPsNews",
    when: "12 Dec 2026",
    text: "First Look! The Hobbit Funko POPs! 🧙‍♂️🐉 Going on an adventure.. Going live at the links below, Monday - 9AM PT!",
    url: "https://x.com/FunkoPOPsNews/status/2131670629946429656",
    note: "Affiliate links. Bilbo noted as Funko exclusive in related posts.",
  },
  {
    id: "hobbit-firstlook-distrackers-x",
    lane: "drops",
    where: "x",
    title: "First look at The Hobbit Pops available Monday",
    source: "@DisTrackers",
    when: "12 Dec 2026",
    text: "First look at The Hobbit Pops! Available on Monday at 9AM PT. *Bilbo is exclusive to Funko.*",
    url: "https://x.com/DisTrackers/status/2131668791524511878",
    note: "Affiliate links.",
  },
  {
    id: "mihawk-ride-stock-x",
    lane: "limited",
    where: "x",
    title: "Specialty Series exclusive Mihawk on Hitsugibune now in stock",
    source: "@FunkoPOPsNews",
    when: "12 Dec 2026",
    text: "Now in stock! Specialty Series exclusive Mihawk on Hitsugibune Funko POP! Ride! 🗡️⛵ Shipping out below ~",
    url: "https://x.com/FunkoPOPsNews/status/2131603182820446463",
    note: "Affiliate links.",
  },
  {
    id: "maomao-dancing-stock-x",
    lane: "drops",
    where: "x",
    title: "Funko exclusive Maomao (Dancing) in stock",
    source: "@JonFunkos",
    when: "12 Dec 2026",
    text: "In Stock: Funko exclusive Maomao (Dancing)! https://funko.com/pop-maomao-dancing/96841.html",
    url: "https://x.com/JonFunkos/status/2131638002422313018",
  },
  {
    id: "scrat-flocked-exclusive-x",
    lane: "limited",
    where: "x",
    title: "Flocked Scrat with Baby Scrat Web Exclusive listed",
    source: "@ToysTracker",
    when: "12 Dec 2026",
    text: "Funko [$14.99]: Pop! and Buddy Scrat with Baby Scrat (Flocked) (Boiling Point) [Web Exclusive]",
    url: "https://x.com/ToysTracker/status/2131721811792716072",
    note: "Affiliate. Retail list price shown; stock may vary.",
  },
  {
    id: "bitty-pop-town-x",
    lane: "drops",
    where: "x",
    title: "First look at Toys R Us Bitty Pop Town",
    source: "@DisTrackers",
    when: "12 Dec 2026",
    text: "First look at Toys R Us Bitty Pop Town!",
    url: "https://x.com/DisTrackers/status/2131667923651719525",
  },
  {
    id: "mihawk-ride-stock-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Specialty Series exclusive Mihawk on Hitsugibune now in stock",
    source: "@funkonews.bsky.social",
    when: "12 Dec 2026",
    text: "Now in stock! Specialty Series exclusive Mihawk on Hitsugibune Funko POP! Ride! 🗡️⛵ Shipping out below ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4h25ln5j22z",
    note: "Affiliate.",
  },
  {
    id: "scream-pops-arriving-bsky",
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
    id: "hebru-le-winners-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Winners chosen for LE 1,200 Hebru Brand Funko POP 2-Pack",
    source: "@funkonews.bsky.social",
    when: "11 Dec 2026",
    text: "How did you do? All winners for the LE 1,200 Hebru Brand Funko POP! 2-Pack! 🥽✈️ Have been chosen ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4geg4a2h223",
    note: "Affiliate link.",
  },
  {
    id: "barney-flocked-refund-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Flocked Barney Funko POP drop refunds orders",
    source: "@funkonews.bsky.social",
    when: "11 Dec 2026",
    text: "Did you order a flocked Barney Funko POP!? Seems Gemini will no longer be handling that drop.. and refunding orders ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4gcovzpjs23",
  },
  {
    id: "cyclops-doomsday-x",
    lane: "drops",
    where: "x",
    title: "Avengers: Doomsday Cyclops first look",
    source: "@JonFunkos",
    when: "12 Dec 2026",
    text: "Avengers: Doomsday - Cyclops! 📸: @clueless.collectibles (IG)",
    url: "https://x.com/JonFunkos/status/2131636820777783326",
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
    note: "May include plush; confirm Pop listings.",
  },
];
