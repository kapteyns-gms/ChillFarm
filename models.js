/* Chill Farm: every model is built from soft primitives and merged into one mesh with vertex colours. */
const col = h => new THREE.Color(h);
const PI = Math.PI;
const rnd = (() => { let s = 7; return (a = 1, b) => { s = (s * 16807) % 2147483647; const r = s / 2147483647; return b === undefined ? r * a : a + r * (b - a); }; })();

const GEO = {
  s: new THREE.SphereGeometry(1, 18, 12),
  lo: new THREE.SphereGeometry(1, 8, 6),
  m: new THREE.SphereGeometry(1, 12, 8),
  i: new THREE.SphereGeometry(1, 6, 4),
  n: new THREE.SphereGeometry(1, 14, 9),
  k: new THREE.ConeGeometry(1, 1, 16),
  t: new THREE.TorusGeometry(1, .22, 8, 24),
};
const cylCache = {};
const cyl = (a, b, seg = 18) => cylCache[[a, b, seg]] ||= new THREE.CylinderGeometry(a, b, 1, seg);
function rbox(w, h, d, r = .05) {
  r = Math.min(r, w / 2, h / 2, d / 2);
  const q = r < .002 ? 1 : 5, g = new THREE.BoxGeometry(1, 1, 1, q, q, q), p = g.attributes.position, n = g.attributes.normal, v = new THREE.Vector3();
  const ix = w / 2 - r, iy = h / 2 - r, iz = d / 2 - r;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).normalize();
    n.setXYZ(i, v.x, v.y, v.z);
    p.setXYZ(i, Math.sign(v.x) * ix + v.x * r, Math.sign(v.y) * iy + v.y * r, Math.sign(v.z) * iz + v.z * r);
  }
  return g;
}
/* leaf: grows from the origin along +y, bends towards +z */
function leafGeo(len, wid, bend, thick = .12, seg = 8, rows = 6) {
  const g = new THREE.SphereGeometry(1, seg, rows), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const t = (p.getY(i) + 1) / 2, x = p.getX(i), z = p.getZ(i);
    p.setXYZ(i, x * wid, t * len - bend * t * t * len * .35, z * wid * thick - Math.abs(x) * wid * -.25 + bend * t * t * len);
  }
  g.computeVertexNormals();
  return g;
}
function pumpkinGeo(ribs = 8) {
  const g = new THREE.SphereGeometry(1, 40, 14), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x);
    const k = 1 - .13 * Math.pow(Math.abs(Math.cos(a * ribs / 2)), 6), dip = 1 - .22 * Math.exp(-(x * x + z * z) * 7);
    p.setXYZ(i, x * k, y * .78 * dip, z * k);
  }
  g.computeVertexNormals();
  return g;
}
function starGeo(r = 1, inner = .55, depth = .3) {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2 + PI / 2, q = i % 2 ? r * inner : r; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); }
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: .14 * r, bevelThickness: .14 * r, bevelSegments: 3 });
  g.translate(0, 0, -depth / 2);
  return g;
}

/* Builder: collects coloured parts, returns one geometry */
class Build {
  constructor() { this.parts = []; this.m = new THREE.Matrix4(); }
  at(x, y, z, ry, rx, rz, fn, sc = 1) {
    const old = this.m;
    this.m = old.clone().multiply(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(sc, sc, sc)));
    fn(this); this.m = old; return this;
  }
  add(geo, c, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));
    this.parts.push([geo.clone().applyMatrix4(m.premultiply(this.m)), col(c)]);
    return this;
  }
  s(c, x, y, z, rx, ry = rx, rz = rx, rot = [0, 0, 0]) { return this.add(GEO.s, c, x, y, z, rx, ry, rz, ...rot); }
  lo(c, x, y, z, rx, ry = rx, rz = rx, rot = [0, 0, 0]) { return this.add(GEO.lo, c, x, y, z, rx, ry, rz, ...rot); }
  n(c, x, y, z, rx, ry = rx, rz = rx) { return this.add(GEO.n, c, x, y, z, rx, ry, rz); }
  t(c, x, y, z, rx, ry = rx, rz = rx) { return this.add(GEO.i, c, x, y, z, rx, ry, rz); }
  c(c, x, y, z, a, b, h, rot = [0, 0, 0]) { const k = Math.max(a, b); return this.add(cyl(+(a / k).toFixed(2), +(b / k).toFixed(2)), c, x, y, z, k, h, k, ...rot); }
  k(c, x, y, z, r, h, rot = [0, 0, 0]) { return this.add(GEO.k, c, x, y, z, r, h, r, ...rot); }
  b(c, x, y, z, w, h, d, r = .05, rot = [0, 0, 0]) { return this.add(rbox(w, h, d, r), c, x, y, z, 1, 1, 1, ...rot); }
  ring(c, x, y, z, r, thick = 1, rot = [PI / 2, 0, 0]) { return this.add(GEO.t, c, x, y, z, r, r, r * thick, ...rot); }
  build(ao = .2) {
    let nv = 0, ni = 0;
    for (const [g] of this.parts) { nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
    const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), C = new Float32Array(nv * 3), I = new Uint32Array(ni);
    let o = 0, q = 0, lo = 1e9, hi = -1e9;
    for (const [g, c] of this.parts) {
      const p = g.attributes.position;
      P.set(p.array, o * 3); N.set(g.attributes.normal.array, o * 3);
      for (let i = 0; i < p.count; i++) { C[(o + i) * 3] = c.r; C[(o + i) * 3 + 1] = c.g; C[(o + i) * 3 + 2] = c.b; const y = p.getY(i); lo = Math.min(lo, y); hi = Math.max(hi, y); }
      if (g.index) for (let i = 0; i < g.index.count; i++) I[q++] = g.index.array[i] + o; else for (let i = 0; i < p.count; i++) I[q++] = i + o;
      o += p.count;
    }
    /* soft shade towards the bottom, so shapes feel round and grounded */
    for (let i = 0; i < nv; i++) { const t = (P[i * 3 + 1] - lo) / (hi - lo || 1), k = 1 - ao * (1 - Math.min(1, t * 1.6)); C[i * 3] *= k; C[i * 3 + 1] *= k * (1 - ao * .06); C[i * 3 + 2] *= k; }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3));
    g.setIndex(new THREE.BufferAttribute(I, 1));
    return g;
  }
}

/* The rolling world: everything on the ground curves away from the point the camera looks at. BEND = (z of that point, strength, 0) */
const BEND = { value: new THREE.Vector3(0, .0085, 0) };
const BENT = (p) => `{ float bz = ${p}.z - uBend.x; mvPosition += viewMatrix * vec4(0., -uBend.y * bz * bz, 0., 0.); }`;
THREE.ShaderChunk.common += '\nuniform vec3 uBend;\n';
THREE.ShaderChunk.project_vertex = `vec4 mvPosition = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
  mvPosition = instanceMatrix * mvPosition;
#endif
vec4 bentW = modelMatrix * mvPosition; mvPosition = modelViewMatrix * mvPosition;
#ifndef NOBEND
  ${BENT('bentW')}
#endif
gl_Position = projectionMatrix * mvPosition;`;
THREE.ShaderLib.sprite.vertexShader = THREE.ShaderLib.sprite.vertexShader.replace(/(vec4 mvPosition = modelViewMatrix \* vec4\([^;]*;)/, `$1 vec4 bentW = modelMatrix * vec4(0., 0., 0., 1.); ${BENT('bentW')}`);
function bendable(s) { s.uniforms.uBend = BEND; if (this.isMeshDepthMaterial || this.userData.flat) s.vertexShader = '#define NOBEND\n' + s.vertexShader; }
THREE.Material.prototype.onBeforeCompile = bendable;

/* One soft material for the whole world: lambert plus a pale rim, like felt in sunlight */
const RIM = { value: col('#fff1d8') };
function softMat(opt = {}, rim = .34) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true, ...opt });
  m.customProgramCacheKey = () => 'soft' + rim + !!m.userData.flat;
  m.onBeforeCompile = s => {
    bendable.call(m, s);
    s.uniforms.uRim = RIM;
    s.fragmentShader = s.fragmentShader.replace('void main() {', 'uniform vec3 uRim;\nvoid main() {')
      .replace('#include <opaque_fragment>', `float rimK = pow(1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), 2.6);
      outgoingLight += (diffuseColor.rgb * .75 + .12) * uRim * rimK * ${rim.toFixed(2)};
      #include <opaque_fragment>`);
  };
  return m;
}
/* seasons: leaves change colour, snow settles on what faces the sky. kind 0 leafy, 1 evergreen or stone, 2 ground, 3 roofs */
const SEASON = { uLeafA: { value: col('#8fd46a') }, uLeafB: { value: col('#8fd46a') }, uAmt: { value: 0 }, uSnow: { value: 0 } };
function natural(m, kind) {
  const old = m.onBeforeCompile, own = Object.prototype.hasOwnProperty.call(m, 'onBeforeCompile'); m.customProgramCacheKey = () => 'nature' + kind;
  m.onBeforeCompile = s => {
    own ? old(s) : bendable.call(m, s); Object.assign(s.uniforms, SEASON);
    s.vertexShader = s.vertexShader.replace('void main() {', 'varying float vVar;\nvoid main() {').replace('#include <begin_vertex>', `#include <begin_vertex>\n vVar = .5;\n#ifdef USE_INSTANCING\n vVar = fract(sin(instanceMatrix[3].x * 12.9 + instanceMatrix[3].z * 78.2) * 437.5);\n#endif`);
    s.fragmentShader = s.fragmentShader.replace('void main() {', 'uniform vec3 uLeafA, uLeafB; uniform float uAmt, uSnow; varying float vVar;\nvoid main() {').replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      { vec3 d = diffuseColor.rgb; float gr = smoothstep(.02, .14, d.g - max(d.r, d.b)), up = normalize((vec4(normal, 0.) * viewMatrix).xyz).y, lum = dot(d, vec3(.25, .65, .1));
        ${kind === 0 ? 'd = mix(d, mix(uLeafA, uLeafB, vVar) * lum * 2.1, gr * uAmt);' : kind === 2 ? 'd = mix(d, uLeafA * lum * 1.75, gr * uAmt * .32);' : ''}
        float sn = uSnow * ${kind === 2 ? 'gr * .93' : kind === 3 ? 'smoothstep(.45, .75, up) * .92' : 'smoothstep(.15, .6, up) * .9'}; d = mix(d, vec3(.86, .92, .98) * ${kind === 2 ? '(.62 + lum * .46)' : '1.'}, sn); diffuseColor.rgb = d; }`);
  }; return m;
}
const MAT = softMat(), GLOW = new THREE.MeshBasicMaterial({ color: '#ffd98a' });
const LEAFY = natural(softMat(), 0), EVER = natural(softMat(), 1), ROOFY = natural(softMat(), 3);
const mesh = (g, mat = MAT, cast = true, recv = true) => { const m = new THREE.Mesh(g, mat); m.castShadow = cast; m.receiveShadow = recv; m.frustumCulled = false; return m; };
const make = (fn, ao) => { const b = new Build(); fn(b); return b.build(ao); };

/* a long wooden bridge along x; broken ones keep only their ends */
function bridgeModel(b, h, broken) {
  const n = Math.round(h * 5), Y = u => .12 + .5 * Math.cos(u * 1.35); for (let i = 0; i <= n; i++) { const u = i / n * 2 - 1, x = u * (h - .25); if (broken && Math.abs(u) < .62 && !(i % 7 === 2 && Math.abs(u) > .45)) continue; b.b(i % 2 ? '#d8a06c' : '#c98f5c', x, broken && Math.abs(u) < .75 ? Y(u) - .12 : Y(u), 0, .37, .1, 1.7, .03, [broken && i % 5 === 0 ? .12 : 0, 0, -u * .67 / h]); }
  const m = Math.round(h * 1.1); for (const s of [-1, 1]) for (let i = 0; i <= m; i++) { const u = i / m * 2 - 1, x = u * (h - .25); if (broken && Math.abs(u) < .6) continue; b.c('#fff3e0', x, Y(u) + .2, s * .82, .06, .07, .72); b.s('#ffd668', x, Y(u) + .6, s * .82, .085); b.c('#a97955', x, -.5, s * .7, .08, .09, 1.6); if (i < m && !(broken && Math.abs((i + 1) / m * 2 - 1) < .6)) { const u2 = (i + 1) / m * 2 - 1, x2 = u2 * (h - .25), dy = Y(u2) - Y(u); b.c('#fff3e0', (x + x2) / 2, (Y(u) + Y(u2)) / 2 + .46, s * .82, .045, .045, Math.hypot(x2 - x, dy), [0, 0, Math.atan2(dy, x2 - x) - PI / 2]); } }
}

/* ---------- farmers ---------- */
const FARMERS = {
  bunny: { name: 'Clover', kind: 'Bunny', perk: 'Light on their paws. Walks 20% faster.', fur: '#fff1e6', shade: '#ffd9cf', pants: '#7fa8dc', shirt: '#ff9fb2', scarf: '#ff6f91', paw: '#ffe2d6' },
  fox: { name: 'Maple', kind: 'Fox', perk: 'A charming trader. Sells for 10% more.', fur: '#f58f4a', shade: '#fff3e2', pants: '#5b8c7b', shirt: '#ffe3a3', scarf: '#4fae8f', paw: '#6b4038' },
  bear: { name: 'Bruno', kind: 'Bear', perk: 'Big gentle hands. Sometimes picks two at once.', fur: '#b98256', shade: '#f2d5ae', pants: '#5f7fbf', shirt: '#f0625f', scarf: '#ffd05c', paw: '#a06c44' },
  duck: { name: 'Puddle', kind: 'Duck', perk: 'Best friends with water. Watered crops grow 15% faster.', fur: '#ffe07a', shade: '#fff0b8', pants: '#e97f6b', shirt: '#9ad7e8', scarf: '#5aaed6', paw: '#ffcf4f' },
};
const HEAD = {
  bunny: b => {
    b.s('#fff1e6', 0, 0, 0, .46, .42, .42);
    for (const s of [-1, 1]) { b.s('#fff1e6', s * .19, .66, -.04, .105, .36, .075, [-.1, 0, -s * .16]); b.s('#ffb0bf', s * .19, .66, .015, .06, .27, .05, [-.1, 0, -s * .16]); b.s('#fffaf5', s * .08, -.12, .37, .1, .08, .08); }
    b.s('#ff8fa6', 0, -.055, .44, .042, .03, .03); b.b('#fff', 0, -.2, .41, .07, .07, .03, .012);
  },
  fox: b => {
    b.s('#f58f4a', 0, 0, 0, .47, .41, .42);
    for (const s of [-1, 1]) {
      b.k('#f58f4a', s * .29, .4, -.02, .17, .36, [0, 0, -s * .28]); b.k('#6b4038', s * .335, .525, -.02, .085, .17, [0, 0, -s * .28]); b.k('#ffd9b8', s * .285, .37, .07, .1, .24, [.12, 0, -s * .28]);
      b.s('#fff3e2', s * .22, -.13, .2, .24, .2, .22);
    }
    b.s('#fff3e2', 0, -.13, .38, .13, .09, .14); b.s('#4a2f33', 0, -.085, .515, .045, .035, .035);
  },
  bear: b => {
    b.s('#b98256', 0, 0, 0, .47, .42, .42);
    for (const s of [-1, 1]) { b.s('#b98256', s * .35, .34, -.02, .15, .15, .09); b.s('#f2c49a', s * .35, .34, .05, .09, .09, .05); }
    b.s('#f2d5ae', 0, -.12, .33, .19, .14, .15); b.s('#4a2f33', 0, -.055, .47, .055, .04, .035); b.s('#4a2f33', 0, -.15, .475, .012, .04, .012);
  },
  duck: b => {
    b.s('#ffe07a', 0, 0, 0, .44, .42, .42);
    b.s('#ff9a3d', 0, -.1, .44, .17, .05, .15); b.s('#f5822b', 0, -.145, .42, .13, .035, .11);
    for (const s of [-1, 1]) b.s('#d9661b', s * .05, -.055, .5, .014, .008, .02);
    b.s('#ffe07a', 0, .43, -.24, .05, .12, .05, [-.6, 0, 0]);
  },
};
function hat(b, ribbon) {
  b.at(0, .3, -.15, 0, -.38, 0, b => {
    b.s('#f6cf7a', 0, 0, 0, .5, .045, .48); b.ring('#e4b45a', 0, 0, 0, .47, .16);
    b.s('#fadb90', 0, .06, 0, .29, .25, .29); b.c(ribbon, 0, .07, 0, .297, .302, .085);
    b.ring('#eec06a', 0, .17, 0, .245, .1);
    b.s('#fff', .19, .1, .235, .05, .05, .02); b.s('#ffcf4f', .19, .1, .255, .025, .025, .015);
  });
}
function makeFarmer(id, look = {}) {
  const fit = CLOTHES[look.fit], cap = look.hat && look.hat !== 'straw' ? look.hat : null, f = { ...FOLK[id], ...fit?.c }, bird = id === 'duck' || id === 'penguin', g = new THREE.Group(), P = {};
  const part = (n, x, y, z, fn, parent = g) => { const m = mesh(make(fn, .1), MAT, true, false); m.position.set(x, y, z); parent.add(m); P[n] = m; return m; };
  const body = part('body', 0, .3, 0, b => {
    b.s(f.shirt, 0, .27, 0, .235, .22, .2); b.s(f.pants, 0, .12, 0, .285, .23, .25);
    b.b(f.pants, 0, .28, .175, .25, .2, .07, .03); b.b(f.shirt, 0, .24, .215, .13, .09, .025, .012);
    for (const s of [-1, 1]) { b.b(f.pants, s * .12, .37, .06, .06, .05, .3, .02, [.5, 0, 0]); b.s('#ffd668', s * .095, .35, .208, .026, .026, .014); }
    b.s(f.scarf, 0, .43, .03, .2, .06, .18); b.k(f.scarf, 0, .37, .2, .085, .13, [PI - .3, 0, 0]); fit?.x?.(b);
  });
  part('head', 0, .72, 0, b => {
    HEAD[id](b);
    for (const s of [-1, 1]) b.s('#ff9d9d', s * .285, -.1, .295, .062, .04, .03, [0, s * .7, 0]);
    if (cap) HATS[cap]?.(b); else if (f.hat) HATS[f.hat](b); else hat(b, f.scarf);
  }, body);
  part('eyes', 0, .03, .0, b => { for (const s of [-1, 1]) { b.s('#38262f', s * .165, 0, .385, .05, .07, .035, [0, s * .35, 0]); b.s('#fff', s * .165 + .018, .028, .418, .018, .02, .01); b.s('#fff', s * .165 - .014, -.026, .418, .009, .01, .006); } }, P.head);
  for (const s of [-1, 1]) {
    part(s < 0 ? 'armL' : 'armR', s * .23, .36, 0, b => {
      if (bird) { b.s(f.shirt, s * .035, -.05, 0, .085, .1, .09); b.s(f.fur, s * .07, -.17, 0, .06, .17, .12, [0, 0, s * .22]); }
      else { b.s(f.shirt, s * .035, -.07, 0, .085, .13, .09, [0, 0, s * .3]); b.s(f.paw, s * .08, -.2, 0, .075, .08, .075); }
    }, body);
    part(s < 0 ? 'legL' : 'legR', s * .13, .3, 0, b => {
      b.s(f.pants, 0, -.07, 0, .12, .13, .12);
      if (bird) b.s('#ff9a3d', 0, -.26, .07, .12, .04, .17); else { b.s('#a4623f', 0, -.21, .035, .115, .095, .15); b.c('#c98256', 0, -.14, 0, .115, .11, .05); }
    });
  }
  part('tail', 0, .12, -.22, b => {
    if (id === 'bunny') b.s('#fff', 0, 0, -.06, .11);
    if (id === 'cat') { b.s(f.fur, 0, .05, -.14, .05, .05, .18, [.6, 0, 0]); b.s('#fff3e0', 0, .2, -.27, .05, .11, .05); } if (id === 'pig') b.ring('#ff9fb2', 0, .02, -.05, .05, 1, [0, .6, 0]); if (id === 'sheep' || id === 'panda' || id === 'frog') b.s(id === 'panda' ? '#4a4250' : f.fur, 0, 0, -.04, id === 'frog' ? .04 : .09);
    if (id === 'bear') b.s(f.fur, 0, 0, -.05, .08);
    if (bird) b.s(f.fur, 0, .05, -.08, .1, .07, .15, [.6, 0, 0]);
    if (id === 'fox') { b.s(f.fur, 0, .08, -.2, .14, .15, .26, [.55, 0, 0]); b.s('#fff3e2', 0, .22, -.38, .11, .12, .15, [.7, 0, 0]); }
  }, body);
  const can = part('can', .08, -.24, .1, b => canModel(b), P.armR); can.visible = false;
  const rod = part('rod', .08, -.22, .06, b => { b.c('#c98256', 0, .15, 0, .03, .035, .34); b.c('#f0c48e', 0, .9, 0, .01, .022, 1.3); b.s('#ff7e93', 0, .3, .04, .05); }, P.armR); rod.rotation.x = 1.93; rod.visible = false;
  if (id === 'frog') P.eyes.visible = false;
  g.userData = { P, id, walk: 0, act: 0, blink: 2 + Math.random() * 3, wave: 0 };
  return g;
}
function canModel(b) {
  b.c('#6fb7dc', 0, 0, .06, .1, .12, .18); b.c('#5a9fca', 0, 0, .24, .025, .035, .24, [1.1, 0, 0]); b.c('#8fcbe8', 0, .06, .35, .06, .03, .05, [1.1, 0, 0]); b.ring('#5a9fca', 0, .1, .06, .085, .7, [0, PI / 2, 0]);
}
function animateFarmer(g, dt, t, moving) {
  const u = g.userData, P = u.P;
  u.walk += ((moving ? 1 : 0) - u.walk) * Math.min(1, dt * 10);
  const w = u.walk, ph = t * 11, sw = Math.sin(ph) * w;
  P.legL.rotation.x = sw * .9; P.legR.rotation.x = -sw * .9;
  P.legL.position.y = .3 + Math.max(0, -Math.cos(ph)) * .06 * w; P.legR.position.y = .3 + Math.max(0, Math.cos(ph)) * .06 * w;
  const hop = u.hop > 0 ? Math.sin((1 - u.hop) * PI) * .45 : 0; if (u.hop > 0) u.hop = Math.max(0, u.hop - dt * 2.4);
  P.body.position.y = .3 + Math.abs(Math.sin(ph)) * .05 * w + Math.sin(t * 2.2) * .012 * (1 - w) + hop; if (hop) { P.legL.position.y += hop; P.legR.position.y += hop; }
  P.body.rotation.z = Math.sin(ph) * .05 * w; P.body.scale.y = 1 + Math.sin(t * 2.2) * .015 * (1 - w);
  P.head.rotation.z = Math.sin(ph) * -.05 * w + Math.sin(t * .7) * .04 * (1 - w); P.head.rotation.y = Math.sin(t * .43) * .18 * (1 - w);
  let ax = 0;
  if (u.act > 0) { u.act = Math.max(0, u.act - dt); ax = -1.15 - Math.sin(t * 18) * .12; P.body.rotation.x = .18; } else if (u.hold) { ax = -1.15 + Math.sin(t * 1.6) * .04; P.body.rotation.x = 0; } else P.body.rotation.x = w * .08;
  P.armL.rotation.x = -sw * .8 + (P.can.visible || u.hold ? 0 : ax); P.armR.rotation.x = sw * .8 + ax; P.armR.rotation.z = 0; P.armL.rotation.z = 0;
  if (u.wave > 0) { u.wave -= dt; P.armR.rotation.z = 2.3 + Math.sin(t * 13) * .3; P.armR.rotation.x = 0; }
  if (hop) { P.armL.rotation.z = -1.4 * hop * 2; if (!(u.wave > 0)) P.armR.rotation.z = 1.4 * hop * 2; }
  P.tail.rotation.y = Math.sin(t * (moving ? 9 : 2.6)) * .28;
  u.blink -= dt; if (u.blink < -.12) u.blink = 2 + Math.random() * 3.5; P.eyes.scale.y = u.blink < 0 ? .1 : 1;
}

/* ---------- crops ---------- */
const LEAF = '#6fc05a', LEAF2 = '#8fd46a', LEAF3 = '#4ea35a';
const L1 = leafGeo(1, .28, .5), L2 = leafGeo(1, .16, .75), L3 = leafGeo(1, .42, .35), BLADE = leafGeo(1, .16, .75, .12, 4);
const leaves = (b, n, geo, len, tilt, cs = [LEAF, LEAF2], y = 0, off = 0) => { for (let i = 0; i < n; i++) b.at(0, y, 0, i / n * PI * 2 + off, tilt, 0, b => b.add(geo, cs[i % cs.length], 0, 0, 0, len, len, len)); };
const STAR = starGeo();
const ITEM = {
  turnip: b => { b.s('#fffaf2', 0, .22, 0, .25, .23, .25); b.s('#d79be0', 0, .3, 0, .235, .17, .235); b.k('#fffaf2', 0, -.03, 0, .05, .16, [PI, 0, 0]); leaves(b, 5, L1, .42, .25, undefined, .42); },
  carrot: b => { b.k('#ff944d', 0, .12, 0, .17, .62, [PI, 0, 0]); b.s('#ff944d', 0, .42, 0, .17, .09, .17); for (const y of [.12, .24, .34]) b.ring('#f07d35', 0, y, 0, .11 + (y - .12) * .24, .12); leaves(b, 6, L2, .5, .15, undefined, .45); },
  strawberry: b => { b.s('#ff5f6d', 0, .3, 0, .25, .22, .25); b.k('#ff5f6d', 0, .1, 0, .235, .36, [PI, 0, 0]); for (let i = 0; i < 16; i++) { const a = i * 2.4, y = .12 + i / 16 * .27, r = .13 + (y - .05) * .4; b.lo('#ffe79a', Math.cos(a) * Math.min(r, .245), y, Math.sin(a) * Math.min(r, .245), .016, .024, .016); } leaves(b, 6, L1, .24, 1.15, [LEAF3, LEAF], .49); b.c(LEAF3, 0, .55, 0, .02, .025, .12); },
  corn: b => { b.s('#ffd95a', 0, .35, 0, .15, .37, .15); for (let r = 0; r < 8; r++) for (let i = 0; i < 9; i++) { const y = .12 + r * .075, a = i / 9 * PI * 2 + r * .35, k = .148 * Math.sqrt(Math.max(0, 1 - ((y - .35) / .37) ** 2)); b.lo(r % 2 ? '#ffe27a' : '#ffcf45', Math.cos(a) * k, y, Math.sin(a) * k, .045); } leaves(b, 4, L1, .52, .22, [LEAF, LEAF2], 0, .6); },
  tomato: b => { b.s('#f4524d', 0, .24, 0, .28, .24, .28); leaves(b, 5, L2, .22, 1.2, [LEAF3], .46); b.c(LEAF3, 0, .5, 0, .02, .03, .1); },
  sunflower: b => sunHead(b, 0, .3, 0, .85, 0),
  pumpkin: b => { b.add(pumpkinGeo(), '#ff9b45', 0, .26, 0, .36, .36, .36); b.c('#7aa34f', 0, .54, 0, .035, .055, .14, [.15, 0, .2]); b.at(.04, .5, 0, 1, 1.2, 0, b => b.add(L3, LEAF, 0, 0, 0, .28, .28, .28)); },
  starfruit: b => { b.add(STAR, '#ffe066', 0, .32, 0, .3, .3, .42); b.add(STAR, '#fff3b0', 0, .32, .06, .19, .19, .34); leaves(b, 3, L2, .2, .8, ['#66cdb8'], .56); },
  jam: b => { b.c('#ff6f86', 0, .22, 0, .21, .21, .36); b.s('#ff6f86', 0, .06, 0, .21, .06, .21); b.c('#ffe9ee', 0, .43, 0, .17, .19, .06); b.c('#fff', 0, .49, 0, .23, .25, .07); b.s('#ffb3c4', 0, .52, 0, .22, .06, .22); b.ring('#ff6f86', 0, .455, 0, .19, .2); b.b('#fff8ea', 0, .23, .2, .22, .18, .04, .02); b.s('#ff5f6d', 0, .23, .225, .05, .055, .02); },
  flour: b => { b.b('#fff0d2', 0, .24, 0, .42, .46, .3, .12); b.s('#fff0d2', 0, .5, 0, .16, .08, .12); b.c('#e59a6a', 0, .46, 0, .13, .15, .05); b.s('#ffd95a', 0, .24, .15, .06, .11, .02); for (const s of [-1, 1]) b.s(LEAF, s * .07, .2, .15, .03, .09, .02, [0, 0, -s * .5]); },
  honey: b => { b.s('#ffb93d', 0, .22, 0, .24, .22, .24); b.c('#ffe2a0', 0, .4, 0, .16, .18, .06); b.c('#c98650', 0, .46, 0, .19, .19, .08); b.s('#fff3cf', 0, .22, .22, .11, .09, .03); b.s('#ffb93d', 0, .22, .245, .045, .045, .015); },
  apple: b => { b.s('#ff6b62', 0, .24, 0, .25, .23, .25); b.s('#ff8f80', -.08, .33, .14, .08, .07, .06); b.c('#a06c44', 0, .5, 0, .02, .025, .14); b.at(0, .5, 0, 1, 1, 0, b => b.add(L1, LEAF, 0, 0, 0, .24, .24, .24)); },
  shell: b => b.at(0, .1, 0, 0, .9, 0, b => MODEL.shell0(b), 1.6),
  egg: b => { b.s('#ffeeda', 0, .26, 0, .2, .26, .2); b.s('#fff8ee', -.05, .34, .13, .06, .08, .06); },
};
function sunHead(b, x, y, z, k = 1, tilt = -.35) {
  b.at(x, y, z, 0, tilt, 0, b => {
    for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2; b.s(i % 2 ? '#ffcb3d' : '#ffdd6b', Math.cos(a) * .3, Math.sin(a) * .3, i % 2 ? .0 : .02, .15, .07, .03, [0, 0, a]); }
    b.s('#9a5f3c', 0, 0, .03, .2, .2, .07); b.s('#b97a4c', 0, 0, .055, .13, .13, .06);
  }, k);
}
const PLANT = {
  turnip: [b => leaves(b, 5, L1, .42, .3), b => { b.s('#fffaf2', 0, .06, 0, .25, .2, .25); b.s('#d79be0', 0, .13, 0, .235, .15, .235); leaves(b, 6, L1, .5, .3, undefined, .24); }],
  carrot: [b => leaves(b, 6, L2, .45, .2), b => { b.s('#ff944d', 0, .05, 0, .17, .13, .17); leaves(b, 8, L2, .66, .22, undefined, .12); leaves(b, 4, L2, .5, .6, [LEAF3], .12, .4); }],
  strawberry: [b => leaves(b, 7, L3, .34, .75), b => {
    leaves(b, 7, L3, .44, .85, [LEAF, LEAF3], .04); leaves(b, 5, L3, .34, .4, [LEAF2], .08, .5);
    for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2 + .8, x = Math.cos(a) * .36, z = Math.sin(a) * .36; b.s('#ff5f6d', x, .14, z, .105, .11, .105); b.k('#ff5f6d', x, .06, z, .09, .16, [PI, 0, 0]); b.lo(LEAF2, x, .24, z, .07, .025, .07); }
    b.s('#fff', .06, .36, .16, .075, .03, .075); b.s('#ffd95a', .06, .38, .16, .03);
  }],
  corn: [b => { b.c(LEAF, 0, .3, 0, .03, .045, .6); for (let i = 0; i < 4; i++) b.at(0, .1 + i * .13, 0, i * 2.2, .5, 0, b => b.add(L2, i % 2 ? LEAF : LEAF2, 0, 0, 0, .5, .5, .5)); }, b => {
    b.c(LEAF, 0, .58, 0, .035, .055, 1.16); for (let i = 0; i < 6; i++) b.at(0, .12 + i * .16, 0, i * 2.2, .55, 0, b => b.add(L2, i % 2 ? LEAF : LEAF2, 0, 0, 0, .62, .62, .62));
    for (const s of [-1, 1]) b.at(s * .1, .5 + s * .1, .06, 0, .2, -s * .3, b => { b.s('#ffd95a', 0, .16, 0, .085, .2, .085); leaves(b, 3, L1, .26, .15, [LEAF2], 0); });
    for (let i = 0; i < 5; i++) b.s('#ffe9a8', Math.cos(i * 1.25) * .07, 1.24, Math.sin(i * 1.25) * .07, .022, .13, .022, [Math.sin(i * 1.25) * .4, 0, -Math.cos(i * 1.25) * .4]);
  }],
  tomato: [b => { b.c('#c89a68', 0, .35, 0, .025, .03, .7); b.s(LEAF, 0, .22, 0, .2, .22, .2); }, b => {
    b.c('#c89a68', 0, .5, 0, .028, .032, 1.05); b.s(LEAF, 0, .3, 0, .27, .25, .26); b.s(LEAF2, .05, .58, 0, .22, .22, .22); b.s(LEAF, -.04, .82, 0, .15, .15, .15);
    for (const [x, y, z, r] of [[.17, .28, .2, .11], [-.18, .4, .18, .12], [.08, .6, .22, .11], [-.1, .72, .14, .09], [.24, .52, .04, .1], [-.24, .22, .06, .1]]) { b.s('#f4524d', x, y, z, r, r * .9, r); b.lo(LEAF3, x, y + r * .85, z, .05, .015, .05); }
  }],
  sunflower: [b => { b.c(LEAF, 0, .3, 0, .03, .04, .6); for (const s of [-1, 1]) b.at(0, .3, 0, s * PI / 2, .7, 0, b => b.add(L3, LEAF2, 0, 0, 0, .32, .32, .32)); b.s(LEAF, 0, .62, 0, .1, .11, .1); }, b => {
    b.c(LEAF, 0, .52, 0, .035, .05, 1.04); for (const [y, a] of [[.3, 1.5], [.45, -1.6], [.62, 1.7]]) b.at(0, y, 0, a, .75, 0, b => b.add(L3, a > 0 ? LEAF2 : LEAF, 0, 0, 0, .36, .36, .36)); sunHead(b, 0, 1.12, .06);
  }],
  pumpkin: [b => leaves(b, 5, L3, .4, .8), b => { b.add(pumpkinGeo(), '#ff9b45', 0, .3, 0, .45, .45, .45); b.c('#7aa34f', 0, .66, 0, .04, .065, .16, [.15, 0, .2]); leaves(b, 3, L3, .44, 1.05, [LEAF, LEAF2], .04, .3); b.at(.04, .62, 0, 1.2, 1.1, 0, b => b.add(L3, LEAF, 0, 0, 0, .3, .3, .3)); }],
  pea: [b => { b.c('#c89a68', 0, .4, 0, .02, .025, .8); leaves(b, 6, L3, .3, .7, [LEAF2, LEAF], .1); }, b => { for (const x of [-.18, .18]) b.c('#c89a68', x, .5, 0, .02, .025, 1); for (let i = 0; i < 9; i++) b.s(i % 2 ? LEAF : LEAF2, Math.sin(i * 2) * .2, .15 + i * .09, Math.cos(i * 2) * .08, .15, .1, .1); for (let i = 0; i < 5; i++) { b.s('#a9e27c', Math.sin(i * 2.3) * .24, .3 + i * .13, .15, .045, .13, .04, [0, 0, .3]); b.s(i % 2 ? '#ffb7cb' : '#fff', Math.cos(i * 2.6) * .2, .38 + i * .13, .15, .07, .055, .04); } }],
  melon: [b => leaves(b, 6, L3, .4, .9, [LEAF, LEAF3]), b => { b.at(0, .02, 0, 0, 0, 0, ITEM.melon, 1.2); leaves(b, 5, L3, .46, 1.15, [LEAF, LEAF3], .04, .4); }],
  grape: [b => { b.c('#a97955', 0, .35, 0, .03, .04, .7); leaves(b, 6, L3, .32, .8, [LEAF, LEAF2], .3); }, b => { for (const x of [-.32, .32]) b.c('#a97955', x, .5, 0, .03, .035, 1); b.c('#a97955', 0, .98, 0, .025, .025, .74, [0, 0, PI / 2]); for (let i = 0; i < 8; i++) b.s(i % 2 ? LEAF : LEAF2, -.32 + i * .09, 1 + (i % 3) * .05, (i % 2 - .5) * .15, .13, .08, .12); for (const x of [-.24, .02, .26]) b.at(x, .38, .06, 0, 0, 0, ITEM.grape, .8); }],
  cabbage: [b => leaves(b, 7, L3, .34, .6, ['#8fd8c4', '#aee6d6']), b => { b.at(0, -.02, 0, 0, 0, 0, ITEM.cabbage, 1.3); }],
  starfruit: [b => leaves(b, 6, L1, .45, .45, ['#66cdb8', '#8fe0c8']), b => {
    leaves(b, 6, L1, .5, .7, ['#66cdb8', '#8fe0c8']); b.c('#66cdb8', 0, .35, 0, .035, .05, .7); leaves(b, 4, L1, .36, .8, ['#8fe0c8'], .45, .5);
    for (const [x, y, z, r, ry] of [[0, .86, .04, .19, 0], [.27, .48, .16, .13, .4], [-.27, .55, .14, .14, -.4]]) b.add(STAR, '#ffe066', x, y, z, r, r, r * 1.2, -.3, ry, .1);
  }],
};
const dish = (b, c, bowl) => { b.c('#fff', 0, .06, 0, .4, .3, .07); if (bowl) { b.c(bowl, 0, .2, 0, .34, .2, .24); b.c(c, 0, .315, 0, .3, .3, .03); } };
const pie = (b, crust, top, bits) => { b.c('#fff', 0, .05, 0, .44, .34, .06); b.c(crust, 0, .18, 0, .37, .3, .2); b.c(top, 0, .28, 0, .32, .32, .05); for (let i = 0; i < 12; i++) b.s(crust, Math.cos(i * .5236) * .34, .29, Math.sin(i * .5236) * .34, .085, .06, .085); if (bits) for (let i = 0; i < 7; i++) b.s(bits, i ? Math.cos(i * 1.047) * .19 : 0, .32, i ? Math.sin(i * 1.047) * .19 : 0, .07, .05, .07); else for (const k of [-.12, .04, .18]) { b.b(crust, k - .03, .315, 0, .055, .03, .56, .01); b.b(crust, 0, .32, k - .03, .56, .03, .055, .01); } };
Object.assign(ITEM, {
  pea: b => { b.at(0, .3, 0, 0, 0, .6, b => { b.s('#7cc65c', 0, 0, 0, .42, .13, .1); for (let i = 0; i < 4; i++) b.s('#a9e27c', -.21 + i * .14, .02, .07, .075); b.s('#ffb7cb', -.42, .08, .02, .09, .07, .05); }); },
  melon: b => { b.add(pumpkinGeo(12), '#58ab5c', 0, .28, 0, .36, .4, .36); for (let i = 0; i < 8; i++) { const a = i * .785 + .2; b.s('#a5dc7c', Math.cos(a) * .29, .28, Math.sin(a) * .29, .05, .23, .06, [0, -a, 0]); } b.c('#7aa34f', 0, .62, 0, .025, .04, .12, [0, 0, .3]); },
  grape: b => { [[0, 4], [.11, 6], [.22, 6], [.33, 4], [.43, 1]].reverse().forEach(([y, n], r) => { for (let i = 0; i < n; i++) { const a = i / n * 6.283 + r, q = n > 1 ? .055 + n * .017 : 0; b.s((i + r) % 3 ? '#9a6fd0' : '#b58be2', Math.cos(a) * q, .1 + (4 - r) * .1, Math.sin(a) * q, .085); } }); b.c('#a97955', 0, .62, 0, .02, .025, .16); b.at(0, .58, 0, 1.2, 1, 0, b => b.add(L3, LEAF, 0, 0, 0, .3, .3, .3)); },
  cabbage: b => { b.s('#dff5ec', 0, .24, 0, .22, .21, .22); for (let i = 0; i < 9; i++) b.at(0, .04, 0, i * .7, .2 + (i % 3) * .28, 0, b => b.add(L3, ['#8fd8c4', '#aee6d6', '#c8f0e4'][i % 3], 0, 0, 0, .44, .44, .44)); },
  d_soup: b => { dish(b, '#ffb35c', '#8fc9e8'); for (const [x, z, c] of [[.1, .1, '#ff944d'], [-.13, .05, '#fffaf2'], [.02, -.14, '#8fd46a'], [-.05, .17, '#ff944d']]) b.s(c, x, .335, z, .055, .03, .055); },
  d_fish: b => { dish(b); b.at(0, -.1, 0, .3, 0, 0, b => fishModel(b, { c: '#d99a5a', b: '#f3c78c', l: .75 }), .9); b.s('#ffe27a', .24, .13, .2, .08, .03, .08); b.s(LEAF, -.24, .12, .18, .09, .03, .05); },
  d_pie: b => pie(b, '#e8b06a', '#ff9a7a'), d_tart: b => pie(b, '#f0c48e', '#ffd9e2', '#ff5f6d'), d_pumpkin: b => pie(b, '#d99a5a', '#ff9b45', '#fffaf3'),
  d_chowder: b => { dish(b, '#ffeaa8', '#ff9fb2'); for (let i = 0; i < 6; i++) b.s(i % 2 ? '#ffd23f' : '#8fd46a', Math.cos(i * 1.9) * .16, .335, Math.sin(i * 1.9) * .16, .04, .03, .04); },
  d_pasta: b => { dish(b, '#ffe7b0', '#fffaf3'); for (let i = 0; i < 6; i++) b.ring('#ffe09a', Math.cos(i) * .09, .35, Math.sin(i) * .09, .12, .5); b.s('#f4524d', 0, .4, 0, .15, .07, .15); b.s(LEAF, .05, .47, 0, .07, .02, .04); },
  d_cake: b => { b.c('#fff', 0, .05, 0, .42, .32, .06); for (const [y, q] of [[.17, .33], [.36, .25]]) { b.c('#f2c26b', 0, y, 0, q, q, .17); b.c('#fff6df', 0, y + .09, 0, q + .015, q + .015, .05); } for (let i = 0; i < 6; i++) b.s('#ffb93d', Math.cos(i * 1.047) * .28, .29, Math.sin(i * 1.047) * .28, .045); b.at(0, .44, 0, 0, 0, 0, ITEM.strawberry, .3); },
  d_jelly: b => { b.c('#fff', 0, .05, 0, .42, .32, .06); b.add(pumpkinGeo(8), '#ffe98a', 0, .28, 0, .3, .3, .3); b.add(STAR, '#fff6c9', 0, .56, 0, .13, .13, .2); },
  gift: b => { b.b('#ff9fb2', 0, .3, 0, .62, .5, .62, .06); b.b('#fff6ea', 0, .3, 0, .14, .52, .64, .02); b.b('#fff6ea', 0, .3, 0, .64, .52, .14, .02); for (const q of [-1, 1]) b.s('#ffd668', q * .12, .64, 0, .13, .08, .06, [0, 0, q * .5]); b.s('#ffd668', 0, .6, 0, .06); },
});
const SPROUT = b => { b.c(LEAF2, 0, .08, 0, .02, .025, .18); for (const s of [-1, 1]) b.at(0, .15, 0, s * PI / 2, .9, 0, b => b.add(L3, LEAF2, 0, 0, 0, .2, .2, .2)); };

/* ---------- buildings, machines, scenery ---------- */
function roof(b, w, h, d, c1, c2, y, rows = 5) {
  /* two scalloped slopes; w = half width, d = depth */
  const len = Math.hypot(w, h), a = Math.atan2(h, w);
  for (const s of [-1, 1]) b.at(0, y + h, 0, 0, 0, -s * a, b => {
    b.b(c1, s * len / 2, -.05, 0, len + .1, .14, d, .06);
    const n = Math.round(d / .34);
    for (let r = 0; r < rows; r++) for (let i = 0; i < n + r % 2; i++) b.add(GEO.m, (r + i) % 3 ? c1 : c2, s * (.12 + (r + .5) * (len / rows)), .035, -d / 2 + (i + .5 - (r % 2) * .5) * (d / n), len / rows * .72, .05, d / n * .54, 0, 0, -s * .1);
  });
  b.c(c2, 0, y + h + .04, 0, .1, .1, d + .08, [PI / 2, 0, 0]);
}
const flowerPot = (b, x, y, z, w, cs) => { b.b('#c98256', x, y, z, w, .16, .2, .05); for (let i = 0; i < 6; i++) { const q = x - w / 2 + (i + .5) * w / 6; b.lo(LEAF, q, y + .1, z, .08); b.lo(cs[i % cs.length], q, y + .18, z + .04, .06, .05, .06); } };
const MODEL = {
  house: b => {
    b.b('#e9d3b4', 0, .1, 0, 3.7, .24, 3.1, .1); b.b('#fff3dd', 0, 1.1, 0, 3.4, 2, 2.8, .16);
    /* gable */
    for (let i = 0; i < 8; i++) b.b('#fff3dd', 0, 2.05 + i * .17, 0, 3.3 - i * .42, .2, 2.7, .04);
    roof(b, 2.05, 1.55, 3.3, '#ff8f86', '#ffa59a', 1.98, 6);
    b.b('#d9a87c', 1.05, 3.2, -.5, .5, 1.2, .5, .06); b.b('#f7d7b0', 1.05, 3.82, -.5, .6, .16, .6, .06);
    for (const x of [-1.62, 1.62]) b.b('#d8a06c', x, 1.1, 1.36, .16, 2, .16, .05);
    /* door */
    b.b('#8fc9b8', 0, .82, 1.4, .82, 1.3, .12, .05); b.c('#8fc9b8', 0, 1.45, 1.4, .41, .41, .12, [PI / 2, 0, 0]); b.c('#d8a06c', 0, 1.46, 1.37, .5, .5, .1, [PI / 2, 0, 0]); b.b('#d8a06c', 0, .8, 1.37, 1, 1.36, .1, .04);
    b.s('#ffd668', .26, .8, 1.49, .05); b.b('#7cb7a5', 0, .82, 1.45, .04, 1.4, .04, .01);
    for (const x of [-1.1, 1.1]) { b.b('#d8a06c', x, 1.2, 1.4, .72, .76, .1, .05); flowerPot(b, x, .74, 1.52, .78, ['#ff8fab', '#fff', '#ffd668']); }
    b.c('#d8a06c', 0, 2.55, 1.36, .34, .34, .1, [PI / 2, 0, 0]);
    b.b('#cfae8c', 0, .06, 1.95, 1.2, .14, .7, .06);
    b.b('#fffaf0', 0, 1.98, 1.72, 1.5, .1, .8, .04, [.32, 0, 0]);
    for (const x of [-.6, .6]) b.c('#d8a06c', x, 1, 2, .045, .05, 1.85);
  },
  house3: b => {
    MODEL.house(b); b.at(2.35, 0, .1, 0, 0, 0, b => {
      b.c('#dccabb', 0, .12, 0, 1.0, 1.06, .26); b.c('#fff3dd', 0, 1.75, 0, .88, .95, 3.4); b.c('#ffd9c0', 0, 3.35, 0, .98, .92, .16); b.c('#ffd9c0', 0, .5, 0, .96, .98, .14);
      b.k('#ff8f86', 0, 4.15, 0, 1.22, 1.5); for (let i = 0; i < 16; i++) b.lo(i % 2 ? '#ff8f86' : '#ffa59a', Math.cos(i * .3927) * 1.1, 3.5, Math.sin(i * .3927) * 1.1, .24, .1, .24); b.s('#ffd668', 0, 4.95, 0, .11);
      b.c('#d8a06c', 0, 2.45, .86, .33, .33, .12, [PI / 2, 0, 0]); b.b('#d8a06c', 0, 1.25, .9, .66, .8, .1, .05); flowerPot(b, 0, .8, 1.02, .72, ['#ffd668', '#ff8fab', '#c9a4f0']);
    });
  },
  house3Glow: b => { MODEL.houseGlow(b); b.at(2.35, 0, .1, 0, 0, 0, b => { b.c('#fff', 0, 2.45, .9, .25, .25, .1, [PI / 2, 0, 0]); for (const i of [-1, 1]) for (const j of [-1, 1]) b.b('#fff', i * .14, 1.25 + j * .17, .94, .23, .28, .06, .03); }); },
  houseGlow: b => { for (const x of [-1.1, 1.1]) for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b.b('#fff', x + i * .155, 1.2 + j * .165, 1.445, .26, .28, .05, .03); b.c('#fff', 0, 2.55, 1.4, .25, .25, .06, [PI / 2, 0, 0]); },
  stall: b => {
    b.b('#d8a06c', 0, .5, .45, 2.6, .8, .7, .08); b.b('#f0c48e', 0, .93, .5, 2.8, .12, .95, .05);
    for (let i = 0; i < 6; i++) b.b(i % 2 ? '#c98f5c' : '#e3b07a', -1.1 + i * .44, .48, .815, .4, .72, .04, .02);
    for (const x of [-1.25, 1.25]) for (const z of [-.7, .75]) b.c('#c98f5c', x, 1.15, z, .06, .07, 2.3);
    for (let i = 0; i < 8; i++) { const x = -1.31 + i * .375, c = i % 2 ? '#fff6ea' : '#ff8fa3'; b.b(c, x, 2.42, .1, .375, .1, 2.1, .03, [.24, 0, 0]); b.c(c, x, 2.12, 1.12, .187, .187, .07, [PI / 2, 0, 0]); }
    const crate = (x, it, n) => { b.b('#c98f5c', x, 1.08, .5, .72, .2, .6, .04); for (let i = 0; i < n; i++) b.at(x - .2 + (i % 3) * .2, 1.1, .35 + Math.floor(i / 3) * .25, i, .2, .2, ITEM[it], .45); };
    crate(-.85, 'tomato', 6); crate(0, 'turnip', 5); crate(.85, 'carrot', 5);
    b.b('#fff6ea', 0, 2.95, .35, 1.1, .5, .1, .08); b.c('#d8a06c', 0, 2.7, .35, .04, .04, .4); b.c('#ffd257', 0, 2.95, .42, .17, .17, .05, [PI / 2, 0, 0]); b.c('#ffe48e', 0, 2.95, .45, .11, .11, .04, [PI / 2, 0, 0]);
    b.b('#c98f5c', 1.75, .25, .4, .6, .5, .55, .05); for (let i = 0; i < 4; i++) b.s('#ff9b45', 1.6 + (i % 2) * .28, .55, .28 + (i >> 1) * .26, .15, .12, .15);
  },
  jam: b => {
    for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2; b.s(i % 2 ? '#cfc4c9' : '#ddd3d6', Math.cos(a) * .58, .13, Math.sin(a) * .58, .22, .17, .2); }
    for (let i = 0; i < 4; i++) b.c('#a06c44', 0, .16, 0, .06, .06, .9, [0, i * .8, PI / 2]); b.k('#ffb13d', 0, .26, 0, .3, .3);
    b.s('#f08a72', 0, .75, 0, .66, .5, .66); b.c('#f7a68f', 0, 1.08, 0, .56, .6, .14); b.ring('#ffc1ab', 0, 1.15, 0, .55, .3); b.c('#ff5f7d', 0, 1.13, 0, .5, .5, .06);
    for (const [x, z] of [[.15, .1], [-.2, .05], [0, -.2]]) b.s('#ff8fa3', x, 1.16, z, .1, .05, .1);
    for (const s of [-1, 1]) b.ring('#c96a55', s * .68, .85, 0, .13, .7, [0, 0, 0]);
    b.c('#d8a06c', .22, 1.5, -.1, .04, .04, .9, [.15, 0, -.35]);
    b.at(1.05, 0, .3, .3, 0, 0, b => { b.c('#d8a06c', 0, .22, 0, .3, .26, .44); b.at(-.08, .44, 0, 0, 0, 0, ITEM.jam, .55); b.at(.14, .44, .08, 1, 0, 0, ITEM.jam, .45); });
  },
  mill: b => {
    b.c('#dccabb', 0, .15, 0, 1.12, 1.2, .3); b.c('#fff3dd', 0, 1.6, 0, .72, 1.05, 2.8);
    b.c('#ffd9c0', 0, .55, 0, 1.0, 1.06, .16); b.c('#ffd9c0', 0, 2.55, 0, .76, .8, .14);
    b.s('#ff8f86', 0, 3.02, 0, .88, .72, .88); b.ring('#ffb3a8', 0, 3.0, 0, .84, .3); b.s('#ffd668', 0, 3.78, 0, .1);
    b.b('#d8a06c', 0, .75, .96, .62, 1, .16, .08); b.c('#8fc9b8', 0, .7, 1.02, .24, .24, .8, [0, 0, 0]); b.c('#d8a06c', 0, 1.85, .84, .22, .22, .14, [PI / 2 - .12, 0, 0]); b.c('#bfe6f2', 0, 1.85, .88, .16, .16, .12, [PI / 2 - .12, 0, 0]);
    b.at(1.15, .0, .55, .5, 0, 0, ITEM.flour, .95); b.at(1.3, .0, .05, -.3, 0, 0, ITEM.flour, .8);
    b.c('#c98f5c', 0, 2.95, .95, .07, .07, .3, [PI / 2, 0, 0]);
  },
  sails: b => { for (let i = 0; i < 4; i++) b.at(0, 0, 0, 0, 0, i * PI / 2 + .3, b => { b.b('#c98f5c', 0, .95, 0, .08, 1.9, .07, .02); b.b('#fffaf0', .2, 1.1, .01, .36, 1.4, .04, .02); for (let k = 0; k < 4; k++) b.b('#f2c9a0', .2, .55 + k * .37, .035, .38, .035, .03, .01); }); b.s('#ff8f86', 0, 0, .05, .16, .16, .1); },
  hive: b => { b.b('#d8a06c', 0, .42, 0, 1.1, .1, .9, .04); for (const x of [-.4, .4]) for (const z of [-.3, .3]) b.c('#c98f5c', x, .2, z, .045, .05, .42); [[.46, .6], [.48, .78], [.42, .96], [.32, 1.12], [.18, 1.25]].forEach(([r, y], i) => b.s(i % 2 ? '#ffd27a' : '#ffc45c', 0, y, 0, r, .13, r)); b.s('#7a4a35', 0, .66, .44, .1, .09, .05); b.s('#c98650', 0, 1.36, 0, .07); b.at(.7, 0, .4, 0, 0, 0, ITEM.honey, .7); for (let i = 0; i < 6; i++) b.at(-.8 + i * .28, 0, .7 + (i % 2) * .15, 0, 0, 0, b => { b.c(LEAF, 0, .1, 0, .015, .015, .22); b.s(['#ff9fb8', '#c9a4f0', '#fff'][i % 3], 0, .23, 0, .08, .05, .08); b.s('#ffd668', 0, .26, 0, .03); }); },
  coop: b => {
    for (const x of [-.7, .7]) for (const z of [-.5, .5]) b.c('#c98f5c', x, .25, z, .07, .07, .5);
    b.b('#f58d7e', 0, .95, 0, 1.8, 1, 1.4, .08); for (let i = 0; i < 5; i++) b.b('#f58d7e', 0, 1.45 + i * .13, 0, 1.6 - i * .32, .15, 1.36, .03);
    roof(b, 1.12, .8, 1.75, '#fff0d8', '#ffdcb4', 1.36, 4);
    b.b('#fff6ea', 0, .9, .71, .66, .78, .05, .1); b.b('#6b4038', 0, .87, .725, .5, .64, .05, .1); b.b('#d8a06c', 0, .3, 1.15, .5, .06, 1.05, .02, [.55, 0, 0]); for (let i = 0; i < 4; i++) b.b('#c98f5c', 0, .16 + i * .13, 1.42 - i * .2, .5, .05, .05, .01, [.55, 0, 0]);
    b.s('#fff6ea', 0, 1.62, .72, .14, .14, .04); b.s('#ff8fa3', 0, 1.62, .745, .06, .06, .02);
    b.s('#ffe2a0', 1.3, .1, .5, .34, .12, .34); b.at(1.22, .08, .52, 0, 0, 0, ITEM.egg, .45); b.at(1.4, .08, .45, 0, 0, .2, ITEM.egg, .42);
  },
  whale: b => {
    b.c('#ddd3d6', 0, .1, 0, .85, .95, .22); b.c('#a9e0ee', 0, .2, 0, .74, .74, .06);
    b.s('#7cc3e6', 0, .62, .05, .6, .47, .72); b.s('#eaf8ff', 0, .5, .14, .54, .37, .68);
    b.s('#7cc3e6', 0, .82, -.68, .16, .16, .3, [.8, 0, 0]); for (const s of [-1, 1]) { b.s('#7cc3e6', s * .2, 1.06, -.86, .24, .06, .14, [.3, s * .5, s * .35]); b.s('#6ab3d8', s * .62, .45, .2, .22, .06, .14, [0, 0, -s * .5]); b.s('#38262f', s * .36, .66, .6, .05, .065, .04); b.s('#fff', s * .36 + .015, .69, .636, .017); b.s('#ffabb8', s * .42, .53, .6, .07, .04, .04, [0, s * .6, 0]); }
    b.c('#6ab3d8', 0, 1.1, .05, .09, .13, .1);
  },
  flowers: b => { const cs = ['#ff9fb8', '#ffd668', '#c9a4f0', '#fff', '#ff8a7a']; for (let i = 0; i < 26; i++) { const x = rnd(-1.1, 1.1), z = rnd(-.32, .32), h = rnd(.2, .42); b.c(LEAF, x, h / 2, z, .014, .018, h); const c = cs[i % 5]; for (let k = 0; k < 5; k++) b.lo(c, x + Math.cos(k * 1.257) * .06, h, z + Math.sin(k * 1.257) * .06, .048, .03, .048); b.lo(c === '#ffd668' ? '#fff' : '#ffd668', x, h + .02, z, .032); } for (let i = 0; i < 11; i++) b.s(i % 2 ? '#ddd3d6' : '#cfc4c9', -1.25 + i * .25, .06, .46, .14, .1, .1); for (let i = 0; i < 8; i++) b.lo(i % 2 ? LEAF : LEAF2, -1 + i * .29, .07, -.1, .2, .13, .2); },
  lantern: b => { b.c('#a97955', 0, .75, 0, .05, .07, 1.5); b.b('#a97955', .17, 1.48, 0, .42, .06, .06, .02); b.k('#a97955', .32, 1.38, 0, .16, .13); b.c('#a97955', .32, 1.04, 0, .1, .1, .04); b.s('#ddd3d6', 0, .05, 0, .16, .09, .16); },
  picnic: b => { for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) b.b((i + j) % 2 ? '#fff6ea' : '#ff9fae', -1 + i * .4, .03, -.8 + j * .4, .4, .05, .4, .015); b.b('#d8a06c', .55, .24, -.35, .62, .36, .42, .1); b.ring('#c98f5c', .55, .4, -.35, .25, .4, [0, 0, 0]); b.s('#fff', .55, .4, -.35, .28, .06, .19); b.at(-.45, .06, .15, 0, 0, 0, ITEM.jam, .55); b.c('#fff', -.05, .08, .3, .24, .2, .05); b.at(-.05, .1, .3, 0, 0, 0, ITEM.strawberry, .32); b.at(-.15, .1, .22, 1, 0, .4, ITEM.strawberry, .28); b.c('#a9dceb', -.65, .15, -.4, .1, .08, .2); b.c('#a9dceb', -.35, .15, -.5, .1, .08, .2); },
  scarecrow: b => { b.c('#a97955', 0, .6, 0, .05, .05, 1.2); b.c('#a97955', 0, 1.02, 0, .04, .04, 1.3, [0, 0, PI / 2]); b.s('#8fb4e3', 0, .92, 0, .26, .3, .2); for (const s of [-1, 1]) { b.c('#8fb4e3', s * .32, 1.02, 0, .11, .12, .42, [0, 0, PI / 2]); for (let i = 0; i < 4; i++) b.s('#ffe08a', s * .6, 1.02 + (i - 1.5) * .04, 0, .1, .02, .03, [0, 0, (i - 1.5) * .25 * s]); b.s('#38262f', s * .1, 1.48, .235, .03, .04, .02); b.s('#ff9d9d', s * .17, 1.4, .205, .045, .03, .02); } b.b('#ffd668', .06, .9, .19, .14, .14, .03, .02, [0, 0, .2]); b.s('#ffe9c4', 0, 1.44, 0, .27, .26, .25); b.k('#ff944d', 0, 1.42, .3, .035, .14, [PI / 2, 0, 0]); b.at(0, 1.42, .06, 0, .2, 0, b => hat(b, '#ff8fa3')); b.s('#fff', .5, 1.17, 0, .1, .08, .14); b.k('#ffb13d', .5, 1.19, .16, .025, .06, [PI / 2, 0, 0]); },
  pole: b => { b.c('#a97955', 0, 1.35, 0, .05, .07, 2.7); b.s('#ffd668', 0, 2.72, 0, .09); },
  tree: b => { b.c('#b27b57', 0, .55, 0, .15, .24, 1.2); b.n('#66b85c', 0, 1.65, 0, .95, .82, .92); b.n('#7cc968', .48, 1.95, .28, .58, .5, .56); b.n('#7cc968', -.5, 1.88, .2, .55, .5, .55); b.n('#93d877', .02, 2.35, .06, .62, .5, .6); b.n('#5aab57', -.05, 1.3, .35, .62, .42, .5); },
  apple: b => { MODEL.tree(b); for (const [x, y, z] of [[.5, 1.55, .72], [-.42, 1.6, .75], [.05, 1.95, .78], [.85, 1.9, .4], [-.85, 1.75, .35], [.15, 1.2, .82]]) { b.s('#ff6b62', x, y, z, .115); } },
  pine: b => { b.c('#a97055', 0, .35, 0, .13, .18, .7); [[.95, .95, '#4f9f72'], [.76, 1.45, '#5bae7a'], [.55, 1.95, '#6cbd84'], [.3, 2.4, '#82cd92']].forEach(([r, y, c]) => { b.k(c, 0, y, 0, r, .95); b.n(c, 0, y - .43, 0, r * .98, .14, r * .98); }); },
  cherry: b => { b.c('#9a6a5c', 0, .6, 0, .16, .26, 1.3); b.c('#9a6a5c', .32, 1.3, 0, .08, .11, .8, [0, 0, -.7]); b.n('#ffb7cb', 0, 1.95, 0, 1.15, .85, 1.05); b.n('#ffc9d8', .7, 2.1, .3, .7, .55, .65); b.n('#ffc9d8', -.7, 2.05, .25, .68, .55, .65); b.n('#ffdce6', 0, 2.6, .05, .78, .55, .72); b.n('#ffa6bf', 0, 1.55, .4, .75, .42, .55); for (let i = 0; i < 30; i++) { const a = rnd(6.28), h = rnd(-.2, 1); b.t('#fff0f4', Math.cos(a) * 1.1 * Math.sqrt(1 - h * h * .8), 2 + h * .8, Math.sin(a) * 1.05 * Math.sqrt(1 - h * h * .8), .07); } },
  bush: b => { b.n('#6abb5e', 0, .25, 0, .48, .34, .42); b.n('#83cd6e', .3, .32, .12, .32, .27, .3); b.n('#83cd6e', -.28, .28, .14, .3, .25, .3); for (const [x, y, z] of [[.1, .5, .28], [-.3, .42, .38], [.4, .48, .3], [.05, .3, .44]]) b.lo('#ffdbe5', x, y, z, .06); },
  rock: b => { b.n('#cfc4c9', 0, .16, 0, .42, .28, .34); b.n('#ddd3d6', .28, .1, .14, .22, .17, .2); b.n('#9fd08a', -.05, .38, 0, .24, .07, .2); },
  tuft: b => { for (let i = 0; i < 4; i++) b.at(0, 0, 0, i * 1.6, .25, 0, b => b.add(BLADE, i % 2 ? '#8ed676' : '#7bc96b', 0, 0, 0, .28, .28, .28)); },
  daisy: b => { b.b(LEAF, 0, .09, 0, .024, .18, .024, .001); for (let k = 0; k < 6; k++) b.t('#fff', Math.cos(k * 1.047) * .06, .19, Math.sin(k * 1.047) * .06, .045, .022, .045); b.t('#ffd257', 0, .205, 0, .035); },
  mushroom: b => { b.c('#fff3e2', 0, .1, 0, .06, .08, .2); b.n('#ff7f7a', 0, .2, 0, .17, .12, .17); for (const a of [0, 2, 4]) b.lo('#fff', Math.cos(a) * .1, .28, Math.sin(a) * .1, .03, .02, .03); },
  fence: b => { for (const x of [-.6, .6]) { b.b('#fff3e0', x, .28, 0, .13, .58, .1, .04); b.s('#fff3e0', x, .57, 0, .07, .06, .055); } for (const y of [.2, .4]) b.b('#ffe9cf', 0, y, 0, 1.4, .09, .06, .03); },
  soil: b => { b.b('#a8745a', 0, .03, 0, 1.2, .2, 1.2, .09); for (let i = 0; i < 4; i++) b.s('#b9846a', 0, .1, -.4 + i * .267, .52, .06, .1); },
  drop: b => { b.s('#74c7f2', 0, 0, 0, .1); b.k('#74c7f2', 0, .12, 0, .083, .17); b.s('#e6f8ff', -.035, .02, .075, .025, .035, .02); },
  chicken: b => { b.s('#fffaf0', 0, .26, 0, .2, .19, .25); b.s('#fffaf0', 0, .45, .15, .125, .14, .125); b.s('#fffaf0', 0, .36, -.24, .08, .12, .1, [-.6, 0, 0]); b.s('#ff6b62', 0, .6, .15, .03, .055, .07); b.k('#ffb13d', 0, .44, .29, .035, .08, [PI / 2, 0, 0]); b.s('#ff6b62', 0, .37, .265, .025, .035, .02); for (const s of [-1, 1]) { b.s('#38262f', s * .07, .48, .25, .02, .025, .015); b.s('#ffeeda', s * .185, .27, -.02, .045, .11, .15); b.c('#ffb13d', s * .08, .06, 0, .015, .015, .13); b.s('#ffb13d', s * .08, .015, .03, .04, .012, .06); } },
  bee: b => { b.s('#ffcf45', 0, 0, 0, .08, .075, .11); b.s('#5a3b32', 0, 0, -.02, .083, .078, .022); b.s('#5a3b32', 0, 0, -.075, .06, .055, .02); for (const s of [-1, 1]) b.s('#f2fbff', s * .07, .09, -.01, .07, .015, .045, [0, 0, s * .5]); },
  bot: b => { b.s('#8fd6c4', 0, .42, 0, .34, .33, .32); b.c('#fff6ea', 0, .22, 0, .3, .27, .12); b.b('#fff6ea', 0, .5, .24, .44, .28, .16, .08); b.b('#4d5a78', 0, .5, .3, .36, .2, .08, .06); for (const s of [-1, 1]) { b.s('#a8fff0', s * .085, .51, .34, .035, .045, .015); b.c('#6f7a96', s * .24, .12, 0, .13, .13, .1, [0, 0, PI / 2]); b.s('#ffd668', s * .3, .12, 0, .05, .06, .06); b.s('#fff6ea', s * .36, .36, .06, .07, .13, .07, [0, 0, s * .35]); } b.c(LEAF, 0, .8, 0, .018, .02, .16); for (const s of [-1, 1]) b.at(0, .86, 0, s * PI / 2, .8, 0, b => b.add(L3, LEAF2, 0, 0, 0, .22, .22, .22)); },
  butterfly: b => { for (const s of [-1, 1]) { b.s('#fff', s * .08, 0, .03, .08, .008, .07); b.s('#fff', s * .06, 0, -.06, .055, .008, .05); } b.s('#6b4a55', 0, 0, 0, .012, .012, .08); },
  cloud: b => { b.s('#fff', 0, 0, 0, 1.5, .8, .9); b.s('#fff', 1.2, -.1, .1, 1, .6, .7); b.s('#fff', -1.2, -.12, .1, 1.05, .58, .7); b.s('#fff', .4, .55, 0, .9, .6, .7); },
bridge: b => { for (let i = 0; i < 13; i++) { const u = i / 12 * 2 - 1, y = .12 + .5 * Math.cos(u * 1.35); b.b(i % 2 ? '#d8a06c' : '#c98f5c', u * 2.15, y, 0, .37, .1, 1.7, .03, [0, 0, -u * .3]); for (const s of [-1, 1]) b.c('#fff3e0', u * 2.15, y + .5, s * .82, .055, .055, .4, [0, 0, PI / 2 - u * .3]); } for (const s of [-1, 1]) for (const u of [-1, -.5, 0, .5, 1]) { b.c('#fff3e0', u * 2.15, .4 + .5 * Math.cos(u * 1.35), s * .82, .06, .07, .6); b.s('#ffd668', u * 2.15, .72 + .5 * Math.cos(u * 1.35), s * .82, .085); } },
  pier: b => { for (let i = 0; i < 17; i++) b.b(i % 2 ? '#d8a06c' : '#c98f5c', 0, .12, -3.4 + i * .425, 1.6, .1, .38, .03); for (const s of [-1, 1]) for (const z of [-1, 1.2, 3.3]) { b.c('#a97955', s * .78, -.1, z, .1, .11, 1.3); b.s('#fff3e0', s * .78, .57, z, .11, .07, .11); } b.ring('#ff8fa3', .78, .3, 2.3, .22, .9, [0, PI / 2, 0]); b.b('#c98f5c', -.45, .35, 3, .45, .4, .45, .05); },
  palm: b => { for (let i = 0; i < 7; i++) b.c(i % 2 ? '#c9966a' : '#b98256', .06 * i * i * .28, .18 + i * .36, 0, .12, .15, .4, [0, 0, -i * .045]); b.at(.62, 2.62, 0, 0, 0, 0, b => { for (let i = 0; i < 8; i++) b.at(0, 0, 0, i / 8 * PI * 2, .75, 0, b => b.add(leafGeo(1.45, .27, .75, .12, 14, 12), i % 2 ? '#6cc06a' : '#8ad672', 0, 0, 0)); for (let i = 0; i < 3; i++) b.s('#8a5a3f', Math.cos(i * 2.1) * .15, -.1, Math.sin(i * 2.1) * .15, .13); }); },
  bench: b => { for (let i = 0; i < 3; i++) { b.b('#f2b98a', 0, .4, -.16 + i * .17, 1.7, .07, .15, .03); b.b('#f2b98a', 0, .62 + i * .16, -.3 - i * .03, 1.7, .13, .06, .03); } for (const s of [-1, 1]) { b.b('#fff3e0', s * .72, .2, .1, .1, .42, .1, .04); b.b('#fff3e0', s * .72, .5, -.28, .1, 1, .1, .04); b.b('#fff3e0', s * .8, .62, 0, .09, .08, .55, .03); } b.s('#ff9fb8', -.45, .55, -.1, .22, .2, .1, [-.25, 0, .1]); },
  hedge: b => { b.b('#5fb35a', 0, .36, 0, 1.3, .7, .5, .18); for (let i = 0; i < 9; i++) b.s(i % 2 ? '#6fc164' : '#83cd6e', -.55 + i * .14, .55 + (i % 3) * .06, (i % 2 ? .1 : -.1), .17, .16, .2); for (let i = 0; i < 6; i++) b.lo('#ffdbe5', -.5 + i * .2, .4 + (i % 3) * .16, .26, .05); },
  arch: b => { for (const s of [-1, 1]) for (const z of [-.25, .25]) b.c('#fff3e0', s * .8, .8, z, .05, .05, 1.6); for (let i = 0; i <= 10; i++) { const a = i / 10 * PI; b.b('#fff3e0', Math.cos(a) * .8, 1.6 + Math.sin(a) * .7, 0, .07, .07, .62, .03); } for (let i = 0; i < 34; i++) { const u = i / 33, k = u < .3 ? [-.8, u / .3 * 1.6] : u > .7 ? [.8, (1 - u) / .3 * 1.6] : [-Math.cos((u - .3) / .4 * PI) * .8, 1.6 + Math.sin((u - .3) / .4 * PI) * .7]; const z = (i % 3 - 1) * .24; b.s(i % 2 ? '#6fc05a' : '#8fd46a', k[0], k[1], z, .17, .15, .15); if (i % 2) b.s(['#ff8fab', '#fff', '#ffb7cb'][i % 3], k[0] * 1.04, k[1] + .06, z + .13, .085, .085, .06); } },
  fountain: b => { b.c('#e8dfdf', 0, .16, 0, 1.18, 1.25, .32); b.ring('#fff6ea', 0, .33, 0, 1.12, .5); b.c('#8fdcea', 0, .3, 0, 1.06, 1.06, .08); b.c('#e8dfdf', 0, .6, 0, .16, .24, .7); b.s('#fff6ea', 0, .92, 0, .62, .14, .62); b.c('#8fdcea', 0, 1.02, 0, .5, .5, .05); b.c('#e8dfdf', 0, 1.2, 0, .09, .13, .4); b.s('#ffd668', 0, 1.46, 0, .15); },
  beach: b => { b.c('#fff3e0', .65, 1, -.35, .045, .045, 2); for (let i = 0; i < 10; i++) b.at(.65, 1.98, -.35, i / 10 * PI * 2, 1.93, 0, b => b.add(leafGeo(1.2, .36, .15, .1), i % 2 ? '#fff6ea' : '#ff8fa3')); b.s('#ffd668', .65, 2.04, -.35, .09); b.b('#7fd0e0', -.3, .28, .25, .65, .08, 1.1, .03, [-.08, 0, 0]); b.b('#fff6ea', -.3, .29, .25, .22, .09, 1.1, .03, [-.08, 0, 0]); b.b('#7fd0e0', -.3, .52, -.45, .65, .08, .65, .03, [-.8, 0, 0]); for (const s of [-1, 1]) for (const z of [-.2, .65]) b.c('#d8a06c', -.3 + s * .28, .13, z, .035, .035, .28); b.s('#ff7e93', .75, .2, .55, .21); b.s('#fff6ea', .75, .2, .55, .1, .215, .215); },
  campfire: b => { for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2; b.s(i % 2 ? '#cfc4c9' : '#ddd3d6', Math.cos(a) * .42, .08, Math.sin(a) * .42, .14, .12, .13); } for (let i = 0; i < 4; i++) b.c('#a06c44', 0, .14, 0, .055, .06, .7, [0, i * .8, PI / 2]); b.c('#b27b57', 0, .17, 1, .17, .17, 1.2, [0, 0, PI / 2]); b.c('#f0c48e', .61, .17, 1, .14, .14, .02, [0, 0, PI / 2]); b.c('#f0c48e', -.61, .17, 1, .14, .14, .02, [0, 0, PI / 2]); },
  flame: b => { b.s('#ffb13d', 0, .25, 0, .2, .24, .2); b.k('#ffb13d', 0, .5, 0, .16, .4); b.s('#ffe48e', 0, .2, .06, .12, .16, .14); },
  toadstool: b => { b.c('#fff3e2', 0, .28, 0, .17, .24, .56); b.s('#ff7f7a', 0, .55, 0, .62, .22, .62); for (const [x, z] of [[.3, .25], [-.32, .2], [.05, -.35], [0, .45], [-.05, .02]]) b.s('#fff', x, .7 - Math.hypot(x, z) * .22, z, .1, .04, .1); for (const s of [-1, 1]) { b.c('#fff3e2', s * .95, .14, .1, .1, .13, .28); b.s(s > 0 ? '#ffd668' : '#9ad7e8', s * .95, .3, .1, .27, .13, .27); } b.c('#fff', .12, .8, 0, .1, .08, .1); },
  hammock: b => { for (const s of [-1, 1]) { b.c('#b27b57', s * 1.35, .7, 0, .07, .1, 1.5, [0, 0, -s * .15]); b.s('#ffd668', s * 1.46, 1.45, 0, .09); } for (let i = 0; i < 11; i++) { const u = i / 10 * 2 - 1; b.b(i % 2 ? '#fff6ea' : '#8fd6c4', u * 1.02, .45 + u * u * .45, 0, .22, .06, .78 * (1 - Math.abs(u) ** 5 * .6), .02, [0, 0, u * .75]); } for (const s of [-1, 1]) b.c('#d8b48c', s * 1.24, 1.12, 0, .02, .02, .48, [0, 0, -s * .8]); b.s('#ff9fb8', -.62, .72, 0, .17, .12, .28, [0, 0, -.5]); },
  lighthouse: b => { for (let i = 0; i < 11; i++) { const a = i / 11 * PI * 2; b.s(i % 2 ? '#cfc4c9' : '#ddd3d6', Math.cos(a) * 1.05, .14, Math.sin(a) * 1.05, .3, .22, .3); } for (let i = 0; i < 5; i++) b.c(i % 2 ? '#ff8f86' : '#fff6ea', 0, .5 + i * .8, 0, .92 - (i + 1) * .085, .92 - i * .085, .82); b.c('#e8dfdf', 0, 4.2, 0, .72, .62, .14); for (let i = 0; i < 8; i++) b.c('#fff', Math.cos(i * .785) * .64, 4.4, Math.sin(i * .785) * .64, .025, .025, .34); b.ring('#fff', 0, 4.58, 0, .64, .2); for (let i = 0; i < 4; i++) b.c('#a97955', Math.cos(i * 1.57 + .78) * .36, 4.62, Math.sin(i * 1.57 + .78) * .36, .03, .03, .74); b.k('#ff8f86', 0, 5.25, 0, .56, .56); b.s('#ffd668', 0, 5.55, 0, .09); b.b('#8fc9b8', 0, .6, .84, .48, .9, .12, .08); b.c('#d8a06c', 0, 2.3, .7, .16, .16, .1, [PI / 2 - .1, 0, 0]); },
  lamp: b => { b.c('#fff', 0, 4.6, 0, .27, .27, .5); },
  cart: b => { b.b('#8fc9b8', 0, .55, 0, 1.5, .4, .8, .08); for (const s of [-1, 1]) { b.ring('#fff3e0', s * .45, .32, .46, .28, .7, [0, 0, 0]); b.s('#ffd668', s * .45, .32, .48, .07); b.b('#fff3e0', s * .45, .32, .46, .5, .05, .05, .02); b.c('#d8a06c', .98, .72, s * .3, .035, .035, .6, [0, 0, 1.3]); } const cs = ['#ff8fab', '#ffd668', '#fff', '#c9a4f0', '#ff9b7a']; for (let i = 0; i < 18; i++) { const x = -.62 + (i % 6) * .25, z = -.24 + Math.floor(i / 6) * .24; b.lo(i % 2 ? '#6fc05a' : '#8fd46a', x, .8, z, .15); b.lo(cs[i % 5], x, .95 + (i % 3) * .04, z, .1, .075, .1); } },
  mailbox: b => { b.c('#fff3e0', 0, .4, 0, .06, .07, .8); b.b('#7fa8dc', 0, .92, 0, .36, .3, .56, .1); b.c('#7fa8dc', 0, 1.02, 0, .18, .18, .55, [PI / 2, 0, 0]); b.b('#ff7e93', .22, 1.05, -.05, .04, .28, .06, .01); b.b('#ff7e93', .22, 1.16, .04, .04, .1, .16, .01); b.s('#ffd668', 0, .98, .29, .035); for (let i = 0; i < 4; i++) b.lo(i % 2 ? '#ff9fb8' : '#fff', -.15 + i * .1, .1, .1, .06); },
  /* furniture */
  bed: b => { b.b('#d8a06c', 0, .25, 0, 1.3, .24, 2.1, .06); b.b('#d8a06c', 0, .62, -1.0, 1.4, 1.0, .14, .07); b.b('#d8a06c', 0, .4, 1.02, 1.4, .5, .12, .06); b.b('#fffaf3', 0, .44, 0, 1.2, .22, 1.9, .1); b.b('#ff9fb2', 0, .52, .32, 1.28, .2, 1.26, .09); b.b('#fff6ea', 0, .6, -.3, 1.3, .1, .26, .05); b.s('#fff', 0, .63, -.66, .42, .13, .24); for (const [x, z] of [[-.35, .1], [.3, .3], [-.1, .6], [.4, .75], [-.42, .8]]) b.s('#ffd0d9', x, .61, z, .09, .03, .09); b.s('#ff8fa6', 0, 1.0, -.92, .13, .12, .04); },
  sofa: b => { b.b('#7cc6b2', 0, .3, .05, 2.0, .36, .85, .12); b.b('#7cc6b2', 0, .66, -.33, 2.0, .75, .26, .13); for (const s of [-1, 1]) { b.b('#6bb5a1', s * .95, .45, .05, .26, .5, .88, .13); b.b('#8fd6c4', s * .43, .5, .1, .82, .2, .7, .09); for (const z of [-.25, .35]) b.c('#c98256', s * .85, .06, z, .05, .04, .14); } b.b('#ffd668', -.6, .75, -.08, .42, .4, .16, .08, [-.25, .2, .15]); b.b('#ff9fb2', .62, .75, -.08, .42, .4, .16, .08, [-.25, -.2, -.1]); },
  chair: b => { b.b('#e3b07a', 0, .42, 0, .56, .1, .54, .05); b.b('#ff9fb2', 0, .49, .01, .46, .08, .44, .04); for (const s of [-1, 1]) { for (const z of [-.2, .2]) b.c('#d8a06c', s * .22, .2, z, .035, .03, .42); b.c('#d8a06c', s * .23, .72, -.23, .035, .035, .62); } b.b('#e3b07a', 0, .9, -.24, .52, .26, .07, .05); b.s('#ff8fa6', 0, .9, -.2, .06, .06, .02); },
  table: b => { b.c('#e3b07a', 0, .62, 0, .72, .7, .1); b.c('#fffaf3', 0, .68, 0, .5, .5, .03); b.c('#d8a06c', 0, .32, 0, .09, .13, .56); b.c('#d8a06c', 0, .05, 0, .36, .4, .08); b.c('#9ad7e8', .1, .8, -.08, .11, .08, .24); for (let i = 0; i < 5; i++) { b.c(LEAF, .1 + Math.cos(i * 1.3) * .06, 1.0, -.08 + Math.sin(i * 1.3) * .06, .012, .012, .24); b.lo(['#ff9fb8', '#ffd668', '#fff'][i % 3], .1 + Math.cos(i * 1.3) * .1, 1.13, -.08 + Math.sin(i * 1.3) * .1, .07); } b.c('#fff', -.28, .74, .2, .08, .06, .11); },
  rug: b => { b.c('#ffb7c5', 0, .015, 0, 1.28, 1.28, .03); b.c('#fff3ea', 0, .022, 0, 1.08, 1.08, .03); b.c('#ffd0d9', 0, .029, 0, .9, .9, .03); for (let i = 0; i < 6; i++) b.s('#fffaf3', Math.cos(i * 1.047) * .26, .045, Math.sin(i * 1.047) * .26, .2, .012, .12, [0, -i * 1.047, 0]); b.s('#ffd668', 0, .05, 0, .15, .015, .15); },
  shelf: b => { b.b('#d8a06c', 0, .95, -.05, 1.25, 1.9, .42, .06); b.b('#b98256', 0, .95, .1, 1.09, 1.74, .2, .03); const cs = ['#ff8fa3', '#7fa8dc', '#ffd668', '#7ccfb0', '#c9a4f0', '#fff6ea']; for (let y = 0; y < 3; y++) { b.b('#e3b07a', 0, .1 + y * .58, .08, 1.12, .06, .34, .02); for (let i = 0; i < 6; i++) if ((i + y * 2) % 7 < 5) { const h = .32 + ((i * 3 + y) % 4) * .035; b.b(cs[(i + y) % 6], -.44 + i * .165, .14 + y * .58 + h / 2, .1, .13, h, .24, .02); } else b.s(cs[(i + 2) % 6], -.44 + i * .165, .22 + y * .58, .12, .09); } b.at(-.3, 1.9, 0, 0, 0, 0, ITEM.pumpkin, .5); },
  lampf: b => { b.c('#d8a06c', 0, .03, 0, .24, .26, .07); b.c('#d8a06c', 0, .75, 0, .03, .035, 1.45); b.c('#ffe9b8', 0, 1.5, 0, .19, .33, .42); b.ring('#f0c48e', 0, 1.3, 0, .32, .14); b.s('#ffd668', 0, 1.74, 0, .05); },
  plantpot: b => { b.c('#fff3e0', 0, .22, 0, .27, .2, .42); b.ring('#f2a48f', 0, .36, 0, .255, .25); b.c('#8a5f4a', 0, .42, 0, .23, .23, .04); leaves(b, 8, L3, .7, .55, [LEAF, LEAF3], .4); leaves(b, 5, L3, .62, .22, [LEAF2], .42, .4); },
  fireplace: b => { b.b('#e8d5cb', 0, .7, -.1, 1.7, 1.4, .5, .08); b.b('#fff3e0', 0, 1.45, -.05, 1.95, .14, .68, .05); b.b('#5b4048', 0, .5, .12, 1.0, .85, .2, .14); b.b('#cfc4c9', 0, .05, .3, 1.7, .1, .5, .04); for (let i = 0; i < 10; i++) { const a = i / 9 * PI; b.b(i % 2 ? '#f2a48f' : '#f7b8a2', Math.cos(a) * .6, .55 + Math.sin(a) * .5, .19, .2, .16, .12, .04, [0, 0, a]); } for (const s of [-1, 1]) b.c('#a06c44', 0, .16, .24, .07, .07, .62, [0, s * .2, PI / 2]); b.at(-.6, 1.52, -.05, 0, 0, 0, ITEM.honey, .55); b.at(.55, 1.52, 0, .3, 0, 0, ITEM.egg, .6); b.c('#ffd668', 0, 1.74, -.1, .18, .18, .08, [PI / 2, 0, 0]); b.c('#fff', 0, 1.74, -.05, .14, .14, .06, [PI / 2, 0, 0]); },
  stove: b => { b.b('#fff3e0', 0, .45, 0, 1.7, .9, .72, .07); b.b('#d8a06c', 0, .92, .01, 1.8, .09, .8, .03); b.b('#ff8f86', -.42, .45, .36, .66, .62, .06, .05); b.b('#6b4048', -.42, .42, .4, .44, .3, .04, .05); b.b('#8fc9b8', .42, .45, .36, .66, .7, .05, .05); b.s('#ffd668', .18, .48, .4, .04); b.c('#7fa8dc', -.42, 1.1, 0, .23, .2, .26); b.c('#9bbfe8', -.42, 1.25, 0, .24, .24, .05); b.s('#ffd668', -.42, 1.31, 0, .05); b.c('#fff', .4, 1.0, .05, .22, .16, .08); b.at(.36, 1.02, .05, 0, 0, 0, ITEM.tomato, .4); b.at(.5, 1.02, .0, 0, 0, .3, ITEM.carrot, .4); },
  wardrobe: b => { b.b('#e9b98c', 0, 1, 0, 1.25, 1.9, .62, .09); b.b('#d8a06c', 0, 1.97, 0, 1.36, .14, .72, .06); for (const s of [-1, 1]) { b.b('#f6d3ad', s * .3, 1.02, .31, .54, 1.62, .06, .05); b.s('#ffd668', s * .08, 1, .36, .04); b.s('#ff9fb2', s * .3, 1.35, .34, .11, .1, .02); for (const z of [-.2, .2]) b.s('#c98f5c', s * .5, .06, z, .08); } },
  radio: b => { b.b('#d8a06c', 0, .3, 0, .62, .07, .5, .03); for (const s of [-1, 1]) for (const z of [-.18, .18]) b.c('#c98f5c', s * .24, .14, z, .03, .03, .3); b.b('#ff9b7a', 0, .55, 0, .58, .4, .28, .1); b.c('#fff3e0', -.12, .55, .14, .13, .13, .05, [PI / 2, 0, 0]); b.c('#c98256', -.12, .55, .16, .08, .08, .04, [PI / 2, 0, 0]); for (const y of [.62, .5]) b.s('#ffd668', .16, y, .15, .045); b.c('#a97955', .2, .9, -.05, .012, .012, .4, [0, 0, -.35]); },
  teddy: b => { b.s('#d9a06e', 0, .25, 0, .23, .24, .2); b.s('#d9a06e', 0, .58, .02, .22, .2, .2); for (const s of [-1, 1]) { b.s('#d9a06e', s * .17, .74, 0, .08, .08, .05); b.s('#f2d5ae', s * .13, .08, .2, .09, .1, .13); b.s('#d9a06e', s * .22, .32, .08, .08, .13, .08, [0, 0, s * .5]); b.s('#38262f', s * .08, .61, .2, .022, .028, .015); } b.s('#f2d5ae', 0, .52, .19, .1, .075, .06); b.s('#4a2f33', 0, .55, .245, .025, .02, .015); b.s('#ff7e93', 0, .42, .17, .1, .05, .04); },
  tulip: b => { b.b(LEAF, 0, .14, 0, .028, .28, .028, .001); b.at(0, 0, 0, .5, .4, 0, b => b.add(BLADE, LEAF2, 0, 0, 0, .24, .24, .24)); for (let i = 0; i < 4; i++) b.t('#ff9fb8', Math.cos(i * 1.57) * .03, .32, Math.sin(i * 1.57) * .03, .042, .07, .042); },
  sign: b => { b.b('#c98f5c', 0, .5, 0, .13, 1, .1, .03); b.b('#e3b07a', 0, .95, .06, 1.05, .6, .1, .05); b.b('#fff6ea', 0, .95, .11, .86, .42, .04, .03); b.b('#c98f5c', 0, .95, .13, .5, .1, .03, .01); b.b('#ff8fa3', -.18, 1.02, .14, .1, .16, .03, .01); b.b('#ff8fa3', .18, 1.02, .14, .1, .16, .03, .01); },
  lilies: b => { for (const [x, z, q] of [[-2.4, 1, .42], [-1.7, 1.7, .3], [2.2, -1.4, .4], [1.4, -2.3, .28], [2.7, .9, .34], [-2, -1.9, .36]]) { b.c('#7cc968', x, -.2, z, q, q, .03); b.s('#93d877', x + .04, -.18, z, q * .7, .02, q * .7); } for (const [x, z] of [[-2.4, 1], [2.2, -1.4], [-2, -1.9]]) { for (let i = 0; i < 7; i++) b.s(i % 2 ? '#ffc0d2' : '#ffdbe5', x + Math.cos(i * .9) * .11, -.1, z + Math.sin(i * .9) * .11, .08, .11, .08); b.s('#ffd668', x, -.06, z, .05); } },
  kitten: b => { b.s('#fffaf3', 0, .24, -.04, .15, .14, .22); b.s('#8f8aa0', 0, .29, -.08, .13, .11, .17); b.s('#fffaf3', 0, .42, .16, .165, .145, .14); for (const s of [-1, 1]) { b.k('#8f8aa0', s * .1, .57, .14, .055, .12, [0, 0, -s * .25]); b.s('#38262f', s * .06, .43, .285, .022, .03, .015); b.s('#ffb3b8', s * .1, .385, .265, .03, .018, .015); for (const z of [-.16, .1]) b.s('#fffaf3', s * .08, .07, z, .045, .08, .055); } b.s('#8f8aa0', 0, .53, .15, .09, .05, .1); b.s('#ff8fa6', 0, .395, .3, .015, .012, .01); b.ring('#5aaed6', 0, .33, .1, .1, .7, [1.2, 0, 0]); },
  puppy: b => { b.s('#e9b878', 0, .26, -.04, .17, .15, .24); b.s('#fff3e0', 0, .22, .02, .14, .12, .18); b.s('#e9b878', 0, .45, .17, .175, .155, .15); b.s('#fff3e0', 0, .4, .29, .085, .065, .07); b.s('#4a2f33', 0, .43, .35, .028, .022, .02); for (const s of [-1, 1]) { b.s('#b98256', s * .165, .44, .14, .05, .12, .075, [0, 0, s * .25]); b.s('#38262f', s * .065, .48, .305, .022, .03, .015); for (const z of [-.18, .1]) b.s('#e9b878', s * .09, .08, z, .05, .09, .06); } b.ring('#ff7e93', 0, .34, .1, .11, .7, [1.2, 0, 0]); },
  duckling: b => { b.s('#ffe48a', 0, .2, -.02, .15, .14, .19); b.s('#ffe48a', 0, .4, .11, .13, .125, .12); b.s('#ff9a3d', 0, .375, .24, .055, .018, .05); for (const s of [-1, 1]) { b.s('#38262f', s * .055, .42, .215, .02, .026, .014); b.s('#ffd45e', s * .14, .22, -.03, .035, .08, .12); b.s('#ff9a3d', s * .06, .03, .03, .04, .02, .06); } b.s('#ffe48a', 0, .27, -.2, .05, .05, .07); b.s('#ffe48a', 0, .54, .08, .02, .05, .02); },
  pet_tail: b => { b.s('#fff', 0, .1, 0, .035, .12, .035); },
  shell0: b => { for (let i = 0; i < 7; i++) { const a = (i - 3) * .27; b.s(i % 2 ? '#ffb7a8' : '#ffd0c2', Math.sin(a) * .15, .07, -Math.cos(a) * .15, .055, .06, .17, [0, -a, 0]); } b.s('#ff9f90', 0, .06, .03, .09, .05, .06); },
  shell1: b => { for (let i = 0; i < 5; i++) b.at(0, .06, 0, i * PI * .4, 0, 0, b => b.s(i % 2 ? '#ffc46b' : '#ffd08a', 0, 0, .15, .075, .055, .17)); b.s('#ffe0a8', 0, .09, 0, .08, .05, .08); },
  shell2: b => { for (let i = 0; i < 5; i++) b.s(i % 2 ? '#d9b8f0' : '#f3e6ff', .13 - i * .07, .1 + i * .008, 0, .1 - i * .015, .11 - i * .016, .11 - i * .016); b.s('#ffe3f0', .16, .08, .06, .07, .06, .05); },
  f_stone: b => { for (const [x, z, a, c] of [[-.3, -.28, .34, '#e2d8da'], [.32, -.22, .3, '#d3c8cd'], [-.16, .3, .32, '#d8cdd1'], [.4, .36, .22, '#e8dfe0']]) b.s(c, x, .02, z, a, .05, a * .86); },
  f_plank: b => { for (let i = 0; i < 4; i++) b.b(i % 2 ? '#d8a06c' : '#e3b07a', 0, .03, -.488 + i * .325, 1.29, .07, .3, .025); },
  f_brick: b => { b.b('#f6dcc8', 0, .0, 0, 1.3, .08, 1.3, .02); for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) b.b((r + c) % 3 ? '#f2a48f' : '#f7b8a2', -.325 + c * .65 + (r % 2 ? .0 : .0), .035, -.488 + r * .325, .6, .06, .28, .025); },
  f_petal: b => { b.s('#a6e08c', 0, 0, 0, .62, .03, .62); for (let i = 0; i < 13; i++) { const a = i * 2.4, q = Math.sqrt(i / 13) * .56, c = ['#ffc0d2', '#fff', '#ffdf8a'][i % 3]; b.lo(c, Math.cos(a) * q, .045, Math.sin(a) * q, .075, .025, .06); } },
  fish: b => { b.s('#2f8fae', 0, 0, 0, .1, .04, .26); b.s('#2f8fae', 0, 0, -.3, .12, .03, .07); },
  boat: b => { b.s('#ff9f8f', 0, .1, 0, .5, .3, 1); b.b('#fff3dd', 0, .32, 0, .8, .06, 1.6, .03); b.c('#c98f5c', 0, 1, .1, .04, .05, 1.6); b.add(L3, '#fffaf0', 0, .5, -.1, 1.3, 1.25, .8, 0, PI / 2, 0); },
};
const CACHE = {};
const model = (n, ao) => CACHE[n] ||= make(MODEL[n], ao);
const itemGeo = n => CACHE['i_' + n] ||= make(ITEM[n], .08);
const plantGeo = (n, i) => CACHE['p_' + n + i] ||= make(i < 0 ? SPROUT : PLANT[n][i], .25);
