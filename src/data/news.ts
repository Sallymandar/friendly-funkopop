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

export const pulled = "27 Dec 2026";

export const brief =
  "The Funko Shop exclusive Harry Potter POPs with Wormtail and Lord Voldemort went live, joined by the new HBO Original series wave. Trackers listed fresh Web Exclusives including Rudo with Chains, Super Aloe Vera, and a Limited Edition Stitch in Bath drawing. Bluesky confirmed the Harry Potter exclusives and HBO line are shipping and shared in-hand shots of the new Hobbit wave.";

export const articles: Article[] = [
  {
    id: "hp-exclusive-live-x",
    lane: "drops",
    where: "x",
    title: "Funko Exclusive Harry Potter with Wormtail and Lord Voldemort now live",
    source: "@funkofinderz",
    when: "26 Dec 2026",
    text: "⚡ AVAILABLE NOW! The Funko Exclusive Harry Potter Pop! featuring Wormtail and Lord Voldemort is officially live!",
    url: "https://x.com/funkofinderz/status/2136859104224379189",
    note: "Affiliate link. Exclusive drop confirmed live.",
  },
  {
    id: "hp-hbo-coming-x",
    lane: "drops",
    where: "x",
    title: "Collectibles from new HBO Harry Potter series coming soon",
    source: "@OriginalFunko",
    when: "26 Dec 2026",
    text: "My favorite trio, back at it again 🥹 Collectibles from the new HBO Original Series Harry Potter™ and the Philosopher’s Stone are coming soon!",
    url: "https://x.com/OriginalFunko/status/2136869743650918779",
  },
  {
    id: "rudo-chains-web-x",
    lane: "limited",
    where: "x",
    title: "Web Exclusive Pop! Rudo with Chains listed",
    source: "@ToysTracker",
    when: "27 Dec 2026",
    text: "Funko [$14.99]: Pop! Rudo with Chains [Web Exclusive]",
    url: "https://x.com/ToysTracker/status/2137121956197720525",
    note: "Retail list price from tracker; affiliate. Web exclusive.",
  },
  {
    id: "wormtail-voldemort-web-x",
    lane: "limited",
    where: "x",
    title: "Web Exclusive Pop! Wormtail with Lord Voldemort listed",
    source: "@ToysTracker",
    when: "27 Dec 2026",
    text: "Funko [$14.99]: Pop! Wormtail with Lord Voldemort [Web Exclusive]",
    url: "https://x.com/ToysTracker/status/2137110572969656566",
    note: "Retail list price from tracker; affiliate. Web exclusive.",
  },
  {
    id: "aloe-vera-web-x",
    lane: "limited",
    where: "x",
    title: "Web Exclusive Pop! Super Aloe Vera listed",
    source: "@ToysTracker",
    when: "27 Dec 2026",
    text: "Funko [$24.99]: Pop! Super Aloe Vera [Web Exclusive]",
    url: "https://x.com/ToysTracker/status/2137009324148822022",
    note: "Retail list price from tracker; affiliate. Web exclusive.",
  },
  {
    id: "stitch-bath-le-x",
    lane: "limited",
    where: "x",
    title: "Limited Edition Drawing Pop! Stitch in Bath listed",
    source: "@ToysTracker",
    when: "27 Dec 2026",
    text: "Funko [$19.99]: Pop! Stitch in Bath [Limited Edition Drawing - Supreme - pieces]",
    url: "https://x.com/ToysTracker/status/2137013106819637305",
    note: "Retail list price from tracker; affiliate. Limited edition.",
  },
  {
    id: "ranni-witch-preorder-x",
    lane: "limited",
    where: "x",
    title: "Pop! Ranni the Witch available for pre-order",
    source: "@ToysTracker",
    when: "27 Dec 2026",
    text: "Funko [$14.99]: Pop! Ranni the Witch [Pre-order]",
    url: "https://x.com/ToysTracker/status/2137088058600108170",
    note: "Retail list price from tracker; affiliate. Pre-order.",
  },
  {
    id: "hermione-wand-preorder-x",
    lane: "limited",
    where: "x",
    title: "HBO Original Pop! Hermione Granger with Wand pre-order listed",
    source: "@ToysTracker",
    when: "27 Dec 2026",
    text: "Funko [$14.99]: Pop! Hermione Granger with Wand (HBO Original) [Pre-order]",
    url: "https://x.com/ToysTracker/status/2137082214940598634",
    note: "Retail list price from tracker; affiliate. Pre-order.",
  },
  {
    id: "hp-exclusive-live-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Funko Shop exclusive Harry Potter POPs now live",
    source: "@funkonews.bsky.social",
    when: "26 Dec 2026",
    text: "Now Live! Funko Shop exclusive Harry Potter POPs! ⚡🐍 He Who Must Not Be Named did great things.. terrible, yes, but great..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5ll2w7buc2d",
    note: "Affiliate link. Confirmed live.",
  },
  {
    id: "hp-hbo-live-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Harry Potter (HBO) Funko POPs now live",
    source: "@funkonews.bsky.social",
    when: "26 Dec 2026",
    text: "Now Live! Harry Potter (HBO) Funko POPs! ⚡🦉 It does not do to dwell on dreams and forget to live..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5llq2x46s2d",
    note: "Affiliate link. HBO Original series wave.",
  },
  {
    id: "hobbit-wave-inhand-bsky",
    lane: "drops",
    where: "bluesky",
    title: "In-hand look at the new wave of The Hobbit Funko POPs",
    source: "@funkonews.bsky.social",
    when: "27 Dec 2026",
    text: "In hand with the new wave of The Hobbit Funko POPs! 🧙🐉 Available below..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n5mpqdqle22a",
    note: "In-hand photos; affiliate links to retailers.",
  },
];
