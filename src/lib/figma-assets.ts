const asset = (file: string) =>
  new URL(`../../assets/CodeBubbyAssets/195_844/${file}`, import.meta.url).href;

export const svg = (id: number | string) => asset(`${id}.svg`);
export const png = (id: number | string) => asset(`${id}.png`);

export const figmaAssets = {
  logo: svg(1),
  nav: {
    home: [svg(2)],
    settings: [svg(3)],
    planner: [svg(4), svg(5)],
    codex: [svg(6)],
    bookmark: [svg(7)],
    stats: [svg(8)],
    info: [svg(9)],
  },
  topActions: {
    import: svg(10),
    add: svg(11),
  },
  sectionActions: {
    hero: [svg(12)],
    skill: [svg(22)],
    gear: [svg(34)],
    talent: [svg(46)],
    divinity: [svg(57)],
    pact: [svg(83), svg(84)],
  },
  hero: {
    select: svg(14),
    stages: [svg(15), svg(16), svg(18), svg(20)],
    relics: [undefined, svg(17), svg(19), svg(21)],
  },
  skill: {
    primary: svg(28),
    divider: svg(29),
    supports: [24, 25, 26, 27, 30, 31, 32, 33].map(svg),
  },
  gear: {
    frames: [89, 90, 91, 92, 93, 94, 95, 96, 97, 98].map(png),
    markers: [36, 37, 38, 39, 40, 41, 42, 43, 44, 45].map(svg),
  },
  talent: [48, 49, 50, 51, 52, 53, 54, 55, 56].map(svg),
  divinity: [59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82].map(svg),
  pact: [86, 87, 88].map(svg),
};
