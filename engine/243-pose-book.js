/* ================= the bound book: where its parts go (brief X-01 stage D). Copied unchanged from source-assets/ephemera/bound-book/pose-book.js ================= */
/* Where the bound book's parts go. Metres. As tested; the leaves are the viewer's own.
   p      { front, back, spine, clasp, strap, tip }: the parts, each a Group or Mesh made from MODEL_BOUNDBOOK. All six are children of the book's group.
   T      the thickness of all the leaves together. Keep it at .010 or more: below that the clasp has no strap left.
   o      0 shut, 1 the front board lying open on the left
   c      0 the clasp fastened, 1 undone and straight out
   The frame is the pamphlet's: the fold at x 0, the leaves' underside at z 0, z toward the reader, y up the page. */
function poseBook(p, T, o, c){ const B = .0032, m = (a, b) => a + (b - a)*o, X = m(-.005, 0), z = m(T, 0), a = -Math.PI*o;
  p.back.position.set(X, 0, 0);
  p.front.position.set(X, 0, z); p.front.rotation.y = a;
  p.spine.scale.x = (T + 2*B)/.020; p.spine.position.set(X, 0, m(T/2, -B)); p.spine.rotation.y = Math.PI/2*(1 - o);
  // the clasp hangs from the front board's edge, .1665 from its hinge, and turns with it
  const hx = X + .1665*Math.cos(a) + .0017*Math.sin(a), hz = z - .1665*Math.sin(a) + .0017*Math.cos(a), r = a + Math.PI/2*(1 - c), L = T - .028;
  for(const k of ['clasp', 'strap', 'tip']){ p[k].rotation.y = r; p[k].position.set(hx, 0, hz); }
  p.strap.scale.x = (.0245 + L)/.0245; p.tip.position.x += (.0191 + L)*Math.cos(r); p.tip.position.z -= (.0191 + L)*Math.sin(r); }
