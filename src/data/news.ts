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

export const pulled = "30 Nov 2026";

export const brief =
  "Limited Edition Drawing drops for Mephiles, Denethor, and Stitch in Bath went live on Funko. Funko HQ exclusive Maleficent's Goon with a chance at Chase and the Gold Mystery Surprise Pop became available. Upcoming reveals include retro Masters of the Universe Pops landing next week and a Star Wars Legends Kir Kanos. Funko Shop exclusives for Cyberpunk Edgerunners and GITD Soshiro Hoshina were announced for Monday drops.";

export const articles: Article[] = [
  {
    id: "mephiles-denethor-stitch-x",
    lane: "limited",
    where: "x",
    title: "Mephiles, Denethor and Stitch dropping",
    source: "@FunkoPOPsNews",
    when: "30 Nov 2026",
    text: "Mephiles, Denethor and Stitch apparently dropping in 15 mins at the link below ~",
    url: "https://x.com/FunkoPOPsNews/status/2127323400880156850",
    note: "Affiliate link. Limited Edition Drawing variants.",
  },
  {
    id: "maleficent-goon-x",
    lane: "limited",
    where: "x",
    title: "Funko HQ exclusive Maleficent's Goon with Chase now available",
    source: "@FunkoPopHunters",
    when: "30 Nov 2026",
    text: "Funko HQ exclusive Maleficent's Goon with chance at Chase now available online! #funko #funkohq #disneyvillains #ad",
    url: "https://x.com/FunkoPopHunters/status/2127368528843923475",
    note: "Affiliate. Available on Funko.com; grab 6 for case with chase chance.",
  },
  {
    id: "gold-mystery-x",
    lane: "drops",
    where: "x",
    title: "Funko Gold Mystery Surprise Pop! now available",
    source: "@FunkoPopHunters",
    when: "30 Nov 2026",
    text: "Funko Gold Mystery Surprise Pop! now available. #funko #cybermonday #ad",
    url: "https://x.com/FunkoPopHunters/status/2127366796231487543",
    note: "Affiliate. Mystery pick with possible bronze or other surprises.",
  },
  {
    id: "stitch-le9500-x",
    lane: "limited",
    where: "x",
    title: "Funko exclusive LE 9500 Stitch back available",
    source: "@DisTrackers",
    when: "30 Nov 2026",
    text: "Funko exclusive LE 9500 Stitch is back up and available for direct buying!",
    url: "https://x.com/DisTrackers/status/2127346376069849105",
    note: "Affiliate. Limited edition restock on Funko.com.",
  },
  {
    id: "rumi-retail-x",
    lane: "limited",
    where: "x",
    title: "Retail Exclusive Rumi (HUNTR/X) listed",
    source: "@ToysTracker",
    when: "30 Nov 2026",
    text: "Funko [$14.99]: Pop! Rumi (HUNTR/X) [Retail Exclusive]",
    url: "https://x.com/ToysTracker/status/2127357748480270396",
    note: "Affiliate. Listed retail price $14.99 on Funko.com.",
  },
  {
    id: "mephiles-drop-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Mephiles, Denethor and Stitch dropping",
    source: "@funkonews.bsky.social",
    when: "30 Nov 2026",
    text: "Mephiles, Denethor and Stitch apparently dropping in 15 mins at the link below ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3jdtzqg2k2y",
    note: "Affiliate link.",
  },
  {
    id: "maleficent-goon-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Funko HQ exclusive Maleficent’s Goon now live",
    source: "@funkonews.bsky.social",
    when: "30 Nov 2026",
    text: "Now live! Funko HQ exclusive Maleficent’s Goon is now available at the link below with the F Shop! Grab 6 for a case with chase ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3jcknymf22g",
    note: "Affiliate. Chance at Chase with multi-buy.",
  },
  {
    id: "gold-mystery-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Funko Golden Mystery POP! now live",
    source: "@funkonews.bsky.social",
    when: "30 Nov 2026",
    text: "Now live! Funko Golden Mystery POP! What could be inside.. perhaps some Bronze One Piece goodness ~ head to the link below! Good luck!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3jcsetb7s2g",
    note: "Affiliate. Mystery box style drop.",
  },
  {
    id: "motu-upcoming-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Retro Masters of the Universe Pops landing next week",
    source: "@funkonews.bsky.social",
    when: "30 Nov 2026",
    text: "By the power of Grayskull! ⚔️🦖 Retro toy Masters of the Universe Funko POPs! Landing next week .. ~ Metallic Flying Fists He-Man ~ Teela ~ Skeletor w/T-Rex Ride",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3irmh4arc2c",
    note: "Upcoming release next week.",
  },
  {
    id: "star-wars-kirkanos-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Star Wars Legends Kir Kanos Pop landing next week",
    source: "@funkonews.bsky.social",
    when: "30 Nov 2026",
    text: "My blood for the Emperor! ❤️⚔️ Brand new Star Wars Legends Funko POP! Landing next week .. ~ Kir Kanos",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3ir6g53qk2e",
    note: "Upcoming release next week.",
  },
  {
    id: "cyberpunk-avida-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Funko Shop exclusive Cyberpunk Edgerunners Avida POP",
    source: "@funkonews.bsky.social",
    when: "30 Nov 2026",
    text: "Funko Shop exclusive Cyberpunk: Edgerunners II Avida POP! 🦾✨ Link below tomorrow, 9AM PT!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3imdkyv2k2r",
    note: "Affiliate. Scheduled for 9AM PT Monday.",
  },
  {
    id: "hoshina-gitd-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Funko Shop exclusive GITD Soshiro Hoshina",
    source: "@funkonews.bsky.social",
    when: "30 Nov 2026",
    text: "Funko Shop exclusive GITD Soshiro Hoshina Funko POP! ⚔️🟣 Landing at the link below.. Monday! 9AM PT ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3ijpnzj522r",
    note: "Affiliate. Glow-in-the-dark exclusive scheduled Monday 9AM PT.",
  },
];
