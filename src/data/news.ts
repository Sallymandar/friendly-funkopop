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

export const pulled = "11 Dec 2026";

export const brief =
  "Walmart exclusive Deco Stormtrooper and Funko Shop Specialty Series Sonic with Blue Star hit stock. AE Exclusive Keldor from Masters of the Universe and Hitman Agent 47 opened for order, with the latter flagged at a high price point. One Piece Dracule Mihawk Ride and Spider-Man Sketched Deco listed available, while Hololive wave remains set for next week.";

export const articles: Article[] = [
  {
    id: "walmart-deco-stormtrooper-x",
    lane: "limited",
    where: "x",
    title: "Walmart exclusive Deco Stormtrooper Funko POP now live",
    source: "@FunkoPOPsNews",
    when: "11 Dec 2026",
    text: "Now live! Walmart exclusive Deco Stormtrooper Funko POP!",
    url: "https://x.com/FunkoPOPsNews/status/2131263734609781114",
    note: "Affiliate link. Retail exclusive listing.",
  },
  {
    id: "walmart-deco-stormtrooper-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Walmart exclusive Deco Stormtrooper Funko POP now live",
    source: "@funkonews.bsky.social",
    when: "11 Dec 2026",
    text: "Now live! Walmart exclusive Deco Stormtrooper Funko POP!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4eos5f5bk23",
    note: "Affiliate. Retail exclusive.",
  },
  {
    id: "sonic-blue-star-x",
    lane: "limited",
    where: "x",
    title: "Specialty Series exclusive Sonic w/ Blue Star POP live at Funko Shop",
    source: "@FunkoPOPsNews",
    when: "11 Dec 2026",
    text: "Now Live at the Funko Shop! Specialty Series exclusive Sonic w/ Blue Star POP! 🦔🛹 No time to waste ~",
    url: "https://x.com/FunkoPOPsNews/status/2131251001717907507",
    note: "Affiliate links to Funko Shop, EE, and others.",
  },
  {
    id: "sonic-blue-star-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Specialty Series exclusive Sonic w/ Blue Star POP live at Funko Shop",
    source: "@funkonews.bsky.social",
    when: "11 Dec 2026",
    text: "Now Live at the Funko Shop! Specialty Series exclusive Sonic w/ Blue Star POP! 🦔🛹 No time to waste ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4elxdyahk2b",
    note: "Affiliate.",
  },
  {
    id: "hitman-agent47-preorder-x",
    lane: "drops",
    where: "x",
    title: "Funko exclusive Hitman Agent 47 Pop available to preorder",
    source: "@FunkoPopHunters",
    when: "11 Dec 2026",
    text: "Funko exclusive Hitman - Agent 47 Pop now available to preorder!",
    url: "https://x.com/FunkoPopHunters/status/2131216396852031703",
    note: "Affiliate. Post notes high price and 'be one of the few' claim; verify current listing.",
  },
  {
    id: "hitman-agent47-firstlook-bsky",
    lane: "drops",
    where: "bluesky",
    title: "First look at Hitman Agent 47 Funko POP now live",
    source: "@funkonews.bsky.social",
    when: "11 Dec 2026",
    text: "Now live! And first look! Hitman Agent 47 Funko POP!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4edweb3os2c",
    note: "Affiliate. Related posts mention $80 pricing; confirm on site.",
  },
  {
    id: "keldor-ae-exclusive-x",
    lane: "limited",
    where: "x",
    title: "AE Exclusive Keldor Funko POP now live",
    source: "@FunkoPOPsNews",
    when: "11 Dec 2026",
    text: "Now live! AE Exclusive Keldor Funko POP! ⚔️🧪 The Power of Grayskull... belongs to me!",
    url: "https://x.com/FunkoPOPsNews/status/2131224719961776357",
    note: "Affiliate link.",
  },
  {
    id: "keldor-ae-exclusive-bsky",
    lane: "limited",
    where: "bluesky",
    title: "AE Exclusive Keldor Funko POP now live",
    source: "@funkonews.bsky.social",
    when: "11 Dec 2026",
    text: "Now live! AE Exclusive Keldor Funko POP! ⚔️🧪 The Power of Grayskull... belongs to me!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4eg4oef5s2c",
    note: "Affiliate.",
  },
  {
    id: "mihawk-ride-funkoshop-x",
    lane: "drops",
    where: "x",
    title: "One Piece Dracule Mihawk on Hitsugibune Ride available at Funko Shop",
    source: "@OPMerchandise",
    when: "11 Dec 2026",
    text: "Funko Pop! Ride Dracule Mihawk on Hitsugibune is available at the Funko Shop.",
    url: "https://x.com/OPMerchandise/status/2131364258269257924",
    note: "Affiliate. Listed at $29.99 retail; free shipping threshold noted.",
  },
  {
    id: "andy-cohen-target-retail-x",
    lane: "limited",
    where: "x",
    title: "Target exclusive Andy Cohen Pop listed at $14.99",
    source: "@ToysTracker",
    when: "11 Dec 2026",
    text: "Target [$14.99]: Funko POP! Television: Watch What Happens Live with Andy Cohen • Andy Cohen Vinyl Figure #1970",
    url: "https://x.com/ToysTracker/status/2131371250169843908",
    note: "Affiliate. Retail list price shown; stock may vary.",
  },
  {
    id: "spiderman-sketched-deco-x",
    lane: "drops",
    where: "x",
    title: "Spider-Man Sketched Deco Funko Pop available now",
    source: "@thelegendaryrev",
    when: "11 Dec 2026",
    text: "Spider-Man leaps straight off the comic book page! Check out the artistic Sketched Deco Funko Pop! #1574 and give your Marvel collection a unique twist! Available now!",
    url: "https://x.com/thelegendaryrev/status/2131373441563636057",
  },
  {
    id: "hitman-glam-price-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Hitman Funko POP full glams discussed at $80",
    source: "@funkonews.bsky.social",
    when: "11 Dec 2026",
    text: "$80, yay or nay? Full glams for the new Hitman Funko POP! Available below..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n4ehbih6ic2c",
    note: "Affiliate. Price is poster's reference; check official listing.",
  },
];
