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

export const pulled = "14 Dec 2026";

export const brief =
  "Funko shop listed limited-edition drawing Pops including Stitch in Bath and Denethor at $19.99. GameStop restock of the Demon Slayer Daki Pop was spotted. First peeks at a white-suit Hitman Agent 47 variant and Toys R Us Geoffrey Bitty POP! Town appeared. Target listed a Jumbo Wartortle and exclusive Andy Cohen preorder, while Funko opened pre-orders for Sid and Scrat Boiling Point Pops.";

export const articles: Article[] = [
  {
    id: "daki-restock-x",
    lane: "drops",
    where: "x",
    title: "GameStop Daki Funko POP restock spotted",
    source: "@FunkoPOPsNews",
    when: "13 Dec 2026",
    text: "Restock of that awesome GameStop Daki Funko POP! Spotted, old stickers still exist here and there 😜",
    url: "https://x.com/FunkoPOPsNews/status/2132247063706427695",
    note: "Spotted restock; stock may vary by store.",
  },
  {
    id: "daki-restock-bsky",
    lane: "drops",
    where: "bluesky",
    title: "GameStop Daki Funko POP restock spotted",
    source: "@funkonews.bsky.social",
    when: "13 Dec 2026",
    text: "Restock of that awesome GameStop Daki Funko POP! Spotted, old stickers still exist here and there 😜",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4lj4nfgus2g",
  },
  {
    id: "hitman-white-suit-bsky",
    lane: "limited",
    where: "bluesky",
    title: "First peep at white suit Hitman Agent 47 variant",
    source: "@funkonews.bsky.social",
    when: "14 Dec 2026",
    text: "First peep at the new White Suit variant of Hitman’s Agent 47 ~ Grab the Black Suit Funko POP! Below..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4lvqpfcck2o",
    note: "First peek / possible variant; black suit Pop is available now. Not confirmed as retail release yet.",
  },
  {
    id: "hitman-white-suit-x",
    lane: "limited",
    where: "x",
    title: "First peep at white suit Hitman Agent 47 variant",
    source: "@FunkoPOPsNews",
    when: "14 Dec 2026",
    text: "First peep at the new White Suit variant of Hitman’s Agent 47 ~ Grab the Black Suit Funko POP! Below..",
    url: "https://x.com/FunkoPOPsNews/status/2132303582862942555",
    note: "First peek; affiliate link for black suit version.",
  },
  {
    id: "toysrus-bitty-bsky",
    lane: "limited",
    where: "bluesky",
    title: "First peek at Toys R Us / Geoffrey Bitty POP! Town",
    source: "@funkonews.bsky.social",
    when: "14 Dec 2026",
    text: "First peek at the new Toys R Us / Geoffrey Funko Bitty POP! Town! Landing soon..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4ltf4agfc2z",
    note: "First peek; landing soon, not yet available.",
  },
  {
    id: "toysrus-bitty-x",
    lane: "limited",
    where: "x",
    title: "First peek at Toys R Us / Geoffrey Bitty POP! Town",
    source: "@FunkoPOPsNews",
    when: "14 Dec 2026",
    text: "First peek at the new Toys R Us / Geoffrey Funko Bitty POP! Town! Landing soon..",
    url: "https://x.com/FunkoPOPsNews/status/2132293291374731293",
  },
  {
    id: "sid-boiling-x",
    lane: "drops",
    where: "x",
    title: "Pop! Sid (Boiling Point) pre-order on Funko",
    source: "@ToysTracker",
    when: "14 Dec 2026",
    text: "Funko [$14.99]: Pop! Sid (Boiling Point) [Pre-order]",
    url: "https://x.com/ToysTracker/status/2132331038861115542",
    note: "Retail list price from tracker; affiliate. Pre-order.",
  },
  {
    id: "scrat-boiling-x",
    lane: "drops",
    where: "x",
    title: "Pop! and Buddy Scrat with Baby Scrat pre-order",
    source: "@ToysTracker",
    when: "13 Dec 2026",
    text: "Funko [$14.99]: Pop! and Buddy Scrat with Baby Scrat (Boiling Point) [Pre-order]",
    url: "https://x.com/ToysTracker/status/2132167455854461157",
    note: "Retail list price from tracker; affiliate. Pre-order.",
  },
  {
    id: "wartortle-jumbo-x",
    lane: "drops",
    where: "x",
    title: "Target Jumbo Wartortle Funko POP listing",
    source: "@ToysTracker",
    when: "14 Dec 2026",
    text: "Target [$27.99]: Funko POP! Games: Pokémon • Jumbo Wartortle Vinyl Figure #1267",
    url: "https://x.com/ToysTracker/status/2132275625058844974",
    note: "Retail list price; affiliate. Availability not confirmed.",
  },
  {
    id: "andy-cohen-x",
    lane: "drops",
    where: "x",
    title: "Target exclusive Andy Cohen preorder",
    source: "@JonFunkos",
    when: "14 Dec 2026",
    text: "Target exclusive Andy Cohen is available to preorder!",
    url: "https://x.com/JonFunkos/status/2132264774201184677",
  },
  {
    id: "goku-spirit-bomb-x",
    lane: "drops",
    where: "x",
    title: "Amazon new release Goku Spirit Bomb Deluxe Pop",
    source: "@ToysTracker",
    when: "14 Dec 2026",
    text: "New release [Amazon, $24.99, 01/17/27]: Funko POP! Deluxe: Dragon Ball Z - Goku Spirit Bomb",
    url: "https://x.com/ToysTracker/status/2132298532325327105",
    note: "Retail list price and future date from tracker; affiliate.",
  },
  {
    id: "sanji-wanted-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Sanji Funko POP Wanted poster now arriving",
    source: "@funkonews.bsky.social",
    when: "14 Dec 2026",
    text: "Sanji Funko POP! Wanted poster now arriving, hope you snagged yours! Available below ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4loaghy4c2i",
    note: "Affiliate.",
  },
];
