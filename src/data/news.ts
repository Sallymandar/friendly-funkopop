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

export const pulled = "21 Dec 2026";

export const brief =
  "Funko Flora plant series with Super Aloe Vera exclusive dropped today. Zanka with Vital Instrument went up for pre-order. Funko exclusive Avida from Cyberpunk Edgerunners is in stock. A Scarlet Witch Pop guide circulated, and Coraline in Tunnel Deluxe restocked.";

export const articles: Article[] = [
  {
    id: "flora-drop-x",
    lane: "drops",
    where: "x",
    title: "Funko Exclusive Flora Pop series drops today",
    source: "@funkofinderz",
    when: "21 Dec 2026",
    text: "🌸 Today’s Funko Drop! NEW Funko Exclusive Flora Pop! Vinyl figures drop today at 9 AM PT / 12 PM ET!",
    url: "https://x.com/funkofinderz/status/2134937725157707785",
    note: "Affiliate links. Super Aloe Vera is Funko exclusive.",
  },
  {
    id: "zanka-preorder-x",
    lane: "drops",
    where: "x",
    title: "Zanka with Vital Instrument pre-order listed",
    source: "@ToysTracker",
    when: "21 Dec 2026",
    text: "Funko [$14.99]: Pop! Zanka with Vital Instrument [Pre-order]",
    url: "https://x.com/ToysTracker/status/2134953646525718551",
    note: "Retail list price from tracker; affiliate. Pre-order.",
  },
  {
    id: "avida-instock-x",
    lane: "limited",
    where: "x",
    title: "Funko exclusive Avida in stock",
    source: "@JonFunkos",
    when: "21 Dec 2026",
    text: "In Stock: Funko exclusive Avida!",
    url: "https://x.com/JonFunkos/status/2134853386537230592",
    note: "Cyberpunk Edgerunners Funko exclusive.",
  },
  {
    id: "scarlet-witch-guide-x",
    lane: "drops",
    where: "x",
    title: "Scarlet Witch Pop Guide shared",
    source: "@JonFunkos",
    when: "21 Dec 2026",
    text: "Scarlet Witch Pop Guide by @ScarletJokerTWT!",
    url: "https://x.com/JonFunkos/status/2134902224316973235",
  },
  {
    id: "weekly-guide-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Weekly Funko POP guide and exclusives",
    source: "@funkonews.bsky.social",
    when: "20 Dec 2026",
    text: "Weekly guide! Here’s a look back at everything that came out over the past 7 days.. available below!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5537z7wsk2q",
    note: "Affiliate links to retailers and exclusives.",
  },
  {
    id: "coraline-restock-x",
    lane: "drops",
    where: "x",
    title: "Coraline in Tunnel Deluxe restock",
    source: "@FunkoPOPsNews",
    when: "20 Dec 2026",
    text: "Restock! Coraline in Tunnel Funko POP! Deluxe! Link below ~",
    url: "https://x.com/FunkoPOPsNews/status/2134486944029794787",
    note: "Affiliate link.",
  },
  {
    id: "benny-bull-target-x",
    lane: "drops",
    where: "x",
    title: "Target NBA Chicago Bulls Benny the Bull Mini",
    source: "@ToysTracker",
    when: "21 Dec 2026",
    text: "Target [$14.99]: NBA Chicago Bulls Funko Mascots POP Benny The Bull Mini Figure",
    url: "https://x.com/ToysTracker/status/2134851022321271082",
    note: "Retail list price from tracker; affiliate.",
  },
  {
    id: "chopper-signing-x",
    lane: "trades",
    where: "x",
    title: "Chopper Funko Pops arrived for signing event",
    source: "@OGCollectibles",
    when: "21 Dec 2026",
    text: "CHOPPER FUNKO POP 🏴‍☠️🩷 We Just Got In Our Shipment Of Chopper Funko Pops For Upcoming Signing",
    url: "https://x.com/OGCollectibles/status/2134855430124015944",
    note: "In-store for signing event with Mikaela Hoover on Jan 23.",
  },
];
