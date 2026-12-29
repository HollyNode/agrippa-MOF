// Builds game/index.html from the split sources.
//   node tools/build.mjs           write game/index.html
//   node tools/build.mjs --check   build in memory, compare with game/index.html, and syntax-check the script
//   add --release to either        build with the development switches off (DEV = false: no ?level=, &at=, &profile=)
// The parts listed in src/build-order.json are joined in that order into one script, so they still share one scope.
import { readFileSync, writeFileSync, mkdtempSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { createHash } from 'node:crypto';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(join(root, p), 'utf8').replace(/\r\n/g, '\n');
const strip = s => s.endsWith('\n') ? s.slice(0, -1) : s;
const order = JSON.parse(read('src/build-order.json'));

const release = process.argv.includes('--release');
// a part is a source file;
// or { data, as }: a JSON file made available to the script as a constant of that name. If data names a folder, the constant holds each .json file in it under its name without .json;
// or { flag: 'DEV' }: the constant DEV, true in a normal build and false in a release build
const json = f => JSON.parse(read(f));
const data = d => statSync(join(root, d)).isDirectory() ? Object.fromEntries(readdirSync(join(root, d)).filter(f => f.endsWith('.json')).sort().map(f => [f.slice(0, -5), json(d + '/' + f)])) : json(d);
const part = p => typeof p === 'string' ? strip(read(p)) : p.flag ? 'const ' + p.flag + ' = ' + !release + ';' : 'const ' + p.as + ' = ' + JSON.stringify(data(p.data)) + ';';
const script = order.parts.map(part).join('\n');
// the list of things in the hand: every entry must say where its pictures and words came from, because the game will be sold
for(const p of order.parts) if(typeof p !== 'string' && /ephemera/.test(p.data || '')) for(const [k, e] of Object.entries(data(p.data))) if(!e.source) console.warn('warning   ' + p.data + '/' + k + '.json has no "source": say where each picture came from, and its licence');
const styles = strip(read(order.styles));
const fill = (text, mark, body) => { const i = text.indexOf(mark); if(i < 0 || text.indexOf(mark, i + 1) >= 0) throw new Error('template must hold ' + mark + ' exactly once'); return text.slice(0, i) + body + text.slice(i + mark.length); };
const html = fill(fill(read(order.template), '/*@@STYLES@@*/', styles), '/*@@GAME@@*/', script);
const sha = s => createHash('sha256').update(s).digest('hex').slice(0, 16);

if(process.argv.includes('--check')){
  const tmp = join(mkdtempSync(join(tmpdir(), 'agrippa-')), 'game.js'); writeFileSync(tmp, script);
  try { execFileSync(process.execPath, ['--check', tmp], { stdio:'pipe' }); console.log('syntax    ok (' + order.parts.length + ' parts, ' + script.split('\n').length + ' lines)'); }
  catch(e){ console.error('syntax    FAILED\n' + (e.stderr || e).toString()); process.exitCode = 1; }
  let cur = null; try { cur = read(order.out); } catch(e){}
  if(cur === null) console.log('compare   ' + order.out + ' does not exist yet');
  else if(cur === html) console.log('compare   identical to ' + order.out + ' (' + sha(html) + ')');
  else { console.log('compare   DIFFERS from ' + order.out + ' (built ' + sha(html) + ', on disk ' + sha(cur) + '). Run "npm run build" to write it.'); if(process.argv.includes('--strict')) process.exitCode = 1; }
} else {
  writeFileSync(join(root, order.out), html); console.log('wrote ' + order.out + ' (' + (html.length/1024|0) + ' KB, ' + sha(html) + ')' + (release ? ', release: development switches off' : ''));
}
