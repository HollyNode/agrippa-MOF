/* A leaf printed in old type, drawn once on a canvas. For brief X-01. Copied from source-assets/ephemera/page-ink.js; two changes, marked, in setText: the space, and verse.
   drawLeaf(canvas, { text:[paragraphs], font, size, lead, ink, old, seed, through })
     size, lead   the type's height and the line's, as shares of the leaf's height
     ink          0 to 1: how strongly the leaf took the ink. .72 is subtly faded; .15 cannot be read
     old          true: long s, and strokes for commas, as such a page would have had
     through      paragraphs that show faintly from the other side
   The paper follows the seed alone, so two texts with one seed lie on the same sheet. */
const rndOf = s => () => (s = (s*16807)%2147483647)/2147483647;
const longS = t => t.replace(/s(?=[a-zßäöü])/g, '\u017f').replace(/, ?/g, ' / ').replace(/;/g, ' / ');
function drawPaper(c, W, H, seed){ const r = rndOf(seed); c.fillStyle = '#dccfae'; c.fillRect(0,0,W,H);
  for(let i=0;i<260;i++){ const x = r()*W, y = r()*H, R = (.03+r()*.12)*W, g = c.createRadialGradient(x,y,0,x,y,R), d = r() < .5; g.addColorStop(0, d ? 'rgba(150,118,66,.05)' : 'rgba(255,246,216,.07)'); g.addColorStop(1,'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x-R,y-R,2*R,2*R); }
  c.strokeStyle = 'rgba(110,84,44,.045)'; c.lineWidth = Math.max(1,W/1100); for(let y=0;y<H;y+=H/190){ c.beginPath(); c.moveTo(0,y); c.lineTo(W,y+r()*2); c.stroke(); } for(let x=W*.09;x<W;x+=W*.165){ c.beginPath(); c.moveTo(x,0); c.lineTo(x+W*.004,H); c.stroke(); }
  for(let i=0;i<46;i++){ const x = r()*W, y = r()*H, R = (.002+r()*r()*.013)*W; c.fillStyle = `rgba(132,84,34,${.05+r()*.13})`; c.beginPath(); c.ellipse(x,y,R,R*(.7+r()*.5),r()*3,0,7); c.fill(); }
  for(let i=0;i<150;i++){ const x = r()*W, y = r()*H, a = r()*6.3, l = W*(.004+r()*.012); c.strokeStyle = 'rgba(96,72,40,.10)'; c.lineWidth = W/1500; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+Math.cos(a)*l,y+Math.sin(a)*l,x+Math.cos(a+.9)*l*1.6,y+Math.sin(a+.9)*l*1.6); c.stroke(); }
  const e = c.createLinearGradient(0,0,W,0); e.addColorStop(0,'rgba(70,46,18,.42)'); e.addColorStop(.05,'rgba(70,46,18,.10)'); e.addColorStop(.16,'rgba(70,46,18,0)'); e.addColorStop(.93,'rgba(70,46,18,0)'); e.addColorStop(1,'rgba(70,46,18,.2)'); c.fillStyle = e; c.fillRect(0,0,W,H);
  const v = c.createLinearGradient(0,0,0,H); v.addColorStop(0,'rgba(70,46,18,.16)'); v.addColorStop(.06,'rgba(70,46,18,0)'); v.addColorStop(.92,'rgba(70,46,18,0)'); v.addColorStop(1,'rgba(70,46,18,.22)'); c.fillStyle = v; c.fillRect(0,0,W,H); }
function setText(c, W, H, o, ink){ const r = rndOf(o.seed*7+3), px = o.size*H, lead = o.lead*H, x0 = W*.125, x1 = W*.885, col = x1 - x0; let y = H*.085 + px; c.font = `${px}px ${o.font}`; c.textBaseline = 'alphabetic';
  // the inking: some parts of the leaf took it better than others
  const pt = Array.from({length:9}, () => [r()*W, r()*H, .25+r()*.35]), took = (x, y) => { let d = 0; for(const [a,b,s] of pt) d += Math.exp(-((x-a)**2+(y-b)**2)/(s*W)**2)*.17; return 1 - Math.min(.42,d*.6); }, sp0 = c.measureText(' ').width || px*.27;   // the Schwabacher's own space has no width, so one is given here
  for(const para of o.text){ if(o.verse && !para.trim()){ y += lead*.6; continue; }   // verse (added here): each string is one line, set to the left; an empty one is a gap
    const words = (o.old ? longS(para) : para).split(/\s+/).filter(Boolean); let i = 0, first = true;
    while(i < words.length){ const ind = !o.verse && first && para !== o.text[0] ? px*1.1 : 0, line = []; let w = ind; while(i < words.length){ const ww = c.measureText(words[i]).width; if(line.length && w + sp0 + ww > col) break; w += ww + (line.length ? sp0 : 0); line.push([words[i], ww]); i++; }
      const last = i >= words.length, gap = o.verse || last || line.length < 2 ? sp0 : sp0 + (col - w)/(line.length - 1); let x = x0 + ind;
      for(const [t, ww] of line){ const a = ink*took(x,y)*(.86+r()*.18); c.fillStyle = `rgba(${34+r()*14|0},${23+r()*8|0},14,${a})`; c.fillText(t, x + (r()-.5)*px*.02, y + (o.old ? (r()-.5)*px*.045 : 0)); x += ww + gap; }
      y += lead; first = false; } }
  return y; }
// the type is drawn on a sheet of its own and laid on the paper once, softened: a blur on each word would take seconds
function drawLeaf(cv, o){ const c = cv.getContext('2d'), W = cv.width, H = cv.height, sheet = () => { const s = document.createElement('canvas'); s.width = W; s.height = H; return s; }; drawPaper(c, W, H, o.seed);
  if(o.through){ const s = sheet(), k = s.getContext('2d'); k.translate(W,0); k.scale(-1,1); setText(k, W, H, Object.assign({}, o, {text:o.through, seed:o.seed+5}), .085); c.filter = `blur(${W/900}px)`; c.drawImage(s,0,0); }
  const s = sheet(), y = setText(s.getContext('2d'), W, H, o, o.ink); c.globalCompositeOperation = 'multiply'; c.filter = `blur(${W/3800}px)`; c.drawImage(s,0,0); c.filter = 'none'; c.globalCompositeOperation = 'source-over'; return y/H; }
