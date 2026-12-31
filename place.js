/* Chill Farm Island: everything that can be put somewhere. Kinds, free placement, floors, the house inside, and finding a way round it all. */
/* w,d: footprint. solid: blocks walking. flat: other things may stand on it. room: belongs indoors. */
const KIND = {
  house: { n: 'Your house', w: 5.6, d: 3.9, solid: 1, keep: 1 }, stall: { n: 'Market stall', w: 3.9, d: 2.2, solid: 1, keep: 1 },
  jam: { n: 'Jam pot', w: 2.6, d: 1.95, solid: 1 }, mill: { n: 'Windmill', w: 3.25, d: 2.6, solid: 1 }, whale: { n: 'Whale sprinkler', w: 1.95, d: 1.95, solid: 1 }, hive: { n: 'Beehive', w: 1.95, d: 1.3, solid: 1 }, coop: { n: 'Chicken coop', w: 3.25, d: 2.6, solid: 1 },
  flowers: { n: 'Flower bed', lv: 1, cost: 25, w: 2.6, d: .95, solid: 1 }, fence: { n: 'White fence', lv: 1, cost: 10, w: 1.3, d: .3, solid: 1 }, mailbox: { n: 'Mailbox', lv: 1, cost: 35, w: .65, d: .65, solid: 1 }, bench: { n: 'Garden bench', lv: 2, cost: 50, w: 1.95, d: .95, solid: 1 },
  hedge: { n: 'Blossom hedge', lv: 2, cost: 18, w: 1.3, d: .6, solid: 1 }, lantern: { n: 'Lantern', lv: 2, cost: 40, w: .65, d: .65, solid: 1 }, campfire: { n: 'Campfire', lv: 3, cost: 80, w: 1.3, d: 1.95 }, picnic: { n: 'Picnic blanket', lv: 3, cost: 90, w: 2.6, d: 1.95 },
  scarecrow: { n: 'Friendly scarecrow', lv: 3, cost: 90, w: 1.3, d: .65, solid: 1 }, beach: { n: 'Beach chair', lv: 3, cost: 120, w: 1.95, d: 1.95, solid: 1 }, toadstool: { n: 'Toadstool table', lv: 4, cost: 140, w: 2.6, d: 1.3, solid: 1 }, cart: { n: 'Flower cart', lv: 4, cost: 180, w: 2.2, d: 1.3, solid: 1 },
  hammock: { n: 'Hammock', lv: 4, cost: 200, w: 3.25, d: .95, solid: 1 }, lights: { n: 'String lights', lv: 5, cost: 220, w: 4.55, d: .5 }, arch: { n: 'Rose arch', lv: 5, cost: 260, w: 1.95, d: .65 }, cherry: { n: 'Cherry blossom', lv: 5, cost: 320, w: 1.3, d: 1.3, solid: 1 },
  fountain: { n: 'Fountain', lv: 6, cost: 600, w: 2.6, d: 2.6, solid: 1 }, lighthouse: { n: 'Lighthouse', lv: 7, cost: 1500, w: 2.6, d: 2.6, solid: 1 },
  rug: { n: 'Flower rug', lv: 1, cost: 30, w: 2.6, d: 2.6, flat: 1, room: 1 }, chair: { n: 'Kitchen chair', lv: 1, cost: 25, w: .65, d: .65, solid: 1, room: 1 }, table: { n: 'Round table', lv: 1, cost: 40, w: 1.3, d: 1.3, solid: 1, room: 1 }, plantpot: { n: 'Leafy plant', lv: 1, cost: 30, w: .65, d: .65, solid: 1, room: 1 },
  bed: { n: 'Patchwork bed', lv: 1, cost: 60, w: 1.4, d: 2.2, solid: 1, room: 1 }, lampf: { n: 'Floor lamp', lv: 2, cost: 60, w: .65, d: .65, solid: 1, room: 1 }, radio: { n: 'Little radio', lv: 2, cost: 75, w: .65, d: .65, solid: 1, room: 1 }, teddy: { n: 'Teddy', lv: 2, cost: 45, w: .65, d: .65, solid: 1, room: 1 },
  shelf: { n: 'Bookshelf', lv: 3, cost: 110, w: 1.3, d: .65, solid: 1, room: 1 }, sofa: { n: 'Mint sofa', lv: 3, cost: 160, w: 2.2, d: .95, solid: 1, room: 1 }, wardrobe: { n: 'Wardrobe', lv: 4, cost: 190, w: 1.4, d: .75, solid: 1, room: 1 }, stove: { n: 'Little kitchen', lv: 4, cost: 260, w: 1.95, d: .85, solid: 1, room: 1 }, fireplace: { n: 'Fireplace', lv: 5, cost: 420, w: 1.95, d: .8, solid: 1, room: 1 },
};
const FLOOR = { f_stone: { n: 'Stepping stones', lv: 1, cost: 0 }, f_petal: { n: 'Petal path', lv: 2, cost: 60 }, f_plank: { n: 'Wooden path', lv: 3, cost: 90 }, f_brick: { n: 'Brick path', lv: 4, cost: 140 } };
const WALL = { w_cream: { n: 'Cream walls', cost: 0, a: '#fff0d8', b: '#ffe3c0' }, w_pink: { n: 'Rose stripes', cost: 60, lv: 2, a: '#ffd9de', b: '#ffc6cf' }, w_mint: { n: 'Mint stripes', cost: 60, lv: 2, a: '#cfeee0', b: '#b9e4d2' }, w_sky: { n: 'Sky stripes', cost: 90, lv: 3, a: '#cfe6f7', b: '#b9d8f0' } };
const ROOM = [[3.9, 3.25], [5.2, 3.9], [6.5, 4.55]];     /* half width, depth of the room for each house size */
const HOUSE_UP = [[3, 250, 'A bigger room and a full-size cottage'], [6, 1200, 'The largest room, and a tower outside']];

/* ---------- indoors: its own little scene ---------- */
const inner = new THREE.Scene(); inner.background = col('#f4c9a8');
const inSun = new THREE.DirectionalLight('#fff0d2', 1.9), inHemi = new THREE.HemisphereLight('#fff4e6', '#e8b98f', 2); inSun.position.set(-5, 12, 8); inSun.castShadow = true; inSun.shadow.mapSize.set(1024, 1024); Object.assign(inSun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 30 }); inSun.shadow.normalBias = .03; inSun.shadow.bias = -.0006; inSun.shadow.radius = 3; inner.add(inSun, inHemi);
let room = null;
function buildRoom() {
  room?.removeFromParent(); const [w, d] = ROOM[S.house], W = WALL[S.wall], H = 3; room = new THREE.Group();
  room.add(mesh(make(b => {
    for (let i = 0; i < Math.round(d * 2 / .5); i++) for (let k = 0; k < 4; k++) b.b(['#e6b581', '#dfa973', '#ebbf8e'][(i + k * 2) % 3], -w + (k + .5) * w / 2, -.06, -d + .25 + i * (d * 2 / Math.round(d * 2 / .5)), w / 2 - .02, .12, d * 2 / Math.round(d * 2 / .5) - .02, .02);
    const n = Math.round(w * 2 / .43), m = Math.round(d * 2 / .43);
    for (let i = 0; i < n; i++) b.b(i % 2 ? W.a : W.b, -w + (i + .5) * w * 2 / n, H / 2, -d - .08, w * 2 / n, H, .16, .01);
    for (const s of [-1, 1]) for (let i = 0; i < m; i++) b.b(i % 2 ? W.a : W.b, s * (w + .08), H / 2, -d + (i + .5) * d * 2 / m, .16, H, d * 2 / m, .01);
    b.b('#fffaf3', 0, .13, -d + .03, w * 2, .26, .08, .02); b.b('#fffaf3', 0, H, -d - .06, w * 2 + .4, .14, .3, .04); for (const s of [-1, 1]) { b.b('#fffaf3', s * (w - .03), .13, 0, .08, .26, d * 2, .02); b.b('#fffaf3', s * (w + .08), H, 0, .3, .14, d * 2 + .2, .04); }
    b.b('#d8a06c', 0, -.1, d + .06, w * 2 + .4, .2, .14, .04);
    for (const x of S.house ? [-w * .52, w * .52] : [0]) { b.b('#d8a06c', x, 1.75, -d + .02, 1.5, 1.25, .12, .05); b.b('#fffaf3', x, 1.06, -d + .12, 1.65, .09, .3, .03); for (const s of [-1, 1]) b.b('#ffb3c1', x + s * .82, 1.8, -d + .1, .3, 1.45, .1, .05); b.b('#ffb3c1', x, 2.5, -d + .11, 1.95, .24, .12, .05); }
    b.b('#ff9fb2', 0, .02, d - .42, 1.5, .05, .7, .02); b.b('#fff3ea', 0, .03, d - .42, 1.25, .05, .48, .02);
  }, 0)));
  for (const x of S.house ? [-w * .52, w * .52] : [0]) { room.add(mesh(make(b => { for (const i of [-1, 1]) for (const j of [-1, 1]) b.b('#fff', x + i * .34, 1.75 + j * .28, -d + .06, .6, .48, .08, .02); }, 0), WINDOW, false, false)); }
  inner.add(room);
}
const WINDOW = new THREE.MeshBasicMaterial({ color: '#bfeaf7' });
const roomGlow = []; 

/* ---------- things that stand somewhere ---------- */
let inside = false; const things = [];
const here = () => inside && (caveIn || tripIn) ? [] : things.filter(o => !!KIND[o.it.k].room === inside);
const size = it => { const k = KIND[it.k]; return it.r % 2 ? [k.d, k.w] : [k.w, k.d]; };
const snapTo = v => Math.round(v / .65) * .65;
const spin = (it, x, z) => { const a = it.r * PI / 2, c = Math.cos(a), s = Math.sin(a); return [it.x + x * c + z * s, it.z - x * s + z * c]; };
const cellOf = v => Math.round(v / CELL);
function fits(it, skip) {
  const [w, d] = size(it), hw = w / 2, hd = d / 2, me_ = KIND[it.k];
  if (me_.room) { const [rw, rd] = ROOM[S.house]; if (Math.abs(it.x) + hw > rw + .12 || Math.abs(it.z) + hd > rd + .12) return false; if (!me_.flat && Math.abs(it.x) < .7 + hw && it.z + hd > rd - .75) return false; }
  else {
    for (const sx of [-1, 0, 1]) for (const sz of [-1, 0, 1]) if (!isLand(it.x + sx * hw * .92, it.z + sz * hd * .92)) return false;
    for (const [x, z, r] of SOLID) if (Math.max(Math.abs(x - it.x) - hw, 0) ** 2 + Math.max(Math.abs(z - it.z) - hd, 0) ** 2 < r * r) return false;
    for (const k in S.plots) { const [c, q] = k.split(',').map(Number); if (Math.abs(c * CELL - it.x) < hw + .5 && Math.abs(q * CELL - it.z) < hd + .5) return false; }
    if (Math.abs(it.x - PIER[0]) < hw + .9 && it.z + hd > PIER[1] - 4.8) return false;
    if (BRIDGES.some(b => { const [u, w] = bridgeU(b, it.x, it.z), [a, c] = b.v ? [hd, hw] : [hw, hd]; return Math.abs(u) < a + b.h + .8 && Math.abs(w) < c + (b.land ? 1.6 : .8); })) return false;
  }
  return !S.items.some(o => o !== it && o !== skip && !!KIND[o.k].room === !!me_.room && !!KIND[o.k].flat === !!me_.flat && (() => { const [a, b] = size(o); return Math.abs(o.x - it.x) < (a + w) / 2 - .16 && Math.abs(o.z - it.z) < (b + d) / 2 - .16; })());
}
/* may this grass tile be tilled? */
function canTill(c, r) {
  const x = c * CELL, z = r * CELL; if (S.plots[c + ',' + r]) return false; for (const a of [-.5, .5]) for (const b of [-.5, .5]) if (!isGrass(x + a, z + b)) return false;
  if (S.floor[c + ',' + r] || SOLID.some(([a, b, q]) => Math.hypot(a - x, b - z) < q + .55)) return false;
  return !S.items.some(o => { if (KIND[o.k].room) return false; const [w, d] = size(o); return Math.abs(o.x - x) < w / 2 + .5 && Math.abs(o.z - z) < d / 2 + .5; });
}
function freeSpot(it, x0, z0) { for (let r = 0; r < 26; r++) for (let i = 0; i < Math.max(1, r * 8); i++) { const a = i / Math.max(1, r * 8) * PI * 2; it.x = snapTo(x0 + Math.cos(a) * r * .65); it.z = snapTo(z0 + Math.sin(a) * r * .65); if (fits(it)) return true; } return false; }
function settle(o) { const it = o.it; o.g.position.set(it.x, KIND[it.k].room ? 0 : Math.max(0, groundY(it.x, it.z)), it.z); o.g.rotation.y = it.r * PI / 2; }
function addThing(it, celebrate) {
  const o = { it, k: it.k, ...(BUILD[it.k] ? BUILD[it.k]() : { g: mesh(model(it.k, .12)) }) }; o.grow = celebrate ? 0 : 1; o.base = o.g.scale.x; (KIND[it.k].room ? inner : scene).add(o.g); settle(o); if (o.bub) o.bub.visible = false; things.push(o); return o;
}
function dropThing(o) { o.g.removeFromParent(); o.extra?.forEach(m => m.removeFromParent()); o.bub?.removeFromParent(); things.splice(things.indexOf(o), 1); }
const thing = k => things.find(o => o.k === k);

/* floors */
const floorMesh = {};
function drawFloors() {
  for (const k in FLOOR) { const m = floorMesh[k] ||= (() => { const m = new THREE.InstancedMesh(model(k, 0), MAT, 400); m.receiveShadow = true; m.frustumCulled = false; scene.add(m); return m; })(); let i = 0; for (const c in S.floor) if (S.floor[c] === k && i < 400) { const [x, z] = c.split(',').map(Number); DUMMY.position.set(x * CELL, .01, z * CELL); DUMMY.rotation.set(0, k === 'f_stone' ? (x * 7 + z * 3) % 4 * PI / 2 : 0, 0); DUMMY.scale.setScalar(1); DUMMY.updateMatrix(); m.setMatrixAt(i++, DUMMY.matrix); } m.count = i; m.instanceMatrix.needsUpdate = true; }
}
function canPave(c, r) { const x = c * CELL, z = r * CELL; return !S.plots[c + ',' + r] && isLand(x, z) && !SOLID.some(([a, b, q]) => Math.hypot(a - x, b - z) < q + .2); }

/* ---------- finding a way ---------- */
const NR = .5, NN = 214, NZ = 218, OX = 64, OZ = 150, nav = new Uint8Array(NN * NZ); let navIn = null;
const ni = (x, z) => { const i = Math.round(x / NR) + OX, j = Math.round(z / NR) + OZ; return i < 0 || j < 0 || i >= NN || j >= NZ ? -1 : j * NN + i; };
function rebuildNav() {
  navIn = inside; const its = caveIn || tripIn ? [] : S.items.filter(o => KIND[o.k].solid && !!KIND[o.k].room === inside);
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NN; i++) {
    const x = (i - OX) * NR, z = (j - OZ) * NR; let ok;
    if (tripIn) ok = farWalk(x, z); else if (inside) { const [w, d] = dims(); ok = Math.abs(x) < w - .25 && Math.abs(z) < d - .2 && !(caveIn && CAVEROCK.some(([a, b, r]) => Math.hypot(a - x, b - z) < r + .15)); }
    else ok = (inland(x, z) > 1 ? (streamD(x, z) > 1.6 && poolD(x, z) > .45 && open(landAt(x, z))) || !!onBridge(x, z) || onPier(x, z) : !!onBridge(x, z) || onPier(x, z)) && !SOLID.some(([a, b, r]) => Math.hypot(a - x, b - z) < r + .18);
    nav[j * NN + i] = ok ? 1 : 0;
  }
  for (const o of its) { const [w, d] = size(o), a = w / 2 + .1, b = d / 2 + .1; for (let j = Math.ceil((o.z - b) / NR); j <= (o.z + b) / NR; j++) for (let i = Math.ceil((o.x - a) / NR); i <= (o.x + a) / NR; i++) { const q = (j + OZ) * NN + i + OX; if (q >= 0 && q < nav.length) nav[q] = 0; } }
}
const walkable = (x, z) => { const i = ni(x, z); return i >= 0 && nav[i] === 1; };
const G_ = new Float32Array(NN * NZ), FROM = new Int32Array(NN * NZ);
function clearLine(ax, az, bx, bz) { const n = Math.ceil(Math.hypot(bx - ax, bz - az) / .2); for (let i = 1; i <= n; i++) if (!walkable(lerp(ax, bx, i / n), lerp(az, bz, i / n))) return false; return true; }
/* A star on the half metre grid, then pulled straight. Ends at the closest place that can be reached. */
function findPath(ax, az, bx, bz) {
  if (walkable(bx, bz) && clearLine(ax, az, bx, bz)) return [[bx, bz]];
  let s = ni(ax, az); if (s < 0) return [[bx, bz]]; if (!nav[s]) { let best = 99; for (let j = -8; j <= 8; j++) for (let i = -8; i <= 8; i++) { const q = s + j * NN + i, h = Math.hypot(i, j); if (nav[q] && h < best) { best = h; s = q; } } }
  const bi = bx / NR + OX, bj = bz / NR + OZ, H = q => Math.hypot(q % NN - bi, Math.floor(q / NN) - bj); G_.fill(1e9); G_[s] = 0; FROM[s] = -1; let near = s, nh = H(s); const heap = [[nh, s]];
  const push = e => { let i = heap.push(e) - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[i][0] <= heap[c][0]) break; [heap[c], heap[i]] = [heap[i], heap[c]]; i = c; } } return t; };
  while (heap.length) { const [f, q] = pop(), h = H(q); if (h < nh) { nh = h; near = q; } if (h < .75) break; if (f > G_[q] + h + .01) continue;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { if (!i && !j) continue; const n = q + j * NN + i; if (n < 0 || n >= nav.length || !nav[n] || (i && j && !(nav[q + i] && nav[q + j * NN]))) continue; const g = G_[q] + (i && j ? 1.414 : 1); if (g < G_[n]) { G_[n] = g; FROM[n] = q; push([g + H(n), n]); } } }
  const P = []; for (let q = near; q >= 0; q = FROM[q]) P.unshift([(q % NN - OX) * NR, (Math.floor(q / NN) - OZ) * NR]); if (walkable(bx, bz) && nh < 1.5) P.push([bx, bz]);
  const out = []; let cx = ax, cz = az; for (let i = 0; i < P.length;) { let k = i; for (let n = P.length - 1; n > i; n--) if (clearLine(cx, cz, ...P[n])) { k = n; break; } out.push(P[k]); [cx, cz] = P[k]; i = k + 1; } return out;
}
