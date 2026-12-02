const $ = id => document.getElementById(id);
const clamp = (v,a,b) => Math.max(a, Math.min(b, v));
const canvas = $('c');

/* ---------- music: three generated scores, crossfaded by place ---------- */
