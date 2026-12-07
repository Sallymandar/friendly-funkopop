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

export const pulled = "7 Dec 2026";

export const brief =
  "New The Hobbit wave with Bolg, Radagast, GITD Galadriel and Mini Moment landing next week. Metallic Smaug from The Hobbit is in hand and available. Amazon exclusive Bloody Conquest from Invincible arriving in hand, Funko Shop exclusive Jayden Daniels NFL Pop live, and Retail exclusive Cyberpunk David Martinez in stock. Target exclusive Feyre Archeron still on preorder while Cyber Week sale ends tonight.";

export const articles: Article[] = [
  {
    id: "hobbit-new-wave-bsky",
    lane: "drops",
    where: "bluesky",
    title: "Brand new The Hobbit Funko Pops landing next week",
    source: "@funkonews.bsky.social",
    when: "7 Dec 2026",
    text: "In a hole in the ground there lived a hobbit. 🧙🐉 Brand new The Hobbit Funko POPs! Landing next week .. ~ Bolg ~ Dwalin & Bombur Mini Moment ~ Radagast ~ Galadriel (GITD) ~ Dáin Ironfoot",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n42jxyxs222s",
  },
  {
    id: "smaug-metallic-bsky",
    lane: "limited",
    where: "bluesky",
    title: "In hand with Metallic Smaug from The Hobbit",
    source: "@funkonews.bsky.social",
    when: "7 Dec 2026",
    text: "In hand with the excellent new Metallic Smaug Funko POP! From the Hobbit, available below ..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n422m4ysis2w",
    note: "Affiliate. In-hand photo; retail availability via links.",
  },
  {
    id: "bloody-conquest-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Amazon exclusive Bloody Conquest now arriving",
    source: "@funkonews.bsky.social",
    when: "7 Dec 2026",
    text: "Amazon exclusive Bloody Conquest Funko POP! Now arriving.. check them unboxed! Available below..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n42a54qjfk2b",
    note: "Affiliate. Amazon exclusive; unboxed photo.",
  },
  {
    id: "pod-racer-anakin-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Close up with exclusive Pod Racer Anakin",
    source: "@funkonews.bsky.social",
    when: "7 Dec 2026",
    text: "Close up with the new exclusive Pod Racer Anakin Funko POP! Coming soon to the link below..",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n42givjvfc2c",
    note: "Affiliate. Coming soon; exclusive.",
  },
  {
    id: "jayden-daniels-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Funko Shop exclusive Jayden Daniels now live",
    source: "@funkonews.bsky.social",
    when: "6 Dec 2026",
    text: "Now live! Funko Shop exclusive Jayden Daniels POP! 🏈🔥 Show your Washington Commanders pride.. link below ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3zjqpqzsk2l",
    note: "Affiliate. Funko Shop exclusive.",
  },
  {
    id: "david-martinez-x",
    lane: "limited",
    where: "x",
    title: "Retail exclusive David Martinez with HJKE-11 Yukimura",
    source: "@ToysTracker",
    when: "7 Dec 2026",
    text: "Funko [$14.99]: Pop! David Martinez with HJKE-11 Yukimura [Retail Exclusive]",
    url: "https://x.com/ToysTracker/status/2129850955210588203",
    note: "Affiliate. Retail list price shown; exclusive.",
  },
  {
    id: "feyre-target-x",
    lane: "limited",
    where: "x",
    title: "Target exclusive Feyre Archeron still available for preorder",
    source: "@JonFunkos",
    when: "7 Dec 2026",
    text: "Target exclusive Feyre Archeron is still available for preorder!",
    url: "https://x.com/JonFunkos/status/2129824747370471742",
  },
  {
    id: "kpop-demon-hunters-x",
    lane: "drops",
    where: "x",
    title: "Target Mystery Netflix K-POP Demon Hunters Vinyl Figure",
    source: "@ToysTracker",
    when: "7 Dec 2026",
    text: "Target [$14.99]: Funko POP! Mystery: Netflix K-POP Demon Hunters Vinyl Figure",
    url: "https://x.com/ToysTracker/status/2129894397215232202",
    note: "Affiliate. Retail list price shown; mystery figure.",
  },
  {
    id: "sanji-poster-x",
    lane: "limited",
    where: "x",
    title: "Funko Exclusive One Piece Sanji Wanted Poster still available",
    source: "@funkofinderz",
    when: "7 Dec 2026",
    text: "🏴 Still available! The Funko Exclusive One Piece Sanji (Wanted) Pop! Poster is up for grabs!",
    url: "https://x.com/funkofinderz/status/2129787988502806991",
    note: "Affiliate. Web exclusive poster.",
  },
  {
    id: "daft-punk-x",
    lane: "drops",
    where: "x",
    title: "Daft Punk Lose Yourself to Dance Glitter 2-Pack back for preorder",
    source: "@Lbabinz",
    when: "7 Dec 2026",
    text: "Funko Pop! Rocks: Daft Punk - Lose Yourself to Dance, 2-Pack (Glitter) is back up for preorder on Amazon ($19.99)",
    url: "https://x.com/Lbabinz/status/2129927479066607724",
    note: "Affiliate. Retail/asking price shown for preorder.",
  },
  {
    id: "professor-x-doomsday-bsky",
    lane: "limited",
    where: "bluesky",
    title: "Target exclusive LE 9,500 Doomsday Professor Xavier now live",
    source: "@funkonews.bsky.social",
    when: "6 Dec 2026",
    text: "Now live! Target exclusive LE 9,500 Doomsday Professor Xavier Funko POP! Good luck ~",
    url: "https://bsky.app/profile/funkonews.bsky.social/post/3n3wwlfbtrs2w",
    note: "Affiliate. Limited edition 9,500; Target exclusive. Mostly sold out per later update.",
  },
  {
    id: "pod-racer-anakin-x",
    lane: "limited",
    where: "x",
    title: "Close up with exclusive Pod Racer Anakin coming soon",
    source: "@FunkoPOPsNews",
    when: "7 Dec 2026",
    text: "Close up with the new exclusive Pod Racer Anakin Funko POP! Coming soon to the link below..",
    url: "https://x.com/FunkoPOPsNews/status/2129785303120367868",
    note: "Affiliate. Coming soon exclusive.",
  },
];
