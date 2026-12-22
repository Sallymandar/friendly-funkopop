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

export const pulled = "22 Dec 2026";

export const brief =
  "Funko listed several pre-orders and exclusives today including Stitch in Bath limited edition drawing, Ranni the Witch, Alexander Warrior Jar, Enjin with Vital Instrument, metallic Master Chief, and Rudo with Chains. Hatsune Miku Diner is on BOGO at Box Lunch with chase chance. Japanese lottery winners for Avengers Doomsday limited Pops were notified. Weekly exclusives guide remains available on Bluesky.";

export const articles: Article[] = [
  {
    id: "stitch-bath-limited-x",
    lane: "limited",
    where: "x",
    title: "Stitch in Bath Limited Edition Drawing listed",
    source: "@ToysTracker",
    when: "22 Dec 2026",
    text: "Funko [$19.99]: Pop! Stitch in Bath [Limited Edition Drawing - Supreme - pieces]",
    url: "https://x.com/ToysTracker/status/2135343219122868608",
    note: "Retail list price from tracker; affiliate. Limited edition drawing.",
  },
  {
    id: "alexander-preorder-x",
    lane: "drops",
    where: "x",
    title: "Alexander, Warrior Jar pre-order listed",
    source: "@ToysTracker",
    when: "22 Dec 2026",
    text: "Funko [$14.99]: Pop! Alexander, Warrior Jar [Pre-order]",
    url: "https://x.com/ToysTracker/status/2135335305855307802",
    note: "Retail list price from tracker; affiliate. Pre-order.",
  },
  {
    id: "ranni-preorder-x",
    lane: "drops",
    where: "x",
    title: "Ranni the Witch pre-order listed",
    source: "@ToysTracker",
    when: "22 Dec 2026",
    text: "Funko [$14.99]: Pop! Ranni the Witch [Pre-order]",
    url: "https://x.com/ToysTracker/status/2135268851013026133",
    note: "Retail list price from tracker; affiliate. Pre-order.",
  },
  {
    id: "masterchief-metallic-x",
    lane: "limited",
    where: "x",
    title: "Metallic Master Chief with M6D Magnum retail exclusive",
    source: "@ToysTracker",
    when: "22 Dec 2026",
    text: "Funko [$14.99]: Pop! Master Chief with M6D Magnum (Metallic) [Retail Exclusive]",
    url: "https://x.com/ToysTracker/status/2135250160871763979",
    note: "Retail list price from tracker; affiliate. Retail exclusive.",
  },
  {
    id: "enjin-preorder-x",
    lane: "drops",
    where: "x",
    title: "Enjin with Vital Instrument pre-order listed",
    source: "@ToysTracker",
    when: "22 Dec 2026",
    text: "Funko [$14.99]: Pop! Enjin with Vital Instrument [Pre-order]",
    url: "https://x.com/ToysTracker/status/2135238753836990871",
    note: "Retail list price from tracker; affiliate. Pre-order.",
  },
  {
    id: "miku-diner-bogo-x",
    lane: "drops",
    where: "x",
    title: "Hatsune Miku Diner BOGO at Box Lunch",
    source: "@SkittleRampage",
    when: "22 Dec 2026",
    text: "Hatsune Miku Diner Funko Pop is BOGO 50% OFF at Box Lunch! Chance at chase!",
    url: "https://x.com/SkittleRampage/status/2135206655310672363",
    note: "Affiliate link. Sale price, chance at chase.",
  },
  {
    id: "rudo-chains-x",
    lane: "limited",
    where: "x",
    title: "Rudo with Chains web exclusive listed",
    source: "@ToysTracker",
    when: "22 Dec 2026",
    text: "Funko [$14.99]: Pop! Rudo with Chains [Web Exclusive]",
    url: "https://x.com/ToysTracker/status/2135188579177341327",
    note: "Retail list price from tracker; affiliate. Web exclusive.",
  },
  {
    id: "doomsday-lottery-x",
    lane: "limited",
    where: "x",
    title: "Avengers Doomsday limited edition lottery winners notified",
    source: "@SootangHobby",
    when: "22 Dec 2026",
    text: "FUNKO POP! Limited Edition 抽選販売の当選メールをお送りしました！ お支払い期限：12/24 24:00",
    url: "https://x.com/SootangHobby/status/2135260386714898757",
    note: "Japanese lottery winners notified; payment deadline 24 Dec. Limited edition.",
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
];
