const Music = (() => {
  let ac = null, master, rev, noiseBuf, cur = null, muted = false; const tracks = {};
  const mf = m => 440*Math.pow(2,(m-69)/12), R = () => Math.random(), pick = a => a[Math.floor(R()*a.length)];
  const snap = (p, set) => { for(const o of [0,-1,1,-2,2]) if(set.includes(((p+o)%12+12)%12)) return p+o; return p; };
  function env(g, t, a, dur, v, r){ g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+a); g.gain.setValueAtTime(v,t+Math.max(a,dur-r)); g.gain.linearRampToValueAtTime(0,t+dur); }
  function pluck(d, f, t, v, dec=1.4){
    const o = ac.createOscillator(), o2 = ac.createOscillator(), fl = ac.createBiquadFilter(), g = ac.createGain();
    o.type = 'sawtooth'; o2.type = 'triangle'; o.frequency.value = f; o2.frequency.value = f*2.003;
    fl.type = 'lowpass'; fl.frequency.setValueAtTime(Math.min(5200,f*7),t); fl.frequency.exponentialRampToValueAtTime(Math.max(280,f*1.4),t+dec*.55);
    g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(v,t+.007); g.gain.exponentialRampToValueAtTime(.0001,t+dec);
    o.connect(fl); o2.connect(fl); fl.connect(g); g.connect(d); o.start(t); o2.start(t); o.stop(t+dec+.05); o2.stop(t+dec+.05);
  }
  function pad(d, f, t, dur, v, type='sawtooth', cut=400){
    const fl = ac.createBiquadFilter(), g = ac.createGain(); fl.type = 'lowpass'; fl.frequency.value = cut; env(g,t,dur*.3,dur,v,dur*.35);
    for(const det of [-5,6]){ const o = ac.createOscillator(); o.type = type; o.frequency.value = f; o.detune.value = det; o.connect(fl); o.start(t); o.stop(t+dur+.05); }
    fl.connect(g); g.connect(d);
  }
  function voice(d, f, t, dur, v){
    const fl = ac.createBiquadFilter(), pk = ac.createBiquadFilter(), g = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain();
    fl.type = 'lowpass'; fl.frequency.value = 1000; pk.type = 'peaking'; pk.frequency.value = 640; pk.Q.value = 2.5; pk.gain.value = 9;
    lfo.frequency.value = 4.8; lg.gain.value = f*.005; lfo.connect(lg); lfo.start(t); lfo.stop(t+dur+.1);
    for(const det of [-4,5]){ const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = det; lg.connect(o.frequency); o.connect(fl); o.start(t); o.stop(t+dur+.1); }
    env(g,t,.2,dur,v,.4); fl.connect(pk); pk.connect(g); g.connect(d);
  }
  function bell(d, f, t, v){ [[1,1,5],[2.76,.5,3.2],[5.4,.28,2],[8.93,.14,1.2]].forEach(([m,a,dec]) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f*m;
    g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(v*a,t+.01); g.gain.exponentialRampToValueAtTime(.0001,t+dec); o.connect(g); g.connect(d); o.start(t); o.stop(t+dec+.05); }); }
  function thump(d, t, v){ const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(95,t); o.frequency.exponentialRampToValueAtTime(42,t+.16);
    g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(.0001,t+.3); o.connect(g); g.connect(d); o.start(t); o.stop(t+.35); }
  function swell(d, t, dur, v){ const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noiseBuf; s.loop = true;
    fl.type = 'bandpass'; fl.Q.value = 2.2; fl.frequency.setValueAtTime(140,t); fl.frequency.linearRampToValueAtTime(420+R()*260,t+dur*.5); fl.frequency.linearRampToValueAtTime(120,t+dur);
    env(g,t,dur*.45,dur,v,dur*.5); s.connect(fl); fl.connect(g); g.connect(d); s.start(t); s.stop(t+dur+.05); }

  // the square: a lute walking over the Folia ground
  const CH = [{root:50,t:[2,5,9]},{root:45,t:[9,1,4]},{root:48,t:[0,4,7]},{root:53,t:[5,9,0]}], PROG = [0,1,0,2,3,2,0,1,0,1,0,2,3,2,1,0];
  const lute = (step, full) => ({ bar:0, s:0, p:69, fn(t, d){
    const ch = CH[PROG[this.bar%16]], sc = ch === CH[1] ? [2,4,5,7,9,10,1] : [2,4,5,7,9,10,0], st = this.s, cyc = Math.floor(this.bar/16), last = this.bar%16 === 15;
    if(st === 0){ pluck(d, mf(ch.root), t, .15, 2.2); if(full) pad(d, mf(ch.root-12), t, step*6.4, .03, 'sawtooth', 320); }
    if(st === 3 && !last) pluck(d, mf(ch.root+7), t, .08, 1.6);
    if(full && cyc%2 === 1 && (st === 0 || st === 4)) thump(d, t, st ? .05 : .09);
    if(last ? st === 0 : (st%2 === 0 || R() < .5)){
      let p = this.p + pick([-2,-1,-1,1,1,2]); if(p > 79) p -= 4; if(p < 62) p += 4;
      p = snap(p, st === 0 || st === 3 ? ch.t : sc); this.p = p; pluck(d, mf(p), t + R()*.012, last ? .13 : .1, last ? 2.6 : 1.3);
    }
    if(++this.s > 5){ this.s = 0; this.bar++; } return step; } });
  // the cathedral: a single voice in the Dorian mode over an organ fifth
  const DOR = [2,4,5,7,9,11,0];
  const organ = { fn(t, d){ pad(d,mf(38),t,9.5,.05,'triangle',520); pad(d,mf(45),t,9.5,.04,'triangle',620); pad(d,mf(50),t,9.5,.022,'sawtooth',380); return 7.6; } };
  const chant = { left:0, p:57, two:false, fn(t, d){
    if(this.left <= 0){ this.left = 5 + Math.floor(R()*5); this.p = pick([57,60,62]); this.two = R() < .35; return 2.4; }
    let p = snap(this.p + pick([-2,-1,-1,1,1,2]), DOR), dur = .85 + R()*.9; if(p > 64) p -= 3; if(p < 50) p += 3; p = snap(p, DOR);
    if(this.left === 1){ p = p < 54 ? 50 : 57; dur = 3.2; }
    this.p = p; voice(d, mf(p), t, dur, .085); if(this.two) voice(d, mf(p+7), t, dur, .04); this.left--; return dur*.95; } };
  // the crypt: a low drone, breath in the stone, and bells that do not agree
  const deep = { fn(t, d){ pad(d,mf(38),t,13,.07,'sawtooth',170); pad(d,mf(26),t,13,.09,'sawtooth',120); pad(d,mf(44),t,13,.022,'sine',500); return 10; } };
  const knell = { fn(t, d){ bell(d, mf(pick([50,51,56,57,62])), t, .075); return 6 + R()*9; } };
  const breath = { fn(t, d){ swell(d, t, 7.5, .055); return 9 + R()*6; } };

  function start(key){
    if(!ac){ try {
      ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.gain.value = .6; out = ac.createGain(); out.gain.value = outV; master.connect(out); out.connect(ac.destination);
      const len = ac.sampleRate*4.5, ib = ac.createBuffer(2,len,ac.sampleRate); for(let c=0;c<2;c++){ const a = ib.getChannelData(c); for(let i=0;i<len;i++) a[i] = (R()*2-1)*Math.pow(1-i/len,2.6); }
      rev = ac.createConvolver(); rev.buffer = ib; rev.connect(master);
      noiseBuf = ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate); const nb = noiseBuf.getChannelData(0); for(let i=0;i<nb.length;i++) nb[i] = R()*2-1;
      const def = { town:[[lute(.36,true)],.25], lodging:[[lute(.44,false)],.18], cathedral:[[organ,chant],1.1], crypt:[[deep,knell,breath],.8] };
      for(const k in def){ const g = ac.createGain(), send = ac.createGain(); g.gain.value = 0; g.connect(master); send.gain.value = def[k][1]; g.connect(send); send.connect(rev); tracks[k] = { g, layers:def[k][0], lvl:{town:2,lodging:2,cathedral:1.3,crypt:.85}[k] }; }
      tracks.file = { g:ac.createGain(), layers:[], lvl:0 }; tracks.file.g.gain.value = 0; tracks.file.g.connect(master);   // a place whose music is a recording: the played tracks fall silent
      setInterval(tick, 110);
    } catch(e){ ac = null; return; } }
    if(ac.state === 'suspended') ac.resume().catch(() => {});
    set(key);
  }
  function set(key){
    if(!ac || key === cur || !tracks[key]) return; const now = ac.currentTime;
    for(const k in tracks){ const g = tracks[k].g.gain; g.cancelScheduledValues(now); g.setValueAtTime(g.value,now); g.linearRampToValueAtTime(k === key ? tracks[k].lvl : 0, now + (k === key ? 2.4 : 1.6)); }
    cur = key; tracks[key].layers.forEach((l,i) => l.next = now + .5 + i*.8);
  }
  function tick(){ if(!ac || !cur || ac.state !== 'running') return; const tr = tracks[cur], horizon = ac.currentTime + .5;
    for(const l of tr.layers){ if(l.next < ac.currentTime - 1) l.next = ac.currentTime + .1; while(l.next < horizon) l.next += l.fn(l.next, tr.g); } }
  let out = null, outV = 1; function vol(v){ outV = v; if(out) out.gain.setTargetAtTime(v, ac.currentTime, .05); }
  function duck(on){ if(ac && !muted) master.gain.setTargetAtTime(on ? .14 : .6, ac.currentTime, .25); }
  function toggle(){ if(!ac) return false; muted = !muted; master.gain.setTargetAtTime(muted ? 0 : .6, ac.currentTime, .15); return muted; }
  return { start, set, toggle, duck, vol, get muted(){ return muted; }, get ac(){ return ac; }, get master(){ return master; }, get rev(){ return rev; } };
})();

/* ---------- renderer & post ---------- */
