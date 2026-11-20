const fs = require('fs');
const f = 'src/pages/decorations/centerpieces-by-sport.astro';
let lines = fs.readFileSync(f, 'utf8').split('\n');

const map = [
  [/Basketball/i, 'basketball-banquet-table-centerpiece-9ball-with-personalization'],
  [/Baseball/i, null],
  [/Football/i, 'football-graduation-centerpiece-8-3-4-football'],
  [/Soccer/i, 'custom-soccer-ball-centerpiece-8-soccer-ball-graduation-party-birthday'],
  [/Cheerleading/i, 'other-example-product-4'],
  [/Volleyball/i, 'volleyball-centerpiece-8-volleyball-banquet-table-personalized-volleyball-award'],
  [/Hockey/i, 'hockey-player-centerpiece-unique-jagged-edge-outline-3d-printed-sports-display-8'],
  [/Track/i, 'flying-track-shoe-track-shoe-with-wings-banquet-table-centerpiece'],
];

let current = null;
let swapped = 0;
for (let i = 0; i < lines.length; i++) {
  const h = lines[i].match(/<h3[^>]*>(.*?)<\/h3>/);
  if (h) {
    current = null;
    for (const [re, handle] of map) {
      if (re.test(h[1])) { current = handle; break; }
    }
  }
  if (current && lines[i].includes('lakeshoregift.com/collections/all')) {
    lines[i] = lines[i].replace('lakeshoregift.com/collections/all', `lakeshoregift.com/products/${current}`);
    swapped++;
  }
}
fs.writeFileSync(f, lines.join('\n'), 'utf8');
console.log('swapped in-section links:', swapped);
