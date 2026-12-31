/* Chill Farm Island: the mystery. Bottles on the beach, an old map, two buried chests, a glowing cave, and who lived here first. */

/* ---------- things you can walk up to and tap, anywhere ---------- */
const SPOTS = [];                       /* { x, z, w, d, h, r, den, on(), fn() } */
const stage = () => inside ? tripIn ? far : caveIn ? den : inner : scene, zone = () => !inside ? 0 : tripIn ? 2 : caveIn ? 1 : -1;
const spotsHere = () => SPOTS.filter(s => (s.den || 0) === zone() && (!s.on || s.on()));
function visit(s) { const dx = me.position.x - s.x, dz = me.position.z - s.z, l = Math.hypot(dx, dz) || 1, r = s.r || .9; queue = [{ to: s.to ? s.to() : l < r + .25 ? [me.position.x, me.position.z] : [s.x + dx / l * r, s.z + dz / l * r], face: s, fn: () => s.on && !s.on() ? 0 : s.fn(s) || .3 }]; walk = null; Sound.play('tap'); }
const nearestSpot = () => spotsHere().map(s => [Math.hypot(s.x - me.position.x, s.z - me.position.z), s]).sort((a, b) => a[0] - b[0])[0] || [99];
/* a free, walkable place close to where we would like one */
function clearing(x0, z0, gap = .9) { for (let r = 0; r < 24; r++) for (let i = 0; i < Math.max(1, r * 6); i++) { const a = i / Math.max(1, r * 6) * PI * 2 + r, x = x0 + Math.cos(a) * r * .6, z = z0 + Math.sin(a) * r * .6; if (!isLand(x, z) || SOLID.some(([p, q, s]) => Math.hypot(p - x, q - z) < s + gap) || S.plots[cellOf(x) + ',' + cellOf(z)] || S.items.some(o => { if (KIND[o.k].room) return false; const [w, d] = size(o); return Math.abs(o.x - x) < w / 2 + gap && Math.abs(o.z - z) < d / 2 + gap; })) continue; return [x, z]; } return [x0, z0]; }

Object.assign(KIND, { teatable: { n: "Tilly's tea table", w: 1.3, d: 1.3, solid: 1, room: 1, gift: 1 }, teahouse: { n: "Tilly's tea house", w: 3.9, d: 2.6, solid: 1, gift: 1 } });
const cupModel = (b, c) => { b.c('#fffaf3', 0, .01, 0, .13, .1, .02); b.c(c, 0, .08, 0, .085, .055, .11); b.c('#a8704f', 0, .13, 0, .072, .072, .01); b.ring(c, .1, .08, 0, .035, .5, [0, 0, 0]); };
const paperModel = b => { b.b('#fff3d6', 0, 0, 0, .34, .012, .26, .004); for (let i = 0; i < 4; i++) b.b('#c9a57c', -.02 + (i === 3 ? -.05 : 0), .008, -.08 + i * .05, i === 3 ? .16 : .25, .006, .012, .002); };
const CRYSTAL = [['#7ff0ff', -4.3, -2.3], ['#ffa6e0', 4.3, -2.5], ['#ffe08a', 4.5, 1.7]], CAPS = [[-2, -3.4], [2.3, -3.3], [-4.9, .1], [2.9, .5], [-1.6, 2.9]], CAVE = [5.7, 4.5], CAVEROCK = [[0, -2.2, .95], [-4.3, -2.3, .75], [4.3, -2.5, .75], [4.5, 1.7, .75], [-3.5, 1.7, 1.5]];
Object.assign(MODEL, {
  bottle: b => b.at(0, .16, 0, .5, 0, 1.25, b => { b.c('#a8e4d0', 0, 0, 0, .15, .16, .42); b.s('#a8e4d0', 0, .21, 0, .15, .1, .15); b.c('#a8e4d0', 0, .35, 0, .06, .07, .18); b.c('#c98f5c', 0, .47, 0, .055, .065, .1); b.c('#fff3d6', .02, -.02, .1, .075, .075, .34); b.c('#ff7e93', .02, -.02, .1, .08, .08, .06); }),
  cross: b => { b.s('#b98a63', 0, 0, 0, .75, .1, .62); for (const s of [-1, 1]) b.b('#ff6b6b', 0, .1, 0, 1.05, .07, .2, .03, [0, s * .78, 0]); },
  chest: b => { b.s('#a87955', 0, 0, 0, .85, .12, .7); b.b('#c98f5c', 0, .32, 0, .95, .5, .62, .06); b.at(0, .57, -.29, 0, -1.1, 0, b => { b.b('#c98f5c', 0, .08, .3, .97, .2, .64, .09); b.b('#ffd668', 0, .1, .3, .13, .22, .66, .03); }); b.b('#ffd668', 0, .32, .32, .15, .52, .04, .02); b.b('#ffe9a8', 0, .55, 0, .82, .06, .5, .02); for (let i = 0; i < 9; i++) b.s(i % 2 ? '#ffd257' : '#ffe48e', -.3 + (i % 5) * .15, .6, -.12 + (i % 3) * .11, .08, .04, .08); },
  cavemouth: b => { for (let i = 0; i < 9; i++) { const a = i / 8 * PI, x = Math.cos(a) * 1.55, y = .3 + Math.sin(a) * 1.55; b.s(i % 2 ? '#a9a3b8' : '#bab4c6', x, y, 0, .68, .62, .72); } b.s('#a9a3b8', 0, 1.3, -1.1, 2.3, 1.6, 1.3); b.s('#8fcf76', -.3, 2.45, -.6, 1.3, .5, .9); b.s('#7cc46a', .9, 2.15, -.5, .8, .42, .7); for (const s of [-1, 1]) b.s('#bab4c6', s * 1.95, .25, .5, .5, .42, .45); b.s('#2c2f5c', 0, .85, .12, 1.02, 1.12, .3); b.at(-1.7, .1, .95, 0, 0, 0, capModel, 1.2); b.at(1.75, .1, 1.05, 0, 0, 0, capModel, .9); },
  boards: b => { for (const [y, r] of [[.55, .16], [1.05, -.2], [1.5, .1]]) b.b('#c98f5c', 0, y, .72, 2.3, .24, .1, .03, [0, 0, r]); b.b('#fff3e0', .1, 1.02, .82, .95, .42, .05, .03, [0, 0, .06]); for (const x of [-.12, .3]) b.s('#ff7e93', x, 1.06, .85, .05, .05, .02); b.b('#ff7e93', .1, .93, .85, .3, .035, .02, .01, [0, 0, .06]); },
  teatable: b => { b.c('#fff3e0', 0, .55, 0, .52, .5, .07); b.c('#c9a4f0', 0, .592, 0, .36, .36, .015); b.c('#d8a06c', 0, .28, 0, .06, .12, .5); b.c('#d8a06c', 0, .03, 0, .26, .3, .06); b.at(0, .6, 0, .4, 0, 0, b => { potModel(b); b.at(0, .36, 0, 0, 0, 0, b => lidModel(b)); }, .36); b.at(-.33, .6, .2, 0, 0, 0, b => cupModel(b, '#ff9fb8')); b.at(.33, .6, .22, 2, 0, 0, b => cupModel(b, '#8fc9e8'), .7); },
  teahouse: b => {
    b.b('#e9c79a', 0, .07, 0, 3.7, .15, 2.4, .06); for (const x of [-1.55, 1.55]) for (const z of [-.95, .95]) b.c('#c98f5c', x, .95, z, .07, .08, 1.75); b.b('#fff6e6', 0, .95, -.95, 3.05, 1.65, .1, .04); for (let i = 0; i < 6; i++) b.b('#cfeee0', -1.27 + i * .51, .95, -.89, .22, 1.6, .02, .005);
    roof(b, 2.35, .85, 2.9, '#9f8be0', '#b7a5ee', 1.8, 5); b.at(0, 2.72, 0, 0, 0, 0, b => { potModel(b); b.at(0, .36, 0, 0, 0, 0, b => lidModel(b)); }, .85); b.b('#fffaf3', 0, 1.76, 1.17, 1.3, .36, .06, .03); b.at(0, 1.68, 1.22, 0, 0, 0, b => cupModel(b, '#ff9fb8'), 1.2);
    b.at(-.85, .14, .2, 0, 0, 0, MODEL.teatable, .95); b.b('#d8a06c', .85, .5, -.35, 1.1, .72, .4, .05); b.b('#fff3e0', .85, .89, -.35, 1.25, .07, .52, .03); for (let i = 0; i < 4; i++) b.at(.45 + i * .27, .93, -.35, i, 0, 0, b => cupModel(b, ['#ff9fb8', '#ffd668', '#8fd6c4', '#c9a4f0'][i])); for (const [x, z] of [[-1.35, .55], [-.35, .55]]) { b.s('#ff9fb8', x, .3, z, .2, .1, .2); b.c('#c98f5c', x, .18, z, .13, .15, .16); } for (const s of [-1, 1]) { b.c('#c98256', s * 1.7, .25, 1.15, .17, .13, .24); b.s('#8fd46a', s * 1.7, .45, 1.15, .2, .16, .2); for (let i = 0; i < 5; i++) b.s('#ff9fb8', s * 1.7 + Math.cos(i * 1.26) * .14, .53, 1.15 + Math.sin(i * 1.26) * .14, .05); }
  },
  den: b => {
    b.c('#5f62a6', 0, -.16, 0, 7.2, 7.4, .3); for (let i = 0; i < 40; i++) { const a = i * 2.4, q = Math.sqrt(i / 40) * 6; b.s(i % 2 ? '#686cb2' : '#565999', Math.cos(a) * q, -.02, Math.sin(a) * q * .8, .5 + (i % 3) * .2, .03, .4 + (i % 4) * .1); }
    for (let i = 0; i < 17; i++) { const a = PI - .35 + i / 16 * (PI + .7), x = Math.cos(a) * 7, z = Math.sin(a) * 5.7 - .3, k = z > 0 ? .55 : 1; b.s(i % 2 ? '#4b4d8c' : '#54579a', x, 1 * k, z, 1.25, 2.1 * k, 1.15); b.s('#42447e', x * 1.12, 2.1 * k, z * 1.12 - .3, 1.5, 2.2 * k, 1.3); }
    for (let i = 0; i < 9; i++) { const a = PI + .15 + i / 8 * (PI - .3), x = Math.cos(a) * 5.7, z = Math.sin(a) * 4.6; b.k('#6b6eb8', x, .3, z, .22, .7 + (i % 3) * .3); } for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2; b.s(i % 2 ? '#7d80c4' : '#6b6eb8', -3.5 + Math.cos(a) * 1.5, .06, 1.7 + Math.sin(a) * 1.15, .27, .2, .24); }
    b.b('#8a6a5a', 0, 1.85, -4.52, 3.75, 2.15, .12, .06); b.c('#c98f5c', 0, .33, -2.2, .1, .16, .62); b.c('#d8a06c', 0, .66, -2.2, .78, .74, .09); b.at(-.42, .71, -2.05, 0, 0, 0, b => cupModel(b, '#ff9fb8'), 1.3); b.at(.45, .71, -2.1, 2, 0, 0, b => cupModel(b, '#8fc9e8'), .75); b.c('#c98f5c', -1.2, .2, -2.1, .24, .27, .38); b.s('#c9a4f0', -1.2, .42, -2.1, .27, .08, .27); b.c('#c98f5c', 1.05, .1, -2.05, .13, .15, .2); b.s('#ffd668', 1.05, .22, -2.05, .15, .05, .15);
  },
  den_glow: b => { for (let i = 0; i < 11; i++) { const a = PI - .1 + i / 10 * (PI + .2), x = Math.cos(a) * (5.5 + (i % 2) * .35), z = Math.sin(a) * 4.5, h = .35 + (i * 7 % 5) * .16; b.c('#cfe0ff', x, h / 2, z, .05, .075, h); b.s(['#8ff5e8', '#c5a8ff', '#8fd0ff'][i % 3], x, h, z, .24 + (i % 3) * .07, .15, .24 + (i % 3) * .07); } b.c('#fff3c9', 0, .02, 4.25, .75, .75, .02); },
  crystal: b => { for (const [x, z, h, r, q] of [[0, 0, 1.5, .27, 0], [-.3, .1, .95, .19, .28], [.32, .05, 1.05, .2, -.3], [.1, .3, .65, .15, -.1], [-.13, -.24, .8, .16, .15]]) b.at(x, 0, z, 0, 0, q, b => { b.c('#fff', 0, h * .4, 0, r, r * .8, h * .8); b.k('#fff', 0, h * .8 + r * .55, 0, r, r * 1.2); }); },
});
function capModel(b) { b.c('#e6f0ff', 0, .14, 0, .045, .07, .28); b.s('#8ff5e8', 0, .3, 0, .19, .13, .19); for (let i = 0; i < 5; i++) b.s('#e6fffb', Math.cos(i * 1.3) * .12, .37, Math.sin(i * 1.3) * .12, .025); b.c('#e6f0ff', .17, .08, .06, .03, .045, .16); b.s('#8ff5e8', .17, .17, .06, .1, .07, .1); }
Object.assign(ITEM, { glowcap: b => b.at(0, .08, 0, 0, 0, 0, capModel, 1.5), d_glow: b => { dish(b, '#8ff5e8', '#c5a8ff'); for (let i = 0; i < 4; i++) b.at(Math.cos(i * 1.57) * .15, .27, Math.sin(i * 1.57) * .15, 0, 0, 0, capModel, .4); } });

/* ---------- the pages, and what the mayor makes of them ---------- */
const TALE = [
  ['Day 1', 'I have found an island with nobody on it. It has a very good beach and a very bad bridge. I will stay for one cup of tea. T.', 'Signed T? That will be Terrence, the famous pirate. Terrible man. Eleven legs.'],
  ['Day 40', 'That was a long cup of tea. I have built a little house and planted turnips. They are awful. I love them. T.', 'Terrence never drank tea! He drank thunder, straight from the cloud. I was there. I held the cloud.'],
  ['Day 112', 'Somebody lives under my teapot. Every morning it has moved a little to the left. I have buried the good biscuits in the woods, just in case, and drawn a map. T.', 'Under a teapot? Disgusting. Who would live in a teapot? ...What are you looking at?'],
  ['Day 203', 'I caught the one who moves my teapot. He is smaller than a spoon and has no shell of his own. He told me that he is in charge here. I said, of course you are. T.', 'No shell? Poor little thing. I never met him. I have always been exactly this size.'],
  ['Day 204', 'I have given him a job. He is mayor now. He has not stopped marching up and down since breakfast. T.', 'There was ANOTHER mayor?! I must find this crab and shake his claw. Firmly.'],
  ['Day 290', 'There is a cave up north that sings. I buried the way in under the pines, where it is quiet. The mayor says he hid it himself. He was asleep in my pocket. T.', 'I remember that cave. And I was not asleep. I was resting my eyes, for two weeks.'],
];
const TIN = [
  ['A rusty biscuit tin', 'Day 160. If you have found this tin, well done. I ate the biscuits. You may have my second best tea table instead. Look for more bottles. I have written far too much. T.', 'He ate the biscuits? One of those biscuits had my Grand Plan on it! ...Wait. How did it get in there?'],
  ['A brass lantern', 'Day 301. Take my lantern. The cave stays dark until somebody wakes the three crystals. Be gentle, they are shy. T.', 'I am not afraid of the dark. The dark is afraid of me. You go first, though. For manners.'],
];
const LAST = ['The last letter', 'Dear whoever comes next. The sea is calling, and I have only ever seen this side of it. I leave you the house, the turnips and the bad bridge. The little crab had no shell, so I gave him my best teapot. He will tell you it was always his. Let him. Be his friend, please. He is braver than he looks and lonelier than he says. There is always room for one more cup. Tilly'];
const TRUTH = [
  ['Ah. You found the last one. ...It was Tilly. Not Terrence.', 'You knew?'], ['I did not forget, you know. I just remembered it in a way that hurt less.', 'She said you were brave'],
  ['She did? ...She also said I was lonely. That part is out of date.', 'Because of the hens?'], ['Because of YOU, you magnificent turnip. Now then! That is quite enough steam for one day. Put the kettle on. Not me. The other kettle.'],
];
const NOTES = [
  'To whoever finds this: please send more bottles. I am running out.', 'Day 58. I taught a seagull to say good morning. It says it at night. T.', 'Shopping list: string, courage, more string.', 'Day 77. The scarecrow and I are not speaking. I started it. T.', 'This bottle is on holiday. Please put it back.', 'Day 131. Raced a snail. Lost. Asked for another race. Lost. T.', 'Congratulations! You have won this bottle.', 'Day 180. The moon looked close today, so I waved. T.', 'If you can read this, you are holding it the right way up.', 'Day 222. The mayor passed a law against hiccups. Then he got them. T.',
];
const MAPBITS = 6;
let letter = null, bottle = null, cross = null, dig = null, X_ = null;
function openLetter(l) { letter = l; openSheet('letter'); }
function letterHtml() {
  const l = letter; return head(l.title) + `<div class="list"><p class="paper">${l.text}</p>${l.gift ? row(l.gift, l.giftName, l.giftText, '') : ''}</div><div class="foot">${l.map ? '<button class="btn quiet" data-a="story:map">Look at the map</button>' : ''}<button class="btn mint" data-a="${l.ask ? 'story:ask' : 'close'}">${l.ask ? 'Ask the mayor' : 'Keep it safe'}</button></div>`;
}
function storyAct(a) { if (a === 'map') { sheet = null; page = 'map'; return openSheet('book'); } if (a === 'ask') { closeSheet(); if (inside) leaveHouse(); meetMayor(); } }
/* pages of talk that the mayor owes you about the mystery */
function taleTalk() {
  const T = S.tale; if (T.ask === null) return null; const a = T.ask; T.ask = null; save(); if (a === 'last') { T.told = 1; return TRUTH; }
  const [t, , says] = a >= 10 ? TIN[a - 10] : TALE[a]; return [[`"${t}", you say? ` + says]];
}
function openBottle() {
  const T = S.tale; bottle.m.removeFromParent(); bottle.bub.removeFromParent(); SPOTS.splice(SPOTS.indexOf(bottle), 1); Parts.burst(['#a8e4d0', '#fff'], bottle.x, .4, bottle.z, 12, 1.8, .08); bottle = null; T.next = T.n >= MAPBITS ? 260 : 150; bump('bottle'); Sound.play('level');
  if (T.n < MAPBITS) { const i = T.n++, [title, text] = TALE[i]; T.ask = i; mayor.called = -1; openLetter({ title: 'A message in a bottle', text: `<b>${title}.</b> ${text}`, map: 1, ask: 1, gift: 'mapbit', giftName: 'A piece of an old map', giftText: `${T.n} of ${MAPBITS} found${T.n === 3 || T.n === 6 ? '. An X has appeared!' : ''}` }); if (T.n % 3 === 0) markX(); }
  else { const n = 20 + level() * 6; S.coins += n; openLetter({ title: 'A message in a bottle', text: any_(NOTES), gift: 'gift', giftName: `${n} coins`, giftText: 'They were rattling at the bottom' }); }
  hud(); save(); return .3;
}
function throwBottle() { for (let i = 0; i < 40; i++) { const a = 1.05 + Math.random() * 1.1, r = shoreR(a) - 1.9, x = Math.cos(a) * r, z = Math.sin(a) * r; if (streamD(x, z) < 2.6 || Math.abs(x - PIER[0]) < 1.6 || !walkable(x, z) || S.items.some(o => !KIND[o.k].room && Math.hypot(o.x - x, o.z - z) < 1.8)) continue; const m = at(mesh(model('bottle')), x, z, Math.max(-.15, groundY(x, z)), .4, 1.45); scene.add(m); bottle = { x, z, w: .6, d: .5, h: 1, r: .8, m, bub: bubble(1.3), fn: openBottle }; SPOTS.push(bottle); toast(ICON.bottle, 'Something in the sand', 'A bottle has washed up on the beach.', 3400); return; } }
function markX() {
  const T = S.tale; cross?.m.removeFromParent(); if (cross) SPOTS.splice(SPOTS.indexOf(cross), 1); cross = null; const i = T.n >= 6 && T.dug === 1 ? 1 : T.n >= 3 && T.dug === 0 ? 0 : -1; if (i < 0 || (i && !S.lands[1])) return;
  if (!T.x || T.xi !== i) { T.xi = i; T.x = i ? clearing(5, -60, 1) : clearing(-17, -9, 1); } const [x, z] = T.x, m = at(mesh(model('cross')), x, z, Math.max(0, groundY(x, z)), .2, 1.1); scene.add(m); cross = { x, z, w: .8, d: .7, h: .5, r: .95, m, fn: () => { dig = { t: 0, n: 0 }; me.userData.act = 1.8; return 1.9; } }; SPOTS.push(cross);
}
function unearth() {
  const T = S.tale, i = T.dug++, [title, text] = TIN[i], { x, z } = cross; cross.m.geometry = model('chest'); Sound.play('level'); Parts.burst(['#ffd257', '#ffe48e', '#fff'], x, .8, z, 30, 3.4, .11); T.ask = 10 + i; mayor.called = -1; T.next = 45; SPOTS.splice(SPOTS.indexOf(cross), 1); const old = cross.m; cross = null; setTimeout(() => old.removeFromParent(), 9000); S.coins += 150 + i * 150; bump('dug'); gain(20);
  if (!i) S.store.teatable = 1; drawCave(); openLetter({ title: 'Buried treasure!', text: `<b>${title}.</b> ${text}`, ask: 1, gift: i ? 'cavemouth' : 'teatable', giftName: i ? '300 coins and a lantern' : "150 coins and Tilly's tea table", giftText: i ? 'The cave on Misty Pines is open' : 'Ready to place inside your house' }); hud(); save();
}

/* ---------- the cave on Misty Pines ---------- */
let caveIn = false; const den = new THREE.Scene(); den.background = col('#1b1f47');
const dims = () => tripIn ? [99, 99] : caveIn ? CAVE : ROOM[S.house], mouth = at(mesh(model('cavemouth'), EVER), CAVEAT[0], CAVEAT[1]), boards = at(mesh(model('boards')), CAVEAT[0], CAVEAT[1]); scene.add(mouth, boards);
const denHemi = new THREE.HemisphereLight('#aab4ff', '#4d3f8c', 1.35), denSun = new THREE.DirectionalLight('#c9d4ff', .8); denSun.position.set(-4, 9, 7); den.add(denHemi, denSun);
const crystals = CRYSTAL.map(([c, x, z], i) => { const m = at(new THREE.Mesh(model('crystal'), softMat({ color: c, emissive: c, emissiveIntensity: 0 })), x, z, 0, i, 1), l = new THREE.PointLight(c, 0, 9); l.position.set(x * .9, 1.6, z + .4); den.add(m, l); SPOTS.push({ den: 1, x, z, w: .8, d: .6, h: 1.8, r: 1.2, fn: () => wake(i) }); return { m, l, k: 0 }; });
const capMesh = CAPS.map(([x, z], i) => { const m = at(new THREE.Mesh(make(capModel, 0), new THREE.MeshBasicMaterial({ vertexColors: true })), x, z, 0, i, 1.2); den.add(m); SPOTS.push({ den: 1, x, z, w: .4, d: .4, h: .8, r: .7, on: () => S.tale.caps[i] !== S.day, fn: () => { S.tale.caps[i] = S.day; S.inv.glowcap = (S.inv.glowcap || 0) + 1; bump('glowcap'); fly('glowcap', { x, z }, me.position); float('+1', x, .9, z); Sound.play('pick'); me.userData.act = .25; gain(2); hud(); return .25; } }); return m; });
den.add(mesh(model('den', .1), softMat({}, .2), false, false), mesh(model('den_glow', 0), new THREE.MeshBasicMaterial({ vertexColors: true }), false, false));
const denPool = at(mesh(make(b => b.c('#fff', 0, 0, 0, 1.35, 1.35, .02), 0), new THREE.MeshBasicMaterial({ color: '#58d5e8' }), false, false), -3.5, 1.7, .06); denPool.scale.z = .78; den.add(denPool);
const paper = at(mesh(make(paperModel, 0)), .05, -1.95, .72, .2, 1.1); den.add(paper);
const motes = Array.from({ length: 22 }, (_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot, color: ['#8ff5e8', '#ffa6e0', '#ffe08a'][i % 3], transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .5 })); s.scale.setScalar(.22); s.userData.p = [Math.random() * 10 - 5, Math.random() * 2.4 + .3, Math.random() * 7 - 4, i]; den.add(s); return s; });
/* Tilly's painting: an otter, a very small crab, and one teapot between them */
const painting = (() => {
  const c = document.createElement('canvas'); c.width = 640; c.height = 360; const g = c.getContext('2d'), el = (x, y, a, b, f, r = 0) => { g.fillStyle = f; g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); g.fill(); };
  const q = g.createLinearGradient(0, 0, 0, 360); q.addColorStop(0, '#4a55a8'); q.addColorStop(.6, '#c48fc9'); q.addColorStop(1, '#ffcf9f'); g.fillStyle = q; g.fillRect(0, 0, 640, 360); for (let i = 0; i < 46; i++) el(i * 97 % 640, i * 53 % 170, 1.5 + i % 3, 1.5 + i % 3, '#fff6cf'); el(520, 72, 34, 34, '#fff3c9'); el(506, 64, 30, 30, '#5f62ae');
  g.fillStyle = '#4f8fb8'; g.fillRect(0, 210, 640, 60); for (let i = 0; i < 12; i++) el(i * 61, 222 + i % 3 * 14, 22, 2.5, 'rgba(255,240,210,.7)'); el(320, 372, 420, 118, '#f3d9a4');
  el(205, 238, 50, 66, '#a8754f'); el(205, 250, 32, 46, '#e6c39c'); el(205, 160, 44, 38, '#a8754f'); for (const s of [-1, 1]) { el(205 + s * 36, 134, 11, 11, '#a8754f'); el(205 + s * 15, 154, 5, 6.5, '#38262f'); el(205 + s * 24, 168, 8, 5, '#f29a8f'); } el(205, 174, 20, 13, '#f3dcc0'); el(205, 167, 7, 5, '#4a2f33'); el(148, 292, 46, 13, '#a8754f', .35); g.fillStyle = '#c9a4f0'; g.fillRect(168, 192, 74, 12); el(258, 226, 26, 10, '#a8754f', .5);
  el(362, 268, 46, 40, '#bfe6ea'); el(362, 230, 27, 10, '#8fcfd6'); el(362, 217, 7, 7, '#ff7e93'); g.strokeStyle = '#8fcfd6'; g.lineWidth = 9; g.beginPath(); g.arc(317, 266, 21, 1.6, 4.7); g.stroke(); g.beginPath(); g.moveTo(402, 276); g.lineTo(436, 240); g.stroke(); for (const x of [345, 378]) el(x, 270, 8, 8, '#ff9fb8');
  el(474, 300, 19, 14, '#ff8d6e'); for (const s of [-1, 1]) { el(474 + s * 7, 279, 5, 5, '#fff'); el(474 + s * 7, 279, 2.4, 2.4, '#38262f'); el(474 + s * 24, 291, 8, 7, '#ff7a5c'); } g.strokeStyle = '#ffb3a0'; g.lineWidth = 3; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(462 + i * 12, 312); g.lineTo(459 + i * 13, 324); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(3.45, 1.94), new THREE.MeshBasicMaterial({ map: t, color: '#3a3c70' })); m.position.set(0, 1.85, -4.44); den.add(m); return m;
})();
SPOTS.push({ den: 1, x: 0, z: -2.2, w: .85, d: .75, h: 1.1, r: 1.35, to: () => [.2, -.95], fn: readLast }, { den: 1, x: 0, z: -4.4, w: 1.8, d: .4, h: 3, r: 1.8, fn: () => { toast(ICON.cavemouth, 'An old painting', S.tale.lit.every(q => q) ? 'An otter, a teapot, and a very small crab with no shell.' : 'It is too dark to see. The crystals might help.', 3600); return .3; } },
  { x: CAVEAT[0], z: CAVEAT[1] + .3, w: 1.7, d: 1, h: 2.6, r: 2.1, to: () => [CAVEAT[0], CAVEAT[1] + 2.5], fn: () => { if (S.tale.dug > 1) return enterCave(); toast(ICON.cavemouth, 'A boarded up cave', 'It hums a little. Somebody must know the way in.'); Sound.play('nope'); return .3; } });
function wake(i) { const T = S.tale, c = crystals[i]; Sound.play('level'); c.pulse = 1; if (T.lit[i]) return .3; T.lit[i] = 1; const n = T.lit.filter(q => q).length; float(['One!', 'Two!', 'All three!'][n - 1], CRYSTAL[i][1], 2.2, CRYSTAL[i][2]); if (n === 3) { bump('cave'); gain(30); toast(ICON.cavemouth, 'The cave is awake', 'The wall lights up, and there is a letter on the little table.', 4600); } hud(); save(); return .5; }
function readLast() {
  const T = S.tale; if (!T.lit.every(q => q)) { toast(ICON.teatable, 'A dusty tea table', 'Two cups. One is very, very small. Wake the crystals to see more.', 3400); return .3; } const first = !T.done; T.done = 1;
  if (first) { T.ask = 'last'; mayor.called = -1; S.store.teahouse = 1; S.coins += 500; gain(60); } openLetter({ title: LAST[0], text: LAST[1], ask: T.ask === 'last', gift: first ? 'teahouse' : null, giftName: "Tilly's tea house", giftText: 'And 500 coins. Place it anywhere outside' }); Sound.play('level'); hud(); save(); return .3;
}
function enterCave() { fade(() => { caveIn = true; setInside(true); document.body.classList.add('cave'); me.position.set(0, 0, CAVE[1] - .9); me.rotation.y = PI; hud(); }); Sound.play('build'); return .4; }
function drawCave() { boards.visible = S.tale.dug < 2; }
function syncTale() { S.tale = { n: 0, dug: 0, x: null, xi: -1, lit: [0, 0, 0], caps: [], done: 0, told: 0, ask: null, next: 100, ...S.tale }; if (bottle) { bottle.m.removeFromParent(); bottle.bub.removeFromParent(); SPOTS.splice(SPOTS.indexOf(bottle), 1); bottle = null; S.tale.next = Math.min(S.tale.next, 4); } if (!S.tale.n) S.tale.next = Math.min(S.tale.next, 14); drawCave(); markX(); }
function tickTale(dt, t) {
  const T = S.tale; if (!inside && !bottle && S.met && S.goal >= 3 && (T.n < 3 || (T.dug > 0 && T.n < 6) || T.done)) { if (GOALS[S.goal]?.[1] === 'bottle') T.next = Math.min(T.next, 5); if (!sheet && !deco.on) T.next -= dt; if (T.next < 0) { T.next = 20; if (navIn === false) throwBottle(); } }
  if (bottle) { bottle.m.rotation.z = Math.sin(t * 1.7) * .07; const v = bottle.bub; v.visible = !inside && !deco.on; if (v.visible) { const x = bubbleTexture('bottle', '#d9f3e4'); if (v.material.map !== x) { v.material.map = x; v.material.needsUpdate = true; } v.position.set(bottle.x, 1.25 + Math.sin(t * 2.4) * .08, bottle.z); v.scale.setScalar(.9); } }
  if (!cross && T.xi !== 1 && T.n >= 6 && T.dug === 1 && S.lands[1]) markX(); if (cross && Math.random() < dt * 3 && !inside) Parts.add('#ffe48e', cross.x + Math.random() - .5, .2, cross.z + Math.random() * .8 - .4, 0, .8, 0, .9, .05, 0);
  if (dig && cross) { dig.t += dt; if (dig.t > dig.n * .42) { dig.n++; Sound.play('plant'); Parts.burst(['#b98a63', '#a8745a', '#d9b285'], cross.x, .2, cross.z, 10, 2.2, .1); } if (dig.t > 1.75) { dig = null; unearth(); } }
  if (!(inside && caveIn)) return; const all = T.lit.every(q => q);
  crystals.forEach((c, i) => { c.k = lerp(c.k, T.lit[i], Math.min(1, dt * 2)); c.pulse = Math.max(0, (c.pulse || 0) - dt); const p = .85 + Math.sin(t * 1.5 + i * 2) * .15 + c.pulse * .8; c.m.material.emissiveIntensity = .12 + c.k * .62 * p; c.l.intensity = 1.5 + c.k * 24 * p; c.m.scale.setScalar(1 + Math.sin(c.pulse * 9) * .06 * c.pulse); });
  capMesh.forEach((m, i) => { m.visible = T.caps[i] !== S.day; m.rotation.z = Math.sin(t * 1.3 + i) * .06; }); painting.k = lerp(painting.k || 0, all ? 1 : 0, dt * .8); painting.material.color.setRGB(.06 + painting.k * .94, .065 + painting.k * .93, .18 + painting.k * .82); denHemi.intensity = lerp(1.35, 2, painting.k);
  motes.forEach(s => { const [x, y, z, i] = s.userData.p; s.position.set(x + Math.sin(t * .4 + i) * .7, y + Math.sin(t * .6 + i * 2) * .4, z + Math.cos(t * .35 + i) * .6); s.material.opacity = (.25 + Math.sin(t * 1.3 + i) * .2) * (.5 + painting.k); }); denPool.material.color.setHSL(.52, .72, .6 + Math.sin(t * 1.2) * .04); paper.visible = all; if (all && !T.done) paper.position.y = .74 + Math.abs(Math.sin(t * 2)) * .12;
}

/* ---------- the map in the book ---------- */
function mapHtml() {
  const T = S.tale, W = 330, H = 336, k = 3.05, X = x => (x + 33) * k, Z = z => (z + 74) * k, land = L => { let p = ''; for (let i = 0; i <= 60; i++) { const a = i / 60 * PI * 2, r = wob(a, L.R, L.p); p += (i ? 'L' : 'M') + X(L.x + Math.cos(a) * r).toFixed(1) + ' ' + Z(L.z + Math.sin(a) * r).toFixed(1); } return p + 'Z'; }, home = S.items.find(i => i.k === 'house');
  let s = '', d = ''; for (let z = -32; z <= 32; z += 2) if (inlandOf(0, streamX(z), z) > 0) d += (d ? 'L' : 'M') + X(streamX(z)).toFixed(1) + ' ' + Z(z).toFixed(1);
  LANDS.forEach(L => { s += `<path d="${land(L)}" fill="#cfe0a4" stroke="#b98a5a" stroke-width="2.500" stroke-linejoin="round"/>`; }); s += `<path d="${d}" fill="none" stroke="#9cc9cf" stroke-width="7" stroke-linecap="round"/>`; POOLS.forEach(p => { s += `<circle cx="${X(p.x)}" cy="${Z(p.z)}" r="${p.r * k}" fill="#9cc9cf"/>`; });
  TREES.filter((_, i) => i % 3 === 0).forEach(q => { s += `<path d="M${X(q.x) - 5} ${Z(q.z) + 5}l5-12 5 12z" fill="#7da86a"/>`; }); s += `<path d="M${X(home.x) - 9} ${Z(home.z) + 7}v-9l9-8 9 8v9z" fill="#e58a7b"/><path d="M${X(CAVEAT[0]) - 9} ${Z(CAVEAT[1]) + 7}a9 11 0 0 1 18 0z" fill="#6b6290"/>`;
  const mark = ([x, z], on) => `<path d="M${X(x) - 8} ${Z(z) - 8}l16 16m0-16l-16 16" stroke="${on ? '#e0484f' : '#b99a78'}" stroke-width="5" stroke-linecap="round"/>`; if (T.n >= 3 && T.x && T.xi === 0) s += mark(T.x, T.dug === 0); if (T.n >= 6 && T.xi === 1) s += mark(T.x, T.dug === 1);
  if (!inside) s += `<circle cx="${X(me.position.x)}" cy="${Z(me.position.z)}" r="6" fill="#ff7e93" stroke="#fff" stroke-width="2.500"/>`;
  for (let i = 0; i < MAPBITS; i++) { const c = [0, 2, 1, 3, 5, 4][i], x = c % 2 * W / 2, y = Math.floor(c / 2) * H / 3; if (i >= T.n) s += `<rect x="${x}" y="${y}" width="${W / 2}" height="${H / 3}" fill="#ead7b0" stroke="#cdb184" stroke-width="2" stroke-dasharray="7 6"/><text x="${x + W / 4}" y="${y + H / 6 + 12}" text-anchor="middle" font-family="Grandstander" font-weight="800" font-size="34" fill="#cdb184">?</text>`; }
  const next = T.n < 3 ? 'Bottles wash up on the beach near the pier. Each one holds a piece.' : T.dug === 0 ? 'The X is in the woods north west of your house. Tap it to dig.' : T.n < 6 ? 'One treasure found. More bottles will wash up soon.' : T.dug === 1 ? S.lands[1] ? 'The second X is under the pines on Misty Pines.' : 'The second X is on Misty Pines. You will need the north bridge.' : !T.lit.every(q => q) ? 'The cave on Misty Pines is open. Wake its three crystals.' : !T.done ? 'There is a letter on the table in the cave.' : 'You know who lived here now. Glowing mushrooms grow in the cave every day.';
  const read = [...TALE.slice(0, T.n).map(q => [q[0], q[1]]), ...TIN.slice(0, T.dug), ...(T.done ? [LAST] : [])];
  return `<div class="list"><p class="note">${next}</p><div><svg class="oldmap" viewBox="0 0 ${W} ${H}" role="img" aria-label="Old map, ${T.n} of 6 pieces found"><rect width="${W}" height="${H}" fill="#f6e6c2"/>${s}</svg></div>${read.map(q => `<p class="paper"><b>${q[0]}.</b> ${q[1]}</p>`).join('')}</div>`;
}
