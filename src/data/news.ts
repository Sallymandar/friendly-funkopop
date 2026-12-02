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

export const pulled = "2 Dec 2026";

export const brief =
  "Gold Mystery 3 released on Funko, with collectors guessing it holds the Sanji statue Pop. Hollywood exclusive Freddy with Loungefly gear went live on the site. First looks dropped for Friday waves including Dark Knight, American Dad and Family Guy, pets and Australian animals, Star Wars 50th, Elden Ring, and Gachiakuta. Multiple exclusives and restocks hit the Funko Shop including Target Harry Potter Patronus, Cyberpunk and Demon Slayer chases, and a Shaun of the Dead specialty series.";

export const articles: Article[] = [
  {
    id: "gold-mystery-3-x",
    lane: "drops",
    where: "x",
    title: "Gold Surprise Mystery 3 Pop released, likely Sanji",
    source: "@FunkoPopHunters",
    when: "2 Dec 2026",
    text: "Today's Funko release is the Gold Surprise Mystery 3 Pop! The sku matches the Sanji Statue Pop! so expect that to be the most likely culprit. #funko #onepiece #ad",
    url: "https://x.com/FunkoPopHunters/status/2128089024497606770",
    note: "Affiliate. SKU match suggests Sanji; contents not confirmed.",
  },
  {
    id: "gold-mystery-3-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Mystery Gold Box No.3 live, most likely Bronze Sanji",
    source: "@funkonews.bsky.social",
    when: "2 Dec 2026",
    text: "Now live! Funko Mystery Gold Box No.3 ~ Most likely contains Bronze Sanji! Don’t miss out ⁉",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3od2uhcv22p",
    note: "Affiliate. Contents unconfirmed beyond SKU speculation.",
  },
  {
    id: "freddy-loungefly-x",
    lane: "limited",
    where: "x",
    title: "Hollywood exclusive Freddy with Loungefly now available",
    source: "@FunkoPopHunters",
    when: "2 Dec 2026",
    text: "Funko Hollywood exclusive Freddy with Loungefly shirt and bag now available on the website! #funko #loungefly #ad",
    url: "https://x.com/FunkoPopHunters/status/2128089695867593203",
    note: "Affiliate. Hollywood exclusive on Funko.com.",
  },
  {
    id: "freddy-loungefly-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Hollywood exclusive Freddy Pop now live",
    source: "@funkonews.bsky.social",
    when: "2 Dec 2026",
    text: "Now live! Funko Hollywood exclusive Freddy POP! Link below ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3of3vnaoc2v",
    note: "Affiliate. Hollywood exclusive.",
  },
  {
    id: "dark-knight-firstlook-x",
    lane: "drops",
    where: "x",
    title: "First look at new The Dark Knight Pops dropping Friday",
    source: "@FunkoPopHunters",
    when: "2 Dec 2026",
    text: "First look at new The Dark Knight Pops! dropping Friday! #funko #batman #joker #thedarkknight #ad",
    url: "https://x.com/FunkoPopHunters/status/2128098711821853145",
    note: "Affiliate. Drops Friday.",
  },
  {
    id: "pets-australian-x",
    lane: "drops",
    where: "x",
    title: "First look at new Pets and Australian Animal Pops",
    source: "@FunkoPopHunters",
    when: "2 Dec 2026",
    text: "First look at new Pets and Australian Animal Pops! Pre-order later this week! #funko #yorkshireterrier #australia #chihuahua #ad",
    url: "https://x.com/FunkoPopHunters/status/2128099707977097226",
    note: "Affiliate. Pre-order later this week / Friday.",
  },
  {
    id: "harry-potter-patronus-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Target exclusive Harry Potter Patronus Pops now live",
    source: "@funkonews.bsky.social",
    when: "2 Dec 2026",
    text: "Now Live at the Funko Shop! Target exclusive Harry Potter Patronus POPs! 🪄✨ Expecto Patronum!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3ofhvy6422v",
    note: "Affiliate. Target exclusive on Funko Shop.",
  },
  {
    id: "david-martinez-chase-bsky",
    lane: "limited",
    where: "bluesky",
    title: "TT Exclusive David Martinez with GITD Chase live",
    source: "@funkonews.bsky.social",
    when: "2 Dec 2026",
    text: "Now live at the Funko Shop! TT Exclusive David Martinez POP! w/ GITD Chase ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3ofe6zza22v",
    note: "Affiliate. TT exclusive with glow-in-the-dark chase.",
  },
  {
    id: "doma-chase-bsky",
    lane: "limited",
    where: "bluesky",
    title: "CC Exclusive Doma with GITD Chase live",
    source: "@funkonews.bsky.social",
    when: "2 Dec 2026",
    text: "Now live at the Funko Shop! CC Exclusive Doma POP! W/ GITD Chase ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3of7noucs2v",
    note: "Affiliate. CC exclusive with glow-in-the-dark chase.",
  },
  {
    id: "shaun-restock-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Specialty Series Shaun of the Dead restock at $5",
    source: "@funkonews.bsky.social",
    when: "2 Dec 2026",
    text: "Restock! And $5? Specialty Series exclusive Shaun of the Dead Funko POP! With Bloody Chase..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3odkksdbk2p",
    note: "Affiliate. Listed at $5; specialty series exclusive with chase. Case of 6 for $30 noted.",
  },
  {
    id: "snape-patronus-x",
    lane: "limited",
    where: "x",
    title: "Retail Exclusive Severus Snape with Patronus (Doe)",
    source: "@ToysTracker",
    when: "2 Dec 2026",
    text: "Funko [$Buy More Save More]: Pop! Severus Snape with Patronus (Doe) [Retail Exclusive]",
    url: "https://x.com/ToysTracker/status/2128099618625900883",
    note: "Affiliate. Buy more save more offer; retail exclusive on Funko.com.",
  },
  {
    id: "star-wars-50th-bsky",
    lane: "drops",
    where: "bluesky",
    title: "First look at Star Wars 50th Anniversary Pops dropping Friday",
    source: "@funkonews.bsky.social",
    when: "2 Dec 2026",
    text: "First Look! Star Wars 50th Anniversary Funko POPs! ✨🚀 May the Force be with you.. Going live at the links below.. Friday! 9AM PT!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3ob3ajhxk23",
    note: "Affiliate. Drops Friday 9AM PT.",
  },
];
