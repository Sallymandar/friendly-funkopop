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

export const pulled = "3 Dec 2026";

export const brief =
  "Gold Mystery 4 released on Funko, with collectors matching the SKU to the Usopp statue. HQ exclusive Hello Kitty in Peppermint Dress went live online. First looks dropped for Rilakkuma pre-orders Friday, Gachiakuta exclusives including Rudo and GITD Jabber, and Star Wars 50th Anniversary exclusives with EE Darth Maul and Vader. Flocked Easter Rilakkuma, Kuromi mysteries, and Hot Topic Coraline also moved.";

export const articles: Article[] = [
  {
    id: "gold-mystery-4-x",
    lane: "drops",
    where: "x",
    title: "Gold Mystery 4 Pop released, likely Usopp",
    source: "@FunkoPopHunters",
    when: "3 Dec 2026",
    text: "Funko Gold Mystery 4 Pop! now available! SKU matches Usopp statue on this one. #funko #ad",
    url: "https://x.com/FunkoPopHunters/status/2128459040900690312",
    note: "Affiliate. SKU match suggests Usopp; contents not confirmed.",
  },
  {
    id: "gold-mystery-4-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Mystery Gold Box No.4 live, most likely Bronze Usopp",
    source: "@funkonews.bsky.social",
    when: "3 Dec 2026",
    text: "Now live! Funko Mystery Gold Box No.4 ~ Most likely contains Bronze Usopp! Don\u2019t miss out \u2753\ufe0f",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3qsagqddk2x",
    note: "Affiliate. Contents unconfirmed beyond SKU speculation.",
  },
  {
    id: "hello-kitty-x",
    lane: "limited",
    where: "x",
    title: "HQ exclusive Hello Kitty (Peppermint Dress) now available",
    source: "@FunkoPopHunters",
    when: "3 Dec 2026",
    text: "Funko HQ exclusive Hello Kitty (Peppermint Dress) Pop! now available online! #funko #hellokitty #ad",
    url: "https://x.com/FunkoPopHunters/status/2128458235808219306",
    note: "Affiliate. HQ exclusive on Funko.com.",
  },
  {
    id: "rilakkuma-firstlook-x",
    lane: "drops",
    where: "x",
    title: "First look at new Rilakkuma Pops pre-order Friday",
    source: "@FunkoPopHunters",
    when: "3 Dec 2026",
    text: "First look at new Rilakkuma Pops! Pre-order Friday at Noon ET! #funko #rilakkuma #ad",
    url: "https://x.com/FunkoPopHunters/status/2128479013567934738",
    note: "Affiliate. Pre-order Friday Noon ET.",
  },
  {
    id: "gachiakuta-x",
    lane: "limited",
    where: "x",
    title: "First look at Gachiakuta exclusive Pops",
    source: "@FunkoPopHunters",
    when: "3 Dec 2026",
    text: "First look at Gachiakuta exclusive Pops! #funko #gachiakuta #manga #gachiakutamanga",
    url: "https://x.com/FunkoPopHunters/status/2128477053510950929",
  },
  {
    id: "starwars-exclusive-x",
    lane: "limited",
    where: "x",
    title: "First look at new Star Wars exclusive Pops",
    source: "@FunkoPopHunters",
    when: "3 Dec 2026",
    text: "First look at new Star Wars exclusive Pops! #funko #starwars",
    url: "https://x.com/FunkoPopHunters/status/2128473930612518981",
  },
  {
    id: "starwars-50th-bsky",
    lane: "limited",
    where: "bluesky",
    title: "First look at Star Wars 50th Anniversary exclusive Pops",
    source: "@funkonews.bsky.social",
    when: "3 Dec 2026",
    text: "First look! Star Wars 50th Anniversary exclusive Funko POPs! Stay tuned this Friday..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3qt74meqk2x",
  },
  {
    id: "gachiakuta-bsky",
    lane: "limited",
    where: "bluesky",
    title: "First look at exclusive Gachiakuta Rudo and GITD Jabber",
    source: "@funkonews.bsky.social",
    when: "3 Dec 2026",
    text: "First look! Exclusive GACHIAKUTA Rudo and GITD Jabber Funko POPs! Coming soon.. Exclusive Funko Shop and Animetasia respectively ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3qjmevuhs2g",
    note: "Affiliate. Funko Shop and Animetasia exclusives; coming soon.",
  },
  {
    id: "darth-maul-bsky",
    lane: "limited",
    where: "bluesky",
    title: "First look at EE Exclusive Deco Darth Maul and Vader",
    source: "@funkonews.bsky.social",
    when: "3 Dec 2026",
    text: "First look! EE Exclusive Deco Darth Maul and Darth Vader Funko POPs! Link below.. Friday, 9AM PT!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3qji6uugc2g",
    note: "Affiliate. EE exclusive; drops Friday 9AM PT.",
  },
  {
    id: "kuromi-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Kuromi Kawaii Closet Mysteries now live",
    source: "@funkonews.bsky.social",
    when: "3 Dec 2026",
    text: "Now live! Sanrio fans, grab the cute new Kuromi Kawaii Closet Mysteries below! Good luck on the secret..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3qdxen4f22b",
    note: "Affiliate. Mystery set; case of 16 noted.",
  },
  {
    id: "rilakkuma-flocked-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Flocked Easter Rilakkuma Pops and Bitty Pops now live",
    source: "@funkonews.bsky.social",
    when: "3 Dec 2026",
    text: "Now Live! Flocked Easter Rilakkuma Funko POPs! & Bitty POPs! \ud83d\udc30\ud83c\udf53 Hop into spring ~ A must-have for Sanrio fans!",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3pnwtpsak23",
    note: "Affiliate. Flocked Easter versions.",
  },
  {
    id: "coraline-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Hot Topic exclusive Diamond Coraline with Button Box now live",
    source: "@funkonews.bsky.social",
    when: "3 Dec 2026",
    text: "Now Live! And first look! Hot Topic exclusive Diamond Coraline with Button Box Funko POP! \ud83e\udea1\ud83e\udd8b",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3pfvmkwzk27",
    note: "Affiliate. Hot Topic exclusive Diamond Collection.",
  },
];
