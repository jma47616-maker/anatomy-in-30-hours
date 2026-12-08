// prints every Commons file name used by the lessons, as JSON
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
global.window = global;
for (const f of ['js/core.js', 'data/plan.js', ...fs.readdirSync(path.join(root, 'data')).filter(f => /^h\d+\.js$/.test(f)).sort().map(f => 'data/' + f)])
  (0, eval)(fs.readFileSync(path.join(root, f), 'utf8'));
const out = new Set();
ANAT.lessons.forEach(l => l.blocks.forEach(b => { if (b.t === 'photo') out.add(b.file); }));
console.log(JSON.stringify([...out]));
