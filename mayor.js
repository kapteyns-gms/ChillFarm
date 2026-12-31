/* Chill Farm Island: Mayor Pinchpot, a hermit crab who lives in a teapot, runs the island and hands out the quests. */
Object.assign(KIND, {
  hall: { n: 'Town hall', w: 2.6, d: 1.95, solid: 1, keep: 1 }, goldturnip: { n: 'Golden turnip', w: 1.3, d: 1.3, solid: 1, gift: 1 }, teacup: { n: 'Giant teacup', w: 1.95, d: 1.95, solid: 1, gift: 1 },
  statue: { n: 'Statue of the mayor', w: 1.95, d: 1.95, solid: 1, gift: 1 }, balloon: { n: 'Teapot balloon', w: 1.95, d: 1.95, solid: 1, gift: 1 },
});
/* the teapot, without its lid. one colour turns it all to gold for the statue */
function potModel(b, gold) {
  const c = q => gold || q; b.s(c('#bfe6ea'), 0, 0, 0, .47, .41, .45); b.c(c('#8fcfd6'), 0, -.37, 0, .27, .31, .09); b.ring(c('#ffd668'), 0, .3, 0, .3, .45);
  for (let i = 0; i < 6; i++) { const a = i * 1.047 + .5, x = Math.cos(a) * .455, z = Math.sin(a) * .435; for (let k = 0; k < 5; k++) b.s(c('#ff9fb8'), x - Math.sin(a) * Math.cos(k * 1.257) * .055, -.05 + Math.sin(k * 1.257) * .055, z + Math.cos(a) * Math.cos(k * 1.257) * .055, .035); b.s(c('#ffd668'), x * 1.04, -.05, z * 1.04, .025); }
  for (let i = 0; i < 6; i++) b.c(c('#bfe6ea'), .42 + i * .055, -.06 + i * i * .0145, 0, .085 - i * .008, .1 - i * .008, .14, [0, 0, -.95 + i * .1]); b.ring(c('#ffd668'), .735, .34, 0, .055, .5, [PI / 2, 0, -.5]);
  for (let i = 0; i < 9; i++) { const a = -1.25 + i * .31; b.s(c('#8fcfd6'), -.44 - Math.cos(a) * .23, .02 + Math.sin(a) * .23, 0, .06); }
  if (!gold) { b.b('#ffe0c0', .2, .17, .4, .2, .075, .03, .02, [-.35, .4, .6]); b.b('#fff3e0', .2, .17, .412, .06, .06, .03, .01, [-.35, .4, .6]); }
}
function lidModel(b, gold) { const c = q => gold || q; b.s(c('#a9dbe1'), 0, 0, 0, .3, .13, .29); b.ring(c('#ffd668'), 0, .01, 0, .29, .4); b.c(c('#ffd668'), 0, .14, 0, .035, .05, .08); b.s(c('#ff7e93'), 0, .23, 0, .085); }
/* one big face, two eyes that do not agree, and a very fine moustache */
function crabModel(b, gold) {
  const c = q => gold || q; b.s(c('#ff8d6e'), 0, .36, 0, .35, .26, .3); b.s(c('#ffd9bf'), 0, .25, .12, .26, .16, .2);
  for (const s of [-1, 1]) { b.c(c('#ff8d6e'), s * .15, .66, .06, .04, .055, .3, [0, 0, -s * .16]); b.s(c('#ffb08f'), s * .27, .4, .2, .07, .045, .04, [0, s * .7, 0]); b.s(c('#fffaf3'), s * .12, .345, .32, .14, .062, .07, [0, s * .25, -s * .3]); b.s(c('#fffaf3'), s * .25, .345, .27, .075, .045, .05, [0, s * .5, s * .5]); b.s(c('#fffaf3'), s * .31, .4, .235, .035, .055, .035, [0, 0, -s * .3]); }
  b.s(c('#ff6b62'), 0, .41, .315, .055, .045, .05); b.b(c('#ff6b7e'), 0, .2, .3, .09, .16, .03, .02, [.35, 0, 0]); b.c(c('#ffd668'), 0, .1, .315, .075, .075, .03, [PI / 2 - .2, 0, 0]);
}
const clawModel = (b, k, gold) => { const c = q => gold || q; b.s(c('#ff8d6e'), 0, 0, 0, .06 * k, .06 * k, .06 * k); b.s(c('#ff7a5c'), 0, .13 * k, .04, .12 * k, .13 * k, .085 * k); for (const s of [-1, 1]) b.k(c('#ff7a5c'), s * .065 * k, .29 * k, .05, .06 * k, .2 * k, [0, 0, s * .16]); };
Object.assign(MODEL, {
  mayor_pot: b => potModel(b), mayor_lid: b => lidModel(b), mayor_body: b => crabModel(b),
  hall: b => {   /* an upturned boat on four posts, with a desk, far too much paper and a bell */
    b.b('#e9c79a', 0, .05, 0, 2.5, .1, 1.8, .05); for (const x of [-1, 1]) for (const z of [-.68, .68]) b.c('#c98f5c', x, .68, z, .06, .07, 1.3);
    for (let i = 0; i < 7; i++) { const a = i / 6 * PI, y = Math.sin(a), z = Math.cos(a); b.s(i % 2 ? '#7fc4d6' : '#fffaf3', 0, 1.33 + y * .44, z * .72, 1.42, .16, .24, [z * 1.2, 0, 0]); } b.b('#ff8d7e', 0, 1.83, 0, 2.3, .1, .13, .04); b.b('#d8a06c', 0, 1.32, .84, 2.5, .09, .1, .04); b.b('#d8a06c', 0, 1.32, -.84, 2.5, .09, .1, .04);
    b.b('#f2b98a', -.05, .42, .3, 1.45, .64, .5, .05); b.b('#d8a06c', -.05, .77, .3, 1.65, .08, .62, .03);
    for (let i = 0; i < 7; i++) b.b(i % 2 ? '#fffaf3' : '#ffeeda', -.5 + Math.sin(i * 2) * .03, .83 + i * .035, .3, .3, .03, .36, .005, [0, Math.sin(i * 3) * .3, 0]); b.c('#ffd668', .5, .84, .35, .1, .13, .08); b.s('#ffd668', .5, .9, .35, .1, .08, .1); b.s('#ff7e93', .5, .99, .35, .03); b.b('#fff', .12, .815, .4, .22, .01, .28, .003, [0, .3, 0]); b.c('#5aaed6', .18, .86, .36, .012, .012, .26, [.6, 0, -.6]);
    b.c('#c98f5c', .95, 2.25, 0, .03, .035, .95); b.b('#ff9fb8', 1.22, 2.5, 0, .5, .32, .03, .01, [0, .15, 0]); b.at(1.22, 2.46, .02, 0, 0, 0, b => b.s('#fffaf3', 0, .02, .01, .09, .08, .02)); b.s('#ffd668', .95, 2.74, 0, .06);
  },
  goldturnip: b => { b.c('#fff3e0', 0, .1, 0, .5, .58, .2); b.c('#ffe0c0', 0, .34, 0, .36, .42, .3); b.b('#ffd668', 0, .34, .39, .34, .14, .04, .02); b.at(0, .5, 0, 0, 0, 0, b => { b.s('#ffcf45', 0, .36, 0, .38, .34, .38); b.s('#ffe79a', -.13, .47, .28, .09, .11, .05); b.k('#ffcf45', 0, .02, 0, .1, .2, [PI, 0, 0]); for (let i = 0; i < 5; i++) b.at(0, .66, 0, i * 1.257, .45, 0, b => b.add(leafGeo(1, .28, .5), i % 2 ? '#ffdf7a' : '#f5bd3a', 0, 0, 0, .46, .46, .46)); }); },
  teacup: b => {
    b.c('#ffd9e2', 0, .06, 0, .92, .7, .1); b.ring('#ffd668', 0, .11, 0, .9, .5); for (let i = 0; i < 6; i++) b.c('#fffaf3', 0, .17 + i * .12, 0, .5 + i * .045 + (i > 4 ? .02 : 0), .42 + i * .05, .13); b.ring('#ffd668', 0, .85, 0, .73, .6); b.c('#8a5f4a', 0, .83, 0, .66, .66, .04);
    for (let i = 0; i < 9; i++) { const a = -1.3 + i * .325; b.s('#fffaf3', .7 + Math.cos(a) * .25, .52 + Math.sin(a) * .24, 0, .065); } for (let i = 0; i < 5; i++) { const a = PI / 2 + (i - 2) * .55; b.s('#8fcfd6', Math.cos(a) * .62, .5, Math.sin(a) * .62, .07, .07, .03, [0, PI / 2 - a, 0]); }
    for (let i = 0; i < 13; i++) { const a = i * 2.4, q = Math.sqrt(i / 13) * .54, x = Math.cos(a) * q, z = Math.sin(a) * q, h = 1.02 + (i % 3) * .1; b.c('#6cc05a', x, h - .1, z, .015, .02, .26); for (let k = 0; k < 5; k++) b.s(['#ff9fb8', '#ffd668', '#c9a4f0', '#fff'][i % 4], x + Math.cos(k * 1.257) * .075, h, z + Math.sin(k * 1.257) * .075, .055, .035, .055); b.s('#ffe79a', x, h + .02, z, .04); b.s('#8fd46a', x + .06, .9, z, .1, .06, .1); }
  },
  statue: b => { const g = '#f7c948'; b.b('#e8dfdf', 0, .12, 0, 1.6, .24, 1.6, .06); b.b('#f7f0ee', 0, .45, 0, 1.2, .5, 1.2, .05); b.b('#ffd668', 0, .45, .61, .8, .2, .03, .02); b.at(0, .72, .15, 0, 0, 0, b => { crabModel(b, g); for (const s of [-1, 1]) { b.s(g, s * .175, .86, .09, s > 0 ? .13 : .1); for (const k of [0, 1, 2]) b.c(g, s * (.3 + k * .02), .12, .16 - k * .14, .03, .04, .3, [0, 0, s * .75]); } b.at(.36, .42, .1, 0, -.1, 0, b => clawModel(b, 1.35, g)); b.at(-.36, .34, .14, 0, .1, 0, b => clawModel(b, .75, g)); b.at(0, .62, -.42, 0, 0, 0, b => { potModel(b, g); b.at(0, .36, 0, 0, 0, 0, b => lidModel(b, g)); }); }, 1.15); },
  balloon: b => {
    b.b('#d8a06c', 0, .42, 0, .9, .6, .9, .12); b.b('#c98f5c', 0, .72, 0, 1, .1, 1, .05); for (let i = 0; i < 3; i++) b.b('#c98f5c', 0, .25 + i * .16, 0, .93, .035, .93, .02); for (const x of [-1, 1]) for (const z of [-1, 1]) { b.c('#fff3e0', x * .5, 1.35, z * .5, .018, .018, 1.35, [z * .1, 0, -x * .1]); b.s('#ffd668', x * .5, .4, z * .5, .1, .13, .1); }
    b.at(0, 3.15, 0, 0, 0, 0, b => { potModel(b); b.at(0, .36, 0, 0, 0, 0, b => lidModel(b)); }, 3); b.at(.32, .72, .2, 0, 0, .2, ITEM.gift, .35);
  },
});
/* the sign over his desk */
function hallSign() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#fff6e6'; g.fillRect(0, 0, 512, 128); g.strokeStyle = '#ff9fb2'; g.lineWidth = 12; g.strokeRect(9, 9, 494, 110); g.fillStyle = '#5d3b46'; g.textAlign = 'center'; g.font = '800 58px Grandstander, sans-serif'; g.fillText(tr('TOWN HALL'), 256, 72); g.font = '700 26px Grandstander, sans-serif'; g.fillStyle = '#b0707f'; g.fillText(tr('(all of it)'), 256, 103);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(1.7, .425), new THREE.MeshLambertMaterial({ map: t })); m.position.set(0, 1.52, 1); m.rotation.x = -.08; document.fonts?.load('800 58px Grandstander', 'TOWN HALLcałyRSZ').then(() => { if (!hallSign.done) { hallSign.done = 1; const o = thing('hall'); if (o) { o.g.remove(o.sign); o.g.add(o.sign = hallSign()); } } }).catch(() => {}); return m;
}
function makeMayor() {
  const g = new THREE.Group(), P = {}, add = (n, geo, x, y, z, to = g) => { const m = mesh(geo); m.position.set(x, y, z); m.frustumCulled = false; to.add(m); P[n] = m; return m; }, M = (fn, ao = .08) => make(fn, ao);
  P.crab = new THREE.Group(); g.add(P.crab); add('body', model('mayor_body', .08), 0, 0, .16, P.crab);
  for (const s of [-1, 1]) {
    const k = s > 0 ? 'R' : 'L', r = s > 0 ? .135 : .1; add('eye' + k, M(b => { b.s('#fffdf8', 0, 0, 0, r); if (s > 0) { b.ring('#ffc83d', 0, 0, r * .6, r * .92, .55, [0, 0, 0]); } b.s('#fffaf3', 0, r + .035, .03, r * .95, .035, .05, [0, 0, -s * .3]); }, 0), s * .175, .86, .09, P.body);
    add('pup' + k, M(b => { b.s('#38262f', 0, 0, 0, r * .42, r * .52, r * .3); b.s('#fff', r * .15, r * .2, r * .24, r * .14); }, 0), 0, 0, r * .85, P['eye' + k]);
    add('claw' + k, M(b => clawModel(b, s > 0 ? 1.4 : .75)), s * .36, .4, .1, P.body);
    for (let i = 0; i < 3; i++) add('leg' + k + i, M(b => { b.c('#ff7a5c', s * .1, -.03, 0, .035, .045, .24, [0, 0, s * 1.15]); b.c('#ff9f83', s * .2, -.17, 0, .015, .035, .24, [0, 0, s * .2]); }), s * .25, .26, .28 - i * .16, P.crab);
  }
  add('pot', model('mayor_pot', .08), 0, .66, -.26); add('lid', model('mayor_lid', 0), 0, .36, 0, P.pot); g.userData = { P, blink: 2, lid: 0, hide: 0, gaze: 0, gx: 0, gy: 0, puff: 0 }; return g;
}

/* ---------- what he has to say ---------- */
const WELCOME = [
  ['HALT! Nobody move!', 'I was not moving'], ['...Correct! You have passed the island entrance exam. Most people run.', 'What is this place?'],
  ['My island! I am Mayor Pinchpot. Mayor, admiral, and official taster of clouds. Population: me.', 'And now me'],
  ['And now YOU! The population has DOUBLED! This is my finest year in office.', 'Is that a teapot?'],
  ['It is my house. It is also my hat. Please do not ask where the tea went.', 'Where did the tea go?'],
  ['...I drank the furniture. Now, business! I wrote a Grand Plan for this island on a biscuit. Then I ate it.', 'Do you remember it?'],
];
/* title of the goal: what he says when he hands it out, and when it is done */
const QUEST = {
  'Plant 3 turnips': ['The Grand Plan, line one: TURNIPS. Poke the soil and put three in. Do not ask them how they feel about it.', 'They are in! I can hear them thinking.'],
  'Water your sprouts': ['The turnips are thirsty. I offered them tea and they were rude about it. Try water.', 'Splendid. Damp, but splendid.'],
  'Pick 3 turnips': ['Wait until they wiggle. That means they are ripe, or they are dancing. Either way, pull.', 'Look at them! Round as my cousin.'],
  'Sell at the market stall': ['Take them to the striped stall. Nobody works there, yet it pays you. I have chosen not to investigate.', 'Money! The small round kind. The best kind.'],
  'Catch your first fish': ['Go and catch a fish. If it asks about me, I was never there.', 'Did it mention me? Be honest.'],
  'Welcome your first neighbour': ['We need citizens! Right now my parades are just me, walking past myself.', 'A real citizen! I must invent some paperwork.'],
  'Do a neighbour a favour': ['Do a neighbour a favour. That is how civilisation began. That, and sitting down.', 'How kind! I felt it from here, in my lid.'],
  'Peek inside your house': ['Have you seen inside your house? I have. Through the window. For safety.', 'I love what you did with the floor. So low down.'],
  'Have a good sleep': ['Sleep in your bed. A rested farmer is a farmer who asks fewer questions about the teapot.', 'I guarded you all night. I was asleep, but facing you.'],
  'Find 3 seashells': ['Find three seashells on the beach. If one of them is furnished, that is my old flat.', 'None of these are mine. Mine had a balcony.'],
  'Shake 3 trees': ['Shake three trees. They know what they did.', 'Justice! It smells of leaves.'],
  'Try on something new': ['You dress like a farmer. How suspicious. Go and wear something new, so nobody knows it is you.', 'Who are you? Where is the farmer? Oh. OH.'],
  'Welcome woolly sheep': ['We need sheep. They are clouds that gave up flying. Very humble. Very soft.', 'I said baa to them. I think I said something rude.'],
  'Cuddle your animals': ['Hug your animals. Five times. It is not my law, it is just correct.', 'I am also available. Mind the spout.'],
  'Get a cow barn': ['Get a cow barn. A cow is a sort of milk teapot, so you can see why I respect them.', 'She looked at me for ten minutes. We are engaged.'],
  'Place something of your own': ['Put something pretty outside. I would do it myself, but I have claws and no taste.', 'Magnificent! I will tell everyone it was my idea.'],
  'Catch 2 butterflies': ['Catch two butterflies. They owe me two coins and an apology.', 'Did they apologise? No. Typical butterflies.'],
  'Open a message in a bottle': ['The sea has been leaving bottles on the beach. Open one. If it is a bill, I am not here.', 'Old paper! Bring me all of it. I know everything about history.'],
  'Help build a dream': ['Your neighbours have dreams. I have looked into it, and we are allowed to help. Win some hearts and have a chat.', 'I cut the ribbon. With my teeth. I do not have teeth.'],
  'Wake the glowing cave': ['There is something about that old map. Follow it to the end. I am not curious. I am shaking for other reasons.', 'It sings, just like it did when... just like caves do.'],
  'Take a hot air balloon trip': ['I have parked a balloon by your house. It goes up. Where it comes down is between it and the wind.', 'You came back! I had already given your bed to a pigeon.'],
  'Treat yourself at The Shiny Nest': ['Go and buy something from Odette. She sells it, she weeps, she counts the money. It is like theatre.', 'She sent me an invoice for her tears.'],
  'Get more garden plots': ['You need more soil. I checked, and the island is full of it.', 'I feel richer, and also dirtier.'],
  'Pick 9 strawberries': ['Nine strawberries, please. Eight is not enough and ten would be showing off.', 'Nine! I ran out of legs to count on.'],
  'Build the jam pot': ['Build a jam pot. It is like a teapot, but for people who have given up on tea.', 'What a handsome pot. Is it single?'],
  'Have 2 neighbours': ['One neighbour is a friend. Two is a population. Three is a queue. Get me to two.', 'They have met each other. I have lost control.'],
  'Bring home a pet': ['Get yourself a pet. I applied for the job, but they said I was too important.', 'It licked my lid. I am changed forever.'],
  'Make your house bigger': ['Your house is a little small. I live in a teapot, so I say this with love.', 'You could fit eleven of me in there. Please do not.'],
  'Mend the north bridge': ['Mend the north bridge. I broke it. I mean, it broke. Near me. While I was jumping.', 'Good as new! I will only jump on weekends.'],
  'Soak in the hot spring': ['There is a hot spring up north. It is a giant cup of tea with no tea in it. Go and sit in it.', 'You look lightly boiled. It suits you.'],
  'Get the whale sprinkler': ['Get the whale sprinkler. He waters everything and never takes a holiday. His name is Gary.', 'GARY! Everybody say hello to Gary!'],
  'Fill 15 spaces in your book': ['Fill fifteen spaces in your book. For science! I am also a scientist. I have the hat. I am the hat.', 'Science is finished. Well done, both of us.'],
  'Build the windmill': ['Build a windmill. It turns wind into flour. I tried it with my own breath and fainted.', 'Nobody touch it. I touched it.'],
  'Cook something tasty': ['Cook something. Anything. My last meal was a button.', 'I smelled that through solid china!'],
  'Bring the mayor a hot meal': ['As mayor I must test all local food for safety. Bring me a hot meal. This is a law now.', 'Safe! I should test nine more, to be certain.'],
  'Mend the east bridge': ['Mend the east bridge. That one really was the wind. A wind with ten legs, some say.', 'Onwards! I will supervise from back here.'],
  'Catch a koi': ['Catch a koi on Blossom Isle. They are terribly elegant. I find it suspicious.', 'I said good evening and it simply glided away.'],
  'Invite some bees': ['Invite some bees. Tiny citizens with tiny swords. What could go wrong?', 'They have elected a queen. We will not discuss it.'],
  'Do 12 favours': ['Do twelve favours in all. Everyone likes you. I like you. I have it written down somewhere.', 'I am only jealous in my left claw.'],
  'Welcome three hens': ['Welcome three hens. I have already told them, in writing, that I am not a snack.', 'They read my letter. Then they ate it.'],
  'Meet Bibi the helper': ['Meet Bibi, a helpful robot. I told her my best joke. She is still loading.', 'Bibi laughed! Or she needs oil.'],
  'Have 6 neighbours': ['Six neighbours would make us a city. I looked it up in a book I wrote.', 'A city! I am going to need a bigger teapot.'],
  'Give your house a tower': ['Give your house a tower. Then we can wave at ships. There are no ships, so we must wave harder.', 'I looked up and fell over. Sideways, of course.'],
  'Make a best friend': ['Make a best friend. I have been my own best friend for years, and we still argue.', 'I am not crying. I am a teapot. We leak.'],
  'Pick 10 starfruit': ['Pick ten starfruit. They used to live in the sky. Nobody has told the sky.', 'They glow in the dark. So does my pride.'],
  'Fill the whole book': ['The last line of the Grand Plan: fill the whole book. After that, the biscuit just says LUNCH.', 'All of it! Population: happy.'],
};
const PRESENT = { 'Have a good sleep': 'goldturnip', 'Make your house bigger': 'teacup', 'Catch a koi': 'statue', 'Fill the whole book': 'balloon' };
const CHATTER = [
  'I have outlawed Tuesdays. Nobody noticed, which means it is working.', 'I tasted a cloud this morning. Salty. A bit smug.', 'I only walk sideways because I refuse to turn my back on you. Or my front.', 'My left claw is for shaking hands. My right claw is for regretting it.', 'I once ran for mayor against a coconut. It was closer than I would like.',
  'If you hold me to your ear, you can hear me asking you to put me down.', 'I had a twin. It was a mirror. We do not speak.', 'I am writing a book about patience. It is taking ages.', 'People ask what my moustache is made of. Confidence, mostly.', 'The sea comes in and goes out. In and out. Make up your mind!',
  'I do have a crown. I use it as a bath.', 'I was up all night guarding the moon. Still there. You are welcome.', 'I filed a complaint about the sand. It gets everywhere. I also am from the sand.', 'I tried being tall once. Did not care for it.', 'The turnips are listening. Say something nice.', 'My doctor says I have too much steam. My doctor is a seagull.',
  'I made a law that everyone must nap. I broke it at once by being asleep.', 'Do you ever look at a wheelbarrow and just think: hero?',
];
const MOOD = { rain: ['Rain! Quick, take my lid off, I am running low.', 'It is raining. I ordered this. You may clap.'], night: ['Shh. The stars are asleep. No, wait. That is me.', 'If you see a light in the sky, wave. It is probably my cousin.'], snow: ['Snow! Somebody has spilled the winter.', 'I am an iced teapot now. Very fashionable.'], autumn: ['The trees are throwing their hats on the ground. Rude, but festive.'] };
const MUTTER = ['Hup, hup, hup!', 'Who put the sea there?', 'Tuesday? Not today.', 'Stay calm! I am not.', 'I am the parade!', 'Hmm. Tastes like cloud.', 'As you were, turnips.', 'Important walking!', 'Toot.'];

/* ---------- the mayor himself ---------- */
let mayor = null, speech = { pages: [], i: 0 }, typing = 0, hello = 0;
const buildHall = () => { const g = new THREE.Group(), sign = hallSign(); g.add(mesh(model('hall', .12)), sign); return { g, sign }; };
const freshQuest = () => S.met && (S.tale.ask !== null || (GOALS[S.goal] && S.heard !== S.goal));
function placeHall() { placeKeep('dock', 5.85, 14.95); placeKeep('nest', -8.45, 16.25); if (S.items.some(i => i.k === 'hall')) return; const it = { k: 'hall', x: 0, z: 0, r: 0 }; if (freeSpot(it, -5.85, 12.35)) S.items.push(it); }
function syncMayor() { mayor ||= { m: makeMayor(), bub: bubble(1.75), route: [], t: 3, wait: 0, mut: 12, called: -1 }; const h = thing('hall'); if (!h) return; scene.add(mayor.m); const [x, z] = spin(h.it, .9, 1.6); at(mayor.m, x, z); mayor.route = []; }
/* first minute on the island: he comes running, sideways */
function greet() { if (S.met || !mayor) return; hello = 1; at(mayor.m, me.position.x + 6.5, me.position.z - 1); mayor.route = []; mayor.t = 1; }
function questLine() { const g = GOALS[S.goal]; if (!g) return 'The Grand Plan is complete! I have started a new one. It says: sit down, look at the sea, repeat.'; S.heard = S.goal; return QUEST[g[0]][0]; }
function chatLine() { const a = [...CHATTER]; if (wetness > .4) a.push(...(seasonNow === 3 ? MOOD.snow : MOOD.rain), ...MOOD.rain); if (night > .5) a.push(...MOOD.night, ...MOOD.night); if (seasonNow === 3) a.push(...MOOD.snow); if (seasonNow === 2) a.push(...MOOD.autumn, ...MOOD.autumn); let l; do l = any_(a); while (l === speech.pages[0]?.[0]); return l; }
function speak(pages) { speech = { pages, i: 0 }; mayor.wait = 3; mayor.route = []; mayor.m.userData.lid = 1; openSheet('mayor'); }
function meetMayor() {
  const p = mayor.m.position, dx = me.position.x - p.x, dz = me.position.z - p.z, l = Math.hypot(dx, dz) || 1; mayor.wait = 9 + l / 3; mayor.route = [];
  queue = [{ to: l < 1.7 ? [me.position.x, me.position.z] : [p.x + dx / l * 1.35, p.z + dz / l * 1.35], face: p, fn: () => { if (Math.hypot(me.position.x - p.x, me.position.z - p.z) > 3.2) { setTimeout(meetMayor, 0); return .05; } const tale = S.met && taleTalk(); speak(tale || [[S.met && (freshQuest() || !GOALS[S.goal] || Math.random() < .5) ? questLine() : chatLine()]]); return .2; } }]; walk = null; Sound.play('tap');
}
const canShow = g => g && (g[5].startsWith('Shop') || ['sold', 'inside', 'slept', 'favour', 'book'].includes(g[1]));
function mayorHtml() {
  const [say, reply] = speech.pages[speech.i], text = tr(say), g = GOALS[S.goal], more = speech.i < speech.pages.length - 1, dish = g?.[1] === 'mealed' && Object.keys(DISH).find(k => S.inv[k] > 0);
  let h = `<div class="talk mayor"><img src="${ICON.mayor}" alt=""><div><h2>Mayor Pinchpot</h2><p>Also admiral. Also teapot.</p></div><button class="round" data-a="close" aria-label="Close"><svg><use href="#x"/></svg></button></div><p class="say" data-a="mayor:all" aria-label="${text}">${text.split(' ').map(w => `<span aria-hidden="true">${[...w].map(c => `<i>${c}</i>`).join('')}</span>`).join(' ')}</p>`;
  if (reply) return h + `<div class="foot"><button class="btn mint" data-a="mayor:next">${reply}</button></div>`;
  h += '<div class="list">' + (g ? row(g[4], g[0], g[2] > 1 ? `${Math.min(goalNow(g), g[2])} of ${g[2]}. ${g[5]}` : g[5], dish ? `<button class="btn mint" data-a="mayor:feed">Serve</button>` : canShow(g) ? `<button class="btn mint" data-a="mayor:show">Show me</button>` : '') : '') + (S.goal >= 2 && today_ ? row(today_.i, today_.n, today_.d, '') : '') + '</div>';
  return h + `<div class="foot"><button class="btn quiet" data-a="mayor:chat">${more ? 'Next' : any_(['Tell me something', 'Any wise words?', 'What else is new?'])}</button><button class="btn mint" data-a="close">${S.goal ? any_(['Right away', 'Yes, mayor', 'If you say so']) : 'To the turnips!'}</button></div>`;
}
/* letters arrive one at a time, with a bubbly little voice */
function typeOut() { clearInterval(typing); const l = [...$('sheet').querySelectorAll('.say i')]; if (REDUCED) return l.forEach(c => c.classList.add('on')); let i = 0; typing = setInterval(() => { if (sheet !== 'mayor' || i >= l.length) return clearInterval(typing); l[i].classList.add('on'); if (i++ % 4 === 0) Sound.play('babble'); }, 26); }
function mayorAct(a) {
  if (a === 'all') { clearInterval(typing); $('sheet').querySelectorAll('.say i').forEach(c => c.classList.add('on')); return; }
  if (a === 'next') { speech.i++; if (speech.i >= speech.pages.length) return; mayor.m.userData.lid = 1; mayor.m.userData.big = 1; Sound.play('tap'); openSheet('mayor'); if (!speech.pages[speech.i][1]) S.met = 1; return save(); }
  if (a === 'chat') { Sound.play('tap'); return speak([[chatLine()]]); }
  if (a === 'show') { closeSheet(); return $('goal').onclick(); }
  if (a === 'feed') { const k = Object.keys(DISH).find(k => S.inv[k] > 0); if (!k) return; S.inv[k]--; bump('mealed'); Sound.play('build'); const p = mayor.m.position; Parts.burst(['#ffd668', '#ff9fb8', '#fff'], p.x, 1.2, p.z, 20, 2.4, .1); mayor.m.userData.lid = 1; closeSheet(); }
}
function questDone(g) {
  const p = PRESENT[g[0]]; toast(ICON.mayor, g[0], `${QUEST[g[0]][1]} Here are ${g[3]} coins.`, 3800); if (mayor) mayor.m.userData.lid = 1;
  if (p) { S.store[p] = (S.store[p] || 0) + 1; toast(ICON[p], 'A present from the mayor', `${KIND[p].n}! Find it in your things while decorating.`, 4600); }
}
function tickMayor(dt, t) {
  if (!mayor || !thing('hall')) return; const { m, bub } = mayor, u = m.userData, P = u.P, p = m.position, dx = me.position.x - p.x, dz = me.position.z - p.z, near = Math.hypot(dx, dz), talk = sheet === 'mayor', home = thing('hall').it, fresh_ = freshQuest(); let mv = false;
  m.visible = !inside; if (inside) { bub.visible = false; return; } if (mayor.wait > 0) mayor.wait -= dt;
  if (hello) {
    hello += dt; if (near > 1.5 && hello < 6) mayor.route = [[me.position.x + 1.25, me.position.z + .15]]; else if (!sheet && !deco.on) { hello = 0; queue = []; walk = null; mayor.route = []; me.rotation.y = Math.atan2(p.x - me.position.x, p.z - me.position.z + 1.2); me.userData.hop = 1; speak([...WELCOME, [questLine()]]); Sound.play('build'); }
  }
  /* a new quest: he bustles over once, if you are close enough */
  if (!hello && fresh_ && mayor.called !== S.goal + (S.tale.ask ?? '') + '' && near < 15 && navIn === false && !talk) { mayor.called = S.goal + (S.tale.ask ?? '') + ''; mayor.t = 14; mayor.route = []; if (near > 2.4) mayor.route = findPath(p.x, p.z, me.position.x + (dx > 0 ? -1.6 : 1.6), me.position.z + .3); u.lid = 1; }
  if (talk || mayor.wait > 0) m.rotation.y = turn(m.rotation.y, Math.atan2(dx, dz + (talk ? 1.6 : 0)), dt * 6);
  else if (mayor.route.length) { const [x, z] = mayor.route[0], a = x - p.x, b = z - p.z, d = Math.hypot(a, b), v = (hello ? 3.6 : fresh_ ? 2.7 : 1.7) * dt; if (d <= v) { p.x = x; p.z = z; mayor.route.shift(); if (!mayor.route.length && fresh_) { u.big = 1.6; mayor.t = 14; } } else { p.x += a / d * v; p.z += b / d * v; m.rotation.y = turn(m.rotation.y, Math.atan2(a, b) - (a > 0 ? 1 : -1) * PI / 2, dt * 8); mv = true; } }
  else if ((mayor.t -= dt) < 0) { mayor.t = 4 + Math.random() * 8; if (Math.random() < .25) u.spin = PI * 2; else for (let i = 0; i < 6; i++) { const x = home.x + (Math.random() * 2 - 1) * 6, z = home.z + 1 + (Math.random() * 2 - 1) * 4; if (navIn === false && walkable(x, z) && !S.plots[cellOf(x) + ',' + cellOf(z)]) { mayor.route = findPath(p.x, p.z, x, z); break; } } }
  else m.rotation.y = turn(m.rotation.y, near < 5 ? Math.atan2(dx, dz) : 0, dt * 3);
  if (!mayor.route.length && !talk && near < 7 && !fresh_ && (mayor.mut -= dt) < 0) { mayor.mut = 24 + Math.random() * 26; const l = any_(MUTTER); float(l, p.x, 1.9, p.z); if (l === 'Toot.') u.lid = 1; for (let i = 0; i < 4; i++) setTimeout(() => Sound.play('babble'), i * 90); }
  /* he sleeps inside the pot, with only his eyes out */
  const nap = night > .85 && near > 4 && !fresh_ && !mv && !talk ? 1 : 0; u.hide = lerp(u.hide, nap, Math.min(1, dt * 3)); P.crab.position.set(0, u.hide * .12, -u.hide * .34); P.crab.scale.setScalar(1 - u.hide * .35); if (u.hide > .8 && Math.random() < dt * .8) Parts.add('#fff', p.x + .2, 1.3, p.z, .15, .45, 0, 1.6, .06, 0);
  if (u.spin > 0) { const s = Math.min(u.spin, dt * 7); u.spin -= s; m.rotation.y += s; }
  p.y = Math.max(-.2, surfaceY(p.x, p.z)) + (mv ? Math.abs(Math.sin(t * 16)) * .05 : 0);
  for (const s of ['L', 'R']) for (let i = 0; i < 3; i++) { const l = P['leg' + s + i], q = t * 20 + i * 2.1 + (s === 'L' ? PI : 0); l.rotation.z = mv ? Math.sin(q) * .5 : Math.sin(t * 1.4 + i) * .03; l.position.y = .26 + (mv ? Math.max(0, Math.cos(q)) * .06 : 0); }
  const chat = talk && $('sheet').querySelector('.say i:not(.on)'); P.body.position.y = Math.sin(t * 2.4) * .012 + (chat ? Math.abs(Math.sin(t * 15)) * .035 : 0); P.body.rotation.z = Math.sin(t * (chat ? 9 : 1.3)) * (chat ? .05 : .025);
  u.big = Math.max(0, (u.big || 0) - dt); const wave = u.big > 0 || (fresh_ && near < 9 && !talk) || hello; P.clawR.rotation.set(0, 0, (wave ? -.15 + Math.sin(t * 11) * .4 : -.55 + Math.sin(t * 1.7) * .08)); P.clawR.position.y = wave ? .5 : .4; P.clawL.rotation.z = .5 + Math.sin(t * (chat ? 8 : 1.9)) * (chat ? .3 : .1);
  P.pot.rotation.z = Math.sin(t * (mv ? 16 : 1.6)) * (mv ? .07 : .015); P.pot.position.y = .66 + (mv ? Math.abs(Math.cos(t * 16)) * .03 : 0);
  if (u.lid > 0) { u.lid = Math.max(0, u.lid - dt * 1.3); if (Math.random() < dt * 22) Parts.add('#fff', p.x + Math.random() * .2 - .1, 1.25, p.z - .2, Math.random() * .4 - .2, 1.2, 0, 1.1, .11, 0); } else if (Math.random() < dt * .7) Parts.add('#fff', p.x, 1.25, p.z - .2, .1, .5, 0, 1.5, .08, 0);
  P.lid.position.y = .36 + Math.sin(u.lid * PI) * .3 + (mv ? Math.abs(Math.sin(t * 22)) * .03 : 0); P.lid.rotation.z = Math.sin(u.lid * 14) * .25 * u.lid;
  /* the two eyes look about on their own, then agree on you */
  if ((u.gaze -= dt) < 0) { u.gaze = .6 + Math.random() * 2.2; u.gx = Math.random() * 2 - 1; u.gy = Math.random() * 2 - 1; } for (const [k, s, r] of [['L', -1, .1], ['R', 1, .135]]) { const q = P['pup' + k], f = talk ? .15 : 1; q.position.x = lerp(q.position.x, u.gx * s * r * .38 * f, dt * 9); q.position.y = lerp(q.position.y, u.gy * r * .3 * f, dt * 9); P['eye' + k].position.y = .86 + Math.sin(t * 2.1 + s) * .02; }
  u.blink -= dt; if (u.blink < -.13) u.blink = 1.5 + Math.random() * 3; P.eyeL.scale.y = u.blink < 0 || u.hide > .8 ? .15 : 1; P.eyeR.scale.y = u.blink < -.05 || u.hide > .8 ? .15 : 1;
  bub.visible = !!fresh_ && !deco.on && !talk; if (bub.visible) { const x = bubbleTexture(S.tale.ask !== null ? 'bottle' : GOALS[S.goal][4], '#ffe9a8'); if (bub.material.map !== x) { bub.material.map = x; bub.material.needsUpdate = true; } bub.position.set(p.x, p.y + 1.95 + Math.abs(Math.sin(t * 3.2)) * .12, p.z); bub.scale.setScalar(.95); }
}
