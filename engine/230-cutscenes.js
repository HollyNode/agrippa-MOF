// small cut-scenes: a camera that can look away from the player, timed steps, and things kept out of the hatching pass
const cine = { on:false, k:0, focus:new THREE.Vector3(), zoom:8, z0:12.5, shake:0, zooming:false }, seq = [], noHatch = [];
function cineStart(x, z, zoom){ if(!cine.zooming) cine.z0 = isoZoom; cine.on = true; cine.focus.set(x,0,z); cine.zoom = zoom; $('bars').classList.add('on'); $('prompt').style.display = 'none'; }
function cineEnd(){ cine.on = false; cine.pitch = undefined; $('bars').classList.remove('on'); }
function play(steps){ let t = 0; for(const [at, fn] of steps) seq.push({ at, fn }); seq.sort((a,b) => a.at - b.at); seq.t = 0; }
function runSeq(dt){ if(!seq.length) return; seq.t += dt; while(seq.length && seq[0].at <= seq.t) seq.shift().fn(); }
const webTex = (() => { const mk = corner => { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d'); g.strokeStyle = 'rgba(232,228,214,.85)'; g.lineWidth = 1.1;
    const cx = corner ? 0 : 64, cy = corner ? 0 : 64, n = corner ? 6 : 13, a0 = 0, a1 = corner ? Math.PI/2 : 6.283, R = corner ? 124 : 62;
    for(let i=0;i<=n;i++){ const a = a0 + (a1-a0)*i/n; g.beginPath(); g.moveTo(cx,cy); g.lineTo(cx+Math.cos(a)*R, cy+Math.sin(a)*R); g.stroke(); }
    for(let r = R*.18; r < R; r += R*.14){ g.beginPath(); for(let i=0;i<=n;i++){ const a = a0 + (a1-a0)*i/n, rr = r*(1 - .1*(i%2)); g[i ? 'lineTo' : 'moveTo'](cx+Math.cos(a)*rr, cy+Math.sin(a)*rr); } g.stroke(); }
    return new THREE.CanvasTexture(cv); }; return [mk(true), mk(false)]; })();
function web(x, y, z, size, ry, rx=0, round=false){ const m = new THREE.Mesh(new THREE.PlaneGeometry(size,size), new THREE.MeshBasicMaterial({map:webTex[round ? 1 : 0], transparent:true, opacity:.75, depthWrite:false, side:THREE.DoubleSide}));
  m.position.set(x,y,z); m.rotation.set(rx,ry,0); root.add(m); noHatch.push(m); return m; }
