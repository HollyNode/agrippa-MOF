// Lists every conversation in the source, and whether it has a recording.
//   node tools/voice-status.mjs          print a summary and write docs/RECORDING-STATUS.md
// A conversation is a call say('<id>', [...lines], ...). Its recording is the entry with the same id in
// levels/<level>/data/voice.json: { "src": "file.mp3", "cues": [start of line 1, start of line 2, ..., optional end] }.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(join(root, p), 'utf8').replace(/\r\n/g, '\n');
const order = JSON.parse(read('src/build-order.json'));
const voice = {}; for(const p of order.parts) if(typeof p !== 'string' && /voice\.json$/.test(p.data || '')) Object.assign(voice, JSON.parse(read(p.data)));

// the text of one call, from its opening bracket to the matching close, skipping over strings
const callText = (s, open) => { let d = 0, q = null; for(let i = open; i < s.length; i++){ const c = s[i]; if(q){ if(c === '\\') i++; else if(c === q) q = null; continue; } if(c === "'" || c === '"' || c === '`') q = c; else if(c === '(') d++; else if(c === ')' && --d === 0) return s.slice(open, i + 1); } return s.slice(open); };
// the first [speaker, line] pair: the speaker a string or a name, the line in quotes or backticks
const FIRST = /\[\s*(?:'((?:[^'\\]|\\.)*)'|([A-Za-z_.]+))\s*,\s*(?:'((?:[^'\\]|\\.)*)'|`((?:[^`\\]|\\.)*)`)/;
const rows = [], seen = new Set(), problems = [];
for(const p of order.parts){ if(typeof p !== 'string') continue; const s = read(p); const re = /\bsay\('([\w-]+)',/g; let m;
  while((m = re.exec(s))){ const id = m[1], text = callText(s, m.index + 3), first = FIRST.exec(text);
    if(seen.has(id)) problems.push('id used twice: ' + id); seen.add(id);
    const inCode = /\{\s*src\s*:|\.voice\b/.test(text.replace(/\bsay\('[\w-]+',[\s\S]*?(?=\bsay\('|$)/g, x => x)) && !voice[id] && new RegExp("^\\('" + id + "'[\\s\\S]*(\\{\\s*src\\s*:|\\.voice\\b)").test(text) && !/\bsay\('/.test(text.slice(5)) ;
    const anySrc = /\{\s*src\s*:|\.voice\b/.test(text);
    rows.push({ id, file:p, who:first ? (first[1] !== undefined ? first[1] : first[2]).replace(/\\'/g, "'") : '', line:first ? (first[3] ?? first[4]).replace(/\\'/g, "'") : '', state:voice[id] ? 'recorded' : inCode ? 'recorded (chosen in code)' : anySrc && !voice[id] ? 'check: holds or wraps a recording chosen in code' : 'not recorded', src:voice[id] ? voice[id].src : '' }); } }
// Level 2 keeps some conversations in a table, 'quarry-01': [[SEB, `...`], ...], and plays them by id
for(const p of order.parts){ if(typeof p !== 'string') continue; const s = read(p); if(!/\bsay\(id,\s*\w+\[id\]/.test(s)) continue; const re = /^\s*'([\w-]+)':\s*(?=\[\[)/gm; let m;
  while((m = re.exec(s))){ const id = m[1], first = FIRST.exec(s.slice(m.index + m[0].length)); if(seen.has(id)) problems.push('id used twice: ' + id); seen.add(id);
    const name = first[1] ?? (new RegExp('\\b' + first[2] + "\\s*=\\s*'([^']+)'").exec(s) || [])[1] ?? first[2];
    rows.push({ id, file:p, who:name, line:first[3] ?? first[4], state:voice[id] ? 'recorded' : 'not recorded', src:voice[id] ? voice[id].src : '' }); } }
rows.sort((a, b) => order.parts.indexOf(a.file) - order.parts.indexOf(b.file));
for(const id in voice){ if(!seen.has(id)) problems.push('voice.json has "' + id + '" but no conversation uses that id'); const f = voice[id].src; if(!existsSync(join(root, 'game', f))) problems.push('missing file game/' + f + ' (for ' + id + ')'); }
const all = order.parts.filter(p => typeof p === 'string').map(read).join('\n');
for(const f of new Set(Object.values(voice).map(v => v.src))) if(!all.includes("'" + f + "'")) problems.push(f + ' is not in the preload lists (MEDIA / MEDIA2 in engine/220-dialogue-and-voice.js); it will still play, but will be fetched when first needed');

const n = rows.length, rec = rows.filter(r => r.state === 'recorded').length, code = rows.filter(r => r.state.startsWith('recorded (')).length, chk = rows.filter(r => r.state.startsWith('check')).length;
const cut = (t, k) => t.length > k ? t.slice(0, k - 1) + '…' : t, esc = t => t.replace(/\|/g, '\\|');
let md = '# Recording status\n\nWritten by `npm run voice`. Do not edit by hand.\n\n' + `${n} conversations: ${rec} recorded through \`voice.json\`, ${code} recorded with the file chosen in code, ${chk} to check by eye, ${n - rec - code - chk} not recorded.\n\n` +
  'To add a recording: put the mp3 in `game/`, then add an entry under the conversation\'s id in `levels/cologne/data/voice.json`, with the time in seconds at which each line starts. Run `npm run build`.\n';
let file = ''; for(const r of rows){ if(r.file !== file){ file = r.file; md += '\n## ' + file + '\n\n| Id | State | File | Opens with |\n| --- | --- | --- | --- |\n'; } md += `| \`${r.id}\` | ${r.state} | ${r.src} | ${esc(r.who ? r.who + ': ' : '') + esc(cut(r.line, 70))} |\n`; }
if(problems.length) md += '\n## Problems\n\n' + problems.map(p => '- ' + p).join('\n') + '\n';
writeFileSync(join(root, 'docs/RECORDING-STATUS.md'), md);
console.log(`${n} conversations: ${rec} recorded in data, ${code} chosen in code, ${chk} to check, ${n - rec - code - chk} not recorded`); for(const p of problems) console.log('problem: ' + p); console.log('wrote docs/RECORDING-STATUS.md');
