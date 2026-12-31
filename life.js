/* Chill Farm Island: neighbours, fishing, butterflies and the collection book. */

/* ---------- neighbours ---------- */
const PALS = {
  cat: { n: 'Biscuit', kind: 'cat', lv: 2, cost: 40, fur: '#f3c58f', shade: '#fff3e0', pants: '#ff9b7a', shirt: '#fff3e0', scarf: '#5aaed6', paw: '#fff3e0', hat: 'bow', roof: ['#7fb4e0', '#98c6ec'], wall: '#fff3dd', door: '#ff9b7a',
    say: ['I found the sunniest spot on the island. I am keeping it a secret. It is behind the stall.', 'I meant to garden today. Then I sat down.', 'Do you think fish know they are delicious?', 'I knocked a cup off the table this morning. It was asking for it.', 'If you hear snoring, that is the sea. Definitely the sea.'] },
  sheep: { n: 'Dumpling', kind: 'sheep', lv: 3, cost: 120, fur: '#fffaf3', shade: '#f6d9c0', pants: '#c9a4f0', shirt: '#ffd9e2', scarf: '#ff9fb2', paw: '#6b5560', hat: 'flower', roof: ['#c3a0e8', '#d5b8f2'], wall: '#fff6ea', door: '#ff9fb2',
    say: ['I knitted a scarf for the scarecrow. It did not say thank you, but I could tell.', 'The wind smells like strawberries today.', 'I count myself to fall asleep. One. Works every time.', 'Your garden looks so happy. You must talk to it.', 'I made tea. Then I made more tea.'] },
  frog: { n: 'Pudge', kind: 'frog', lv: 4, cost: 260, fur: '#8fd06a', shade: '#e6f7c8', pants: '#ffb13d', shirt: '#fff6ea', scarf: '#ff7e93', paw: '#8fd06a', hat: 'leaf', roof: ['#7cc46a', '#95d680'], wall: '#f3f7dc', door: '#ffb13d',
    say: ['Rain is just the sky giving everyone a hug.', 'I jumped off the pier eleven times today. Personal best.', 'The stream hums if you sit very still. I cannot sit very still.', 'Goldies only come to the stream by day. Do not ask how I know.', 'You have mud on your boots. Looks great.'] },
  pig: { n: 'Rosie', kind: 'pig', lv: 5, cost: 450, fur: '#ffbccb', shade: '#ffd9e0', pants: '#7ccfb0', shirt: '#fff3e0', scarf: '#ffd05c', paw: '#ff9fb2', hat: 'chef', roof: ['#ff9fb2', '#ffb7c5'], wall: '#fff0ee', door: '#7ccfb0',
    say: ['Everything tastes better outside. I checked.', 'I am working on a soup that feels like a blanket.', 'Pumpkins are just turnips with ambition.', 'Save me a tomato? Or nine?', 'I dreamt about jam again.'] },
  panda: { n: 'Mochi', kind: 'panda', lv: 6, cost: 700, fur: '#fffaf5', shade: '#fff', pants: '#5b6b8c', shirt: '#8fc9b8', scarf: '#8fc9b8', paw: '#4a4250', hat: 'beanie', roof: ['#6fa89a', '#86bcae'], wall: '#eef3ea', door: '#5b6b8c',
    say: ['I have done nothing all day and I did it well.', 'The hot spring up north fixes everything. Even Mondays.', 'Shh. Listen. Nothing. Lovely, is it not?', 'I moved one stone this morning. The garden feels calmer.', 'Moonfish come out at night. So do I, sometimes.'] },
  penguin: { n: 'Pebble', kind: 'penguin', lv: 7, cost: 1000, fur: '#5a6f9c', shade: '#fff', pants: '#ff8f86', shirt: '#fff', scarf: '#ff7e93', paw: '#5a6f9c', hat: 'muffs', roof: ['#5a78b8', '#7291cc'], wall: '#eaf4fb', door: '#ff8f86',
    say: ['I waddled all the way round the island. It took a while. Everything does.', 'I am collecting smooth stones. This one is called Gerald.', 'Is it warm here, or am I a penguin?', 'The pier is a fine place to think about herring.', 'I brought you a pebble. I dropped it. It is the thought that counts.'] },
  hedgehog: { n: 'Thimble', kind: 'hedgehog', come: 1, fur: '#f7ddc0', shade: '#fff', pants: '#e0906a', shirt: '#fff3e0', scarf: '#7ccfb0', paw: '#f0c9a4', hat: 'berry', roof: ['#d98a5f', '#e6a077'], wall: '#fbeedd', door: '#7ccfb0',
    say: ['I would hug you, but we both know how that ends.', 'I fix things. If nothing is broken, I can wait.', 'I heard this island has a teapot in charge. I packed at once.', 'I rolled down the hill today. For business reasons.', 'I lost a button. If the mayor burps, ask him about it.'] },
  otter: { n: 'Juniper', kind: 'otter', come: 1, fur: '#a8754f', shade: '#f3dcc0', pants: '#5aaed6', shirt: '#fffaf3', scarf: '#ffd05c', paw: '#8f6040', hat: 'leaf', roof: ['#5aaed6', '#7cc3e2'], wall: '#fff6e6', door: '#ffd05c',
    say: ['Gran wrote about the bad bridge in every letter. She missed it terribly.', 'Tilly is well. She is on her fourth ocean now. She says hello, and to water the turnips.', 'The mayor asked me if I knew a pirate called Terrence. I said yes. He looked so happy.', 'I float on my back to think. I have thought of nothing so far. It is great.', 'There is a very small cup in the cave. He still fits it, you know. Just about.'] },
};
const HELLO = { day: ['Hello there!', 'Oh, it is you!', 'Lovely day, is it not?'], night: ['Look at those stars.', 'Up late too?'], rain: ['Listen to that rain.', 'Perfect puddle weather.'] };
Object.assign(FARMERS, {}); const FOLK = { ...FARMERS, ...PALS };
const ears = (b, c, c2, x, y, r, h) => { for (const s of [-1, 1]) { b.k(c, s * x, y, -.02, r, h, [0, 0, -s * .3]); b.k(c2, s * x, y - .02, .05, r * .6, h * .7, [.1, 0, -s * .3]); } };
Object.assign(HEAD, {
  cat: b => { b.s('#f3c58f', 0, 0, 0, .46, .41, .42); ears(b, '#f3c58f', '#ffb3b8', .27, .42, .16, .3); for (const s of [-1, 1]) { b.s('#fff3e0', s * .075, -.12, .37, .1, .08, .08); for (const y of [-.08, -.14]) b.c('#c99a66', s * .3, y, .38, .007, .007, .2, [0, s * .5, PI / 2 + s * (y + .11) * 3]); } for (const x of [-.12, 0, .12]) b.s('#dba05f', x, .32, .26, .028, .1, .03, [-.7, 0, 0]); b.s('#ff8fa6', 0, -.06, .445, .035, .025, .025); },
  sheep: b => { b.s('#f6d9c0', 0, -.02, .06, .4, .37, .38); for (let i = 0; i < 26; i++) { const a = i * 2.4, y = 1 - i / 25 * 1.35, q = Math.sqrt(Math.max(0, 1 - y * y)); const x = Math.cos(a) * q, z = Math.sin(a) * q; if (z > .35 && y < .72) continue; b.s('#fffaf3', x * .42, y * .38, z * .38 - .05, .17, .16, .16); } for (const s of [-1, 1]) b.s('#e8c0a4', s * .46, .02, .02, .15, .07, .09, [0, 0, -s * .5]); b.s('#e59a94', 0, -.1, .435, .045, .03, .03); },
  frog: b => { b.s('#8fd06a', 0, -.02, 0, .48, .37, .42); for (const s of [-1, 1]) { b.s('#8fd06a', s * .2, .28, .16, .14, .14, .13); b.s('#fff', s * .2, .3, .235, .09, .095, .07); b.s('#38262f', s * .2, .3, .29, .05, .06, .03); } b.s('#e6f7c8', 0, -.18, .16, .4, .18, .28); b.b('#5b8f45', 0, -.1, .43, .3, .022, .03, .01); for (const s of [-1, 1]) b.s('#5b8f45', s * .15, -.085, .415, .02, .02, .02); },
  pig: b => { b.s('#ffbccb', 0, 0, 0, .47, .42, .42); for (const s of [-1, 1]) { b.k('#ffa5b8', s * .3, .38, .06, .13, .24, [.5, 0, -s * .5]); b.s('#e57f96', s * .045, -.08, .535, .02, .032, .01); } b.c('#ff9fb2', 0, -.08, .46, .13, .13, .14, [PI / 2, 0, 0]); },
  panda: b => { b.s('#fffaf5', 0, 0, 0, .48, .43, .43); for (const s of [-1, 1]) { b.s('#4a4250', s * .34, .35, -.02, .15, .15, .09); b.s('#4a4250', s * .175, -.005, .33, .115, .14, .075, [0, s * .4, s * .45]); } b.s('#fff', 0, -.12, .35, .15, .11, .1); b.s('#38262f', 0, -.075, .45, .042, .03, .025); },
  hedgehog: b => { b.s('#f7ddc0', 0, -.03, .06, .4, .37, .37); for (let i = 0; i < 46; i++) { const a = i * 2.4, y = 1 - i / 45 * 1.5, q = Math.sqrt(Math.max(0, 1 - y * y)), x = Math.cos(a) * q, z = Math.sin(a) * q; if (z > .3 && y < .7) continue; b.add(GEO.k, i % 2 ? '#8a6250' : '#a5775e', x * .43, y * .4, z * .4 - .05, .085, .24, .085, Math.acos(y) * Math.sin(Math.atan2(z, x)), 0, -Math.acos(y) * Math.cos(Math.atan2(z, x))); } b.s('#8a6250', 0, .05, -.1, .43, .4, .38); for (const s of [-1, 1]) b.s('#e6b893', s * .33, .24, .16, .1, .1, .06); b.s('#fff3e2', 0, -.1, .38, .12, .09, .12); b.s('#4a2f33', 0, -.07, .5, .045, .04, .035); },
  otter: b => { b.s('#a8754f', 0, 0, 0, .47, .41, .42); for (const s of [-1, 1]) { b.s('#a8754f', s * .38, .24, -.02, .11, .1, .07); b.s('#e0b48f', s * .38, .24, .035, .06, .055, .04); b.s('#f3dcc0', s * .1, -.13, .35, .14, .1, .1); for (const y of [-.1, -.16]) b.c('#7d5538', s * .31, y, .38, .007, .007, .2, [0, s * .5, PI / 2 + s * (y + .13) * 3]); } b.s('#f3dcc0', 0, -.24, .22, .26, .14, .2); b.s('#4a2f33', 0, -.05, .455, .065, .045, .035); },
  penguin: b => { b.s('#5a6f9c', 0, 0, 0, .46, .43, .42); for (const s of [-1, 1]) b.s('#fff', s * .14, -.02, .2, .23, .27, .23); b.k('#ffb13d', 0, -.08, .48, .075, .17, [PI / 2, 0, 0]); },
});
const HATS = {
  bow: b => { for (const s of [-1, 1]) b.s('#5aaed6', s * .1 + .16, .42, .12, .11, .08, .05, [0, 0, s * .4]); b.s('#8fcbe8', .16, .42, .15, .045); },
  flower: b => { for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2; b.s(['#ff9fb8', '#ffd668', '#c9a4f0'][i % 3], Math.cos(a) * .33, .4 - Math.sin(a) * .05, Math.sin(a) * .3 - .04, .08, .06, .08); b.s('#8fd46a', Math.cos(a + .35) * .33, .37, Math.sin(a + .35) * .3 - .04, .06, .03, .05); } },
  leaf: b => { b.at(0, .3, -.1, 0, 0, 0, b => { b.c('#5fae52', 0, .08, 0, .01, .02, .2); b.s('#6cc05a', 0, .19, 0, .3, .04, .27); b.s('#8fd46a', 0, .215, .02, .2, .025, .18); }); },
  chef: b => { b.c('#fff', 0, .45, -.04, .22, .2, .16); for (let i = 0; i < 6; i++) b.s('#fff', Math.cos(i) * .13, .58, Math.sin(i) * .13 - .04, .13, .11, .13); },
  beanie: b => { b.s('#8fc9b8', 0, .24, -.05, .39, .25, .37); b.ring('#fff3e0', 0, .25, -.05, .37, .35); b.s('#fff3e0', 0, .52, -.05, .08); },
  muffs: b => { b.add(new THREE.TorusGeometry(.46, .028, 6, 20, PI), '#ff7e93', 0, .02, 0); for (const s of [-1, 1]) b.s('#ff9fb2', s * .47, 0, 0, .09, .15, .15); },
};
for (const k in PALS) {
  const p = PALS[k]; MODEL['home_' + k] = b => {
    b.b('#e0cdb6', 0, .08, 0, 2.8, .2, 2.2, .08); b.b(p.wall, 0, .92, 0, 2.55, 1.65, 1.95, .16); for (let i = 0; i < 6; i++) b.b(p.wall, 0, 1.72 + i * .14, 0, 2.4 - i * .4, .17, 1.9, .03);
    roof(b, 1.6, 1.15, 2.4, p.roof[0], p.roof[1], 1.62, 5); b.b('#e8d5cb', -.75, 2.6, -.4, .34, .8, .34, .05);
    b.b(p.door, .5, .72, .98, .66, 1.15, .1, .05); b.c(p.door, .5, 1.28, .98, .33, .33, .1, [PI / 2, 0, 0]); b.s('#ffd668', .7, .7, 1.05, .04); b.b('#cfae8c', .5, .05, 1.3, .9, .1, .5, .04);
    b.b('#d8a06c', -.55, 1, .98, .72, .72, .09, .04); flowerPot(b, -.55, .57, 1.08, .74, [p.scarf, '#fff', p.pants]); b.c('#d8a06c', 0, 2.05, .96, .22, .22, .08, [PI / 2, 0, 0]); b.at(0, 2.05, 1.03, 0, 0, 0, HEAD[k], .3);
  };
  MODEL['win_' + k] = b => { for (const i of [-1, 1]) for (const j of [-1, 1]) b.b('#fff', -.55 + i * .155, 1 + j * .155, 1.02, .27, .27, .04, .03); };
  MODEL['pic_' + k] = b => { b.b('#d8a06c', 0, .62, 0, .62, .8, .08, .05); b.b(p.roof[1], 0, .62, .03, .5, .68, .05, .02); b.at(0, .55, .07, 0, 0, 0, b => { HEAD[k](b); HATS[p.hat](b); for (const s of [-1, 1]) if (k !== 'frog') b.s('#38262f', s * .165, 0, .385, .05, .07, .035); }, .42); b.b('#c98f5c', 0, .12, -.12, .08, .3, .08, .02, [.6, 0, 0]); b.b('#c98f5c', 0, .2, .02, .5, .06, .14, .02); };
  KIND['home_' + k] = { n: p.n + "'s cottage", w: 3.25, d: 2.6, solid: 1, keep: 1, pal: k }; KIND['pic_' + k] = { n: 'Photo of ' + p.n, w: .65, d: .65, solid: 1, room: 1 };
}
const pals = {};
const palWin = k => ({ g: (() => { const g = new THREE.Group(); g.add(mesh(model('home_' + k, .1), ROOFY), mesh(model('win_' + k, 0), GLOW, false, false)); glow(-.55, 1, 1.2, 1.7, g); return g; })() });
const hearts = k => { const f = S.pals[k]?.f || 0; return f >= 10 ? 5 : f >= 7 ? 4 : f >= 4 ? 3 : f >= 2 ? 2 : f >= 1 ? 1 : 0; };
function syncPals() {
  for (const k in pals) if (!S.pals[k]) { pals[k].m.removeFromParent(); pals[k].bub.removeFromParent(); delete pals[k]; }
  for (const k in S.pals) if (!pals[k]) { const h = S.items.find(i => i.k === 'home_' + k); if (!h) continue; const m = makeFarmer(k); m.traverse(o => { o.frustumCulled = false; }); const [x, z] = spin(h, .5, 2.1); at(m, x, z); scene.add(m); pals[k] = { k, m, bub: bubble(2.05), route: [], t: 1 + Math.random() * 3, wait: 0 }; }
}
function newAsk(k) {
  const L = level(), pool = Object.keys(CROPS).filter(c => CROPS[c].se === undefined && CROPS[c].lv <= Math.min(L, 7)).slice(-4).map(c => [c, 2 + Math.floor(Math.random() * 4)]); pool.push(['shell', 2], ['apple', 2 + Math.floor(Math.random() * 2)]);
  Object.keys(FISH).filter(f => S.book[f] && !FISH[f].rare).forEach(f => pool.push([f, 1])); Object.keys(DISH).filter(d => S.book[d]).forEach(d => pool.push([d, 1])); for (const m of ['jam', 'mill', 'hive', 'coop', 'fold', 'barn']) if (isPlaced(m)) pool.push([MACH[m].out, 1 + Math.floor(Math.random() * 2)]);
  const [i, n] = any_(pool.filter(q => !Object.values(S.pals).some(o => o.ask?.k === q[0]))) || pool[0]; S.pals[k].ask = { k: i, n };
}
const thanks = a => Math.round(ITEMS[a.k].sell * a.n * 1.7 + 12);
function tickPals(dt, t) {
  for (const k in pals) {
    const p = pals[k], m = p.m, s = S.pals[k], dx = me.position.x - m.position.x, dz = me.position.z - m.position.z, near = Math.hypot(dx, dz), show = !inside && Math.hypot(m.position.x - camT.x, m.position.z - camT.z) < 30; m.visible = show;
    if (!s.ask) { s.cd -= dt; if (s.cd <= 0) newAsk(k); }
    let mv = false; if (p.wait > 0) p.wait -= dt;
    if (p.wait > 0 || (sheet === 'talk' && talking === k)) { if (near > .2) m.rotation.y = turn(m.rotation.y, Math.atan2(dx, dz), dt * 7); }
    else if (p.route.length) { const [x, z] = p.route[0], a = x - m.position.x, b = z - m.position.z, d = Math.hypot(a, b), v = 1.35 * dt; if (d <= v) { m.position.x = x; m.position.z = z; p.route.shift(); } else { m.position.x += a / d * v; m.position.z += b / d * v; m.rotation.y = turn(m.rotation.y, Math.atan2(a, b), dt * 7); mv = true; } }
    else if ((p.t -= dt) < 0 && !inside) {
      p.t = 3 + Math.random() * 7; const h = thing('home_' + k); if (h) for (let i = 0; i < 6; i++) { const far = Math.random() < .25 ? 13 : 5, x = h.it.x + (Math.random() * 2 - 1) * far, z = h.it.z + 1.5 + (Math.random() * 2 - 1) * far; if (navIn === false && walkable(x, z) && !S.plots[cellOf(x) + ',' + cellOf(z)]) { p.route = findPath(m.position.x, m.position.z, x, z); break; } }
    }
    if (near < 2.4 && !p.hi && !inside) { p.hi = 1; m.userData.wave = 1.3; if (p.wait <= 0) p.wait = 1.6; } if (near > 7) p.hi = 0;
    m.position.y = Math.max(-.2, surfaceY(m.position.x, m.position.z)); if (show) animateFarmer(m, dt, t + k.length * 1.7 + k.charCodeAt(0), mv);
    const has = s.ask && (S.inv[s.ask.k] || 0) >= s.ask.n, B = p.bub; B.visible = show && !!s.ask && !deco.on && !(sheet === 'talk' && talking === k); if (B.visible) { const tex = bubbleTexture(s.ask.k, has ? '#c9f2d8' : '#fffaf3'); if (B.material.map !== tex) { B.material.map = tex; B.material.needsUpdate = true; } B.position.set(m.position.x, m.position.y + 2.05 + Math.sin(t * 2 + near) * .04, m.position.z); B.scale.setScalar(has ? .95 : .78); }
  }
}
let talking = null, line = '';
function meet(k) {
  const p = pals[k], dx = me.position.x - p.m.position.x, dz = me.position.z - p.m.position.z, l = Math.hypot(dx, dz) || 1; p.wait = 9; p.route = [];
  queue = [{ to: l < 1.5 ? [me.position.x, me.position.z] : [p.m.position.x + dx / l * 1.15, p.m.position.z + dz / l * 1.15], face: p.m.position, fn: () => { talking = k; line = (Math.random() < .5 ? any_(HELLO[wetness > .4 ? 'rain' : night > .5 ? 'night' : 'day']) + ' ' : '') + any_(PALS[k].say); p.m.userData.hop = 1; bump('talk'); Sound.play('chirp'); openSheet('talk'); return .2; } }]; walk = null; Sound.play('tap');
}
const HEART = on => `<svg viewBox="0 0 20 20" width="22" height="22"><path d="M10 17S2.500 12 2.500 7A4 4 0 0 1 10 5a4 4 0 0 1 7.500 2C17.500 12 10 17 10 17z" fill="${on ? '#ff7e93' : '#eedad0'}"/></svg>`;
function talkHtml() {
  const k = talking, p = PALS[k], s = S.pals[k], a = s.ask, have_ = a ? S.inv[a.k] || 0 : 0, h = hearts(k);
  return `<div class="talk"><img src="${ICON['n_' + k]}" alt=""><div><h2>${p.n}</h2><div class="hearts" role="img" aria-label="${h} of 5 hearts">${[1, 2, 3, 4, 5].map(i => HEART(i <= h)).join('')}</div></div><button class="round" data-a="close" aria-label="Close"><svg><use href="#x"/></svg></button></div><p class="say">${line}</p>` +
    (a ? `<div class="list"><div class="item"><img src="${ICON[a.k]}" alt=""><div><h3>${count(a.n, a.k)}</h3><p>${have_ >= a.n ? 'You have ' + have_ : `You have ${have_} so far. No hurry at all`}</p></div><button class="btn mint" data-a="give:${k}" ${have_ >= a.n ? '' : 'disabled'}>Give</button></div></div>` : '') + `<div class="list" style="flex:none">${dreamHtml(k)}</div>`;
}
function give(k) {
  const s = S.pals[k], a = s.ask; if (!a || (S.inv[a.k] || 0) < a.n) return; const was = hearts(k), pay = thanks(a), p = PALS[k]; S.inv[a.k] -= a.n; S.coins += pay; s.ask = null; s.cd = 45 + Math.random() * 45; s.f = (s.f || 0) + 1; bump('favour'); gain(4 + a.n); const now = hearts(k), P = pals[k].m.position;
  line = any_(['Oh, this is perfect. Thank you!', 'You remembered! You are the best.', 'Just what I was hoping for.', 'This made my whole day.']) + ` Here are ${pay} coins.`; Parts.burst(['#ff8fa6', '#ffc0d2', '#ff7e93'], P.x, 1.6, P.z, 16, 2.2, .11); pals[k].m.userData.hop = 1; Sound.play('build');
  if (now > was && now === 3) { const g = any_(['bench', 'lantern', 'beach', 'toadstool', 'cart', 'campfire']); S.store[g] = (S.store[g] || 0) + 1; line += ` I also made you something: a ${KIND[g].n.toLowerCase()}!`; toast(ICON[g], 'A present from ' + p.n, 'It is in your things, ready to place outside.', 3600); }
  if (now > was && now === 5) { S.store['pic_' + k] = 1; line += ' And please have this photo of me, so you never forget your friend.'; toast(ICON['pic_' + k], 'Best friends', `A photo of ${p.n} for your house.`, 3600); }
  hud(); openSheet('talk'); save();
}

/* ---------- fish ---------- */
const isNight = () => S.tod > .7 && S.tod < .97;
const FISH = {
  minnow: { n: 'Minnow', at: 'stream', sell: 12, w: 10, cm: [4, 9], c: '#a9c3b4', b: '#f2f7ec', l: .8 }, trout: { n: 'River trout', at: 'stream', sell: 28, w: 7, cm: [22, 45], c: '#b59a6a', b: '#f6e8cc', dots: '#8a6a46', l: 1.15 }, goldie: { n: 'Goldie', at: 'stream', sell: 40, w: 4, cm: [7, 14], c: '#ff9b45', b: '#ffd9a0', fan: 1, l: .8, when: 'day' },
  rainbow: { n: 'Rainbow trout', at: 'stream', sell: 90, w: 5, cm: [30, 60], c: '#8ec7d8', b: '#ffe6ee', band: '#ff9fb2', l: 1.2, when: 'rain', rare: 1 }, catfish: { n: 'Sleepy catfish', at: 'stream', sell: 60, w: 6, cm: [40, 85], c: '#7d7488', b: '#e9dfe6', l: 1.2, beard: 1, when: 'night' },
  sardine: { n: 'Sardine', at: 'sea', sell: 14, w: 10, cm: [10, 20], c: '#7fa8c9', b: '#f3f9fc', l: 1.05, thin: 1 }, mackerel: { n: 'Mackerel', at: 'sea', sell: 26, w: 7, cm: [25, 45], c: '#4f8fa8', b: '#eef7f7', band: '#2f6d86', l: 1.2 }, clown: { n: 'Clownfish', at: 'sea', sell: 48, w: 4, cm: [6, 11], c: '#ff8a4a', b: '#ff8a4a', band: '#fff', l: .85, when: 'day' },
  puffer: { n: 'Pufferfish', at: 'sea', sell: 55, w: 4, cm: [15, 35], c: '#f2d27a', b: '#fff8e6', puff: 1, l: .8 }, octo: { n: 'Little octopus', at: 'sea', sell: 75, w: 5, cm: [20, 50], c: '#ff9fb2', b: '#ffd0d9', octo: 1, l: 1, when: 'night' }, tuna: { n: 'Grand tuna', at: 'sea', sell: 140, w: 1.6, cm: [90, 180], c: '#3f5f94', b: '#e8eef6', l: 1.45, rare: 1 }, moon: { n: 'Moonfish', at: 'sea', sell: 180, w: 2, cm: [50, 110], c: '#c9c6f2', b: '#fffbe0', tall: 1, l: 1, when: 'night', rare: 1 },
  carp: { n: 'Pond carp', at: 'lake', sell: 30, w: 9, cm: [30, 60], c: '#9a8a55', b: '#f3ebcd', l: 1.15 }, koi: { n: 'Koi', at: 'lake', sell: 85, w: 6, cm: [35, 70], c: '#fffaf5', b: '#fff', dots: '#ff7a55', big: 1, l: 1.2, fan: 1 }, petal: { n: 'Petal koi', at: 'lake', sell: 220, w: 1.6, cm: [30, 55], c: '#ffc3d4', b: '#fff3f6', dots: '#ff8fab', big: 1, l: 1.15, fan: 1, rare: 1 }, axo: { n: 'Smiling axolotl', at: 'lake', sell: 130, w: 3, cm: [15, 28], c: '#ffc7d6', b: '#ffe6ec', axo: 1, l: 1.05, when: 'night', rare: 1 },
};
function fishModel(b, f) {
  const l = f.l * .42, h = f.puff ? .3 : f.tall ? .36 : f.thin ? .13 : .19, w = f.puff ? .28 : .13;
  if (f.octo) { b.s(f.c, 0, .32, 0, .25, .27, .24); for (let i = 0; i < 7; i++) { const a = i / 7 * PI * 2; b.s(f.c, Math.cos(a) * .22, .06, Math.sin(a) * .22, .13, .06, .07, [0, -a, .2]); b.s(f.b, Math.cos(a) * .33, .07, Math.sin(a) * .33, .05, .06, .05); } for (const s of [-1, 1]) { b.s('#38262f', s * .09, .33, .225, .03, .045, .02); b.s('#ff7e93', s * .15, .25, .2, .035, .02, .02); } return; }
  b.at(0, .34, 0, .35, 0, 0, b => {
    b.s(f.c, 0, 0, 0, l, h, w); b.s(f.b, 0, -h * .28, 0, l * .9, h * .72, w * .95); const T = -l * .95, q = f.fan ? 1.5 : 1;
    if (f.axo) { b.s(f.c, l * .75, .04, 0, .2, .18, .17); b.s(f.c, -l * 1.1, .02, 0, .25, .12, .03); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) b.s('#ff7e9b', l * .62 - i * .03, .14 + (i - 1) * .07, s * .19, .035, .035, .11, [s * (.5 - i * .5), 0, 0]); }
    else { for (const s of [-1, 1]) b.s(f.fan ? f.b : f.c, T - .09 * q, s * .085 * q, 0, .14 * q, .06 * q, .025, [0, 0, -s * .65]); b.s(f.c, 0, h * .95, 0, l * .42, h * .42, .025); }
    for (const s of [-1, 1]) { b.s(f.fan ? f.b : f.c, l * .12, -h * .3, s * w * .95, .1, .05, .03, [s * .5, 0, .5]); b.s('#fff', l * .66, h * .22, s * w * .68, .055, .06, .03); b.s('#38262f', l * .69, h * .22, s * w * .8, .032, .04, .022); if (f.beard) b.c('#5b5266', l * .95, -h * .4, s * .09, .008, .008, .22, [s * .5, 0, .6]); if (f.puff) for (let i = 0; i < 9; i++) b.k('#d9b45c', Math.cos(i * 2.2) * l * .75, Math.sin(i * 1.7) * h * .75, s * w * .75, .02, .1, [s * PI / 2, 0, 0]); }
    if (f.band) for (const x of f.band === '#fff' ? [-.5, .22] : [-.4, -.1, .2]) b.s(f.band, x * l, .01, 0, .035, h * Math.sqrt(1 - x * x) * 1.02, w * Math.sqrt(1 - x * x) * 1.04);
    if (f.dots) for (const s of [-1, 1]) for (const [x, y] of [[-.5, .2], [-.1, .42], [.25, .25], [-.25, -.05], [.55, .55]]) { const r = f.big ? .075 : .026; b.s(f.dots, x * l, y * h, s * w * Math.sqrt(Math.max(.05, 1 - x * x - y * y)) * .9, r, r * .8, .025); }
  });
}
for (const k in FISH) ITEM[k] = b => fishModel(b, FISH[k]);
const FL = { bob: mesh(make(b => { b.s('#ff6b6b', 0, .05, 0, .1); b.s('#fff', 0, -.02, 0, .104, .07, .104); b.c('#ffd668', 0, .17, 0, .02, .02, .1); }, 0), MAT, false, false), line: new THREE.Line(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(36), 3)), new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: .85 })), shade: new THREE.Mesh(model('fish'), new THREE.MeshBasicMaterial({ color: '#1f6f92', transparent: true, opacity: .6 })) };
for (const k in FL) { FL[k].visible = FL[k].frustumCulled = false; scene.add(FL[k]); }
let fishing = null;
const waterKind = (x, z) => Math.hypot(x - POOLS[0].x, z - POOLS[0].z) < POOLS[0].r + 1 ? 'lake' : inland(x, z) > 1.5 && streamD(x, z) < 2 ? 'stream' : 'sea';
function goFish(h) {
  let best = 1e9, to = null; const near = (cx, cz, R) => { for (let i = -R; i <= R; i++) for (let j = -R; j <= R; j++) { const x = Math.round(cx / NR + i) * NR, z = Math.round(cz / NR + j) * NR; if (!walkable(x, z)) continue; const d = Math.hypot(x - h.x, z - h.z), s = Math.abs(d - 2) + .35 * Math.hypot(x - me.position.x, z - me.position.z); if (d > .9 && s < best) { best = s; to = [x, z]; } } };
  near(h.x, h.z, 9); if (!to) { let l = Math.hypot(me.position.x - h.x, me.position.z - h.z) || 1; for (let d = 4; d < l && !to; d += 3) near(h.x + (me.position.x - h.x) * d / l, h.z + (me.position.z - h.z) * d / l, 9); } if (!to) return;
  let d = Math.hypot(h.x - to[0], h.z - to[1]), k = Math.min(1, 3.4 / d), x = to[0] + (h.x - to[0]) * k, z = to[1] + (h.z - to[1]) * k; for (let i = 0; i < 12 && !isWater(x, z); i++) { k += .12; x = to[0] + (h.x - to[0]) * k; z = to[1] + (h.z - to[1]) * k; }
  queue = [{ to, face: { x, z }, fn: () => { cast(x, z); return .1; } }]; walk = null; Sound.play('tap');
}
function cast(x, z) { const u = me.userData; stopFishing(); fishing = { x, z, st: 'fly', t: .55, a: Math.random() * 6.28, y: -.24 }; u.hold = 1; u.P.rod.visible = true; u.P.can.visible = false; FL.bob.visible = FL.line.visible = true; Sound.play('tap'); if (!S.stat.fish) toast(ICON.sardine, 'Now we wait', 'Tap when the float bobs under. If you miss it, it will come back.', 4200); }
function stopFishing() { if (!fishing) return; fishing = null; me.userData.hold = 0; me.userData.P.rod.visible = false; for (const k in FL) FL[k].visible = false; }
function choices(kind) { return Object.keys(FISH).filter(k => { const f = FISH[k]; return f.at === kind && (!f.when || (f.when === 'night' ? isNight() : f.when === 'rain' ? wetness > .3 : !isNight())); }); }
function reel() {
  const f = fishing, l = choices(waterKind(f.x, f.z)); let sum = l.reduce((a, k) => a + FISH[k].w, 0) * Math.random(), k = l[0]; for (const i of l) if ((sum -= FISH[i].w) <= 0) { k = i; break; }
  const F = FISH[k], cm = Math.round(lerp(F.cm[0], F.cm[1], (Math.random() + Math.random()) / 2)), isNew = !S.book[k]; stopFishing(); S.inv[k] = (S.inv[k] || 0) + 1; bump('fish'); const big = cm > (S.size[k] || 0); if (big) S.size[k] = cm;
  Parts.burst(['#c9f1fb', '#fff', '#8fd6f5'], f.x, .05, f.z, 16, 2.4, .08); fly(k, { x: f.x, y: .3, z: f.z }, me.position); me.userData.hop = 1; me.userData.wave = 1.2; busy = .7; Sound.play('water'); Sound.play('pick'); float(F.n + '!', me.position.x, 2.1, me.position.z); found(k); gain(F.rare ? 12 : 4);
  toast(ICON[k], F.n, cm + ' cm' + (isNew ? ', new in your book!' : big ? ', your biggest yet!' : ''), 2600); hud(); save();
}
function tickFishing(dt, t) {
  const f = fishing; if (!f) return; if (inside || walk || queue.length) return stopFishing(); const u = me.userData, tip = V2.set(0, 1.55, 0); u.P.rod.localToWorld(tip); let x = f.x, y = f.y + Math.sin(t * 2.2) * .03, z = f.z; f.t -= dt;
  me.rotation.y = turn(me.rotation.y, Math.atan2(f.x - me.position.x, f.z - me.position.z), dt * 9);
  if (f.st === 'fly') { const e = clamp(1 - f.t / .55); x = lerp(tip.x, f.x, e); z = lerp(tip.z, f.z, e); y = lerp(tip.y, f.y, e) + Math.sin(e * PI) * 1; if (f.t <= 0) { f.st = 'wait'; f.t = 2.2 + Math.random() * 3.2; Sound.play('plant'); Parts.burst(['#fff', '#c9f1fb'], f.x, .02, f.z, 7, 1.1, .06); } }
  else if (f.st === 'wait') { const c = clamp(f.t / 3); FL.shade.visible = f.t < 3; f.a += dt * (1.2 + (1 - c)); const r = .25 + c * 1.5; FL.shade.position.set(f.x + Math.cos(f.a) * r, -.26, f.z + Math.sin(f.a) * r); FL.shade.rotation.y = -f.a + (c > .05 ? 0 : 1); if (f.t < .9 && Math.sin(t * 13) > .6) y -= .05; if (f.t <= 0) { f.st = 'bite'; f.t = 3.4; Sound.play('water'); float('Tap!', f.x, .5, f.z); Parts.burst(['#fff', '#c9f1fb'], f.x, .02, f.z, 9, 1.5, .07); } }
  else { y -= .16 + Math.sin(t * 16) * .06; if (Math.random() < dt * 8) Parts.add('#fff', f.x, 0, f.z, Math.random() - .5, 1.2, Math.random() - .5, .45, .06, 6); if (f.t <= 0) { f.st = 'wait'; f.t = 2 + Math.random() * 2; } }
  FL.bob.position.set(x, y, z); FL.bob.rotation.z = Math.sin(t * 1.8) * .15; FL.bob.scale.setScalar(f.st === 'bite' ? 1.25 : 1); const p = FL.line.geometry.attributes.position; for (let i = 0; i < 12; i++) { const e = i / 11; p.setXYZ(i, lerp(tip.x, x, e), lerp(tip.y, y + .2, e) - Math.sin(e * PI) * (f.st === 'bite' ? .05 : .4), lerp(tip.z, z, e)); } p.needsUpdate = true;
}
const V2 = new THREE.Vector3();

/* ---------- butterflies ---------- */
const BUGS = { rosewing: { n: 'Rosewing', c: '#ff9fb8', c2: '#ffd9e2', land: [0, 1, 2] }, lemon: { n: 'Lemon flutter', c: '#ffe07a', c2: '#fff6cf', land: [0, 1, 2] }, skylet: { n: 'Blue skylet', c: '#8fc8f5', c2: '#e2f3ff', land: [0] }, minty: { n: 'Pine minty', c: '#8fdcb8', c2: '#e2f9ee', land: [1] }, blossom: { n: 'Blossom dancer', c: '#ffb7d2', c2: '#c9a4f0', land: [2] }, moth: { n: 'Moon moth', c: '#d9d3ff', c2: '#fffbe0', land: [0, 1, 2], night: 1 } };
const SHELLS = [['shell0', 'Coral scallop'], ['shell1', 'Sunny starfish'], ['shell2', 'Lilac whelk']];
for (const k in BUGS) MODEL['bug_' + k] = b => { const { c, c2 } = BUGS[k]; for (const s of [-1, 1]) { b.s(c, s * .1, 0, .045, .1, .012, .085, [0, s * .4, 0]); b.s(c, s * .08, 0, -.075, .07, .012, .06); b.s(c2, s * .11, .008, .05, .05, .01, .04); b.c('#6b4a55', s * .025, .02, .12, .005, .005, .09, [1.2, 0, -s * .4]); } b.s('#6b4a55', 0, 0, 0, .017, .02, .1); };
const flies = [];
function newFly(m) {
  const L = landAt(me.position.x, me.position.z), l = Object.keys(BUGS).filter(k => BUGS[k].land.includes(L) && !!BUGS[k].night === isNight()), k = any_(l), a = Math.random() * 6.28, r = 5 + Math.random() * 9; m.geometry = model('bug_' + k, 0); m.userData = { k, x: me.position.x + Math.cos(a) * r, z: me.position.z + Math.sin(a) * r, a: Math.random() * 6, still: 0 };
  if (inland(m.userData.x, m.userData.z) < 3) { m.userData.x = me.position.x * .7 + LANDS[L].x * .3; m.userData.z = me.position.z * .7 + LANDS[L].z * .3; }
}
function tickFlies(dt, t) {
  while (flies.length < 5) { const m = mesh(model('bug_lemon', 0), MAT, false, false); scene.add(m); flies.push(m); newFly(m); }
  flies.forEach((m, i) => { const u = m.userData; m.visible = wetness < .4; u.still = Math.max(0, u.still - dt); if (Math.hypot(u.x - me.position.x, u.z - me.position.z) > 24 || (!!BUGS[u.k].night !== isNight() && Math.random() < dt * .5)) newFly(m); if (!u.still) u.a += dt * .35; const a = u.a; m.position.set(u.x + Math.sin(a) * 2 + Math.sin(a * 2.7) * .5, 1 + Math.sin(t * 1.7 + i) * .25, u.z + Math.cos(a * .8) * 1.7); m.rotation.y = a + 1.5; const f = .45 + Math.abs(Math.sin(t * 11 + i)) * .8; m.scale.set(f * 1.7, 1.7, 1.7); });
}
function chase(m) { const u = m.userData; u.still = 6; queue = [{ to: [m.position.x, m.position.z - .25], face: m.position, fn: () => { me.userData.act = .4; const k = u.k; Parts.burst([BUGS[k].c, BUGS[k].c2, '#fff'], m.position.x, 1.1, m.position.z, 12, 1.6, .07); Sound.play('pick'); bump('bugs'); const isNew = found(k); gain(3); if (isNew) toast(ICON['bug_' + k], BUGS[k].n, 'New in your book! You let it flutter off again.'); else float(BUGS[k].n, m.position.x, 1.7, m.position.z); newFly(m); hud(); return .4; } }]; walk = null; Sound.play('tap'); }

/* ---------- cooking ---------- */
const DISH = {
  d_soup: { n: 'Garden soup', need: { turnip: 2, carrot: 2 }, sell: 60 }, d_fish: { n: 'Grilled fish', need: { fish: 1, turnip: 1 }, sell: 70 }, d_pie: { n: 'Apple pie', need: { apple: 3, egg: 1 }, sell: 165 }, d_tart: { n: 'Strawberry tart', need: { strawberry: 4, honey: 1 }, sell: 260 }, d_chowder: { n: 'Corn chowder', need: { corn: 2, egg: 1 }, sell: 210 },
  d_shake: { n: 'Strawberry shake', need: { milk: 1, strawberry: 2 }, sell: 190 }, d_toast: { n: 'Cheese toast', need: { milk: 1, flour: 1 }, sell: 480 }, d_pasta: { n: 'Tomato pasta', need: { tomato: 3, flour: 1 }, sell: 600 }, d_pumpkin: { n: 'Pumpkin pie', need: { pumpkin: 1, flour: 1 }, sell: 560 }, d_cake: { n: 'Honey cake', need: { honey: 1, egg: 1, flour: 1 }, sell: 530 }, d_icecream: { n: 'Ice cream', need: { milk: 1, honey: 1 }, sell: 260 }, d_glow: { n: 'Glowing soup', need: { glowcap: 2, turnip: 1 }, sell: 210 }, d_jelly: { n: 'Starfruit jelly', need: { starfruit: 2, honey: 1 }, sell: 940 },
};
const fishIn = () => Object.keys(FISH).filter(k => S.inv[k] > 0).sort((a, b) => FISH[a].sell - FISH[b].sell);
const stockOf = k => k === 'fish' ? fishIn().reduce((a, f) => a + S.inv[f], 0) : S.inv[k] || 0;
const canCook = d => Object.entries(d.need).every(([k, n]) => stockOf(k) >= n);
function cookHtml() { return `<div class="list"><p class="note">Sell a dish, share it with a neighbour, or eat it. A good meal helps your crops grow faster for a while.</p>${Object.entries(DISH).map(([k, d]) => row(k, d.n, Object.entries(d.need).map(([i, n]) => `<span class="need ${stockOf(i) >= n ? '' : 'miss'}"><img src="${ICON[i === 'fish' ? 'sardine' : i]}" alt="${i === 'fish' ? 'any fish' : ITEMS[i].n}">${Math.min(stockOf(i), n)}/${n}</span>`).join(''), `<button class="btn mint" data-a="cook:${k}" ${canCook(d) ? '' : 'disabled'}>Cook</button>`)).join('')}</div>`; }
function cook(k) { const d = DISH[k]; if (!canCook(d)) return; for (const i in d.need) { let n = d.need[i]; if (i === 'fish') S.inv[fishIn()[0]]--; else S.inv[i] -= n; } S.inv[k] = (S.inv[k] || 0) + 1; bump('cooked'); gain(8); const isNew = found(k); Sound.play('build'); me.userData.hop = 1; toast(ICON[k], d.n, isNew ? 'New in your book!' : 'Smells wonderful.'); hud(); openSheet('cook'); save(); }
function eat(k) { if (!(S.inv[k] > 0)) return; S.inv[k]--; S.fed = 120; bump('eaten'); Sound.play('pick'); me.userData.hop = 1; toast(ICON[k], 'Delicious', 'Crops grow 50% faster for two minutes.'); hud(); save(); }

/* ---------- pets ---------- */
const PETS = { kitten: { n: 'Button the kitten', lv: 2, cost: 90, tail: '#8f8aa0', at: [0, .28, -.24] }, puppy: { n: 'Waffle the puppy', lv: 3, cost: 140, tail: '#e9b878', at: [0, .32, -.26] }, duckling: { n: 'Nugget the duckling', lv: 4, cost: 200 } };
let pet = null;
function syncPet() { if (pet && pet.k === S.pet) return; pet?.g.removeFromParent(); pet = null; if (!S.pet) return; const p = PETS[S.pet], g = new THREE.Group(), body = mesh(model(S.pet)); g.add(body); let tail = null; if (p.tail) { tail = mesh(model('pet_tail', 0), softMat({ color: p.tail })); tail.position.set(...p.at); g.add(tail); } g.position.copy(me.position); g.position.x -= .9; g.scale.setScalar(1.15); pet = { k: S.pet, g, tail, find: 40 + Math.random() * 50 }; stage().add(g); }
function tickPet(dt, t) {
  if (!pet) return; const g = pet.g, par = stage(); if (g.parent !== par) { par.add(g); g.position.set(me.position.x - .7, 0, me.position.z); }
  const dx = me.position.x - g.position.x, dz = me.position.z - g.position.z, d = Math.hypot(dx, dz), u = g.userData; if (d > 14) g.position.set(me.position.x - .8, 0, me.position.z);
  u.go = d > 2.1 ? 1 : d < 1.15 ? 0 : u.go; let hop = u.hop > 0 ? Math.sin((u.hop -= dt * 2) * PI) * .5 : 0;
  if (u.go) { const v = Math.min(d, dt * (2.6 + d * .9)); g.position.x += dx / d * v; g.position.z += dz / d * v; g.rotation.y = turn(g.rotation.y, Math.atan2(dx, dz), dt * 9); hop += Math.abs(Math.sin(t * 12)) * .11; g.children[0].rotation.x = Math.sin(t * 12) * .1; } else { g.children[0].rotation.x = 0; g.children[0].scale.y = 1 + Math.sin(t * 2.4) * .02; }
  g.position.y = (inside ? 0 : Math.max(-.22, surfaceY(g.position.x, g.position.z))) + hop; if (pet.tail) pet.tail.rotation.set(-.7, 0, Math.sin(t * (u.go ? 14 : 5)) * .5);
  if (!inside && !deco.on && (pet.find -= dt) < 0) { pet.find = 80 + Math.random() * 70; const n = 4 + Math.floor(Math.random() * 12); S.coins += n; u.hop = 1; float('Found ' + n + ' coins!', g.position.x, 1.2, g.position.z); Parts.burst(['#ffd257', '#ffe48e'], g.position.x, .4, g.position.z, 8, 1.6, .08); Sound.play('coin'); hud(); }
}

/* ---------- the post ---------- */
const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
const LETTERS = ['Hope your turnips are well. Here is a little something.', 'I saw this and thought of your island.', 'No reason. Just because.', 'The tide brought this in, and it had your name on it.', 'You are doing a lovely job over there.'];
let post = null;
function openMail() {
  if (S.mail === today()) { toast(ICON.mailbox, 'No more post today', 'Something new arrives tomorrow.'); return .3; } S.mail = today(); bump('mail'); const n = 40 + level() * 25; S.coins += n; let extra = '';
  if (S.stat.mail % 2 === 0) { const l = Object.keys(KIND).filter(k => KIND[k].cost && KIND[k].cost <= 260 && !S.store[k] && !S.items.some(i => i.k === k)), k = any_(l); if (k) { S.store[k] = 1; extra = ' and a ' + KIND[k].n.toLowerCase(); } }
  toast(ICON.gift, 'A letter for you', any_(LETTERS) + ` ${n} coins${extra}.`, 5200); const m = thing('mailbox'); if (m) Parts.burst(['#ffd668', '#ff9fb8', '#fff'], m.it.x, 1.2, m.it.z, 20, 2.6, .1); Sound.play('level'); hud(); save(); return .4;
}
function tickPost(t) { post ||= bubble(1.75); const m = thing('mailbox'); post.visible = !!m && !inside && !deco.on && S.mail !== today(); if (!post.visible) return; const x = bubbleTexture('gift', '#fff0c9'); if (post.material.map !== x) { post.material.map = x; post.material.needsUpdate = true; } post.position.set(m.it.x, 1.95 + Math.sin(t * 2.5) * .08, m.it.z); post.scale.setScalar(.95); }

/* ---------- the book ---------- */
function found(k) { const isNew = !S.book[k]; S.book[k] = (S.book[k] || 0) + 1; if (isNew) { S.coins += 10; bump('book'); $('bookB').classList.add('new'); } return isNew; }
let page = 'fish';
const WHEN = { day: 'by day', night: 'at night', rain: 'in the rain' }, WHERE = { stream: 'Stream', sea: 'Sea', lake: 'Blossom Isle pond' };
function bookHtml() {
  const tabs_ = `<div class="tabs">${[['map', 'Old map'], ['trips', 'Islands'], ['fish', 'Fish'], ['bugs', 'Butterflies'], ['shells', 'Shells'], ['crops', 'Crops'], ['dishes', 'Dishes']].map(([a, t]) => `<button data-a="page:${a}" aria-pressed="${page === a}">${t}</button>`).join('')}</div>`; if (page === 'map') return tabs_ + mapHtml();
  const P = { trips: Object.entries(ISLES).map(([k, q]) => ['isle_' + k, 'sv_' + k, q.n, 'By hot air balloon', '']), fish: Object.entries(FISH).map(([k, f]) => [k, k, f.n, WHERE[f.at] + (f.when ? ', ' + WHEN[f.when] : ''), S.size[k] ? 'Biggest ' + S.size[k] + ' cm' : '']), bugs: Object.entries(BUGS).map(([k, f]) => [k, 'bug_' + k, f.n, f.night ? 'At night' : f.land.length > 1 ? 'By day, anywhere' : f.land[0] ? 'On ' + LANDS[f.land[0]].n : 'On the home island', '']), shells: SHELLS.map(([k, n]) => [k, k, n, 'On the beach', '']), crops: Object.entries(CROPS).map(([k, c]) => [k, k, c.n, c.se === undefined ? 'Level ' + c.lv : 'In ' + SEASONS[c.se].n.toLowerCase(), '']), dishes: Object.entries(DISH).map(([k, d]) => [k, k, d.n, 'Little kitchen', '']) };
  const got = k => page === 'crops' ? S.stat['h_' + k] || 0 : S.book[k] || 0, L = P[page], n = L.filter(q => got(q[0])).length;
  return tabs_ + `<p class="note" style="padding:0 22px 8px">${n} of ${L.length} found</p><div class="list book">${L.map(([k, i, name, where, more]) => { const c = got(k); return `<div class="find ${c ? '' : 'miss'}"><img src="${ICON[i]}" alt=""><h3>${c ? name : 'Not found yet'}</h3><p>${c && more ? more : where}</p></div>`; }).join('')}</div>`;
}
