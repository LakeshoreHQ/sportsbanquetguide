const fs = require('fs');
const f = 'src/pages/decorations/centerpieces-by-sport.astro';
const lines = fs.readFileSync(f, 'utf8').split('\n');
let current = '(none)';
lines.forEach((l, i) => {
  const h = l.match(/<h[23][^>]*>(.*?)<\/h[23]>/);
  if (h) current = h[1].replace(/<[^>]+>/g, '').trim();
  if (l.includes('lakeshoregift.com')) {
    const m = l.match(/lakeshoregift\.com\/(products|collections)\/[^"']*/);
    console.log(`${i + 1} [${current}] ${m ? m[0] : 'NO MATCH'}`);
  }
});
