/* Chill Farm: rules, farmer, machines, screens. */
const CROPS = {
  turnip: { n: 'Turnip', lv: 1, cost: 0, sell: 5, t: 9, xp: 1 }, carrot: { n: 'Carrot', lv: 2, cost: 3, sell: 12, t: 15, xp: 2 },
  strawberry: { n: 'Strawberry', lv: 3, cost: 7, sell: 22, t: 24, xp: 4 }, corn: { n: 'Corn', lv: 4, cost: 12, sell: 38, t: 34, xp: 6 },
  tomato: { n: 'Tomato', lv: 5, cost: 20, sell: 60, t: 45, xp: 9 }, sunflower: { n: 'Sunflower', lv: 6, cost: 32, sell: 92, t: 58, xp: 13 },
  pumpkin: { n: 'Pumpkin', lv: 7, cost: 50, sell: 145, t: 75, xp: 19 }, starfruit: { n: 'Starfruit', lv: 8, cost: 90, sell: 260, t: 95, xp: 30 },
  pea: { n: 'Sweet pea', lv: 2, cost: 6, sell: 24, t: 26, xp: 4, se: 0 }, melon: { n: 'Sunny melon', lv: 2, cost: 9, sell: 32, t: 32, xp: 5, se: 1 }, grape: { n: 'Dusk grape', lv: 2, cost: 9, sell: 32, t: 32, xp: 5, se: 2 }, cabbage: { n: 'Snow cabbage', lv: 2, cost: 6, sell: 24, t: 26, xp: 4, se: 3 },
};
const GOODS = { jam: { n: 'Strawberry jam', sell: 115 }, flour: { n: 'Corn flour', sell: 200 }, honey: { n: 'Honey', sell: 70 }, egg: { n: 'Egg', sell: 55 }, apple: { n: 'Apple', sell: 14 }, shell: { n: 'Seashell', sell: 20 }, wool: { n: 'Wool', sell: 45 }, milk: { n: 'Milk', sell: 80 }, glowcap: { n: 'Glowcap', sell: 38 }, stardust: { n: 'Stardust', sell: 60 }, pearl: { n: 'Pearl', sell: 90 } };
const ITEMS = { ...CROPS, ...GOODS, ...FISH, ...DISH };
const MANY = { turnip: 'turnips', carrot: 'carrots', strawberry: 'strawberries', corn: 'corn', tomato: 'tomatoes', sunflower: 'sunflowers', pumpkin: 'pumpkins', starfruit: 'starfruit', pea: 'sweet peas', melon: 'sunny melons', grape: 'dusk grapes', cabbage: 'snow cabbages', jam: 'jars of jam', flour: 'bags of flour', honey: 'jars of honey', egg: 'eggs', apple: 'apples', shell: 'seashells', wool: 'balls of wool', milk: 'bottles of milk', glowcap: 'glowcaps', stardust: 'stardust', pearl: 'pearls' };
const count = (n, k) => n + ' ' + (n === 1 ? ({ jam: 'jar of jam', flour: 'bag of flour', honey: 'jar of honey' }[k] || ITEMS[k].n.toLowerCase()) : MANY[k] || ITEMS[k].n.toLowerCase());
const LEVELS = [0, 8, 32, 90, 200, 380, 650, 1050, 1700, 2700, 4200, 6500];
const UP = {
  land: { n: 'More garden plots', icon: 'soil', at: [[2, 50], [4, 320], [6, 1300]], d: ['Up to 16 plots, anywhere on the island', 'Up to 28 plots, anywhere on the island', 'Up to 45 plots, anywhere on the island'] },
  can: { n: 'Better watering can', icon: 'can', at: [[2, 40], [5, 420]], d: ['Waters 3 plots at once', 'Waters 9 plots at once'] },
  pouch: { n: 'Seed pouch', icon: 'pouch', at: [[3, 110], [6, 700]], d: ['Plants 3 plots at once', 'Plants 9 plots at once'] },
  compost: { n: 'Happy compost', icon: 'compost', at: [[3, 90], [5, 450], [7, 1500]], d: ['Crops grow 20% faster', 'Crops grow 40% faster', 'Crops grow 60% faster'] },
  boots: { n: 'Springy boots', icon: 'boots', at: [[2, 60], [4, 300]], d: ['Walk 25% faster', 'Walk 50% faster'] },
};
const MACH = {
  jam: { n: 'Jam pot', lv: 3, cost: 160, d: 'Turns 3 strawberries into jam', inn: 'strawberry', k: 3, out: 'jam', t: 14, max: 6 },
  fold: { n: 'Sheep shelter', lv: 3, cost: 240, d: 'Two sheep with soft wool. They love cuddles', out: 'wool', t: 32, max: 5 },
  whale: { n: 'Whale sprinkler', lv: 4, cost: 380, d: 'Waters every plot for you' },
  mill: { n: 'Windmill', lv: 4, cost: 520, d: 'Grinds 3 corn into flour', inn: 'corn', k: 3, out: 'flour', t: 18, max: 6 },
  hive: { n: 'Beehive', lv: 5, cost: 480, d: 'Makes honey all by itself, faster with sunflowers', out: 'honey', t: 34, max: 5 },
  barn: { n: 'Cow barn', lv: 5, cost: 620, d: 'A cow and her calf, who give you milk', out: 'milk', t: 38, max: 5 },
  coop: { n: 'Chicken coop', lv: 6, cost: 850, d: 'Three hens who leave you eggs', out: 'egg', t: 26, max: 6 },
  bot: { n: 'Bibi the helper', lv: 7, cost: 1600, d: 'Picks ripe crops and replants your chosen seed' },
};
const PLOTS = [8, 16, 28, 45];
/* title, what counts, how many, coins, icon, hint */
const GOALS = [
  ['Plant 3 turnips', 'plant', 3, 5, 'turnip', 'Pick the turnip below, then tap the soil'], ['Water your sprouts', 'water', 3, 5, 'can', 'Tap a plot with a blue drop'], ['Pick 3 turnips', 'h_turnip', 3, 8, 'turnip', 'Tap them once they are big'], ['Sell at the market stall', 'sold', 3, 10, 'turnip', 'Tap the striped stall'],
  ['Catch your first fish', 'fish', 1, 15, 'sardine', 'Tap the stream or the sea'], ['Welcome your first neighbour', 'pals', 1, 25, 'n_cat', 'Shop, under Friends'], ['Do a neighbour a favour', 'favour', 1, 30, 'n_cat', 'Tap them to have a chat'], ['Peek inside your house', 'inside', 1, 30, 'house', 'Tap your front door'],
  ['Have a good sleep', 'slept', 1, 20, 'bed', 'Tap the bed inside your house'],
  ['Find 3 seashells', 'shells', 3, 20, 'shell', 'Take a walk along the beach'], ['Shake 3 trees', 'shaken', 3, 20, 'apple', 'Tap any tree'], ['Try on something new', 'dressed', 1, 30, 'w_flower', 'Shop, under Outfits'], ['Place something of your own', 'placed', 1, 25, 'flowers', 'Shop, under Island'], ['Catch 2 butterflies', 'bugs', 2, 25, 'bug_rosewing', 'Tap one as it flutters by'], ['Open a message in a bottle', 'bottle', 1, 40, 'bottle', 'One will wash up on the beach'], ['Take a hot air balloon trip', 'trips', 1, 60, 'dock', 'The balloon is parked near your house'], ['Get more garden plots', 'u_land', 1, 30, 'soil', 'Shop, under Upgrades'],
  ['Pick 9 strawberries', 'h_strawberry', 9, 60, 'strawberry', 'Unlocks at level 3'], ['Build the jam pot', 'm_jam', 1, 60, 'jamM', 'Shop, under Machines'], ['Have 2 neighbours', 'pals', 2, 70, 'n_sheep', 'Shop, under Friends'], ['Bring home a pet', 'pet', 1, 60, 'kitten', 'Shop, under Friends'], ['Make your house bigger', 'house', 1, 120, 'house', 'Shop, under House'],
  ['Mend the north bridge', 'land1', 1, 120, 'bridge', 'Shop, under Upgrades'], ['Soak in the hot spring', 'soak', 1, 80, 'spring', 'On Misty Pines, to the north'], ['Welcome woolly sheep', 'm_fold', 1, 100, 'fold', 'Shop, under Machines'], ['Cuddle your animals', 'cuddle', 5, 80, 'lamb', 'Tap a sheep, a cow or a hen'], ['Get the whale sprinkler', 'm_whale', 1, 120, 'whale', 'Shop, under Machines'], ['Fill 15 spaces in your book', 'book', 15, 200, 'koi', 'Fish, butterflies and shells'],
  ['Build the windmill', 'm_mill', 1, 140, 'mill', 'Shop, under Machines'], ['Cook something tasty', 'cooked', 1, 120, 'd_soup', 'Shop, under House, then tap the kitchen'], ['Bring the mayor a hot meal', 'mealed', 1, 150, 'mayor', 'Take a home-cooked dish to him'], ['Mend the east bridge', 'land2', 1, 250, 'bridge', 'Shop, under Upgrades'], ['Catch a koi', 'b_koi', 1, 150, 'koi', 'In the pond on Blossom Isle'], ['Invite some bees', 'm_hive', 1, 200, 'hive', 'Shop, under Machines'], ['Get a cow barn', 'm_barn', 1, 200, 'barn', 'Shop, under Machines'], ['Do 12 favours', 'favour', 12, 300, 'n_pig', 'Tap a neighbour to have a chat'],
  ['Welcome three hens', 'm_coop', 1, 300, 'coop', 'Shop, under Machines'], ['Meet Bibi the helper', 'm_bot', 1, 350, 'bot', 'Shop, under Machines'], ['Have 6 neighbours', 'pals', 6, 400, 'n_penguin', 'Shop, under Friends'], ['Treat yourself at The Shiny Nest', 'posh', 1, 800, 'nest', 'Odette has new things every day'], ['Give your house a tower', 'house', 2, 500, 'house3', 'Shop, under House'], ['Make a best friend', 'best', 1, 500, 'n_panda', 'Five hearts with one neighbour'], ['Help build a dream', 'dreams', 1, 250, 'dr_penguin', 'Chat with a neighbour who likes you'], ['Wake the glowing cave', 'cave', 1, 500, 'cavemouth', 'Follow the old map in your book'], ['Pick 10 starfruit', 'h_starfruit', 10, 600, 'starfruit', 'Unlocks at level 8'], ['Fill the whole book', 'book', 25, 1000, 'petal', 'Some fish like the night, some the rain'],
];
const KEY = 'chill-island-2';
const fresh = f => ({ v: 2, farmer: f, coins: 20, xp: 0, plots: Object.fromEntries([-1, 0, 1].map(c => [c + ',9', { crop: null, g: 0, wet: 0 }])), inv: {}, keep: { stardust: true }, up: { land: 0, can: 0, pouch: 0, compost: 0, boots: 0 }, own: {}, mach: {}, stat: {}, goal: 0, tod: .08, sel: '', last: 'turnip', music: true, fx: true, at: Date.now(),
  day: 0, season: null, pet: null, pets: {}, fed: 0, mail: '', met: 0, heard: -1, hat: null, fit: null, worn: {}, lands: {}, pals: {}, book: {}, size: {}, house: 0, wall: 'w_cream', walls: { w_cream: 1 }, floors: { f_stone: 1 }, store: {}, trips: { n: 0, day: 0, last: null }, nest: null, paper: 0,
  items: [{ k: 'house', x: -3.9, z: 5.85, r: 0 }, { k: 'stall', x: 3.25, z: 5.85, r: 0 }, { k: 'mailbox', x: -1.3, z: 8.45, r: 0 }, { k: 'bed', x: -2.6, z: -1.95, r: 0 }, { k: 'rug', x: .65, z: 0, r: 0 }, { k: 'plantpot', x: 3.25, z: -2.6, r: 0 }],
  floor: Object.fromEntries(['-3,6', '-3,7', '-2,7', '-1,7', '0,7', '1,7', '2,7', '2,6', '0,8'].map(k => [k, 'f_stone'])) });
let S = null, playing = false, hasSave = false;
const level = () => { let l = 1; while (l < LEVELS.length && S.xp >= LEVELS[l]) l++; return l; };
const nf = n => n >= 1e5 ? (n / 1e3).toFixed(0) + 'k' : Math.round(n).toLocaleString(lang === 'pl' ? 'pl-PL' : 'en-US');
const bump = (k, n = 1) => { S.stat[k] = (S.stat[k] || 0) + n; };
const kinds = () => new Set([...S.items.map(i => i.k), ...Object.keys(S.store).filter(k => S.store[k])].filter(k => KIND[k]?.cost)).size;
const charm = () => 1 + Math.min(.5, kinds() * .02) + (S.farmer === 'fox' ? .1 : 0);
const price = k => Math.max(1, Math.round(ITEMS[k].sell * charm()));
const growth = p => (S.fed > 0 ? 1.5 : 1) * (1 + .2 * S.up.compost) * (p.wet ? (S.farmer === 'duck' ? 1.15 : 1) : .35) / CROPS[p.crop].t;

/* ---------- icons: photographed from the models ---------- */
const ICON = {};
const EXTRA = {
  can: b => b.at(0, 0, 0, .9, 0, 0, canModel), pouch: b => { b.s('#e3a76c', 0, .3, 0, .32, .32, .26); b.c('#c98650', 0, .58, 0, .16, .2, .12); b.s('#e3a76c', 0, .68, 0, .22, .08, .18); b.at(0, .3, .25, 0, 0, 0, SPROUT, 1); },
  compost: b => { b.b('#c98f5c', 0, .28, 0, .8, .56, .6, .06); b.s('#8a5f4a', 0, .56, 0, .36, .16, .26); b.at(0, .66, 0, .4, 0, 0, SPROUT, 1.7); },
  boots: b => { for (const s of [-1, 1]) { b.c('#ff7e93', s * .2, .34, 0, .13, .13, .4); b.s('#ff7e93', s * .2, .13, .08, .15, .13, .23); b.c('#fff6ea', s * .2, .54, 0, .15, .15, .09); } },
  lights: b => { for (let i = 0; i < 5; i++) { const x = -.6 + i * .3, y = .7 - .25 * Math.cos((i - 2) * .7); b.s(['#ffd668', '#ff9fb8', '#8fd6c4', '#ffd668', '#c9a4f0'][i], x, y - .12, 0, .1, .13, .1); b.c('#a97955', x, y, 0, .05, .05, .07); if (i < 4) { const y2 = .7 - .25 * Math.cos((i - 1) * .7); b.c('#a97955', x + .15, (y + y2) / 2 + .03, 0, .014, .014, .32, [0, 0, -PI / 2 + Math.atan2(y2 - y, .3)]); } } },
};
function shootIcons() {
  const bend = BEND.value.y; BEND.value.y = 0;
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); r.setSize(168, 168, false); r.setPixelRatio(1);
  const s = new THREE.Scene(), c = new THREE.PerspectiveCamera(24, 1, .1, 50), k = new THREE.DirectionalLight('#fff1d8', 2.5); k.position.set(-2, 4, 4); s.add(k, new THREE.HemisphereLight('#eef8ff', '#e8d6c0', 2));
  const shot = (n, o, yaw = .45, dy = 0, zoom = 1) => {
    const g = new THREE.Group(); g.add(o); s.add(g); g.rotation.y = yaw; g.updateMatrixWorld(true);
    const q = new THREE.Box3().setFromObject(g).getBoundingSphere(new THREE.Sphere()), d = q.radius / Math.sin(12 * PI / 180) * .93 / zoom;
    c.position.set(q.center.x, q.center.y + dy * q.radius + d * .38, q.center.z + d * .92); c.lookAt(q.center.x, q.center.y + dy * q.radius, q.center.z); r.render(s, c); ICON[n] = r.domElement.toDataURL(); s.remove(g);
  };
  const m = g => new THREE.Mesh(g, softMat());
  for (const n in ITEM) shot(n, m(itemGeo(n)));
  for (const n in EXTRA) shot(n, m(make(EXTRA[n], .08)), n === 'can' ? 0 : .3);
  for (const k in BUGS) { const g = m(model('bug_' + k, 0)); g.rotation.set(.95, 0, .25); shot('bug_' + k, g, 0, 0, 1.15); }; for (const k in PALS) shot('n_' + k, makeFarmer(k), .3, .28, 1.35); for (const k of ['shell0', 'shell1', 'shell2']) shot(k, m(model(k)));
  shot('bridge', m(model('bridge')), .5); shot('spring', m(make(b => { b.c('#8fdcea', 0, .1, 0, .75, .75, .12); for (let i = 0; i < 10; i++) b.s(i % 2 ? '#cfc4c9' : '#e8dfdf', Math.cos(i * .628) * .8, .14, Math.sin(i * .628) * .8, .24, .2, .22); for (const x of [-.3, 0, .3]) b.s('#fff', x, .55 + Math.abs(x) * .4, 0, .07, .2, .07); })));
  for (const n of ['bot', 'kitten', 'puppy', 'duckling', 'house3', ...Object.keys(FLOOR), ...Object.keys(KIND).filter(k => !['jam', 'mill', 'lights'].includes(k))]) shot(n, m(model(n)));
  shot('jamM', m(model('jam'))); { const g = new THREE.Group(), l = m(model('sails')); l.position.set(0, 2.95, 1.1); g.add(m(model('mill', .1)), l); shot('mill', g, .4); }
  shot('soil', m(make(b => { b.at(0, 0, 0, 0, 0, 0, MODEL.soil); b.at(0, .1, 0, 0, 0, 0, SPROUT, 2.4); })));
  for (const f in FARMERS) shot('f_' + f, makeFarmer(f), .3, .28, 1.35);
  shot('lamb', wrap(m(model('lamb')), at(m(model('lamb_head')), 0, .33, .62)), .6); const nude = k => m(make(b => k === 'straw' ? hat(b, '#ff6f91') : k === 'none' ? b.ring('#e8d8cc', 0, .3, 0, .3, .8, [0, 0, 0]) : HATS[k](b), .05)); for (const k in CLOTHES) CLOTHES[k].hat ? shot('w_' + k, nude(k), .35) : (() => { const f = makeFarmer('bunny', { fit: k, hat: 'none' }); f.userData.P.rod.removeFromParent(); f.userData.P.can.removeFromParent(); shot('w_' + k, f, .3, -.25, 1.5); })();
  for (const g of GUESTS) shot('g_' + g.who, makeFarmer(g.who, g.look), .3, .28, 1.35); shot('moe', m(model('moe')), .55); shot('skylantern', m(model('skylantern', 0))); { const g = new THREE.Group(), o = new THREE.Mesh(GEO.s, new THREE.MeshBasicMaterial({ color: '#bfe9f5', transparent: true, opacity: .55 })), q = m(itemGeo('apple')); o.scale.setScalar(.6); q.position.y = -.3; g.add(q, o); shot('bubble', g); } ICON.guest = ICON['g_' + GUESTS[Math.floor(dayNo() / EVENTS.length) % GUESTS.length].who];
  shot('bottle', m(model('bottle')), .3); shot('cavemouth', m(model('cavemouth')), .2); shot('mapbit', m(make(b => b.at(0, 0, 0, 0, 1.1, .1, b => { b.b('#f3dfb4', 0, 0, 0, .9, .03, .7, .01); b.b('#9fc47f', -.1, .02, 0, .5, .02, .36, .01); for (const s of [-1, 1]) b.b('#e0484f', .2, .04, .05, .3, .02, .07, .01, [0, s * .78, 0]); }), 0)), 0);
  shot('odette', makeOdette(), .25, .12, 1.25); shot('nest', wrap(m(model('nest', .1)), m(model('nestglow', 0))), .3); shot('dock', makeRide(), .3); for (const k in ISLES) shot('r_' + k, m(model('r_' + k)), .3, .1, 1.1);
  { const c = q => new THREE.MeshLambertMaterial({ color: q, transparent: true, opacity: .4 }), s = (n, ...q) => shot(n, wrap(m(model(n, .1)), ...q)), o = (g, q, x, y, z, a, b = a, d = a) => { const e = new THREE.Mesh(g, q); e.position.set(x, y, z); e.scale.set(a, b, d); return e; }; s('carousel', m(model('carouseltop')), ...[0, 1, 2, 3].map(i => { const p = m(model('pony' + i)), a = i * PI / 2; p.position.set(Math.cos(a) * .78, .45, Math.sin(a) * .78); p.rotation.y = -a; return p; })); s('globe', o(GEO.s, c('#cfeeff'), 0, 1.02, 0, .8)); { const d = m(model('ballerina')); d.position.set(0, .82, .05); s('musicbox', d); } s('sv_cloud', ...svCloud(m)); s('sv_shroom', ...svShroom()); s('aurora', o(GEO.s, new THREE.MeshLambertMaterial({ color: '#a8a0f5', emissive: '#6a5fd0' }), 0, .82, 0, .27, .6, .27)); s('jukebox', m(model('jukeglow', 0))); }
  shot('mayor', makeMayor(), .25, .1, 1.3);
  r.dispose(); r.forceContextLoss(); BEND.value.y = bend;
}

const iconOf = k => k === 'jam' ? 'jamM' : k;

/* ---------- garden: a plot can be on any open grass ---------- */
const plots = [], byKey = {}, soilMat = softMat(), wetMat = softMat({ color: '#b48f8c' });
const ringMat = new THREE.MeshBasicMaterial({ color: '#fff6c9', transparent: true, opacity: .9 });
const marks = Array.from({ length: 45 }, () => { const m = new THREE.Mesh(new THREE.TorusGeometry(.5, .035, 6, 28), ringMat); m.rotation.x = PI / 2; m.position.y = .2; m.visible = m.frustumCulled = false; scene.add(m); return m; });
function addPlot(key, isNew) {
  const [c, r] = key.split(',').map(Number), x = c * CELL, z = r * CELL, g = new THREE.Group(); g.position.set(x, 0, z);
  const soil = mesh(model('soil', .1), soilMat, false), plant = mesh(plantGeo('turnip', -1)), drop = mesh(model('drop', 0), MAT, false, false); plant.position.y = .12; plant.rotation.y = (Math.abs(c * 7 + r * 3) % 5) * .25 - .5; plant.visible = drop.visible = false; g.add(soil, plant, drop); scene.add(g);
  const p = { c, r, x, z, key, g, soil, plant, drop, pop: 0, lean: 0, rise: isNew ? 0 : 1 }; plots.push(p); byKey[key] = p; return p;
}
function removePlot(p) { p.g.removeFromParent(); plots.splice(plots.indexOf(p), 1); delete byKey[p.key]; delete S.plots[p.key]; refreshWild(); }
const st = p => { const s = S.plots[p.key]; return s && s.crop ? s : null; };
const need = p => { const s = st(p); return !S.plots[p.key] ? null : !s ? 'plant' : s.g >= 1 ? 'pick' : !s.wet ? 'water' : null; };
function refreshWild() {
  const R = S.items.filter(i => !KIND[i.k].room).map(i => { const [w, d] = size(i); return [i.x, i.z, w / 2, d / 2]; });
  clearWild((x, z) => { const k = cellOf(x) + ',' + cellOf(z); return S.plots[k] || S.floor[k] || R.some(([a, b, w, d]) => Math.abs(a - x) < w && Math.abs(b - z) < d); });
}
function drawPlots(dt, t) {
  for (const p of plots) {
    p.rise = Math.min(1, (p.rise ?? 1) + dt * 2); p.g.scale.setScalar(p.rise < 1 ? 1 + Math.sin(p.rise * PI) * .15 - (1 - p.rise) : 1);
    const s = st(p); p.soil.material = s && s.wet ? wetMat : soilMat; p.plant.visible = !!s; p.drop.visible = playing && !!s && !s.wet && s.g < 1;
    if (p.drop.visible) p.drop.position.set(0, .95 + Math.sin(t * 2.4 + p.c) * .06, .1);
    p.pop = Math.max(0, p.pop - dt * 2.2);
    if (!s) { p.shown = null; continue; }
    const ph = s.g >= 1 ? 1 : s.g > .3 ? 0 : -1, id = s.crop + ph;
    if (p.shown !== id) { p.plant.geometry = plantGeo(s.crop, ph); if (p.shown && p.shown.startsWith(s.crop)) p.pop = 1; p.shown = id; }
    const base = ph === 1 ? 1 : ph === 0 ? .62 + (s.g - .3) * .75 : .8 + s.g * 2, k = Math.sin(p.pop * PI) * .22, br = ph === 1 ? Math.sin(t * 2.6 + p.c + p.r) * .025 : 0;
    p.plant.scale.set(base * (1 + k * .5 - br * .5), base * (1 + k + br), base * (1 + k * .5 - br * .5));
    const dx = p.x - me.position.x, dz = p.z - me.position.z, dd = Math.hypot(dx, dz), l = playing && !inside ? clamp(1 - dd / .95) * .5 : 0; p.lean = lerp(p.lean, l, Math.min(1, dt * 9));
    const wind = Math.sin(t * 1.5 + p.x * .7 + p.z * .4) * .045; p.plant.rotation.z = wind - (dx / (dd || 1)) * p.lean; p.plant.rotation.x = wind * .5 + (dz / (dd || 1)) * p.lean;
    if (ph === 1 && !REDUCED && Math.random() < dt * .18) Parts.add('#fff3b8', p.x + Math.random() * .8 - .4, .5 + Math.random() * .6, p.z + .2, 0, .5, 0, .8, .05, 0);
  }
}

/* ---------- machines and the special decorations ---------- */
const bubbleTex = {};
function bubbleTexture(icon, bg) { const k = icon + bg; if (bubbleTex[k]) return bubbleTex[k]; const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), t = bubbleTex[k] = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const i = new Image(); i.onload = () => { g.fillStyle = 'rgba(100,70,90,.25)'; g.beginPath(); g.arc(64, 62, 54, 0, 7); g.fill(); g.fillStyle = bg; g.beginPath(); g.arc(64, 57, 53, 0, 7); g.fill(); g.beginPath(); g.moveTo(46, 100); g.lineTo(82, 100); g.lineTo(64, 126); g.fill(); g.drawImage(i, 18, 10, 92, 92); t.needsUpdate = true; }; i.src = ICON[icon]; return t; }
function bubble(h) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthTest: false })); s.userData.y = h; s.visible = false; s.renderOrder = 5; scene.add(s); return s; }
const one = (n, ao = .1) => mesh(model(n, ao)), wrap = (...m) => { const g = new THREE.Group(); g.add(...m); return g; };
const BUILD = {
  hall: () => buildHall(),
  house() { const big = S.house > 1, g = wrap(mesh(model(big ? 'house3' : 'house', .1), ROOFY), mesh(model(big ? 'house3Glow' : 'houseGlow', 0), GLOW, false, false)); g.scale.setScalar(S.house ? 1 : .86); [-1.1, 1.1].forEach(x => glow(x, 1.2, 1.7, 2, g)); return { g }; },
  jam() { const g = one('jam'); glow(0, .3, .5, 1.8, g); return { g, bub: bubble(2.5) }; },
  mill() { const l = one('sails', 0), g = wrap(one('mill'), l); l.position.set(0, 2.95, 1.12); return { g, l, bub: bubble(5.3) }; },
  hive() { const bees = [0, 1, 2, 3, 4].map(() => { const b = mesh(model('bee', 0), MAT, false, false); scene.add(b); return b; }); return { g: one('hive'), bees, extra: bees, bub: bubble(2.4) }; },
  coop() { const hens = [0, 1, 2].map(i => { const h = one('chicken'); h.userData = { w: 0, i, fresh: 1 }; scene.add(h); return h; }); return { g: one('coop'), hens, extra: hens, bub: bubble(3.1) }; },
  fold: () => herd('fold'), barn: () => herd('barn'),
  lantern() { const g = wrap(one('lantern'), mesh(make(b => b.b('#fff', .32, 1.2, 0, .17, .26, .17, .05), 0), GLOW, false, false)); g.children.forEach(c => c.position.x = -.14); glow(.18, 1.2, 0, 2.6, g); return { g }; },
  lampf() { const g = one('lampf'); glow(0, 1.5, 0, 3.4, g); return { g }; },
  campfire() { const f = mesh(model('flame', 0), new THREE.MeshBasicMaterial({ vertexColors: true }), false, false), g = wrap(one('campfire'), f); f.position.y = .1; glow(0, .5, 0, 3.4, g); return { g, flame: f }; },
  fireplace() { const f = mesh(model('flame', 0), new THREE.MeshBasicMaterial({ vertexColors: true }), false, false), g = wrap(one('fireplace'), f); f.position.set(0, .12, .26); glow(0, .5, .5, 3, g); return { g, flame: f }; },
  lighthouse() { const g = wrap(one('lighthouse'), mesh(model('lamp', 0), GLOW, false, false)); glow(0, 4.6, 0, 5.5, g); return { g }; },
  scarecrow() { return { g: one('scarecrow'), sway: 1 }; },
  cherry() { const g = one('cherry'); return { g, petals: 1 }; },
  lights() {
    const g = new THREE.Group(), cs = ['#ffd98a', '#ffa9bd', '#a5ecd6', '#d3b5ff'], W = 2.1, wire = new Build(), f = u => [lerp(-W, W, u), 2.68 - Math.sin(u * PI) * .7]; for (const s of [-1, 1]) g.add(at(one('pole'), s * W, 0));
    for (let i = 0; i < 10; i++) { const a = f(i / 10), b = f((i + 1) / 10); wire.c('#a97955', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0, .015, .015, Math.hypot(b[0] - a[0], b[1] - a[1]) + .01, [0, 0, Math.atan2(b[1] - a[1], b[0] - a[0]) - PI / 2]); if (i) { const m = mesh(make(q => q.s('#fff', 0, 0, 0, .075, .1, .075), 0), new THREE.MeshBasicMaterial({ color: cs[i % 4] }), false, false); m.position.set(a[0], a[1] - .11, 0); g.add(m); if (i % 2) glow(a[0], a[1] - .1, 0, 1.2, g); } } g.add(mesh(wire.build(0), MAT, false, false)); return { g };
  },
};
for (const k in PALS) BUILD['home_' + k] = () => palWin(k); for (const k in DREAM) BUILD['dr_' + k] = () => buildDream(k); Object.assign(BUILD, RARE, SVB, { nest: BUILD_NEST, dock: BUILD_DOCK }); BUILD.moonlamp = () => { const g = one('moonlamp', 0); glow(.06, 1.4, .1, 2.8, g); return { g }; };
let bot = null;
const hens = () => things.flatMap(o => o.hens || []);
function setupWorld() {
  while (things.length) dropThing(things[0]); while (plots.length) { plots[0].g.removeFromParent(); delete byKey[plots[0].key]; plots.shift(); } bot?.removeFromParent(); bot = null;
  placeHall(); S.items.forEach(i => addThing(i)); for (const k in S.plots) addPlot(k); if (S.own.bot) addBot(); buildRoom(); drawFloors(); drawBridges(); refreshWild(); rebuildNav(); syncPals(); syncPet(); syncMayor(); syncTale(); syncDay(); seasonNow = S.season ?? Math.floor(S.day / 2) % 4;
}
function addBot() { bot = at(one('bot'), me.position.x + 1, me.position.z + .4); bot.userData = { w: 1, home: [snapTo(me.position.x + 1), snapTo(me.position.z + .4)] }; scene.add(bot); }
const isPlaced = k => S.items.some(i => i.k === k);

function tickFarm(dt) {
  for (const k in S.plots) { const s = S.plots[k]; if (s.crop && s.g < 1) s.g = Math.min(1, s.g + growth(s) * dt); }
  for (const id in S.mach) {
    const m = S.mach[id], d = MACH[id]; if (!isPlaced(id)) continue;
    if (d.inn ? m.q > 0 : m.done < d.max) { m.p += dt / d.t * (id === 'hive' && Object.values(S.plots).some(s => s.crop === 'sunflower') ? 1.6 : 1); while (m.p >= 1 && (d.inn ? m.q > 0 : m.done < d.max)) { m.p--; m.done++; if (d.inn) m.q--; } if (d.inn ? !m.q : m.done >= d.max) m.p = 0; }
  }
}
let whaleT = 0, smokeT = 0;
function animatePlaces(dt, t) {
  for (const o of things) {
    const id = o.k, m = S.mach[id], d = MACH[id], { x, z } = o.it;
    if (o.grow < 1) { o.grow = Math.min(1, o.grow + dt * 1.8); const g = o.grow; o.g.scale.setScalar(Math.max(.01, (1 + 2.2 * (g - 1) ** 3 + 1.2 * (g - 1) ** 2) * o.base)); }
    else if (o.jig > 0) { o.jig = Math.max(0, o.jig - dt * 2.4); const j = Math.sin(o.jig * PI * 3) * .07 * o.jig; o.g.scale.set(o.base * (1 - j), o.base * (1 + j), o.base * (1 - j)); }
    o.anim?.(t, dt, o); if (o.sway) o.g.rotation.z = Math.sin(t * 1.2) * .03;
    if (o.flame) o.flame.scale.set(1 + Math.sin(t * 13) * .08, 1 + Math.sin(t * 9 + 1) * .16, 1);
    if (o.l) o.l.rotation.z -= dt * (m.q ? 1.9 : .35);
    if (!inside) {
      if (id === 'house' && (smokeT -= dt) < 0) { smokeT = .7; const k = o.base, [a, b] = spin(o.it, 1.05 * k, -.5 * k); Parts.add('#fff', a, 4 * k, b, .25, .7, .05, 2.4, .2, 0); }
      if (id === 'jam' && m.q && Math.random() < dt * 4) Parts.add(Math.random() < .5 ? '#ffe3ea' : '#fff', x + Math.random() * .5 - .25, 1.3, z, 0, .8, 0, 1.3, .12, 0);
      if (id === 'fountain' && Math.random() < dt * 26) { const a = Math.random() * 6.28, q = .5 + Math.random() * .5; Parts.add('#c9f1fb', x, 1.55, z, Math.cos(a) * q, 1.9, Math.sin(a) * q, .72, .05, 7); }
      if (id === 'campfire' && Math.random() < dt * 3) Parts.add('#ffcf7a', x, .6, z, Math.random() * .4 - .2, 1, 0, .9, .045, 0);
      if (o.petals && !REDUCED && Math.random() < dt * 2) Parts.add(Math.random() < .5 ? '#ffc9d8' : '#ffb3c8', x + Math.random() * 2.4 - 1.2, 1.8 + Math.random() * 1.2, z + Math.random() * 1.6 - .8, .5, -.1, .2, 4, .075, .12, .35);
    }
    o.bees?.forEach((b, i) => { const a = t * (.9 + i * .13) + i * 1.3, r = .9 + i * .22; b.position.set(x + Math.cos(a) * r, 1 + Math.sin(t * 2.3 + i) * .3, z + Math.sin(a) * r); b.rotation.y = -a; b.visible = night < .8; });
    if (o.bub) { const has = d.inn && !m.q && !m.done && (S.inv[d.inn] || 0) >= d.k; o.bub.visible = m.done > 0 || !!has; if (o.bub.visible) { const tex = m.done ? bubbleTexture(d.out, '#fffaf3') : bubbleTexture(d.inn, '#d9f3e4'); if (o.bub.material.map !== tex) { o.bub.material.map = tex; o.bub.material.needsUpdate = true; } o.bub.position.set(x, o.bub.userData.y + Math.sin(t * 2.5) * .08, z); o.bub.scale.setScalar(1.15 + Math.sin(t * 5) * .02); } }
    o.hens?.forEach(h => tickHen(h, o.it, dt, t));
  }
  if (isPlaced('whale') && (whaleT -= dt) < 0) { const p = plots.find(p => st(p) && !st(p).wet && st(p).g < 1); whaleT = .55; if (p) { if (!inside) spout(p); st(p).wet = 1; } }
  if (bot) tickBot(dt, t);
}
function tickHen(h, home, dt, t) {
  const u = h.userData; if (u.fresh || Math.hypot(h.position.x - home.x, h.position.z - home.z) > 9) { u.fresh = 0; const [a, b] = spin(home, u.i * (u.gap || .8) - .8, u.gap ? 2.3 : 2); h.position.set(a, 0, b); u.tx = a; u.tz = b; }
  const dx = u.tx - h.position.x, dz = u.tz - h.position.z, dd = Math.hypot(dx, dz);
  if (dd > .08) { h.position.x += dx / dd * dt * .7; h.position.z += dz / dd * dt * .7; h.rotation.y = turn(h.rotation.y, Math.atan2(dx, dz), dt * 7); h.position.y = Math.abs(Math.sin(t * 11 + u.i)) * .05; if (u.head) { u.head.rotation.set(Math.sin(t * 5.5) * .06, 0, 0); h.rotation.z = Math.sin(t * 11 + u.i) * .035; } else h.rotation.x = 0; }
  else { h.position.y = u.hop > 0 ? Math.sin((u.hop -= dt * 2) * PI) * .4 : 0; u.w -= dt; if (u.head) { h.rotation.z = 0; const eat = u.look > 0 ? (u.look -= dt, -.15) : Math.sin(t * .5 + u.i * 2.6) > .1 ? .75 + Math.sin(t * 7) * .05 : 0; u.head.rotation.x = lerp(u.head.rotation.x, eat, Math.min(1, dt * 4)); u.head.rotation.y = lerp(u.head.rotation.y, eat ? 0 : Math.sin(t * .8 + u.i) * .4, Math.min(1, dt * 3)); u.head.rotation.z = u.look > 0 ? Math.sin(t * 6) * .12 : 0; } else h.rotation.x = Math.sin(t * 5 + u.i * 2) > .55 ? .45 : 0; if (u.w < 0) { u.w = 1 + Math.random() * 3.5; const x = home.x + Math.random() * 7 - 3.5, z = home.z + Math.random() * 7 - 3.5; if (isGrass(x, z) && (navIn || clearLine(h.position.x, h.position.z, x, z))) { u.tx = x; u.tz = z; } } }
}
function spout(p) { const o = thing('whale'); if (!o) return; const { x, z } = o.it; const far = Math.min(1, 9 / (Math.hypot(p.x - x, p.z - z) || 1)); for (let i = 0; i < 9; i++) { const T = 1 + i * .02, g = 9; Parts.add(i % 3 ? '#9adcf7' : '#e9faff', x, 1.25, z, ((p.x - x) * far + Math.random() * .7 - .35) / T, (g * T * T / 2 - 1.1) / T, ((p.z - z) * far + Math.random() * .7 - .35) / T, T, .075, g); } }
function tickBot(dt, t) {
  const u = bot.userData; bot.position.y = Math.max(-.2, surfaceY(bot.position.x, bot.position.z)) + Math.abs(Math.sin(t * 6)) * .02 + (u.hop > 0 ? Math.sin((u.hop -= dt * 2) * PI) * .4 : 0); if (u.w > 0) { u.w -= dt; bot.rotation.z = Math.sin(t * 20) * .05; return; } bot.rotation.z = Math.sin(t * 2) * .02;
  if (!u.p || !st(u.p) || st(u.p).g < 1) { let best = 1e9; u.p = null; for (const p of plots) if (st(p) && st(p).g >= 1) { const d = Math.hypot(p.x - bot.position.x, p.z - bot.position.z); if (d < best) { best = d; u.p = p; } } }
  const [tx, tz] = u.p ? [u.p.x + .1, u.p.z + .62]  : u.home, dx = tx - bot.position.x, dz = tz - bot.position.z, d = Math.hypot(dx, dz);
  if (d > .08) { const v = Math.min(d, dt * 2.6); bot.position.x += dx / d * v; bot.position.z += dz / d * v; bot.rotation.y = turn(bot.rotation.y, Math.atan2(dx, dz), dt * 8); }
  else if (u.p) { const p = u.p; pick(p, bot.position, true); const c = CROPS[S.last]; const seed = S.coins >= c.cost && (c.se === undefined || c.se === seasonNow) ? S.last : 'turnip'; S.coins -= CROPS[seed].cost; S.plots[p.key] = { crop: seed, g: 0, wet: 0 }; bump('plant'); u.w = .45; u.p = null; hud(); }
  else bot.rotation.y = turn(bot.rotation.y, 0, dt * 3);
}
const turn = (a, b, k) => { let d = (b - a) % (PI * 2); if (d > PI) d -= PI * 2; if (d < -PI) d += PI * 2; return a + d * Math.min(1, k); };

/* ---------- the farmer ---------- */
let me = new THREE.Group(), queue = [], walk = null, focus = null, busy = 0, route = null, routeFor = null, routeT = 0;
const keys = {};
function setFarmer(id) { const old = me; me = makeFarmer(id, S); me.traverse(o => { o.frustumCulled = false; }); me.position.copy(old.position); me.rotation.y = old.rotation.y; old.removeFromParent(); stage().add(me); }
const area = (p, l) => l === 0 ? [p] : plots.filter(q => Math.abs(q.c - p.c) <= 1 && Math.abs(q.r - p.r) <= (l > 1 ? 1 : 0));
const seedNow = () => S.sel || S.last;
function broke(quiet) { if (CROPS[seedNow()].cost <= S.coins) return false; if (!quiet) { toast(ICON[seedNow()], 'Not enough coins yet', 'Turnip seeds are always free.'); Sound.play('nope'); } return true; }
function enqueue(p, quiet) {
  const n = need(p); if (!n) { if (!quiet) peek(p); return; } if (n === 'plant' && broke(quiet)) return;
  if (queue.some(q => q.p === p)) return; walk = null; queue.push({ p }); if (!quiet) Sound.play('tap');
}
let fullTold = false;
function enqueueCell(c, r, quiet) {
  const key = c + ',' + r; if (queue.some(q => q.key === key) || !canTill(c, r) || broke(quiet)) return false;
  if (plots.length + queue.filter(q => q.key).length >= PLOTS[S.up.land]) { if (!quiet && !fullTold) { fullTold = true; toast(ICON.soil, 'Your garden is full for now', S.up.land < 3 ? 'The shop has more garden plots.' : 'You can clear a plot while decorating.'); } return false; }
  walk = null; queue.push({ key, x: c * CELL, z: r * CELL }); if (!quiet) Sound.play('tap'); return true;
}
function goTo(k) { const o = thing(k); if (!o) return; if (inside && !KIND[k].room) leaveHouse(); queue = [{ o }]; walk = null; Sound.play('tap'); }
function pick(p, from, byBot) {
  const s = st(p), c = CROPS[s.crop], n = !byBot && S.farmer === 'bear' && Math.random() < .15 ? 2 : 1;
  S.inv[s.crop] = (S.inv[s.crop] || 0) + n; bump('h_' + s.crop, n); bump('pick', n); S.plots[p.key] = { crop: null, g: 0, wet: 0 };
  fly(s.crop, p, from); Parts.burst(['#8fd46a', '#b98f6d', '#fff3b8'], p.x, .35, p.z, 8, 1.6, .06);
  float(n > 1 ? '+2 lucky!' : '+1', p.x, 1.2, p.z); gain(c.xp * n); if (!byBot || Math.random() < .3) Sound.play('pick'); hud();
}
function doPlot(p) {
  const n = need(p), P = me.userData; if (!n) return 0; P.P.can.visible = n === 'water'; P.act = n === 'water' ? .5 : .28;
  if (n === 'plant') { let k = 0; for (const q of area(p, S.up.pouch)) { const c = CROPS[seedNow()]; if (st(q) || (q !== p && S.up.pouch === 0) || S.coins < c.cost) continue; S.coins -= c.cost; S.plots[q.key] = { crop: seedNow(), g: 0, wet: wetness > .5 ? 1 : 0 }; q.pop = 1; k++; Parts.burst(['#a8745a', '#b9846a'], q.x, .25, q.z, 6, 1.1, .055); } if (!k) return 0; S.last = seedNow(); bump('plant', k); Sound.play('plant'); hud(); return .26; }
  if (n === 'water') { for (const q of area(p, S.up.can)) { const s = st(q); if (!s || s.wet || s.g >= 1) continue; s.wet = 1; q.pop = .8; bump('water'); for (let i = 0; i < 9; i++) Parts.add(i % 3 ? '#8fd6f5' : '#e9faff', q.x + Math.random() * .8 - .4, 1.05 + Math.random() * .3, q.z + Math.random() * .7 - .35, 0, -.4, 0, .45, .055, 7); } Sound.play('water'); checkGoal(); return .46; }
  pick(p, me.position); return .2;
}
function arrive(o) {
  const id = o.k, m = S.mach[id], d = MACH[id], at_ = [o.it.x, o.it.z]; me.userData.act = .3; me.userData.P.can.visible = false; o.jig = 1;
  if (id === 'stall') { sellAll(); return .5; } if (id === 'nest') return openNest(); if (id === 'dock') { openSheet('fly'); return .2; }
  if (id === 'house') { enterHouse(); return .3; }
  if (id === 'bed') { fade(() => { bump('slept'); S.day++; S.tod = .03; me.userData.hop = 1; toast(ICON.bed, 'Good morning', 'You slept wonderfully.'); }); Sound.play('build'); return .6; }
  if (id === 'hall') { toast(ICON.hall, 'Town hall', any_(['Open on every day that ends in Y.', 'Please take a number. The number is seven.', 'The mayor is out. He is right there, but he is out.'])); Sound.play('chirp'); return .3; }
  if (id === 'stove') { openSheet('cook'); return .2; }
  if (KIND[id].dream) return useDream(KIND[id].dream, o); if (id === 'mailbox') return openMail(); if (id === 'wardrobe') { tab = 'wear'; openSheet('shop'); Sound.play('tap'); return .2; }
  if (id === 'radio') { S.music = !S.music; Sound.toggle('music'); toast(ICON.radio, S.music ? 'Music on' : 'Music off', ''); return .3; }
  if (id === 'whale') { spout({ x: at_[0] + 2, z: at_[1] + 1.4 }); Sound.play('water'); me.userData.wave = 1; return .4; }
  if (!m) { float(any_(['So cozy', 'Lovely', 'Just right', 'Pretty']), at_[0], 1.6, at_[1]); if (!inside) Parts.burst(['#ff8fa6', '#ffc0d2'], at_[0], 1.2, at_[1], 5, 1.2, .08); Sound.play('chirp'); return .2; } let did = false;
  if (m.done) { S.inv[d.out] = (S.inv[d.out] || 0) + m.done; bump('g_' + d.out, m.done); float('+' + m.done, at_[0], 2, at_[1]); fly(d.out, { x: at_[0], z: at_[1] }, me.position); gain(m.done * (d.inn ? 9 : 6)); m.done = 0; did = true; Sound.play('pick'); }
  if (d.inn) { const n = Math.min(Math.floor((S.inv[d.inn] || 0) / d.k), d.max - m.q); if (n > 0) { S.inv[d.inn] -= n * d.k; m.q += n; fly(d.inn, { x: me.position.x, z: me.position.z }, { x: at_[0], y: 1.2, z: at_[1] }); if (!did) Sound.play('plant'); did = true; toast(ICON[d.out], 'Making ' + count(n, d.out), 'Ready in about ' + Math.round(n * d.t) + ' seconds.'); } }
  if (!did) { if (d.inn && !m.q) toast(ICON[d.inn], `Bring ${d.k} ${MANY[d.inn]}`, `You have ${S.inv[d.inn] || 0} in your basket.`); else toast(ICON[d.out], 'Still working', 'Come back in a little while.'); }
  hud(); return .3;
}
const any_ = a => a[Math.floor(Math.random() * a.length)];
function sellAll() {
  const P0 = [thing('stall').it.x, thing('stall').it.z];
  let sum = 0, n = 0; const kept = [];
  for (const k in S.inv) { if (!S.inv[k]) continue; if (S.keep[k]) { kept.push(count(S.inv[k], k)); continue; } sum += price(k) * S.inv[k]; n += S.inv[k]; S.inv[k] = 0; }
  if (!n) { toast(ICON.turnip, kept.length ? 'Only kept items left' : 'Your basket is empty', kept.length ? 'Open the basket to change what you keep.' : 'Pick something ripe, or look for shells on the beach.'); return; }
  S.coins += sum; bump('sold', n); bump('earned', sum); float('+' + nf(sum) + ' coins', P0[0], 3.6, P0[1]); Sound.play('coin'); for (let i = 0; i < Math.min(18, 5 + n); i++) Parts.add(i % 2 ? '#ffd257' : '#ffe48e', P0[0] + Math.random() * 1.6 - .8, 1.3, P0[1] + 1, Math.random() * 2 - 1, 3 + Math.random() * 1.6, Math.random() * 1.2, .9, .11, 8, .5);
  if (kept.length) toast(ICON[Object.keys(S.keep).find(k => S.keep[k] && S.inv[k])], 'Sold', 'Kept ' + kept.join(', ') + '.'); me.userData.hop = 1; hud(); save();
}
function shakeTree(q) {
  q.shake = 1; me.userData.act = .4; Sound.play('water'); bump('shaken'); const top = q.h * q.s; for (let i = 0; i < 9; i++) Parts.add(i % 2 ? '#8fd46a' : '#6fbf62', q.x + Math.random() * 1.6 - .8, top * .75, q.z + Math.random() * 1.2 - .4, Math.random() - .5, .4, Math.random() * .5, 1.4, .09, 2.2, .3);
  if (q.cd > 0) { checkGoal(); hud(); return; } q.cd = 80; gain(1);
  if (q.kind === 'apple') { const n = 1 + (Math.random() < .5); S.inv.apple = (S.inv.apple || 0) + n; fly('apple', { x: q.x, y: 2, z: q.z }, me.position); float('+' + n, q.x, 2.2, q.z); Sound.play('pick'); }
  else if (Math.random() < .45) { const n = 3 + Math.floor(Math.random() * 6); S.coins += n; float('+' + n + ' coins', q.x, 2.2, q.z); Parts.burst(['#ffd257', '#ffe48e'], q.x, 1.4, q.z + .4, 6, 1.4, .09); Sound.play('coin'); } hud();
}
/* seashells wash up along the beach */
const shells = []; let shellT = 0;
function washUp() { for (let i = 0; i < 30; i++) { const a = Math.random() * 6.283, near = shells.length < 3 ? 1.1 + Math.random() * 1.1 : a, r = shoreR(near) - 1.5 - Math.random() * 1.1, x = Math.cos(near) * r, z = Math.sin(near) * r; if (streamD(x, z) < 2.6 || Math.abs(x - PIER[0]) < 1.4 || SOLID.some(([p, q, s]) => Math.hypot(p - x, q - z) < s + .5) || shells.some(s => Math.hypot(s.x - x, s.z - z) < 2) || S.items.some(o => !KIND[o.k].room && Math.hypot(o.x - x, o.z - z) < 2)) continue; const k = 'shell' + Math.floor(Math.random() * 3), m = at(one(k), x, z, Math.max(-.2, groundY(x, z)), Math.random() * 6, 1.5); scene.add(m); shells.push({ x, z, m, k }); return; } }
function soak() { const p = POOLS[1]; queue = [{ to: [p.x + .6, p.z + p.r + .9], face: p, fn: () => { me.position.set(p.x + .3, -.3, p.z + .4); me.rotation.y = 0; me.userData.hop = 0; bump('soak'); float('Ahh, so warm', p.x, 1.6, p.z); Sound.play('water'); Parts.burst(['#fff', '#c9f1fb'], p.x + .3, 0, p.z + .4, 14, 1.6, .08); hud(); return .3; } }]; walk = null; Sound.play('tap'); }
function tickMe(dt, t) {
  const u = me.userData, sp = 3.9 * (1 + .25 * S.up.boots) * (S.farmer === 'bunny' ? 1.2 : 1); let mv = false, dir = null;
  const kx = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0), kz = (keys.s || keys.arrowdown ? 1 : 0) - (keys.w || keys.arrowup ? 1 : 0);
  if (navIn !== inside) rebuildNav(); routeT -= dt;
  if (busy > 0) busy -= dt;
  else if ((kx || kz) && !deco.on) { stopFishing();
    queue = []; walk = routeFor = null; const l = Math.hypot(kx, kz), vx = kx / l * sp * dt, vz = kz / l * sp * dt, x = me.position.x, z = me.position.z, was = walkable(x, z); dir = [kx, kz]; mv = true;
    if (!was || walkable(x + vx, z + vz)) { me.position.x += vx; me.position.z += vz; } else if (walkable(x + vx, z)) me.position.x += vx; else if (walkable(x, z + vz)) me.position.z += vz;
    if (inside) { const [w, d] = dims(); me.position.x = clamp(me.position.x, -w + .3, w - .3); me.position.z = clamp(me.position.z, -d + .3, d - .3); }
  } else {
    while (queue.length && ((queue[0].p && !need(queue[0].p)) || (queue[0].o && !things.includes(queue[0].o)) || (queue[0].shell && !shells.includes(queue[0].shell)))) queue.shift();
    const q = queue[0], goal = q || walk; if (u.act <= 0) u.P.can.visible = false;
    if (goal) {
      if (routeFor !== goal && (q || routeT <= 0 || !route)) {
        let to; const a = q && (q.p || (q.key && q) || q.shell);
        if (q?.to) to = q.to; else if (q?.o) { const it = q.o.it, d = KIND[it.k].d / 2 + .6; to = spin(it, 0, d); if (!walkable(...to)) { const alt = [[0, -d], [KIND[it.k].w / 2 + .6, 0], [-KIND[it.k].w / 2 - .6, 0]].map(v => spin(it, ...v)).find(v => walkable(...v)); if (alt && it.k !== 'house') to = alt; } }
        else if (q?.tree) { const dx = me.position.x - q.tree.x, dz = me.position.z - q.tree.z, l = Math.hypot(dx, dz) || 1; to = [q.tree.x + dx / l * .95, q.tree.z + dz / l * .95]; }
        else if (q?.shell) to = [a.x, a.z - .3]; else if (a) to = [a.x, a.z - .72]; else to = walk;
        route = findPath(me.position.x, me.position.z, ...to); routeFor = goal; routeT = .16; const e = route[route.length - 1] || [me.position.x, me.position.z]; if (q && Math.hypot(e[0] - to[0], e[1] - to[1]) > 2.6) route = [to];
      }
      let left = sp * dt; while (route.length && left > 0) { const dx = route[0][0] - me.position.x, dz = route[0][1] - me.position.z, d = Math.hypot(dx, dz); if (d > .02) { dir = [dx, dz]; mv = true; } if (d <= left) { me.position.x = route[0][0]; me.position.z = route[0][1]; left -= d; route.shift(); } else { me.position.x += dx / d * left; me.position.z += dz / d * left; left = 0; } }
      if (!route.length && (q || routeFor === walk)) {
        if (q) {
          queue.shift(); routeFor = null; const f = q.face || q.p || q.o?.it || q.tree || q.shell || q; me.rotation.y = Math.atan2(f.x - me.position.x, f.z - me.position.z); mv = false;
          if (q.fn) busy = q.fn(); else if (q.p) busy = doPlot(q.p); else if (q.o) busy = arrive(q.o); else if (q.tree) { shakeTree(q.tree); busy = .5; }
          else if (q.shell) { const s = q.shell; shells.splice(shells.indexOf(s), 1); s.m.removeFromParent(); if (found(s.k)) toast(ICON[s.k], SHELLS.find(q => q[0] === s.k)[1], 'New in your book!'); S.inv.shell = (S.inv.shell || 0) + 1; bump('shells'); fly('shell', s, me.position); float('+1', s.x, .9, s.z); gain(1); Sound.play('pick'); hud(); u.act = .25; busy = .25; }
          else if (canTill(cellOf(q.x), cellOf(q.z)) && plots.length < PLOTS[S.up.land] && !broke()) { S.plots[q.key] = { crop: null, g: 0, wet: 0 }; const p = addPlot(q.key, true); refreshWild(); Parts.burst(['#8fd46a', '#a8745a', '#b9846a'], p.x, .2, p.z, 8, 1.6, .07); busy = doPlot(p) + .1; }
        } else walk = routeFor = null;
      }
    }
  }
  if (dir) me.rotation.y = turn(me.rotation.y, Math.atan2(...dir), dt * 12);
  me.position.y = tripIn ? Math.max(-.3, farY(me.position.x, me.position.z)) : inside ? 0 : lerp(me.position.y, surfaceY(me.position.x, me.position.z), Math.min(1, dt * 14));
  if (mv && !inside && Math.sin(t * 11) > .97 && !REDUCED) Parts.add('#fff3dc', me.position.x, me.position.y + .08, me.position.z, 0, .3, 0, .4, .08, 0);
  animateFarmer(me, dt, t, mv);
  let i = 0; for (const q of queue) { const f = q.p || (q.key && q); if (f && i < marks.length) { marks[i].position.set(f.x, .2, f.z); marks[i++].visible = true; } } for (; i < marks.length; i++) marks[i].visible = false;
}

/* ---------- in and out of the house ---------- */
let faded = false;
function fade(fn) { if (faded) return; faded = true; $('fade').classList.add('on'); setTimeout(() => { fn(); $('fade').classList.remove('on'); faded = false; }, 300); }
function setInside(v) { stopFishing(); inside = v; BEND.value.y = v ? 0 : BENDY; me.removeFromParent(); if (!v) { clearTrip(); caveIn = false; document.body.classList.remove('cave'); } stage().add(me); queue = []; walk = routeFor = null; document.body.classList.toggle('inside', v); $('outB').hidden = !v; rebuildNav(); snap = true; tray(); }
const BENDY = BEND.value.y;
function enterHouse() { fade(() => { setInside(true); me.position.set(0, 0, ROOM[S.house][1] - .8); me.rotation.y = PI; bump('inside'); hud(); }); Sound.play('build'); }
function leaveHouse() { if (tripIn) return goHome(); const go = () => { const den_ = caveIn; setInside(false); if (den_) { me.position.set(CAVEAT[0], 0, CAVEAT[1] + 2.6); me.rotation.y = 0; return; } const o = thing('house'); const [x, z] = spin(o.it, 0, KIND.house.d / 2 + .7); me.position.set(x, 0, z); me.rotation.y = o.it.r * PI / 2; }; go(); $('fade').classList.add('on'); setTimeout(() => $('fade').classList.remove('on'), 60); Sound.play('build'); }

/* ---------- decorating ---------- */
const deco = { on: false, sel: null, brush: null, x: 0, z: 0 };
const gridDots = (() => { const n = 23, m = new THREE.InstancedMesh(new THREE.CircleGeometry(.055, 8), new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: .75 }), n * n); m.frustumCulled = m.visible = false; return m; })(); scene.add(gridDots);
const pad_ = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: '#8ff0b8', transparent: true, opacity: .5, depthWrite: false })); pad_.rotation.order = 'YXZ'; pad_.rotation.x = -PI / 2; pad_.visible = pad_.frustumCulled = false; pad_.renderOrder = 2;
function startDeco(k) {
  closeSheet(); stopFishing(); queue = []; walk = null; deco.on = true; deco.sel = null; deco.brush = null; deco.x = camT.x; deco.z = camT.z; document.body.classList.add('deco'); stage().add(gridDots, pad_); tray(); hint(); if (k) unpack(k);
}
function endDeco() { choose_(null); deco.on = false; deco.brush = null; document.body.classList.remove('deco'); gridDots.visible = pad_.visible = false; $('tools').classList.remove('on'); rebuildNav(); refreshWild(); tray(); save(); if (!walkable(me.position.x, me.position.z)) walk = [me.position.x + .5, me.position.z + 1]; }
function hint(t) { $('dhint').textContent = t || (deco.brush ? 'Draw a path, tap it to erase' : deco.sel ? 'Drag it where you like' : 'Tap something to move it'); }
function choose_(o) { deco.sel = o; if (o) { deco.brush = null; deco.good = { x: o.it.x, z: o.it.z, r: o.it.r }; o.jig = .6; } $('tools').classList.toggle('on', !!o); if (o) { $('storeB').hidden = !!KIND[o.k].keep; } hint(); document.querySelectorAll('.seed[data-f]').forEach(b => b.setAttribute('aria-pressed', deco.brush === b.dataset.f)); }
function unpack(k) {
  const it = { k, x: 0, z: 0, r: 0 }; S.items.push(it); if (!freeSpot(it, deco.x, inside ? (KIND[k].flat || KIND[k].w === KIND[k].d ? 0 : -ROOM[S.house][1] + .5) : deco.z + .6)) { S.items.pop(); toast(ICON[iconOf(k)], 'No room just here', inside ? 'Try moving something, or make the house bigger.' : 'Try another part of the island.'); return; }
  S.store[k]--; if (!S.store[k]) delete S.store[k]; const o = addThing(it, true); bump('placed'); choose_(o); if (!inside) Parts.burst(['#ffd668', '#ff9fb8', '#fff', '#a5ecd6'], it.x, 1, it.z, 18, 2.8, .1); Sound.play('build'); refreshWild(); tray(); save();
}
function moved(o) { settle(o); if (KIND[o.k].pal && pals[KIND[o.k].pal]) pals[KIND[o.k].pal].route = []; const ok = fits(o.it); pad_.material.color.set(ok ? '#8ff0b8' : '#ff9a9a'); if (ok) deco.good = { x: o.it.x, z: o.it.z, r: o.it.r }; return ok; }
$('turnB').onclick = () => { const o = deco.sel; if (!o) return; const r = o.it.r; for (let i = 1; i < 4; i++) { o.it.r = (r + i) % 4; if (fits(o.it)) break; o.it.r = r; } moved(o); o.jig = 1; Sound.play('tap'); refreshWild(); };
$('storeB').onclick = () => { const o = deco.sel; if (!o || KIND[o.k].keep) return; S.items.splice(S.items.indexOf(o.it), 1); S.store[o.k] = (S.store[o.k] || 0) + 1; dropThing(o); choose_(null); Sound.play('plant'); refreshWild(); tray(); };
$('doneB').onclick = () => { Sound.play('build'); endDeco(); }; $('decoB').onclick = () => { Sound.play('tap'); startDeco(); }; $('outB').onclick = leaveHouse;
function paintFloor(h, first) {
  const c = cellOf(h.x), r = cellOf(h.z), k = c + ',' + r; if (first) deco.erase = S.floor[k] === deco.brush; if (deco.cell === k && !first) return; deco.cell = k;
  if (deco.erase) { if (S.floor[k]) { delete S.floor[k]; Sound.play('tap'); } } else { if (S.floor[k] === deco.brush || !canPave(c, r) || Object.keys(S.floor).length >= 400) return; S.floor[k] = deco.brush; Sound.play('plant'); } drawFloors(); refreshWild();
}
function tickDeco() {
  if (!deco.on) return; const n = 23, bx = Math.round(deco.x / CELL), bz = Math.round(deco.z / CELL), key = [bx, bz, inside, S.house].join(); gridDots.visible = true;
  if (deco.gk !== key) { deco.gk = key; let i = 0; for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) { const x = (bx + a - 11 + .5) * CELL, z = (bz + b - 11 + .5) * CELL, ok = inside ? Math.abs(x) < ROOM[S.house][0] && Math.abs(z) < ROOM[S.house][1] : isLand(x, z); DUMMY.position.set(x, .06, z); DUMMY.rotation.set(-PI / 2, 0, 0); DUMMY.scale.setScalar(ok ? 1 : 0); DUMMY.updateMatrix(); gridDots.setMatrixAt(i++, DUMMY.matrix); } gridDots.instanceMatrix.needsUpdate = true; }
  const o = deco.sel; pad_.visible = !!o; if (!o) return; const [w, d] = size(o.it); pad_.scale.set(w, d, 1); pad_.position.set(o.it.x, .075, o.it.z); o.g.position.y += ((mode === 'drag' ? .35 : 0) + Math.max(0, KIND[o.k].room ? 0 : groundY(o.it.x, o.it.z)) - o.g.position.y) * .3;
  screen(o.it.x, 0, o.it.z + d / 2); const tw = $('tools').offsetWidth; $('tools').style.transform = `translate(${clamp((V.x + 1) / 2 * innerWidth - tw / 2, 10, innerWidth - tw - 10)}px,${clamp((1 - V.y) / 2 * innerHeight + 14, 80, innerHeight - 190)}px)`;
}

/* flying produce and floating words */
const flyers = [];
function fly(item, from, to) { const m = mesh(itemGeo(item), MAT, false, false); stage().add(m); flyers.push({ m, a: [from.x, from.y || .5, from.z], to, l: 0 }); }
function tickFly(dt) { for (let i = flyers.length; i--;) { const f = flyers[i]; f.l += dt * 1.9; if (f.l >= 1) { f.m.removeFromParent(); flyers.splice(i, 1); continue; } const e = f.l * f.l * (3 - 2 * f.l), ty = f.to.y > .5 ? f.to.y : .9; f.m.position.set(lerp(f.a[0], f.to.x, e), lerp(f.a[1], ty, e) + Math.sin(f.l * PI) * 1.2, lerp(f.a[2], f.to.z, e)); f.m.rotation.y = f.l * 7; f.m.scale.setScalar(1.25 - e * .75); } }
const V = new THREE.Vector3();
const screen = (x, y, z) => V.set(x, y - BEND.value.y * (z - BEND.value.x) ** 2, z).project(cam);
function float(txt, x, y, z) { screen(x, y, z); const d = document.createElement('div'); d.className = 'fl'; const s = document.createElement('span'); s.textContent = txt; d.append(s); d.style.transform = `translate(${clamp((V.x + 1) / 2, .12, .88) * innerWidth}px,${clamp((1 - V.y) / 2, .12, .9) * innerHeight}px)`; $('fx').append(d); setTimeout(() => d.remove(), 1400); }
function peek(p) { const s = st(p), c = CROPS[s.crop]; float(c.n + ', ' + Math.max(1, Math.ceil((1 - s.g) / growth(s))) + 's to go', p.x, 1.1, p.z); p.pop = 1; Sound.play('tap'); }
let toastT; const toastQ = [];
function toast(img, h, p, ms = 2600) { if (toastQ.some(q => q[1] === h) || (toastT && $('toast').dataset.h === h)) return; toastQ.push([img, h, p, ms]); if (!toastT) nextToast(); }
function nextToast() { const q = toastQ.shift(), d = $('toast').firstElementChild; if (!q) { toastT = null; return; } $('toast').dataset.h = q[1]; d.innerHTML = `<img src="${q[0]}" alt=""><div style="text-align:left"><h3>${q[1]}</h3><p>${q[2] || ''}</p></div>`; d.classList.add('on'); toastT = setTimeout(() => { d.classList.remove('on'); toastT = setTimeout(nextToast, 300); }, q[3]); }

/* ---------- progress ---------- */
function gain(x) {
  const a = level(); S.xp += x; const b = level(); if (b > a) {
    const news = [...Object.values(CROPS), ...Object.values(MACH), ...Object.values(KIND), ...Object.values(PALS), ...Object.values(PETS), ...Object.values(CLOTHES).filter(c => c.cost), ...LANDS.filter(l => l.lv).map(l => ({ n: 'the bridge to ' + l.n, lv: l.lv }))].filter(o => o.lv === b && (o.se === undefined || o.se === seasonNow)).map(o => o.n), ic = Object.keys(CROPS).find(k => CROPS[k].lv === b && CROPS[k].se === undefined);
    toast(ICON[ic || 'starfruit'], 'Farm level ' + b, news.length ? 'New: ' + news.slice(0, 5).join(', ') + (news.length > 5 ? ' and more.' : '.') : 'Your farm is in full bloom.', 4600); Sound.play('level'); me.userData.hop = 1; me.userData.wave = 1.4; if (!inside) Parts.burst(['#ffd668', '#ff9fb8', '#fff', '#a5ecd6', '#d3b5ff'], me.position.x, 1.5, me.position.z, 34, 3.6, .1); tray(); if (sheet) openSheet(sheet);
  }
}
const goalNow = g => g[1].startsWith('u_') ? S.up[g[1].slice(2)] : g[1].startsWith('m_') ? (S.own[g[1].slice(2)] ? 1 : 0) : g[1] === 'house' ? S.house : g[1] === 'pals' ? Object.keys(S.pals).length : g[1] === 'land1' || g[1] === 'land2' ? S.lands[g[1][4]] || 0 : g[1] === 'b_koi' ? S.book.koi || 0 : g[1] === 'best' ? Object.keys(S.pals).filter(k => hearts(k) === 5).length : S.stat[g[1]] || 0;
function checkGoal() {
  const g = GOALS[S.goal]; if (g && goalNow(g) >= g[2]) { S.goal++; S.coins += g[3]; Sound.play('coin'); questDone(g); $('goal').classList.remove('done'); void $('goal').offsetWidth; $('goal').classList.add('done'); hud(); }
}
function hud() {
  checkGoal(); $('coins').textContent = nf(S.coins); const l = level(), a = LEVELS[l - 1], b = LEVELS[l]; $('lv').textContent = l; $('xp').style.width = b ? (S.xp - a) / (b - a) * 100 + '%' : '100%';
  const n = Object.values(S.inv).reduce((a, b) => a + b, 0); $('bagN').textContent = nf(n); $('bagN').hidden = !n;
  const g = GOALS[S.goal]; $('goal').hidden = !!sheet || inside; if (g) { if ($('goalI').src !== ICON[g[4]]) $('goalI').src = ICON[g[4]]; $('goalT').textContent = g[0]; $('goalS').textContent = (g[2] > 1 ? Math.min(g[2], goalNow(g)) + ' of ' + g[2] + '. ' : '') + (g[5].startsWith('Unlocks') && CROPS[g[4]].lv <= l ? 'Pick the seed below' : g[5]); } else { $('goalI').src = ICON.starfruit; $('goalT').textContent = 'Everything is blooming'; $('goalS').textContent = 'Potter about as long as you like'; }
  document.querySelectorAll('.seed[data-k]').forEach(b => { const c = CROPS[b.dataset.k]; b.style.opacity = c && c.lv <= l && c.cost > S.coins ? .72 : 1; });
}
const COIN = '<svg aria-hidden="true"><use href="#coin"/></svg>';
function tray() {
  const l = level(); let h = '';
  if (deco.on) {
    const own = Object.keys(S.store).filter(k => S.store[k] && !!KIND[k].room === inside); h = own.map(k => `<button class="seed card" data-s="${k}" aria-label="Place ${KIND[k].n}"><img src="${ICON[iconOf(k)]}" alt="" draggable="false"><span>Place</span>${S.store[k] > 1 ? `<em>${S.store[k]}</em>` : ''}</button>`).join('');
    if (!inside) h += Object.keys(FLOOR).filter(k => S.floors[k]).map(k => `<button class="seed card" data-f="${k}" aria-pressed="${deco.brush === k}" aria-label="${FLOOR[k].n}"><img src="${ICON[k]}" alt="" draggable="false"><span>Path</span></button>`).join('');
    h += `<button class="seed card" data-shop="${inside ? 'home' : 'isle'}"><svg width="46" height="46" style="width:46px;height:46px;margin-top:6px"><use href="#shop"/></svg><span>More</span></button>`;
  } else {
    let lock = 0; h = `<button class="seed card hand" data-k="" aria-pressed="${!S.sel}"><svg><use href="#hand"/></svg><span>Walk</span></button>` + Object.entries(CROPS).map(([k, c]) => { if (c.se !== undefined && (c.se !== seasonNow || c.lv > l)) return ''; const ok = c.lv <= l; if (!ok && ++lock > 2) return ''; return `<button class="seed card ${ok ? '' : 'lock'}" data-k="${k}" aria-pressed="${ok && S.sel === k}" aria-label="${c.n}${ok ? ', ' + (c.cost || 'free') : ', unlocks at level ' + c.lv}"><img src="${ICON[k]}" alt="" draggable="false"><span>${ok ? (c.cost ? COIN + c.cost : 'Free') : 'Level ' + c.lv}</span></button>`; }).join('');
  }
  const x = $('tray').scrollLeft; $('tray').innerHTML = h; $('tray').scrollLeft = x; hud();
}
$('tray').onclick = e => {
  const b = e.target.closest('.seed'); if (!b) return; const D = b.dataset;
  if (D.shop) { endDeco(); tab = D.shop; return openSheet('shop'); } if (D.s) return unpack(D.s); if (D.f) { const k = deco.brush === D.f ? null : D.f; choose_(null); deco.brush = k; Sound.play('tap'); hint(); document.querySelectorAll('.seed[data-f]').forEach(x => x.setAttribute('aria-pressed', deco.brush === x.dataset.f)); return; }
  const k = D.k; if (k && CROPS[k].lv > level()) { toast(ICON[k], CROPS[k].n, 'Unlocks at farm level ' + CROPS[k].lv + '.'); return; } S.sel = k; if (k) S.last = k; Sound.play('tap'); document.querySelectorAll('.seed').forEach(x => x.setAttribute('aria-pressed', x === b));
};

/* ---------- sheets ---------- */
let sheet = null, tab = 'isle';
const head = t => `<header><h2>${t}</h2><button class="round" data-a="close" aria-label="Close"><svg><use href="#x"/></svg></button></header>`;
const row = (icon, n, d, btn, locked) => `<div class="item ${locked ? 'locked' : ''}"><img src="${ICON[icon]}" alt=""><div><h3>${n}</h3><p>${d}</p></div><div>${btn}</div></div>`;
const buyBtn = (a, lv, cost) => lv > level() ? `<button class="btn" disabled>Level ${lv}</button>` : `<button class="btn mint" data-a="${a}" ${cost > S.coins ? 'disabled' : ''}>${COIN}${nf(cost)}</button>`;
const have = '<button class="btn" disabled>Yours</button>';
function setSeason(q) { if (q === seasonNow) return; seasonNow = q; for (const k of ['sel', 'last']) if (CROPS[S[k]]?.se !== undefined && CROPS[S[k]].se !== q) S[k] = 'turnip'; tray(); toast(ICON[['pea', 'melon', 'grape', 'cabbage'][q]], SEASONS[q].n + ' is here', CROPS[['pea', 'melon', 'grape', 'cabbage'][q]].n + ' seeds are back for a while.', 3400); }
function openSheet(k) {
  const was = sheet, top = $('sheet').querySelector('.list')?.scrollTop || 0; sheet = k; let h = '';
  if (k === 'shop') {
    h = head('Shop') + `<div class="tabs">${[['isle', 'Island'], ['home', 'House'], ['wear', 'Outfits'], ['pals', 'Friends'], ['mach', 'Machines'], ['up', 'Upgrades']].map(([a, n]) => `<button data-a="tab:${a}" aria-pressed="${tab === a}">${n}</button>`).join('')}</div><div class="list">`;
    if (tab === 'wear') h += wearHtml();
    if (tab === 'mach') h += Object.entries(MACH).map(([i, m]) => row(i === 'jam' ? 'jamM' : i, m.n, m.d, S.own[i] ? have : buyBtn('mach:' + i, m.lv, m.cost), !S.own[i] && m.lv > level())).join('');
    if (tab === 'up') h += Object.entries(UP).map(([i, u]) => { const n = S.up[i], q = u.at[n]; return row(u.icon, u.n, q ? u.d[n] : u.d[n - 1], q ? buyBtn('up:' + i, ...q) : have, q && q[0] > level()); }).join('');
    if (tab === 'pals') h += '<p class="note">New neighbours bring their own cottage. You choose where it goes.</p>' + Object.entries(PALS).filter(([i, q]) => !q.come || S.pals[i]).map(([i, q]) => row('n_' + i, q.n + ' the ' + q.kind, S.pals[i] ? hearts(i) + ' of 5 hearts' : 'Would love to live here', S.pals[i] ? have : buyBtn('pal:' + i, q.lv, q.cost), !S.pals[i] && q.lv > level())).join('') + '<p class="note">Pets trot along behind you and sniff out coins.</p>' + Object.entries(PETS).map(([i, q]) => row(i, q.n, S.pet === i ? 'By your side' : S.pets[i] ? 'Napping at home' : 'Looking for a friend', S.pets[i] ? `<button class="btn quiet" data-a="petgo:${i}">${S.pet === i ? 'Rest' : 'Call'}</button>` : buyBtn('pet:' + i, q.lv, q.cost), !S.pets[i] && q.lv > level())).join('');
    if (tab === 'up') h += LANDS.map((l, i) => i ? row('bridge', 'Bridge to ' + l.n, i === 1 ? 'A quiet pine island with a hot spring' : 'Cherry trees, tulips and a koi pond', S.lands[i] ? have : buyBtn('land:' + i, l.lv, l.cost), !S.lands[i] && l.lv > level()) : '').join('');
    const goods = room => Object.entries(KIND).filter(([, d]) => d.cost && !!d.room === room).sort((a, b) => a[1].lv - b[1].lv).map(([i, d]) => { const n = S.items.filter(o => o.k === i).length + (S.store[i] || 0); return row(i, d.n, n ? 'You have ' + n : room ? 'For indoors' : 'Place it anywhere', buyBtn('buy:' + i, d.lv, d.cost), d.lv > level()); }).join('');
    if (tab === 'isle') h += '<p class="note">Each new kind you own lets you sell everything for 2% more.</p>' + goods(false) + Object.entries(FLOOR).filter(([, f]) => f.cost).map(([i, f]) => row(i, f.n, 'Draw as much as you like', S.floors[i] ? have : buyBtn('floor:' + i, f.lv, f.cost), !S.floors[i] && f.lv > level())).join('');
    if (tab === 'home') { const u = HOUSE_UP[S.house]; h += row(S.house > 0 ? 'house3' : 'house', 'Bigger house', u ? u[2] : 'As grand as it gets', u ? buyBtn('house:1', u[0], u[1]) : have) + goods(true) + Object.entries(WALL).map(([i, w]) => `<div class="item"><i style="width:54px;height:54px;border-radius:16px;margin:4px;background:repeating-linear-gradient(90deg,${w.a} 0 9px,${w.b} 9px 18px)"></i><div><h3>${w.n}</h3><p>Wallpaper</p></div>${S.wall === i ? '<button class="btn" disabled>On</button>' : S.walls[i] ? `<button class="btn quiet" data-a="wall:${i}">Use</button>` : buyBtn('wall:' + i, w.lv, w.cost)}</div>`).join(''); }
    h += '</div>';
  }
  if (k === 'bag') {
    const it = Object.keys(S.inv).filter(i => S.inv[i] > 0), sum = it.reduce((a, i) => a + (S.keep[i] ? 0 : S.inv[i] * price(i)), 0);
    h = head('Basket') + '<div class="list">' + (it.length ? it.map(i => row(i, count(S.inv[i], i), nf(price(i)) + ' coins each', (DISH[i] ? `<button class="btn mint" data-a="eat:${i}" style="margin-bottom:8px;width:100%">Eat</button>` : '') + `<button class="btn ${S.keep[i] ? '' : 'quiet'}" data-a="keep:${i}" aria-pressed="${!!S.keep[i]}">${S.keep[i] ? 'Keeping' : 'Keep'}</button>`)).join('') : '<p class="empty">Nothing here yet. Ripe crops wiggle when they are ready to pick.</p>') + '</div>' + (sum ? `<div class="foot"><button class="btn mint" data-a="sell">Sell for ${nf(sum)} coins</button></div>` : '');
  }
  if (k === 'news') h = newsHtml(); if (k === 'nest') h = nestHtml(); if (k === 'fly') h = flyHtml(); if (k === 'isle') h = isleHtml(); if (k === 'mayor') h = mayorHtml(); if (k === 'letter') h = letterHtml(); if (k === 'moe') h = moeHtml(); if (k === 'guest') h = guestHtml(); if (k === 'talk') h = talkHtml(); if (k === 'cook') h = head('Little kitchen') + cookHtml();
  if (k === 'book') { h = head('Collection book') + bookHtml(); $('bookB').classList.remove('new'); }
  if (k === 'menu') h = head('Take a breather') + `<div class="list"><p class="note">Language</p>${langBtns()}<p class="note">Season</p><div class="seas">${[['auto', 'Changing'], ...SEASONS.map((q, i) => [i, q.n])].map(([i, n]) => `<button data-a="season:${i}" aria-pressed="${i === 'auto' ? S.season === null : S.season === i}">${n}</button>`).join('')}</div><div class="row"><button class="btn ${S.music ? 'mint' : 'quiet'}" data-a="music" aria-pressed="${S.music}">Music ${S.music ? 'on' : 'off'}</button><button class="btn ${S.fx ? 'mint' : 'quiet'}" data-a="fx" aria-pressed="${S.fx}">Sounds ${S.fx ? 'on' : 'off'}</button></div>` +
    Object.entries(FARMERS).map(([i, f]) => row('f_' + i, f.name, f.perk, S.farmer === i ? '<button class="btn" disabled>Farming</button>' : `<button class="btn quiet" data-a="who:${i}">Swap</button>`)).join('') + `<p class="empty">Your island saves by itself in this browser. Crops keep growing while you are away, and nothing ever wilts.</p><button class="btn quiet" data-a="title">Back to the title</button></div>`;
  $('sheet').innerHTML = h; { const t = $('sheet').querySelector('.tabs [aria-pressed=true]'); if (t) t.parentNode.scrollLeft = t.offsetLeft - t.parentNode.clientWidth / 2 + t.offsetWidth / 2; } $('sheet').classList.add('on'); { const l = $('sheet').querySelector('.list'); if (was === k && l) l.scrollTop = top; } if (k === 'mayor') typeOut(); if (deco.on) endDeco(); $('side').style.visibility = 'hidden'; $('tray').style.visibility = 'hidden'; $('goal').hidden = true;
}
function closeSheet() { if (!sheet) return; if (sheet === 'mayor') { S.met = 1; mayor.wait = 1.5; } if (sheet === 'talk' && pals[talking]) { pals[talking].wait = 1.5; pals[talking].m.userData.wave = 1.2; } sheet = null; $('sheet').classList.remove('on'); $('side').style.visibility = $('tray').style.visibility = ''; hud(); }
$('sheet').onclick = e => {
  const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; const [a, i] = b.dataset.a.split(':');
  if (a === 'close') { Sound.play('tap'); return closeSheet(); }
  if (a === 'tab') { tab = i; sheet = null; Sound.play('tap'); return openSheet('shop'); }
  if (a === 'page') { page = i; sheet = null; Sound.play('tap'); return openSheet('book'); }
  if (a === 'mayor') return mayorAct(i); if (a === 'news') return newsAct(i); if (a === 'nest') return buyRare(i); if (a === 'fly') return i === 'home' ? goHome() : takeOff(); if (a === 'isle') { trip.li = (trip.li + 1) % 3; trip.hm.userData.hop = 1; Sound.play('chirp'); return openSheet('isle'); } if (a === 'story') return storyAct(i); if (a === 'moe') return buyMoe(i); if (a === 'guest') return giveGuest(); if (a === 'dream') return helpDream(i); if (a === 'give') return give(i); if (a === 'wear') return wear(i); if (a === 'cook') return cook(i); if (a === 'eat') { eat(i); return openSheet('bag'); }
  if (a === 'season') { S.season = i === 'auto' ? null : +i; setSeason(S.season ?? Math.floor(S.day / 2) % 4); Sound.play('tap'); save(); return openSheet('menu'); }
  if (a === 'petgo') { S.pet = S.pet === i ? null : i; syncPet(); Sound.play('tap'); return openSheet('shop'); }
  if (a === 'keep') { S.keep[i] = !S.keep[i]; Sound.play('tap'); return openSheet('bag'); }
  if (a === 'sell') { closeSheet(); return goTo('stall'); }
  if (a === 'music' || a === 'fx') { S[a] = !S[a]; Sound.toggle(a); return openSheet('menu'); }
  if (a === 'who') { S.farmer = i; setFarmer(i); me.userData.hop = 1; me.userData.wave = 1.5; if (!inside) Parts.burst(['#fff', '#ffd668', '#ff9fb8'], me.position.x, .8, me.position.z, 20, 2.4, .1); Sound.play('build'); save(); return closeSheet(); }
  if (a === 'title') { closeSheet(); save(); return title(); }
  const pay = c => S.coins >= c && ((S.coins -= c), true), stock = k => { S.store[k] = (S.store[k] || 0) + 1; }, right = k => !!KIND[k].room === inside && !caveIn;
  if (a === 'mach' && !S.own[i] && pay(MACH[i].cost)) {
    S.own[i] = 1; if (MACH[i].inn) S.keep[MACH[i].inn] = true; if (MACH[i].out) S.mach[i] ||= { q: 0, p: 0, done: 0 }; if (i === 'bot') { if (inside) leaveHouse(); addBot(); } else { stock(i); if (inside) leaveHouse(); startDeco(i); }
    toast(ICON[iconOf(i)], MACH[i].n, MACH[i].inn ? `Your ${MANY[MACH[i].inn]} will stay in the basket for it. Change that in the basket.` : MACH[i].d + '.', 3400);
  }
  else if (a === 'buy' && pay(KIND[i].cost)) { stock(i); if (right(i)) startDeco(i); else toast(ICON[i], KIND[i].n, KIND[i].room ? 'Waiting for you inside the house.' : 'Waiting for you outside.'); }
  else if (a === 'pal' && !S.pals[i] && pay(PALS[i].cost)) { S.pals[i] = { f: 0, ask: null, cd: 4 }; if (inside) leaveHouse(); stock('home_' + i); startDeco('home_' + i); syncPals(); toast(ICON['n_' + i], PALS[i].n + ' is moving in', 'Drag the cottage to a nice spot, then press Done.', 4200); }
  else if (a === 'pet' && !S.pets[i] && pay(PETS[i].cost)) { S.pets[i] = 1; S.pet = i; bump('pet'); syncPet(); pet.g.userData.hop = 1; toast(ICON[i], PETS[i].n, 'Will follow you everywhere.'); }
  else if (a === 'land' && !S.lands[i] && pay(LANDS[i].cost)) { S.lands[i] = 1; if (inside) leaveHouse(); drawBridges(); rebuildNav(); const b = BRIDGES.find(b => b.land === +i); focus = { x: b.x, z: b.z, t: 3.4 }; Parts.burst(['#ffd668', '#ff9fb8', '#fff', '#a5ecd6'], b.x, 1.2, b.z, 40, 4, .12); toast(ICON.bridge, 'The way is open', LANDS[i].n + (+i === 1 ? ' is just north of you.' : ' is just east of you.'), 4000); }
  else if (a === 'floor' && !S.floors[i] && pay(FLOOR[i].cost)) { S.floors[i] = 1; if (inside) leaveHouse(); startDeco(); deco.brush = i; tray(); hint(); }
  else if (a === 'wall' && (S.walls[i] || pay(WALL[i].cost))) { S.walls[i] = 1; S.wall = i; buildRoom(); if (!inside) toast(ICON.house, WALL[i].n, 'Pop inside to see them.'); }
  else if (a === 'house' && HOUSE_UP[S.house] && pay(HOUSE_UP[S.house][1])) { S.house++; const o = thing('house'), it = o.it; dropThing(o); addThing(it, true); buildRoom(); rebuildNav(); if (!inside) { Parts.burst(['#ffd668', '#ff9fb8', '#fff', '#a5ecd6'], it.x, 2, it.z, 40, 4.2, .12); focus = { x: it.x, z: it.z, t: 2.6 }; } toast(ICON[S.house > 1 ? 'house3' : 'house'], 'Your house grew', 'There is more room inside too.', 3400); }
  else if (a === 'up' && UP[i].at[S.up[i]] && S.coins >= UP[i].at[S.up[i]][1]) { S.coins -= UP[i].at[S.up[i]][1]; S.up[i]++; toast(ICON[UP[i].icon], UP[i].n, UP[i].d[S.up[i] - 1] + '.'); me.userData.hop = 1; }
  else return;
  Sound.play('build'); closeSheet(); hud(); save();
};
document.addEventListener('click', e => { const b = e.target.closest?.('[data-lang]'); if (!b || b.dataset.lang === lang) return; Sound.init(); Sound.play('tap'); setLang(b.dataset.lang); $('coins').textContent = nf(S.coins); if (playing) { tray(); hud(); if (sheet) openSheet(sheet); } for (const k of ['hall', 'nest']) { const o = thing(k); if (o) { const it = o.it; dropThing(o); addThing(it); } } });
$('newsB').onclick = () => { Sound.play('tap'); openPaper(); }; $('shopB').onclick = () => { Sound.play('tap'); openSheet('shop'); }; $('bagB').onclick = () => { Sound.play('tap'); openSheet('bag'); }; $('bookB').onclick = () => { Sound.play('tap'); openSheet('book'); }; $('menuB').onclick = () => { Sound.play('tap'); openSheet('menu'); };
$('goal').onclick = () => { const g = GOALS[S.goal]; if (!g) return; const h = g[5]; if (h.startsWith('Shop')) { tab = h.endsWith('Island') ? 'isle' : h.endsWith('House') ? 'home' : h.endsWith('Outfits') ? 'wear' : h.endsWith('Friends') ? 'pals' : h.endsWith('Upgrades') ? 'up' : 'mach'; openSheet('shop'); } else if (g[1] === 'sold') goTo('stall'); else if (g[1] === 'inside') goTo('house'); else if (g[1] === 'slept') goTo(inside ? 'bed' : 'house'); else if (g[1] === 'trips') goTo('dock'); else if (g[1] === 'posh') goTo('nest'); else if (g[1] === 'mealed') { if (!inside) meetMayor(); } else if (g[1] === 'favour') { const k = Object.keys(pals)[0]; if (k) meet(k); } else if (g[1] === 'book') openSheet('book'); else if (g[1].startsWith('g_')) goTo(g[1] === 'g_jam' ? 'jam' : 'mill'); };

/* ---------- touch, mouse, keys ---------- */
const ray = new THREE.Raycaster(), M2 = new THREE.Vector2();
/* follows a tap through the curved world to the first thing it meets, and on to the ground */
function trace(e, boxes = []) {
  M2.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); ray.setFromCamera(M2, cam); const { origin: o, direction: d } = ray.ray; let hit = null;
  for (let t = 5; t < 150; t += .12) { const x = o.x + d.x * t, z = o.z + d.z * t, y = o.y + d.y * t + BEND.value.y * (z - BEND.value.x) ** 2; if (y > 8) continue; if (!hit) hit = boxes.find(b => y < b.h && Math.abs(x - b.x) < b.w && Math.abs(z - b.z) < b.d); if (y <= .06) return { x, z, hit }; }
  return { hit, sky: true };
}
const boxOf = o => { const [w, d] = size(o.it); o.h ||= Math.min(5.5, new THREE.Box3().setFromObject(o.g).max.y); return { x: o.it.x, z: o.it.z, w: w / 2, d: d / 2, h: KIND[o.k].flat ? .08 : o.h, o }; };
/* while walking, an empty plot is just ground: planting needs a seed picked first */
const idle = p => !S.sel && need(p) === 'plant';
const plotAt = h => byKey[cellOf(h.x) + ',' + cellOf(h.z)], farmAt = h => { const p = plotAt(h); return p && !idle(p) ? p : undefined; };
let mode = null, zoom = 1, pinch = 0, grab = null; const fingers = new Map();
$('c').addEventListener('pointerdown', e => {
  Sound.init(); if (faded || (playing && flying())) return; if (!playing) { trace(e); lineup.forEach((f, i) => { screen(f.position.x, .7, f.position.z); if (Math.abs(V.x - M2.x) * innerWidth < 80 && Math.abs(V.y - M2.y) * innerHeight < 130) choose(Object.keys(FARMERS)[i]); }); return; }
  fingers.set(e.pointerId, [e.clientX, e.clientY]); if (fingers.size > 1) { if (mode === 'drag') drop(); mode = 'pinch'; pinch = 0; walk = null; return; }
  if (sheet) { closeSheet(); mode = null; return; } try { $('c').setPointerCapture(e.pointerId); } catch {}
  if (deco.on) return decoDown(e); if (faded) return;
  if (fishing) { mode = null; if (fishing.st === 'bite') return reel(); if (fishing.st === 'fly') return; stopFishing(); }
  const pets = [...(inside ? [] : [...hens(), ...(bot ? [bot] : [])]), ...(pet ? [pet.g] : []), me].map(c => ({ x: c.position.x, z: c.position.z, w: c.userData.box?.[0] || (c === me ? .32 : .38), d: c.userData.box?.[1] || .34, h: c.userData.box?.[2] || (c === me ? 1.5 : .9), c }));
  const wild = inside ? spotsHere().map(s => ({ x: s.x, z: s.z, w: s.w, d: s.d, h: s.h, spot: s })) : [...bubbles.map(q => ({ x: q.m.position.x, z: q.m.position.z, w: .75, d: .7, h: 2.3, bub: q })), ...spotsHere().map(s => ({ x: s.x, z: s.z, w: s.w, d: s.d, h: s.h, spot: s })), { x: mayor.m.position.x, z: mayor.m.position.z, w: .62, d: .5, h: 1.6, mayor: 1 }, ...Object.values(pals).map(q => ({ x: q.m.position.x, z: q.m.position.z, w: .5, d: .4, h: 1.9, pal: q.k })), ...flies.filter(m => m.visible).map(m => ({ x: m.position.x, z: m.position.z, w: .55, d: .5, h: 1.7, fly: m })), ...BRIDGES.filter(b => b.land && !open(b.land)).map(b => ({ x: b.sign[0], z: b.sign[1], w: .7, d: .5, h: 1.5, sign: b })), ...shells.map(s => ({ x: s.x, z: s.z, w: .55, d: .55, h: .6, shell: s })), ...TREES.map(q => ({ x: q.x, z: q.z, w: q.kind === 'palm' ? .8 : .75, d: .6, h: q.h * q.s, tree: q }))];
  const h = trace(e, [...pets, ...wild, ...here().filter(o => !KIND[o.k].flat).map(boxOf)]), b = h.hit, p = !h.sky && !inside && farmAt(h);
  if (b?.c && !((b.c === me || b.c === pet?.g) && p && need(p))) { if (b.c.userData.herd) { mode = null; return cuddle(b.c); } if (hens().includes(b.c)) { bump('cuddle'); hud(); } const c = b.c, v = c.position; c.userData.hop = 1; if (c === me) me.userData.wave = 1.6; if (!inside) Parts.burst(['#ff8fa6', '#ffc0d2'], v.x, 1, v.z, 7, 1.4, .09); Sound.play(c === me ? 'chirp' : c === bot ? 'tap' : 'cluck'); mode = null; return; }
  if (b?.bub) { mode = null; popBubble(b.bub); return; } if (b?.spot) { mode = null; return visit(b.spot); } if (b?.mayor) { mode = null; return meetMayor(); } if (b?.pal) { mode = null; return meet(b.pal); } if (b?.fly) { mode = null; return chase(b.fly); }
  if (b?.sign) { mode = null; const s = b.sign; queue = [{ to: [s.sign[0], s.sign[1] + .8], face: { x: s.sign[0], z: s.sign[1] }, fn: () => { tab = 'up'; openSheet('shop'); return .1; } }]; walk = null; Sound.play('tap'); return; }
  if (b?.shell || b?.tree) { queue = [b.shell ? { shell: b.shell } : { tree: b.tree }]; walk = null; Sound.play('tap'); mode = null; return; }
  if (b?.o && !(p && !['house', 'stall'].includes(b.o.k) && need(p))) { queue = [{ o: b.o }]; walk = null; Sound.play('tap'); mode = null; return; }
  if (p) { mode = 'paint'; enqueue(p); return; } if (h.sky) return;
  if (!inside && Math.hypot(h.x - POOLS[1].x, h.z - POOLS[1].z) < POOLS[1].r + .2 && open(1)) { mode = null; return soak(); }
  if (!inside && isWater(h.x, h.z)) { mode = null; return goFish(h); }
  if (inside && !tripIn && h.z > dims()[1] - .85 && Math.abs(h.x) < .95) { leaveHouse(); mode = null; return; }
  if (!inside && S.sel && enqueueCell(cellOf(h.x), cellOf(h.z))) { mode = 'paint'; return; }
  queue = []; walk = [h.x, h.z]; mode = 'walk'; if (!inside) Parts.burst(['#fff'], h.x, .1, h.z, 5, .8, .06);
});
function decoDown(e) {
  const list = here(), h = trace(e, [...list.filter(o => !KIND[o.k].flat).map(boxOf), ...list.filter(o => KIND[o.k].flat).map(boxOf)]); if (h.sky) return;
  if (deco.brush) { mode = 'floor'; return paintFloor(h, true); }
  if (h.hit) { const o = h.hit.o; if (deco.sel !== o) { choose_(o); Sound.play('tap'); } mode = 'drag'; grab = [o.it.x - h.x, o.it.z - h.z]; moved(o); return; }
  const p = !inside && plotAt(h); if (p) { mode = null; if (st(p)) return toast(ICON[st(p).crop], 'Something is growing here', 'Pick it first, then you can clear the plot.'); Parts.burst(['#8fd46a', '#a6e08c'], p.x, .2, p.z, 12, 1.6, .09); removePlot(p); Sound.play('plant'); return; }
  mode = 'pan'; grab = [e.clientX, e.clientY, deco.x, deco.z, 0];
}
function drop() { const o = deco.sel; if (o && !fits(o.it)) { Object.assign(o.it, deco.good); moved(o); Sound.play('nope'); } else if (o) Sound.play('plant'); if (o) o.jig = .6; refreshWild(); }
$('c').addEventListener('pointermove', e => {
  if (!playing || !fingers.has(e.pointerId)) return; fingers.set(e.pointerId, [e.clientX, e.clientY]);
  if (mode === 'pinch') { const [a, b] = [...fingers.values()]; if (!b) return; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoom = clamp(zoom * pinch / d, .55, 1.6); pinch = d; return; }
  if (mode === 'pan') { const k = camP.distanceTo(camT) * 2 * Math.tan(14 * PI / 180) / innerHeight, L = inside ? 4 : 27; if (Math.hypot(e.clientX - grab[0], e.clientY - grab[1]) > 6) grab[4] = 1; if (grab[4]) { deco.x = clamp(grab[2] - (e.clientX - grab[0]) * k, -L, inside ? L : 70); deco.z = clamp(grab[3] - (e.clientY - grab[1]) * k * 1.5, inside ? -L : -72, L); } return; }
  if (!mode) return; const h = trace(e); if (h.sky) return;
  if (mode === 'drag' && deco.sel) { const it = deco.sel.it, x = snapTo(h.x + grab[0]), z = snapTo(h.z + grab[1]); if (x !== it.x || z !== it.z) { it.x = x; it.z = z; moved(deco.sel); } }
  if (mode === 'floor') paintFloor(h); if (mode === 'paint') { const p = farmAt(h); if (p) enqueue(p, true); else if (S.sel) enqueueCell(cellOf(h.x), cellOf(h.z), true); } if (mode === 'walk') walk = [h.x, h.z];
});
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (!fingers.delete(e.pointerId)) return; if (mode === 'drag') drop(); if (mode === 'pan' && !grab[4]) choose_(null); if (!fingers.size) mode = null; });
$('c').addEventListener('wheel', e => { e.preventDefault(); zoom = clamp(zoom * (1 + e.deltaY * .001), .55, 1.6); }, { passive: false });
for (const n of ['gesturestart', 'contextmenu']) document.addEventListener(n, e => e.preventDefault());
addEventListener('keydown', e => {
  const k = e.key.toLowerCase(); if (!playing || flying()) return; if (k === 'escape') return deco.on ? endDeco() : closeSheet(); if (sheet) return; if (/^(arrow|[wasd]$)/.test(k)) { keys[k] = 1; e.preventDefault(); } if (k === 'r' && deco.sel) $('turnB').click(); if (deco.on) return;
  if ((k === ' ' || k === 'e' || k === 'enter') && !e.target.closest('button')) {
    e.preventDefault(); Sound.init(); if (fishing) { if (fishing.st === 'bite') reel(); return; } const x = me.position.x, z = me.position.z, near = (l, f = q => q) => l.map(q => [Math.hypot(f(q).x - x, f(q).z - z), q]).sort((a, b) => a[0] - b[0])[0] || [99];
    const p = inside ? [99] : near(plots.filter(p => need(p) && !idle(p))), s = inside ? [99] : near(shells), q = inside ? [99] : near(TREES), o = near(here().filter(o => MACH[o.k] || KIND[o.k].keep || KIND[o.k].room), o => { const [a, b] = spin(o.it, 0, KIND[o.k].d / 2 + .5); return { x: a, z: b }; });
    const pl = inside ? [99] : near(Object.values(pals), q => q.m.position), fx = x + Math.sin(me.rotation.y) * 2.6, fz = z + Math.cos(me.rotation.y) * 2.6;
    const sp = nearestSpot(); if (sp[0] < (sp[1]?.r || 0) + .9) visit(sp[1]); else if (!inside && Math.hypot(mayor.m.position.x - x, mayor.m.position.z - z) < 1.9) meetMayor(); else if (pl[0] < 1.8) meet(pl[1].k); else if (!inside && isWater(fx, fz)) goFish({ x: fx, z: fz }); else if (s[0] < 1.6) queue = [{ shell: s[1] }]; else if (p[0] < 1.6) enqueue(p[1]); else if (o[0] < 1.5) queue = [{ o: o[1] }]; else if (q[0] < 1.7) queue = [{ tree: q[1] }]; else if (!inside && S.sel) enqueueCell(cellOf(x), cellOf(z + .6));
  }
  if (/^[1-9]$/.test(k)) document.querySelectorAll('.seed')[k - 1]?.click();
});
addEventListener('keyup', e => delete keys[e.key.toLowerCase()]); addEventListener('blur', () => { for (const k in keys) delete keys[k]; });

/* ---------- title ---------- */
const LZ = 15.6;
const lineup = Object.keys(FARMERS).map((id, i) => { const f = makeFarmer(id); f.position.set((i - 1.5) * 1.3, 0, LZ); f.rotation.y = (1.5 - i) * .08; return f; });
let chosen = 'bunny';
function choose(id, quiet) { chosen = id; const f = FARMERS[id], m = lineup[Object.keys(FARMERS).indexOf(id)]; $('pName').textContent = f.name + ' the ' + f.kind.toLowerCase(); $('pPerk').textContent = f.perk; document.querySelectorAll('#who button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === id)); m.userData.hop = 1; m.userData.wave = 1.5; if (!quiet) Sound.play('pick'); }
function title() {
  if (deco.on) endDeco(); playing = false; stopFishing(); if (trip?.st) { trip.st = null; document.body.classList.remove('fly'); } if (inside) setInside(false); queue = []; walk = null; $('title').hidden = false; $('hud').hidden = true; $('fx').hidden = true; me.visible = false; lineup.forEach(f => scene.add(f)); $('contB').hidden = !hasSave; $('startB').textContent = hasSave ? 'New island' : 'Start farming'; $('startB').className = hasSave ? 'btn quiet' : 'btn'; $('contB').className = 'btn'; arm = false; choose(hasSave ? S.farmer : chosen, true);
}
$('who').innerHTML = Object.entries(FARMERS).map(([k, f]) => `<button data-k="${k}">${f.name}</button>`).join('');
$('who').onclick = e => { const b = e.target.closest('button'); if (b) { Sound.init(); choose(b.dataset.k); } };
let arm = false;
$('startB').onclick = () => { Sound.init(); if (hasSave && !arm) { arm = true; $('startB').textContent = 'Tap again to replace'; return; } S = fresh(chosen); setupWorld(); enter(); };
$('contB').onclick = () => { Sound.init(); if (S.farmer !== chosen) S.farmer = chosen; enter(); };
function enter() {
  lineup.forEach(f => f.removeFromParent()); hasSave = true; me.position.set(0, 0, 14.4); me.rotation.y = 0; setFarmer(S.farmer); me.userData.hop = 1; if (bot) at(bot, 2.6, 13.6), bot.userData.home = [2.6, 13.6]; while (shells.length < 6 && shellT++ < 60) washUp(); shellT = 30; rebuildNav();
  for (const k of ['music', 'fx']) if (Sound.set[k] !== S[k]) Sound.toggle(k); playing = true; $('title').hidden = true; $('hud').hidden = $('fx').hidden = false; tray(); save(); greet(); deliver(); $('c').focus({ preventScroll: true });
}

/* ---------- saving ---------- */
function save() { if (!S || !hasSave) return; S.at = Date.now(); S.quest = GOALS[S.goal]?.[0]; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} }
function load(d) {
  try { d ||= JSON.parse(localStorage.getItem(KEY)); } catch {} if (!d || d.v !== 2 || !FARMERS[d.farmer]) return false; S = { ...fresh(d.farmer), ...d, sel: '' }; hasSave = true; S.up = { ...fresh('fox').up, ...d.up }; { const i = GOALS.findIndex(g => g[0] === d.quest); if (i >= 0) { if (S.heard === S.goal) S.heard = i; S.goal = i; } }
  const gone = clamp((Date.now() - S.at) / 1e3, 0, 28800); if (isPlaced('whale')) for (const k in S.plots) S.plots[k].wet = S.plots[k].crop ? 1 : 0; const ripe = () => Object.values(S.plots).filter(p => p.g >= 1).length, a = ripe(); tickFarm(gone); return gone > 60 && ripe() > a ? ripe() : true;
}
setInterval(() => playing && save(), 5000); addEventListener('pagehide', () => playing && save());
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (playing) save(); Sound.pause(true); } else { if (playing) tickFarm(clamp((Date.now() - S.at) / 1e3, 0, 28800)); Sound.pause(false); last = performance.now(); } });

/* ---------- loop ---------- */
const camP = new THREE.Vector3(0, 4, 30), camT = new THREE.Vector3(0, 1, 8), wantP = new THREE.Vector3(), wantT = new THREE.Vector3(); let clock = 0, rainT = 150, raining = 0, snap = true;
function tickCam(dt) {
  const asp = innerWidth / innerHeight, tan = Math.tan(14 * PI / 180), port = asp < .9;
  if (!playing) { const d = Math.max(5.9 / (2 * tan * asp), innerWidth > innerHeight ? 17 : 0); wantT.set(0, port ? -.02 * d + .1 : .15, LZ); if (innerHeight < 560) wantT.y = -.9; wantP.set(Math.sin(clock * .12) * .5, wantT.y + d * .17 + .8, LZ + d); }
  else if (inside && !tripIn) { const [w, h] = dims(), d = Math.max(Math.min(8.2, w * 2 + 1.2) / (2 * tan * asp), port ? 0 : (h * 2 + 3.4) / (2 * tan) * .82) * zoom, sx = Math.max(0, w + .6 - d * tan * asp), px = deco.on ? deco.x : me.position.x; wantT.set(clamp(px, -sx, sx), .6, port ? -1.1 : -.1); wantP.set(wantT.x, wantT.y + d * .6, wantT.z + d * .8); }
  else {
    const chat = sheet === 'mayor', d = Math.max(9.4 / (2 * tan * asp), 25) * (chat ? .62 : zoom), f = focus && (focus.t -= dt) > 0 ? focus : (focus = null), fx = deco.on ? deco.x : f ? f.x : chat ? (me.position.x + mayor.m.position.x) / 2 : me.position.x, fz = deco.on ? deco.z : (f ? f.z : me.position.z) + (chat ? port ? 2.1 : innerHeight < 560 ? 3 : 1.2 : port ? .6 : 0);
    const up = trip && flying() && trip.st ? me.position.y * .8 : 0; wantT.set(fx, .4 + up, clamp(fz, -72, 28)); wantP.set(fx, .4 + up + d * .58, wantT.z + d * .815);
  }
  const s = snap ? 1 : 1 - Math.exp(-dt * (deco.on ? 9 : playing ? 3.2 : 2.2)); snap = false; camP.lerp(wantP, s); camT.lerp(wantT, s); cam.position.copy(camP); cam.lookAt(camT); cam.updateMatrixWorld(); BEND.value.x = camT.z; sunAt.copy(camT);
}
function resize() { renderer.setPixelRatio(dpr); renderer.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); snap = true; }
addEventListener('resize', resize);
function step(dt) {
  clock += dt;
  if (playing) {
    S.tod += dt / 300; if (S.tod >= 1) { S.tod--; S.day++; } S.fed = Math.max(0, S.fed - dt); if (S.season === null) setSeason(Math.floor(S.day / 2) % 4); tickFarm(dt);
    if ((rainT -= dt) < 0) { raining = 22; rainT = 200 + Math.random() * 120; if (seasonNow === 3) toast(ICON.cabbage, 'Snow is falling', 'It waters everything for you.'); else toast(ICON.can, 'A little rain', inside ? 'Listen to it on the roof.' : 'It waters everything for you.'); }
    raining = Math.max(0, raining - dt); wetness = lerp(wetness, raining > 0 ? 1 : 0, dt * .9); if (wetness > .5) for (const k in S.plots) if (S.plots[k].crop) S.plots[k].wet = 1;
    if (!trip?.st || trip.st === 'on') tickMe(dt, clock); tickTrip(dt, clock); tickPaper(dt); tickFishing(dt, clock); animatePlaces(dt, clock); tickPals(dt, clock); tickMayor(dt, clock); tickTale(dt, clock); tickDay(dt, clock); tickComers(dt); tickFlies(dt, clock); tickPet(dt, clock); tickPost(clock); tickFly(dt);
  } else { lineup.forEach((f, i) => animateFarmer(f, dt, clock + i * 1.3, false)); wetness = lerp(wetness, 0, dt); }
  if ((shellT -= dt) < 0) { shellT = 30; if (playing && shells.length < 7) washUp(); }
  clouds.forEach(c => { c.visible = playing; }); tickCam(dt); drawPlots(dt, clock); setDay(playing ? S.tod : .1); tickWorld(dt, clock); tickDeco();
  if (inside) { inSun.intensity = lerp(1.9, .75, night); inHemi.intensity = lerp(2, 1.55, night); inHemi.color.set('#fff4e6').lerp(NIGHTIN, night); WINDOW.color.set('#bfeaf7').lerp(NIGHTWIN, night); inner.background.set('#f4c9a8').lerp(NIGHTBG, night); } sky.position.copy(cam.position); sky.position.y = 0;
}
const NIGHTIN = col('#ffd2a0'), NIGHTWIN = col('#4a56a8'), NIGHTBG = col('#8a6a86');
let last = 0, slow = 0, frames = 0;
function frame(now) {
  requestAnimationFrame(frame); const raw = (now - last) / 1e3; last = now; step(clamp(raw, .001, .06)); renderer.render(stage(), cam);
  if (raw < .5 && ++frames > 60) { slow = lerp(slow, raw, .03); if (slow > .03 && dpr > 1) { dpr = Math.max(1, dpr - .35); slow = 0; frames = 0; resize(); } }
}
function start(d) {
  $('langT').innerHTML = langBtns(); shootIcons(); document.querySelectorAll('#who button').forEach(b => { const i = new Image(); i.src = ICON['f_' + b.dataset.k]; i.alt = ''; b.prepend(i); });
  const live = d && d.S, r = load(live ? d.S : null); hasSave = !!r; S ||= fresh('bunny'); setupWorld(); resize(); if (live && r) enter(); else { title(); if (typeof r === 'number') setTimeout(() => toast(ICON[Object.values(S.plots).find(p => p.crop && p.g >= 1).crop], 'Welcome back', r + (r > 1 ? ' crops are' : ' crop is') + ' ready to pick.', 3600), 900); }
  last = performance.now(); requestAnimationFrame(frame); setTimeout(() => $('load').classList.add('off'), 250);
}
try { window.claude?.hot?.snapshot(() => playing ? { S } : {}); } catch {}
setTimeout(() => { const h = window.claude?.hot; h?.ready ? h.ready(start) : start(h?.data ?? {}); }, 30);
