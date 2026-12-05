/* SET VERSION FROM web/version.json */
const fs = require('fs');
const path = require('path');
try {
  const v = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'web', 'version.json'), 'utf8')).version;
  const pj = path.join(__dirname, 'package.json');
  const p = JSON.parse(fs.readFileSync(pj, 'utf8'));
  if (v && p.version !== v) {
    p.version = v;
    fs.writeFileSync(pj, JSON.stringify(p, null, 2) + '\n');
  }
  console.log('Version set to', v);
} catch (e) {
  console.log('setversion skipped:', e.message);
}
