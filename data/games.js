// Game library. To add a new game, append one entry here — the nav button,
// library panel, and command palette all read from this list.
//   id        unique slug
//   title     display name
//   emoji     small glyph shown on the card
//   tagline   one-line description
//   tags      short labels
//   url       where the game is hosted (must allow being embedded in an iframe)
//   embed     false to always open in a new tab instead of the in-page player
export const GAMES = [
  {
    id: "kitty-come-home",
    title: "Kitty Come Home",
    emoji: "🐱",
    tagline: "Toss hearts to coax Mochi the cat back into her arms.",
    tags: ["Canvas", "Mobile-friendly", "No libraries"],
    url: "https://aayushinamdeo31.github.io/kitty-come-home/",
    repoUrl: "https://github.com/aayushinamdeo31/kitty-come-home",
    embed: true
  }
];
