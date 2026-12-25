// Agrippa's body, posed each frame from what he is doing: standing, walking, running, crouching, striking, guarding, digging
function agPose(dt, time, a, dig){ const R = AGR, moving = Math.abs(Math.sin(player.walk)) > .02 && (keys.KeyW || keys.KeyA || keys.KeyS || keys.KeyD || keys.ArrowUp || keys.ArrowDown), amp = R.amp = (R.amp || 0) + ((moving ? (player.run ? 1 : .62) : 0) - (R.amp || 0))*Math.min(1, dt*9);
  const ph = player.walk, sw = Math.sin(ph)*amp, cw = Math.cos(ph)*amp, cr = player.cr || 0, br = Math.sin(time*1.4), armed = player.sword && !dig, D = 1.17, lean = (player.run ? .16 : .05)*amp + cr*.34;
  const P = { 1:[0,0,0], 2:[lean*.5, -sw*.07, 0], 3:[lean*.5 + br*.008, -sw*.1, 0], 4:[br*.008, -sw*.06, 0], 6:[-lean*.35, sw*.07, 0], 8:[-lean*.3, sw*.05, 0],
    63:[-sw*.62 - cr*1.05, 0, -.03], 64:[Math.max(0, -cw)*.85*amp + Math.max(0, sw)*.15 + cr*1.7, 0, 0], 65:[-cr*.6, 0, 0], 58:[sw*.62 - cr*1.05, 0, .03], 59:[Math.max(0, cw)*.85*amp + Math.max(0, -sw)*.15 + cr*1.7, 0, 0], 60:[-cr*.6, 0, 0],
    10:[sw*.5 - .04, .1, -D + br*.01], 11:[1.25, -.22 - Math.max(0, sw)*.45, 0] };
  for(let f=18;f<34;f++) P[f] = [0, 0, -.35]; for(let f=14;f<17;f++) P[f] = [.2, .3, 0];
  const ss = (e0,e1,x) => { x = clamp((x-e0)/(e1-e0),0,1); return x*x*(3-2*x); }, mix = (A, B, e) => A.map((p, i) => [p[0] + (B[i][0]-p[0])*e, p[1] + (B[i][1]-p[1])*e, p[2] + (B[i][2]-p[2])*e]), dk = player.dk || 0;
  // right arm as shoulder, elbow, wrist: hanging, hand to the hilt at the hip, blade up and ready, the guard, and the start and end of each cut
  const HANG = [[-sw*.5 - .04, -.1, D - br*.01],[1.25, .22 + Math.max(0, -sw)*.45, 0],[0,0,0]], HIP = [[-.6,1.3,1.0],[0,1.0,0],[0,-.6,0]], READY = [[-.35 - sw*.08,-.15,1.05],[0,1.5,0],[0,-.45,0]], GUARD = [[-.95,.35,.95],[0,1.5,0],[0,-.3,.5]];
  const CUT = [ [[[-2.5,0,D],[0,1.2,0],[0,-.2,0]], [[-.7,.55,D],[0,.25,0],[0,-1.05,0]]],        // overhead, falling to the left
                [[[0,-.9,.2],[0,.5,0],[0,-.9,0]], [[0,1.7,.3],[0,.3,0],[0,-1.1,0]]],            // flat cut, right to left
                [[[-.45,1.3,1.1],[0,1.0,0],[0,-.9,0]], [[-1.9,-.6,D],[0,.2,0],[0,-1.0,0]]] ];    // rising backhand, left to right
  let arm = HANG, held = false;
  if(dig){ const k = Math.sin(player.digT*16); arm = [[-.9 + k*.5, -.2, .8],[0, 1.1 - k*.3, 0],[0,0,0]]; P[2] = [.3 + k*.1, 0, 0]; held = true; }
  else if(player.sword && (dk > 0 || a >= 0 || player.guard)){ held = dk >= .5 || a >= 0 || player.guard; arm = dk < .5 ? mix(HANG, HIP, ss(0,.5,dk)) : mix(HIP, READY, ss(.5,1,dk));
    if(player.guard){ arm = GUARD; P[10] = [-.5, -.3, -.9]; P[11] = [1.25, -1.2, 0]; }
    else if(a >= 0){ const up = ss(0,.2,a), cut = ss(.2,.62,a), back = ss(.78,1,a), C = CUT[player.swing || 0], w = up*(1 - back); arm = mix(READY, mix(C[0], C[1], cut), w);
      const tw = [(.5 - cut)*.5, (cut - .5)*.9, (.5 - cut)*.9][player.swing || 0]*w; P[3] = [.06 + cut*.12*w, tw*.5, 0]; P[4] = [0, tw*.5, 0]; } }
  P[35] = arm[0]; P[36] = arm[1]; P[37] = arm[2];
  if(held){ for(let f=43;f<58;f++) P[f] = [0, 0, 1.2]; for(let f=39;f<42;f++) P[f] = [.5, -.5, 0]; } else { for(let f=43;f<58;f++) P[f] = [0, 0, .35]; for(let f=39;f<42;f++) P[f] = [.2, -.3, 0]; }
  sword3.visible = player.sword && !dig && held; R.hip.visible = player.sword && !sword3.visible;
  if(player.climb){ const c = Math.sin(player.walk*1.6);              // on a ladder (255-climb): hands up on the rails and feet on the rungs, one side then the other
    P[35] = [-2.1 + c*.35, 0, D*.3]; P[36] = [0, .9, 0]; P[37] = [0, 0, 0]; P[10] = [-2.1 - c*.35, 0, -D*.3]; P[11] = [0, -.9, 0];
    P[63] = [-.8 - c*.45, 0, -.03]; P[64] = [1.2 + c*.45, 0, 0]; P[58] = [-.8 + c*.45, 0, .03]; P[59] = [1.2 - c*.45, 0, 0]; P[2] = [.12, 0, 0]; sword3.visible = false; R.hip.visible = !!player.sword; }
  R.pose(P, Math.min(1, dt*(a >= 0 ? 30 : 14))); const drop = (1 - Math.cos(cr*1.05))*.52 + cr*.3 + Math.abs(Math.sin(ph))*.035*amp; R.root.position.y = -drop*1.13; }
