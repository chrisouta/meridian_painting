// Where every tree and plant of the Painting museum stands: [x, y, z, turn, size]. greenery.js plants them, the scene builder makes the trunks solid.
export const rnd = s => { let a = s * 7919 + 13; return () => (a = (a * 16807) % 2147483647) / 2147483647; };
export function planting() { const r = rnd(7), oak = [], oak2 = [], cedar = []; for (const s of [-1, 1]) for (const [x, z, k] of [[14.5, 53.2, .92], [14.5, 65, .96], [14.5, 77, .9], [21, 58, 1.0], [21.5, 72.5, 1.02], [33.5, 44, 1.15], [41, 51, 1.25], [34.5, 59, 1.1], [47, 63, 1.3], [36, 73, 1.18], [50, 78, 1.2], [55, 47, 1.2], [62, 56, 1.25], [66, 70, 1.3], [70, 44, 1.2], [76, 30, 1.15]]) (r() > .5 ? oak : oak2).push([s * (x + r() * .8), -1.6, z + r() * .8, r() * 6.28, k]);
  for (const s of [-1, 1]) for (const [x, z, k] of [[60, 80, 1.0], [75, 60, 1.05]]) cedar.push([s * x, -1.6, z, r() * 6.28, k]);
  const pots = [[-3.9, .72, 10.9], [3.9, .72, 10.9], [-3.9, .72, -84.4], [3.9, .72, -84.4]].map(([x, y, z], i) => [x, y, z, i * 1.7, 1.25]); const q = rnd(3), court = []; for (const [x, z] of COURT) court.push([x, .66, z, q() * 6.28, .92 + q() * .14]); const beds = [[-4, -101.4], [4, -101.4], [-4, -93.4], [4, -93.4]].map(([x, z], i) => [x, 0, z, i * 2.1 + .4, .74 + q() * .08]), step = []; for (const s of [-1, 1]) for (const x of [18.5, 24.5]) step.push([s * x, -.62, 14.6, q() * 6.28, 1.15]);
  return [['oak', 'P', oak], ['oak2', 'P', oak2], ['cedar', 'P', cedar], ['pachira', 'P', step], ['pachira', 'R', pots], ['pachira', 'PL', court], ['maple', 'PL', beds]].filter(e => e[2].length); }
// pots along the walls of the garden court
export const COURT = [[-9.38, -101.8], [-9.38, -93], [9.38, -101.8], [9.38, -93], [-4, -107.78], [4, -107.78], [-4, -87.02], [4, -87.02]];
// how thick a trunk is where people walk, for size 1
export const TRUNK = { oak: .24, oak2: .24, cedar: .35, maple: .14 };
