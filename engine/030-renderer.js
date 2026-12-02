const renderer = new THREE.WebGLRenderer({canvas, antialias:false, powerPreference:'high-performance'});
const TOUCH = (window.matchMedia && matchMedia('(pointer:coarse)').matches) || /[?&]touch\b/.test(location.search);
const DPR = TOUCH ? 1 : Math.min(window.devicePixelRatio || 1, 2);
renderer.setPixelRatio(DPR);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x020203);

let rt = null;
const postScene = new THREE.Scene();
const postCam = new THREE.OrthographicCamera(-1,1,1,-1,0,1);
const postMat = new THREE.ShaderMaterial({
  uniforms:{ tColor:{value:null}, tDepth:{value:null}, res:{value:new THREE.Vector2()}, px:{value:DPR},
    near:{value:1}, far:{value:100}, persp:{value:0}, hurt:{value:0}, time:{value:0}, tHatch:{value:null}, tanF:{value:new THREE.Vector2(1,1)}, slip:{value:0}, unc:{value:[0,1,2,3,4,5].map(() => new THREE.Vector3())}, uncD:{value:[0,0,0,0,0,0]},
    iris:{value:3}, irisC:{value:new THREE.Vector2(.5,.5)}, reveal:{value:1}, paint:{value:0}, pexp:{value:new THREE.Vector2(5,.72)} },
  vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
  fragmentShader:`
    precision highp float;
    uniform sampler2D tColor, tDepth, tHatch; uniform vec2 res; uniform float px, near, far, persp, hurt, time, iris, reveal, slip, paint; uniform vec2 pexp; uniform vec2 irisC, tanF; uniform vec3 unc[6]; uniform float uncD[6];
    varying vec2 vUv;
    // the five inks of a chiaroscuro woodcut: key black, paper, a warm and a cool tone block, and rubric red
    const vec3 INK = vec3(.068,.050,.040), PAPER = vec3(.886,.824,.659), WARM = vec3(.790,.530,.285), COOL = vec3(.455,.535,.525), RED = vec3(.610,.150,.100), HAZE = vec3(.560,.630,.610);
    float lin(vec2 uv){
      float d = texture2D(tDepth, uv).x;
      if(persp > 0.5){ float z = d*2.-1.; return 2.*near*far/(far+near-z*(far-near)); }
      return near + d*(far-near);
    }
    vec3 toneOf(vec3 r){ float m = max(r.r, max(r.g, r.b)); float tt = pow(dot(clamp(r*4.2,0.,1.), vec3(.299,.587,.114)), 1./2.2);
      return mix(mix(COOL, WARM, smoothstep(.13,.25,(r.r-r.b)/max(m,.001))), PAPER, smoothstep(.69,.75,tt)); }
    void main(){
      vec4 s0 = texture2D(tColor, vUv); vec3 raw = s0.rgb; vec3 c = clamp(raw * 4.2, 0., 1.);
      float t0 = pow(dot(c, vec3(.299,.587,.114)), 1./2.2);
      float t = mix(t0, (floor(t0*5.)+.5)/5., .6);                       // light falls in steps, so pools have edges
      vec2 fc = gl_FragCoord.xy / px;
      float wob = sin(fc.y*.061 + fc.x*.017)*.22 + sin(fc.x*.09 - fc.y*.023)*.12;
      vec4 h = texture2D(tHatch, vUv);
      float l1 = mix(abs(fract((fc.x+fc.y)/5.5 + wob) - .5)*2., h.r, h.a);
      float l2 = mix(abs(fract((fc.x-fc.y)/5.5 - wob*.7) - .5)*2., h.g, h.a);
      float cd = lin(vUv);
      float mist = h.b*h.a;                                              // ground mist, from the hatch pass
      float dist = persp > .5 ? smoothstep(16., 80., cd)*step(cd*length(vec3((vUv*2.-1.)*tanF, 1.)), 200.) : 0.;           // aerial perspective: far things are cut lighter
      float thin = (1. - .82*mist)*(1. - .55*dist);
      float w1 = smoothstep(.76,.18,t)*.74*thin;
      float w2 = smoothstep(.40,.10,t)*.76*thin;
      float ink = (1.-smoothstep(w1-.14,w1+.14,l1))*step(.02,w1);
      ink = max(ink, (1.-smoothstep(w2-.14,w2+.14,l2))*step(.02,w2));
      ink = max(ink, smoothstep(.13,.05,t)*(1. - .7*mist)*(1. - .3*dist));
      // silhouette lines from depth
      vec2 o = 1.25*px/res;
      float lap = lin(vUv+vec2(o.x,0.))+lin(vUv-vec2(o.x,0.))+lin(vUv+vec2(0.,o.y))+lin(vUv-vec2(0.,o.y))-4.*cd;
      float thr = persp > .5 ? .035*cd + .04 : .22;
      float e = smoothstep(thr, thr*1.8, abs(lap));
      // tone blocks, with the highlights cut out to bare paper; the tone block slips out of register near uncanny things
      float mx = max(raw.r, max(raw.g, raw.b));
      float hi = smoothstep(.69,.75,t0);
      float hatchAmt = smoothstep(.22,.6,reveal), tintAmt = smoothstep(.5,1.,reveal);
      vec3 rawT = texture2D(tColor, vUv + vec2(2.4,-1.6)*px/res*(1. + 4.*slip)).rgb;
      vec3 paper = mix(toneOf(raw), toneOf(rawT), slip);
      float red = smoothstep(.80,.93,(raw.r-max(raw.g,raw.b))/max(mx,.001))*smoothstep(.02,.07,mx);
      paper = mix(paper, RED, red);
      float tinted = 1. - s0.a;                                          // hand tinting, only where a surface is marked for it
      paper = mix(paper, PAPER * mix(vec3(1.), clamp(rawT*2.7, 0., 1.), .9), tinted);
      paper = mix(paper, HAZE, max(mist*.6, dist*.45)*(1.-tinted));
      paper = mix(mix(PAPER*.6, PAPER, hi), paper, tintAmt);
      float dark = smoothstep(.2,.1,t);
      ink = max(ink, e*(1.-dark));
      vec3 col = mix(paper, INK, ink);
      col = mix(col, vec3(.42,.38,.31), e*dark*.75);                     // white-line cut in the shadows
      if(paint > 0.){                                                     // the painted grade: the scene's own colour, warm, with the engraver's line kept at edges and in the deepest shadow
        vec3 pc = raw*pexp.x; pc = pc/(1. + pc*.9); float L1 = dot(pc, vec3(.299,.587,.114));
        pc = mix(vec3(L1), pc, .86); pc = pow(clamp(pc,0.,1.), vec3(pexp.y)) * vec3(1.03,.99,.92);
        pc = mix(pc, mix(pc, RED, .75), red);
        pc = mix(pc, HAZE*.62, max(mist*.5, dist*.4));
        pc *= 1. - e*.55*(1.-dark); pc = mix(pc, pc + vec3(.10,.09,.07), e*dark*.5); pc *= 1. - ink*smoothstep(.3,.08,t)*.35*thin;
        col = mix(col, clamp(pc,0.,1.), paint);
      }
      // ground fog: soft, low and drifting; it takes the colour of whatever light is near it
      { float fg = smoothstep(.04,.8,mist)*(1.-smoothstep(110.,170.,cd)), lum = dot(col, vec3(.3,.5,.2)); vec3 fogc = vec3(.15,.17,.215) + col*.5 + vec3(lum*.32); col = mix(col, fogc, fg*.62); }
      // the uncanny prints in negative: black where there was paper, pale where there was ink
      float un = 0.;
      for(int i=0;i<6;i++){ float r = unc[i].z; if(r > 0.){ float d = length((vUv-unc[i].xy)*vec2(res.x/res.y,1.)); un = max(un, smoothstep(r, r*.72, d + (l1-.5)*.035)*(.8+.2*sin(time*3.1+float(i)*2.))*smoothstep(uncD[i]-2.4, uncD[i]-1.1, cd)); } }
      col = mix(col, mix(INK, vec3(.72,.84,.82), max(ink, e)), un);
      col = mix(mix(INK, vec3(.8,.74,.6), e), col, hatchAmt);            // first pass of the block: line only
      float sky = persp > .5 ? step(200., cd*length(vec3((vUv*2.-1.)*tanF, 1.))) : 0.;                      // the night sky is shown as supplied: no ink, no hatching, no tone
      col = mix(col, raw, sky);
      vec2 q = (vUv - irisC)*vec2(res.x/res.y, 1.);
      col = mix(INK*.55, col, smoothstep(iris, iris-.05, length(q) + (l1-.5)*.09));
      vec2 v = vUv - .5;
      col *= mix(1. - dot(v,v)*.9, 1., sky);
      col = mix(col, RED, hurt*smoothstep(.15,.75,length(v))*.85);
      gl_FragColor = vec4(col,1.);
    }`,
  depthTest:false, depthWrite:false
});
postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2), postMat));
