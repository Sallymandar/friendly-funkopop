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

export const pulled = "4 Dec 2026";

export const brief =
  "Gold Mystery 5 and 6 matching Chopper and Nami statues went live on Funko, with Mystery 6 already OOS. HQ exclusives including GITD Hatbox Ghost and Diamond/Luau Stitch restocked online. First looks dropped for Ghost of Yotei Kitsune, Oni, and Snake Pops available today, plus Box Lunch Sumi-Ink Tanjiro, flocked Rilakkuma sheep costumes, Twilight Edward, Amazon Anakin, and Harry Potter mysteries.";

export const articles: Article[] = [
  {
    id: "gold-mystery-5-6-x",
    lane: "drops",
    where: "x",
    title: "Gold Mystery 5 and 6 matching Chopper and Nami now on Funko",
    source: "@FunkoPopHunters",
    when: "4 Dec 2026",
    text: "Pop! Surprise Gold Mystery Box 5 and 6 matching Tony Tony Chopper and Nami Statues SKU now on Funko's site although Box 6 (Nami) is currently OOS. #funko #onepiece #ad",
    url: "https://x.com/FunkoPopHunters/status/2128823866248053224",
    note: "Affiliate. SKU match suggests Chopper/Nami; contents not confirmed. Mystery 6 OOS.",
  },
  {
    id: "hatbox-stitch-x",
    lane: "limited",
    where: "x",
    title: "HQ exclusive GITD Hatbox Ghost and Diamond Stitch now available",
    source: "@FunkoPopHunters",
    when: "4 Dec 2026",
    text: "Funko HQ exclusive GITD Hatbox Ghost and Diamond Stitch now available online! #funko #thehauntedmansion #liloandstitch #ad",
    url: "https://x.com/FunkoPopHunters/status/2128822314338795897",
    note: "Affiliate. Previously flagship store exclusives, now online limited time.",
  },
  {
    id: "luau-stitch-x",
    lane: "limited",
    where: "x",
    title: "Flagship exclusive Luau Stitch Diamond now available online",
    source: "@funkofinderz",
    when: "4 Dec 2026",
    text: "The Funko Flagship Retail Store Exclusive Luau Stitch (Diamond Collection) Funko Pop! is now available directly from Funko!",
    url: "https://x.com/funkofinderz/status/2128766615508357320",
    note: "Affiliate. Previously only at flagship stores; limited online availability.",
  },
  {
    id: "ghost-yotei-x",
    lane: "drops",
    where: "x",
    title: "First look at Ghost of Yotei Funko Pops - Kitsune, Oni, Snake",
    source: "@pop_holmes",
    when: "4 Dec 2026",
    text: "First look at Ghost of Yotei Funko Pops - Kitsune, Oni, Snake Available Friday 12/4 9AM PT at links below #ad",
    url: "https://x.com/pop_holmes/status/2128652463037194750",
    note: "Affiliate. Available Friday 12/4 9AM PT.",
  },
  {
    id: "new-pops-stock-x",
    lane: "drops",
    where: "x",
    title: "New Pops are in stock at Funko",
    source: "@DisTrackers",
    when: "4 Dec 2026",
    text: "New Pops are in stock at Funko!",
    url: "https://x.com/DisTrackers/status/2128840188407525438",
    note: "Affiliate link to new releases.",
  },
  {
    id: "tanjiro-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Box Lunch exclusive Sumi-Ink Tanjiro now live",
    source: "@funkonews.bsky.social",
    when: "4 Dec 2026",
    text: "Now Live! Box Lunch exclusive Sumi-Ink Tanjiro Funko POP! ⚔️🖤 Set your heart ablaze!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3slm2piqc2i",
    note: "Affiliate. Box Lunch exclusive.",
  },
  {
    id: "rilakkuma-sheep-bsky",
    lane: "drops",
    where: "bluesky",
    title: "First look at flocked Rilakkuma Sheep Costume Pops",
    source: "@funkonews.bsky.social",
    when: "4 Dec 2026",
    text: "First Look! Flocked Rilakkuma Sheep Costume Funko POPs! 🐑☁️ Drift off to dreamland.. Links below.. Friday, 9AM PT!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3rquoqeds2v",
    note: "Affiliate. Pre-order/drop Friday 9AM PT.",
  },
  {
    id: "edward-bsky",
    lane: "limited",
    where: "bluesky",
    title: "HQ Exclusive Edward POP landing at HQ tomorrow",
    source: "@funkonews.bsky.social",
    when: "4 Dec 2026",
    text: "He’s finally coming for you, Twilight fans .. the HQ Exclusive Edward POP! Is landing at the HQ tomorrow ..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3sqweqrkk23",
    note: "HQ exclusive landing tomorrow.",
  },
  {
    id: "anakin-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Amazon exclusive Anakin going live tomorrow",
    source: "@funkonews.bsky.social",
    when: "4 Dec 2026",
    text: "Seems this guy is popular, for .. reasons ~ Amazon exclusive Anakin will be going live tomorrow! Links below..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3sgkglju22z",
    note: "Affiliate. Amazon exclusive; going live tomorrow.",
  },
  {
    id: "harry-potter-mystery-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Closer look at new mystery Harry Potter Funko Pops",
    source: "@funkonews.bsky.social",
    when: "4 Dec 2026",
    text: "Closer look at the new mystery Harry Potter Funko POPs! Good luck on the chase.. all available below ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3sfcar6b22z",
    note: "Affiliate. Mystery set with chase; available now.",
  },
  {
    id: "gold-mystery-lowstock-x",
    lane: "drops",
    where: "x",
    title: "Gold Mystery 5 low stock, Mystery 6 sold out",
    source: "@NiteLite123",
    when: "4 Dec 2026",
    text: "One Piece fans! Funko Gold Mystery 5 is LOW STOCK! $19.99 (20% off) SKU matches the Chopper bronze statue. Mystery item, not guaranteed. Gold Mystery 6 (Nami) is already sold out!",
    url: "https://x.com/NiteLite123/status/2128841435373772804",
    note: "Affiliate. Asking/retail price shown; mystery not guaranteed. Final sale.",
  },
  {
    id: "hatbox-detailed-x",
    lane: "limited",
    where: "x",
    title: "HQ Exclusive Haunted Mansion Hatbox Ghost GITD available now",
    source: "@funkofinderz",
    when: "4 Dec 2026",
    text: "Funko HQ Exclusive Disney Haunted Mansion Hatbox Ghost Glow-in-the-Dark Funko Pop! is available now directly from Funko!",
    url: "https://x.com/funkofinderz/status/2128765945304723509",
    note: "Affiliate. Previously flagship; now online limited time.",
  },
];
