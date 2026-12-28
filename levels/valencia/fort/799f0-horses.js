/* ================= Level 2: Matt's rigged horses (27 Dec) =================
   Two models, converted by tools/rig2js.py: the bare horse (game/horsebare.js, RIG_HORSEBARE) and the one in wagon harness (game/horsegear.js, RIG_HORSEGEAR).
   Neither file names its bones or carries any movement, so the bones are picked out here by where they lie, and the strides are made here.
   FORT.horse(kind) gives { g, step }: g faces +z whatever way the model was drawn (the harnessed one is drawn facing -x), with its feet at y = 0.
   step(ph, amp, nod, sway): ph the stride's place in its turn, amp how hard he goes (0 stands still), nod the neck down (+) or up (-), sway the tail. */
{ const PI = Math.PI;
  // legs: [the bone at its top, the knee or hock, the fetlock, where in the stride it goes, 1 for a foreleg]; diagonal pairs go together, as at a trot
  const DEF = { gear:{ rig:'RIG_HORSEGEAR', face:PI/2, fwd:[0, 0, -1], legs:[[18, 20, 22, 0, 1], [24, 26, 28, PI, 1], [3, 5, 7, PI, 0], [9, 11, 13, 0, 0]], neck:[30, 31], tail:[15, 16] },
                bare:{ rig:'RIG_HORSEBARE', face:0, fwd:[-1, 0, 0], legs:[[15, 17, 18, 0, 1], [20, 22, 23, PI, 1], [33, 34, 35, PI, 0], [37, 38, 39, 0, 0]], neck:[3, 4], tail:[27, 29] } };
  FORT.horse = kind => { const D = DEF[kind], R = rigModel(window[D.rig]), g = new THREE.Group(), P = {}; R.root.rotation.y = D.face; g.add(R.root);
    const tw = a => [D.fwd[0]*a, 0, D.fwd[2]*a];   // a turn that carries a hanging leg forward
    const step = (ph, amp, nod = 0, sway = 0) => { for(const [top, knee, fet, off, fore] of D.legs){ const s = Math.sin(ph + off), lift = Math.max(0, Math.cos(ph + off))*amp;
        P[top] = tw(s*.4*amp + (fore ? .15 : -.1)*lift); P[knee] = tw(-(fore ? .95 : .55)*lift); P[fet] = tw((fore ? -.4 : .5)*lift); }
      for(const b of D.neck) P[b] = tw(-nod); for(const b of D.tail) P[b] = [0, sway, 0]; R.pose(P, 1); };
    step(0, 0); return { g, R, step }; };
}
