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

export const pulled = "29 Dec 2026";

export const brief =
  "The January 2027 Limited Edition calendar filled out with retailer exclusives, headlined by a GameStop Burning Blaze Sonic Pop limited to 9,500 pieces for January 27 with no restocks. First looks also covered a Box Lunch Flocked Cinnamoroll LE of 5,000 and a Vave Exclusive Fry with Fossilized Seymour at 7,500 pieces. New wave first looks arrived for Shrek characters and Godzilla x Kong Supernova figures, while trackers continued flagging web exclusives and pre-orders.";

export const articles: Article[] = [
  {
    id: "burning-blaze-x",
    lane: "limited",
    where: "x",
    title: "GameStop exclusive LE 9,500 Burning Blaze Funko Pop",
    source: "@FunkoPOPsNews",
    when: "28 Dec 2026",
    text: "First Look! GameStop exclusive LE 9,500 Burning Blaze Funko POP! 🔥💎 With the power of the Sol Emeralds.. landing 1/27",
    url: "https://x.com/FunkoPOPsNews/status/2137612376698425570",
    note: "Supreme Limited Edition; Funko lists no restocks. Release date listed as January 27.",
  },
  {
    id: "burning-blaze-bsky",
    lane: "limited",
    where: "bluesky",
    title: "GameStop exclusive LE 9,500 Burning Blaze Funko Pop",
    source: "@funkonews.bsky.social",
    when: "28 Dec 2026",
    text: "First Look! GameStop exclusive LE 9,500 Burning Blaze Funko POP! 🔥💎 With the power of the Sol Emeralds.. landing 1/27",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5qqj2oa322d",
    note: "Supreme Limited Edition; no restocks indicated.",
  },
  {
    id: "burning-blaze-sonic-x",
    lane: "limited",
    where: "x",
    title: "Burning Blaze Funko Pop revealed as GameStop exclusive",
    source: "@soniccitynet",
    when: "29 Dec 2026",
    text: "Burning Blaze is finally getting her own Funko Pop! 🔥 Complete with the Sol Emeralds, the GameStop exclusive is limited to 9,500 pieces. Funko lists January 27 as its release date and says there'll be no restocks.",
    url: "https://x.com/soniccitynet/status/2137861016457187762",
  },
  {
    id: "cinnamoroll-flocked-x",
    lane: "limited",
    where: "x",
    title: "Box Lunch exclusive LE 5,000 Flocked Cinnamoroll",
    source: "@FunkoPOPsNews",
    when: "28 Dec 2026",
    text: "First Look! Box Lunch exclusive LE 5,000 Flocked Cinnamoroll Funko POP! 👑✨☁️ Soaring through the skies ~",
    url: "https://x.com/FunkoPOPsNews/status/2137616649712800208",
    note: "Limited edition retailer exclusive.",
  },
  {
    id: "cinnamoroll-flocked-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Box Lunch exclusive LE 5,000 Flocked Cinnamoroll",
    source: "@funkonews.bsky.social",
    when: "28 Dec 2026",
    text: "First Look! Box Lunch exclusive LE 5,000 Flocked Cinnamoroll Funko POP! 👑✨☁️ Soaring through the skies ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5qrfutprs2d",
    note: "Limited edition retailer exclusive.",
  },
  {
    id: "fry-seymour-x",
    lane: "limited",
    where: "x",
    title: "Vave Exclusive LE 7,500 Fry w/ Fossilized Seymour",
    source: "@FunkoPOPsNews",
    when: "28 Dec 2026",
    text: "First Look! Vave Exclusive LE 7,500 Fry w/ Fossilized Seymour Funko POP! 🐕💔 If it takes forever, I will wait for you...",
    url: "https://x.com/FunkoPOPsNews/status/2137616033292906632",
    note: "Limited edition retailer exclusive.",
  },
  {
    id: "fry-seymour-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Vave Exclusive LE 7,500 Fry w/ Fossilized Seymour",
    source: "@funkonews.bsky.social",
    when: "28 Dec 2026",
    text: "First Look! Vave Exclusive LE 7,500 Fry w/ Fossilized Seymour Funko POP! 🐕💔 If it takes forever, I will wait for you...",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5qrbhdkg22d",
    note: "Limited edition retailer exclusive.",
  },
  {
    id: "shrek-firstlook-x",
    lane: "drops",
    where: "x",
    title: "First look at new Shrek Funko POPs",
    source: "@FunkoPOPsNews",
    when: "29 Dec 2026",
    text: "First look! New Shrek Funko POPs! Coming soon.. Including.. Shrek, Puss in Boots, Gingy, Lord Farquad, Fiona, Donkey",
    url: "https://x.com/FunkoPOPsNews/status/2137764890853126232",
  },
  {
    id: "godzilla-kong-x",
    lane: "drops",
    where: "x",
    title: "First look at Godzilla x Kong Supernova Funko POPs",
    source: "@FunkoPOPsNews",
    when: "29 Dec 2026",
    text: "First look! Rawr ~ The new Godzilla X Kong Supernova Funko POPs! Coming soon..",
    url: "https://x.com/FunkoPOPsNews/status/2137746657454461415",
  },
  {
    id: "godzilla-kong-bsky",
    lane: "drops",
    where: "bluesky",
    title: "First look at Godzilla VS Kong Supernova Funko POPs",
    source: "@funkonews.bsky.social",
    when: "29 Dec 2026",
    text: "First look! Rawr ~ The new Godzilla VS Kong Supernova Funko POPs! Coming soon..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5ro6bjln22r",
  },
  {
    id: "jan-le-lineup-x",
    lane: "limited",
    where: "x",
    title: "January 2027 Limited Edition Funko Pop lineup",
    source: "@funkofinderz",
    when: "28 Dec 2026",
    text: "👀 Here’s a look at the Limited Edition Funko Pop! lineup for January 2027! Jan 7 – Witch-King of Angmar (Glow) | 9,500 PCS; Jan 12 – Iron God | 750 PCS; Jan 13 – Fry | 7,500 PCS; Jan 19 – Deku (Final War) | 7,500 PCS; Jan 20 – Cinnamoroll | 5,000 PCS; Jan 26 – Bardock | 3,500 PCS; Jan 27 – Blaze the Cat | 9,500 PCS",
    url: "https://x.com/funkofinderz/status/2137641011837067479",
    note: "Piece counts from the shared lineup image; limited edition drawings.",
  },
  {
    id: "cooper-flagg-x",
    lane: "drops",
    where: "x",
    title: "Retail exclusive Cooper Flagg Pop",
    source: "@ToysTracker",
    when: "29 Dec 2026",
    text: "Funko [$14.99]: Pop! Cooper Flagg (Black City Edition Jersey) [Retail Exclusive]",
    url: "https://x.com/ToysTracker/status/2137894467390857222",
    note: "Retail list price from tracker; affiliate link. Retail exclusive.",
  },
];
