const fs = require('fs');
const path = require('path');
const STORE = 'https://lakeshoregift.com/products/';
const EXTRA = {
  cheer: [
    ['other-example-product-4', 'Personalized Pom Pom'],
    ['cheerleader-pom-pom-cheer-banquet-table-centerpiece-cheerleading-copy', 'Cheerleader Pom Pom Centerpiece'],
  ],
  hockey: [
    ['hockey-puck-stand-3-puck-display-holder', '3-Puck Display Stand'],
    ['hockey-stick-wall-holder-2-sticks-4-sticks-for-adult-stick', 'Hockey Stick Wall Holder'],
  ],
  track: [
    ['girls-track-banquet-table-or-grad-party-centerpiece', 'Girls Track Centerpiece'],
    ['boy-high-jump-centerpiece-track-banquet-graduation-decor-copy', 'High Jump Centerpiece'],
  ],
};

for (const [sport, extras] of Object.entries(EXTRA)) {
  const f = path.join('src/pages/sports', sport, 'index.astro');
  let t = fs.readFileSync(f, 'utf8');
  const picks = extras.filter(([h]) => !t.includes(h));
  if (!picks.length) { console.log(sport, 'covered'); continue; }
  const line = picks
    .map(([h, label]) => `<a href="${STORE}${h}" target="_blank" rel="noopener">${label}</a>`)
    .join(' · ');
  const re = /(<a href="https:\/\/lakeshoregift\.com\/products\/[^"]+"[^>]*>[^<]*<\/a>)(\s*<\/p>)/;
  if (!re.test(t)) { console.log(sport, 'anchor+</p> not found'); continue; }
  t = t.replace(re, `$1 Also popular: ${line}$2`);
  fs.writeFileSync(f, t, 'utf8');
  console.log(sport, 'added', picks.length);
}
