// hatch pass: every surface drawn again as two fields of strokes that follow it. Ground takes level strokes, walls take upright ones,
// roofs run down the slope; the spacing is chosen per pixel so lines keep their weight near and far.
let rtH = null;
const hatchMat = new THREE.ShaderMaterial({ side:THREE.DoubleSide, uniforms:{ P:{value:5.5*DPR}, time:{value:0}, mistAmt:{value:0} },
  vertexShader:`attribute float aOrg; varying vec3 vW, vN; varying float vOrg;
#include <skinning_pars_vertex>
void main(){ vec3 transformed = position; vec3 objectNormal = normal;
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <skinning_vertex>
vec4 w = modelMatrix*vec4(transformed,1.); vW = w.xyz; vN = mat3(modelMatrix)*objectNormal; vOrg = aOrg; gl_Position = projectionMatrix*viewMatrix*w; }`,
  fragmentShader:`
    precision highp float; uniform float P, time, mistAmt; varying vec3 vW, vN; varying float vOrg;
    float tri(float x){ return abs(fract(x)-.5)*2.; }
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
    float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x), mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x), f.y); }
    float strokes(float c){ float L = log2(max(fwidth(c),1e-5)*P), S = exp2(floor(L)); return mix(tri(c/S), tri(c/(S*2.)), fract(L)); }
    void main(){
      vec3 n = dot(vN,vN) > .0001 ? normalize(vN) : normalize(cross(dFdx(vW), dFdy(vW))); float c1, c2;
      if(vOrg > .5){ vec3 tg = normalize(cross(n, vec3(0.,1.,0.)) + vec3(.001,0.,0.)); c1 = vW.y; c2 = dot(vW,tg); }                    // sculpture: strokes ring the form like contour lines
      else if(abs(n.y) > .85){ c1 = vW.x*.906 + vW.z*.423; c2 = vW.x*.423 - vW.z*.906; }                       // ground: level strokes, set off the screen axis
      else if(abs(n.y) < .3){ c1 = abs(n.z) > abs(n.x) ? vW.x : vW.z; c2 = vW.y; }                            // walls and columns: upright strokes, crossed by courses
      else { vec3 tg = normalize(cross(n, vec3(0.,1.,0.))); c1 = dot(vW,tg); c2 = dot(vW, cross(n,tg)); }   // roofs: strokes run down the slope
      c1 += sin(c2*1.1)*.05 + sin(c2*.37 + c1*.21)*.07; c2 += sin(c1*.9)*.05;
      vec2 mp = vW.xz*.06 + vec2(time*.022, -time*.013);
      float nz = vnoise(mp) * .55 + vnoise(mp*2.1 + 7.1 + vec2(-time*.02, time*.016)) * .3 + vnoise(mp*4.7 + 3.3) * .15;
      float mist = smoothstep(.36,.84,nz) * (1.-smoothstep(.0,2.7,vW.y)) * mistAmt;                 // low, drifting, in soft banks
      float s1 = strokes(c1), s2 = strokes(c2);
      if(abs(n.y) > .85 && vW.y < .35){                                                             // ground and floors keep the plain diagonal cut of the first version
        vec2 fc = gl_FragCoord.xy*5.5/P; float wob = sin(fc.y*.061 + fc.x*.017)*.22 + sin(fc.x*.09 - fc.y*.023)*.12;
        s1 = tri((fc.x+fc.y)/5.5 + wob); s2 = tri((fc.x-fc.y)/5.5 - wob*.7); }
      gl_FragColor = vec4(s1, s2, clamp(mist,0.,1.), 1.);
    }` });

/* ---------- cameras ---------- */
