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

export const pulled = "8 Dec 2026";

export const brief =
  "First looks at Hot Topic exclusive Edward Scissorhands in bathrobe, Toy Temple exclusive Super Vegeta with GITD chase, and Specialty exclusive Star Wars Kir Kanos. Limited edition Stitch in Bath drawing and Target Godzilla Hedorah available. Preorders open for Sid Boiling Point and Walmart Black Light Harry Potter. Registration live for Legendary POP 2-Pack Flyboy & Lil Mama.";

export const articles: Article[] = [
  {
    id: "edward-scissorhands-ht-x",
    lane: "limited",
    where: "x",
    title: "First Look Hot Topic Edward Scissorhands w/ Bathrobe",
    source: "@FunkoPOPsNews",
    when: "8 Dec 2026",
    text: "First Look! Hot Topic Edward Scissorhands w/ Bathrobe Funko POP! ✂️❤️ I'm not complete..",
    url: "https://x.com/FunkoPOPsNews/status/2130214986341622057",
  },
  {
    id: "super-vegeta-tt-x",
    lane: "limited",
    where: "x",
    title: "First Look TT Exclusive Super Vegeta with GITD Chase",
    source: "@FunkoPOPsNews",
    when: "8 Dec 2026",
    text: "First Look! TT Exclusive Dragon Ball Z Super Vegeta with GITD Chase Funko POP! ⚡💥 I am the prince of all Saiyans!",
    url: "https://x.com/FunkoPOPsNews/status/2130210116939010048",
  },
  {
    id: "kir-kanos-x",
    lane: "limited",
    where: "x",
    title: "First Look Specialty Exclusive Star Wars Legends Kir Kanos",
    source: "@FunkoPOPsNews",
    when: "8 Dec 2026",
    text: "First Look! Specialty Exclusive Star Wars Legends Kir Kanos Funko POP! ❤️⚔️ My blood for the Emperor!",
    url: "https://x.com/FunkoPOPsNews/status/2130216669335195897",
  },
  {
    id: "stitch-bath-x",
    lane: "limited",
    where: "x",
    title: "Funko Stitch in Bath Limited Edition Drawing",
    source: "@ToysTracker",
    when: "8 Dec 2026",
    text: "Funko [$19.99]: Pop! Stitch in Bath [Limited Edition Drawing - Supreme - pieces]",
    url: "https://x.com/ToysTracker/status/2130272194089599109",
    note: "Affiliate. Retail list price shown; limited edition drawing.",
  },
  {
    id: "sid-boiling-x",
    lane: "drops",
    where: "x",
    title: "Pop! Sid (Boiling Point) Pre-order",
    source: "@ToysTracker",
    when: "8 Dec 2026",
    text: "Funko [$14.99]: Pop! Sid (Boiling Point) [Pre-order]",
    url: "https://x.com/ToysTracker/status/2130261069293625648",
    note: "Affiliate. Retail list price for preorder.",
  },
  {
    id: "godzilla-hedorah-x",
    lane: "limited",
    where: "x",
    title: "Target Limited Edition Godzilla Hedorah",
    source: "@ToysTracker",
    when: "8 Dec 2026",
    text: "Target [$19.99]: Funko POP! Limited Edition: Godzilla • Hedorah (Flying Stage) Vinyl Figure #2125",
    url: "https://x.com/ToysTracker/status/2130256068504596939",
    note: "Affiliate. Retail list price shown; Target limited edition.",
  },
  {
    id: "harry-blacklight-x",
    lane: "limited",
    where: "x",
    title: "Preorder Walmart Exclusive Premium Black Light Harry Potter",
    source: "@pop_holmes",
    when: "8 Dec 2026",
    text: "Preorder now Walmart Exclusive Premium Black Light Harry Potter Funko Pop #ad",
    url: "https://x.com/pop_holmes/status/2130285162285961221",
    note: "Affiliate. Preorder exclusive.",
  },
  {
    id: "bitty-pops-x",
    lane: "drops",
    where: "x",
    title: "First look at Godzilla & Harry Potter Bitty Pops",
    source: "@DisTrackers",
    when: "8 Dec 2026",
    text: "First look at Godzilla & Harry Potter Bitty Pops! Available Wednesday at 9AM PT.",
    url: "https://x.com/DisTrackers/status/2130214844993614273",
    note: "Affiliate.",
  },
  {
    id: "director-freddy-x",
    lane: "drops",
    where: "x",
    title: "Funko Hollywood ready for Director Freddy drop",
    source: "@FunkoPOPsNews",
    when: "8 Dec 2026",
    text: "Funko Hollywood ready for the Director Freddy drop! This will no doubt end up online eventually 😳 landing 12/11 in stores ~",
    url: "https://x.com/FunkoPOPsNews/status/2130129357645721831",
  },
  {
    id: "legendary-2pack-x",
    lane: "limited",
    where: "x",
    title: "Limited Edition Legendary POP 2-Pack Flyboy & Lil Mama registration",
    source: "@OriginalFunko",
    when: "7 Dec 2026",
    text: "Register for your chance to purchase the Limited Edition – LEGENDARY POP! 2-Pack of Flyboy & Lil Mama between 12/8 - 12/10.",
    url: "https://x.com/OriginalFunko/status/2130075002254860444",
  },
  {
    id: "hobbit-new-wave-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Brand new The Hobbit Funko Pops landing next week",
    source: "@funkonews.bsky.social",
    when: "7 Dec 2026",
    text: "In a hole in the ground there lived a hobbit. 🧙🐉 Brand new The Hobbit Funko POPs! Landing next week .. ~ Bolg ~ Dwalin & Bombur Mini Moment ~ Radagast ~ Galadriel (GITD) ~ Dáin Ironfoot",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n42jxyxs222s",
  },
  {
    id: "smaug-metallic-bsky",
    lane: "limited",
    where: "bluesky",
    title: "In hand with Metallic Smaug from The Hobbit",
    source: "@funkonews.bsky.social",
    when: "7 Dec 2026",
    text: "In hand with the excellent new Metallic Smaug Funko POP! From the Hobbit, available below ..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n422m4ysis2w",
    note: "Affiliate. In-hand photo; retail availability via links.",
  },
];
