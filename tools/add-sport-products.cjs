const fs = require('fs');
const path = require('path');

const STORE = 'https://lakeshoregift.com/products/';
const EXTRA = {
  football: [
    ['football-helmet-graduation-centerpiece-football-team-banquet-display', 'Football Helmet Centerpiece'],
    ['super-bowl-football-football-centerpiece-11-1-2-football', '11.5" Football Centerpiece'],
  ],
  cheer: [
    ['cheerleader-megaphone-cheer-banquet-table-centerpiece-cheerleading', 'Cheerleader Megaphone'],
    ['cheerleader-pom-pom-cheer-banquet-table-centerpiece-cheerleading-copy', 'Cheerleader Pom Pom'],
  ],
  basketball: [
    ['basketball-banquet-table-centerpiece-9ball-with-personalization', 'Personalized 9" Basketball'],
    ['basketball-banquet-table-centerpiece-7-ball', '7" Basketball Centerpiece'],
  ],
  soccer: [
    ['custom-soccer-ball-centerpiece-8-soccer-ball-graduation-party-birthday', 'Custom Soccer Ball'],
  ],
  hockey: [
    ['hockey-player-centerpiece-unique-jagged-edge-outline-3d-printed-sports-display-8', 'Hockey Player Centerpiece'],
    ['hockey-puck-stand-3-puck-display-holder', '3-Puck Display Stand'],
  ],
  track: [
    ['girls-track-banquet-table-or-grad-party-centerpiece', 'Girls Track Centerpiece'],
    ['flying-track-shoe-track-shoe-with-wings-banquet-table-centerpiece', 'Flying Track Shoe'],
  ],
  volleyball: [
    ['volleyball-centerpiece-8-volleyball-banquet-table-personalized-volleyball-award', 'Personalized Volleyball'],
    ['volleyball-banquet-table-centerpiece-8-volleyball', '8" Volleyball Centerpiece'],
  ],
};

let touched = 0;
for (const [sport, extras] of Object.entries(EXTRA)) {
  const f = path.join('src/pages/sports', sport, 'index.astro');
  if (!fs.existsSync(f)) { console.log('missing', f); continue; }
  let t = fs.readFileSync(f, 'utf8');
  const picks = extras.filter(([h]) => !t.includes(h));
  if (!picks.length) { console.log(sport, 'already covered'); continue; }
  const line = picks
    .map(([h, label]) => `<a href="${STORE}${h}" target="_blank" rel="noopener">${label}</a>`)
    .join(' · ');
  const insert = `          <p style="margin-top:0.75rem;font-size:0.95rem;">Also popular: ${line}</p>`;

  // insert right after the product-note block's closing anchor line
  const re = /(<div class="product-note">[\s\S]*?<\/a>\s*\n)/;
  if (!re.test(t)) { console.log(sport, 'no product-note anchor found'); continue; }
  t = t.replace(re, `$1${insert}\n`);
  fs.writeFileSync(f, t, 'utf8');
  touched++;
  console.log(sport, 'added', picks.length);
}
console.log('pages touched:', touched);
