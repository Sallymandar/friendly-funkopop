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

export const pulled = "28 Dec 2026";

export const brief =
  "Funko revealed the first Limited Edition lineup for January 2027, including a glow Witch-King of Angmar, Iron God, Final War Deku, and Bardock with drawing dates. More HBO Harry Potter series Pops surfaced in first looks, showing Harry with his Hogwarts letter and Ron with the Sorting Hat. Trackers flagged fresh web exclusives and restocks such as Voldemort with Nagini and a Star Wars Leia & Luke Moment at BoxLunch.";

export const articles: Article[] = [
  {
    id: "le-jan-2027-x",
    lane: "limited",
    where: "x",
    title: "First look at Limited Edition Funko Pops for January 2027",
    source: "@funkofinderz",
    when: "28 Dec 2026",
    text: "👀 First look at the Limited Edition Funko Pop! lineup kicking off 2027! Jan 7 – Witch-King of Angmar (Glow) | 9,500 PCS; Jan 12 – Iron God | 750 PCS; Jan 19 – Deku (Final War) | 7,500 PCS; Jan 26 – Bardock | 3,500 PCS. Drawings open at 9 AM PT / 12 PM ET.",
    url: "https://x.com/funkofinderz/status/2137529514833944949",
    note: "Limited edition drawings; piece counts from official lineup announcement.",
  },
  {
    id: "witch-king-le-x",
    lane: "limited",
    where: "x",
    title: "First look at LE 9,500 GITD Witch-King of Angmar",
    source: "@FunkoPOPsNews",
    when: "28 Dec 2026",
    text: "First Look! LE 9,500 GITD Witch-King of Angmar Funko POP! 👑🗡️ No man can kill me.. link below, January 7th ~",
    url: "https://x.com/FunkoPOPsNews/status/2137459138624180720",
    note: "Limited edition; affiliate link.",
  },
  {
    id: "bardock-le-x",
    lane: "limited",
    where: "x",
    title: "First look at LE 3,500 Bardock Dragon Ball Z",
    source: "@FunkoPOPsNews",
    when: "28 Dec 2026",
    text: "First Look! LE 3,500 Bardock Dragon Ball Z Funko POP! 🔥☄️ Everything.. Everything is going to change! Link below, January 26th ~",
    url: "https://x.com/FunkoPOPsNews/status/2137459792935366978",
    note: "Limited edition; affiliate link.",
  },
  {
    id: "deku-le-x",
    lane: "limited",
    where: "x",
    title: "First look at LE 7,500 10th Anniversary Deku",
    source: "@FunkoPOPsNews",
    when: "28 Dec 2026",
    text: "First Look! LE 7,500 10th Anniversary Deku Funko POP! 💚⚡ Go beyond.. Plus Ultra! Link below January ~",
    url: "https://x.com/FunkoPOPsNews/status/2137455724355535296",
    note: "Limited edition; affiliate link.",
  },
  {
    id: "iron-god-le-x",
    lane: "limited",
    where: "x",
    title: "First look at LE 750 Iron God",
    source: "@FunkoPOPsNews",
    when: "28 Dec 2026",
    text: "First Look! LE 750 Iron God Marvel Funko POP! 🤖✨ I am Iron God! Link below.. January 12th ~",
    url: "https://x.com/FunkoPOPsNews/status/2137457015027020123",
    note: "Limited edition; affiliate link.",
  },
  {
    id: "hp-hbo-wave2-x",
    lane: "drops",
    where: "x",
    title: "First look at Wave 2 HBO Harry Potter Pops",
    source: "@thepopanalyst",
    when: "28 Dec 2026",
    text: "First look at Wave 2 of the HBO Harry Potter Pops — Harry Potter and Ron Weasley!",
    url: "https://x.com/thepopanalyst/status/2137534349889138975",
  },
  {
    id: "hp-letter-hat-x",
    lane: "drops",
    where: "x",
    title: "New HBO Harry Potter Pops: Harry with letter and Ron with Sorting Hat",
    source: "@FantasyUpdated",
    when: "28 Dec 2026",
    text: "Two new ‘HARRY POTTER’ Funko Pops inspired by the HBO series have been revealed: Harry with his Hogwarts letter, Ron with the Sorting Hat.",
    url: "https://x.com/FantasyUpdated/status/2137492061246923180",
  },
  {
    id: "voldemort-nagini-x",
    lane: "limited",
    where: "x",
    title: "Web Exclusive Pop! Lord Voldemort with Nagini",
    source: "@ToysTracker",
    when: "28 Dec 2026",
    text: "Funko [$14.99]: Pop! Lord Voldemort with Nagini [Web Exclusive]",
    url: "https://x.com/ToysTracker/status/2137480600978403734",
    note: "Retail list price from tracker; affiliate. Web exclusive.",
  },
  {
    id: "hp-philosophers-preorder-x",
    lane: "drops",
    where: "x",
    title: "Harry Potter and the Philosopher’s Stone Pop! 4 pre-order",
    source: "@ToysTracker",
    when: "28 Dec 2026",
    text: "Funko [$14.99]: Harry Potter and the Philosopher’s Stone Pop! 4 [Pre-order]",
    url: "https://x.com/ToysTracker/status/2137468131664925132",
    note: "Retail list price from tracker; affiliate. Pre-order.",
  },
  {
    id: "leia-luke-moment-x",
    lane: "drops",
    where: "x",
    title: "Star Wars Leia & Luke Funko Pop! Moment in stock at BoxLunch",
    source: "@eticketnews",
    when: "28 Dec 2026",
    text: "In stock at BoxLunch: Star Wars Leia & Luke Funko Pop! Moment — $34.90.",
    url: "https://x.com/eticketnews/status/2137535298426851444",
    note: "Retail list price; affiliate link.",
  },
  {
    id: "hp-hbo-second-wave-x",
    lane: "drops",
    where: "x",
    title: "First look at HBO Original Harry Potter second wave",
    source: "@FunkoPOPsNews",
    when: "28 Dec 2026",
    text: "First Look! HBO Original Harry Potter Funko POPs! ⚡🧙‍♂️ Links below soon for this second wave..",
    url: "https://x.com/FunkoPOPsNews/status/2137461129433522306",
    note: "Affiliate links to retailers.",
  },
];
