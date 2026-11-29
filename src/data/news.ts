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

export const pulled = "29 Nov 2026";

export const brief =
  "Funko Europe pointed to exclusive One Piece crew variants at HMV. Doomsday WWE Belts and the GameStop exclusive LE 9,500 Red Guardian went live. A Box Lunch exclusive Sumi-Ink Tanjiro was spotted in stores, and the Funko Drop Bot listed new Retail Exclusive Rumi from KPop Demon Hunters plus other recent releases. Black Friday sales are wrapping up Sunday night.";

export const articles: Article[] = [
  {
    id: "one-piece-hmv-x",
    lane: "limited",
    where: "x",
    title: "Exclusive One Piece crew variants at HMV",
    source: "@FunkoEurope",
    when: "29 Nov 2026",
    text: "Rare treasures await! 🏴‍☠️ Join the hunt to find exclusive variants of the ONE PIECE crew. 🇬🇧 Available at HMV.",
    url: "https://x.com/FunkoEurope/status/2126980752759791718",
    note: "Exclusive variants available at HMV UK.",
  },
  {
    id: "doomsday-wwe-belts-x",
    lane: "drops",
    where: "x",
    title: "Doomsday WWE Belts now live",
    source: "@FunkoPOPsNews",
    when: "29 Nov 2026",
    text: "Now live! Assemble your collection.. Doomsday WWE Belts! Head to the link below!",
    url: "https://x.com/FunkoPOPsNews/status/2126889615848304955",
    note: "Affiliate link. New Doomsday-related WWE Belts available.",
  },
  {
    id: "tanjiro-boxlunch-x",
    lane: "limited",
    where: "x",
    title: "Box Lunch exclusive Sumi-Ink Tanjiro spotted",
    source: "@FunkoPOPsNews",
    when: "29 Nov 2026",
    text: "First look! Box Lunch exclusive Sumi-Ink Tanjiro Funko POP! Spotted in stores ~",
    url: "https://x.com/FunkoPOPsNews/status/2126857064232169709",
    note: "Spotted in stores; retail exclusive.",
  },
  {
    id: "demon-slayer-walmart-x",
    lane: "limited",
    where: "x",
    title: "Walmart exclusive Demon Slayer Akaza Flurry",
    source: "@ToysTracker",
    when: "29 Nov 2026",
    text: "Walmart [$14.88 42.51/ea]: Funko POP! Animation: Demon Slayer Infinity Castle Akaza Flurry Walmart Exclusive",
    url: "https://x.com/ToysTracker/status/2126888670950994100",
    note: "Affiliate. Listed Walmart price $14.88 (or $42.51/ea depending on pack).",
  },
  {
    id: "kid-gohan-preorder-x",
    lane: "limited",
    where: "x",
    title: "Specialty Series exclusive Kid Gohan still available to preorder",
    source: "@JonFunkos",
    when: "29 Nov 2026",
    text: "Specialty Series exclusive Kid Gohan (Masenko) is still available to preorder!",
    url: "https://x.com/JonFunkos/status/2126918515152060551",
    note: "Pre-order available via linked retailer.",
  },
  {
    id: "doomsday-amazon-x",
    lane: "limited",
    where: "x",
    title: "Amazon exclusive Avengers Doomsday Pop available",
    source: "@GamemastersFr",
    when: "29 Nov 2026",
    text: "Funko Pop! Ultra Limited Edition: Avengers: Doomsday- Exclusivité Amazon est disponible a 29,99 € sur Amazon FR",
    url: "https://x.com/GamemastersFr/status/2127004870980874476",
    note: "Affiliate. Amazon exclusive listed at €29.99 on Amazon FR.",
  },
  {
    id: "doomsday-wwe-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Doomsday WWE Belts now live",
    source: "@funkonews.bsky.social",
    when: "29 Nov 2026",
    text: "Now live! Assemble your collection.. Doomsday WWE Belts! Head to the link below!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3gdke25as2i",
    note: "Affiliate link.",
  },
  {
    id: "tanjiro-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Box Lunch exclusive Sumi-Ink Tanjiro first look",
    source: "@funkonews.bsky.social",
    when: "29 Nov 2026",
    text: "First look! Box Lunch exclusive Sumi-Ink Tanjiro Funko POP! Spotted in stores ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3g4cy46fc2z",
    note: "Spotted in stores.",
  },
  {
    id: "red-guardian-gamestop-bsky",
    lane: "limited",
    where: "bluesky",
    title: "GameStop exclusive LE 9,500 Red Guardian now live",
    source: "@funkonews.bsky.social",
    when: "29 Nov 2026",
    text: "Now live! GameStop exclusive LE 9,500 Red Guardian Funko POP! 🛡️🏎️ Link below ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3fag5tcjk2b",
    note: "Affiliate. Limited to 9,500 pieces.",
  },
  {
    id: "rumi-kpop-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Retail Exclusive Rumi (HUNTR/X) new release",
    source: "@funkodrop.bsky.social",
    when: "29 Nov 2026",
    text: "🆕 NEW RELEASE [KPop Demon Hunters] ✨ Retail Exclusive Pop! Rumi (HUNTR/X) Price: $14.99",
    url: "https://bsky.app/profile/funkodrop.bsky.social/post/3n3euiy2yce2t",
    note: "Automated bot. Listed retail price $14.99 on Funko.com as retail exclusive.",
  },
  {
    id: "american-dad-bsky",
    lane: "drops",
    where: "bluesky",
    title: "New American Dad Pops landing this week",
    source: "@funkonews.bsky.social",
    when: "29 Nov 2026",
    text: "Stay tuned, new American Dad Funko POPs! Are landing this coming week ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3gftc4yoc24",
    note: "Upcoming release this week.",
  },
  {
    id: "black-friday-end-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Black Friday sale ends Sunday Night",
    source: "@funkonews.bsky.social",
    when: "28 Nov 2026",
    text: "Funko’s Black Friday sale ends Sunday Night! Grab those deals while you can.. links below ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3du3a57rc2m",
    note: "Affiliate links to Funko Shop sales categories. Ends Sunday night.",
  },
];
