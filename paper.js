/* Chill Farm Island: The Daily Teapot. One page that says what is going on today, and takes you there. */
const HEADLINES = ['MAYOR SEEN WORKING. EXPERTS BAFFLED.', 'SEA STILL WET, SAY LOCALS.', 'TURNIP WINS TURNIP CONTEST.', 'TUESDAY CANCELLED. AGAIN.', 'MISSING: ONE LID. REWARD: HALF A LID.', 'CLOUD LOOKS LIKE MAYOR. MAYOR FLATTERED.', 'NOTHING HAPPENED YESTERDAY. FULL REPORT INSIDE.', 'SEAGULL ELECTED TO NOTHING. TAKES IT WELL.', 'MOON FOUND EXACTLY WHERE WE LEFT IT.', 'LOCAL HEN HAS OPINIONS.'];
const paperOpen = () => S && S.met && S.goal >= 2;
function newsHtml() {
  const go = (a, t = 'Show me') => `<button class="btn mint" data-a="news:${a}">${t}</button>`, T = S.tale, n = dayNo(), out = [];
  const ev = daySpots.find(s => !s.on_ || s.on_()), night_ = today_.k === 'meteor' || today_.k === 'lantern';
  out.push(row(today_.i, today_.n, today_.d, ev && !(today_.k === 'meteor' && night < .6) ? go('event') : night_ && night < .5 ? '<em class="when">Tonight</em>' : ''));
  const tale = bottle ? ['bottle', 'A message in a bottle', 'It is lying on the beach, waiting for you.', go('bottle')] : cross ? ['mapbit', 'X marks the spot', 'You know where to dig.', go('dig')] : T.n < 3 ? ['bottle', 'The mystery of the old map', T.n ? 'More pieces are on their way. Watch the beach.' : 'Something is floating towards the beach.', T.n ? go('map', 'Map') : ''] : T.dug > 1 ? ['cavemouth', T.done ? 'The glowing cave' : 'The cave is open', T.done ? 'Glowcaps grow there every day.' : 'Somebody lived on this island before you.', S.lands[1] ? go('cave') : go('map', 'Map')] : ['mapbit', 'The mystery of the old map', 'Look at the map in your book for the next clue.', go('map', 'Map')];
  out.push(row(...tale)); out.push(row('dock', 'Hot air balloon', freeFlight() ? 'A free flight is waiting for you.' : 'You have flown today. You can always fly again.', go('fly')));
  const L = nestStock(); out.push(row(L[0], 'New at The Shiny Nest', rare(L[0]).n, go('nest'))); if (S.mail !== today()) out.push(row('mailbox', 'You have post', 'There is a present in your mailbox.', go('mail')));
  return `<div class="masthead"><button class="round" data-a="close" aria-label="Close"><svg><use href="#x"/></svg></button><h2>The Daily Teapot</h2><p>Written, printed and delivered by the mayor</p><strong>${HEADLINES[n % HEADLINES.length]}</strong></div><div class="list">${out.join('')}</div>`;
}
function newsAct(a) {
  if (a === 'map') { sheet = null; page = 'map'; return openSheet('book'); } closeSheet(); if (inside) leaveHouse();
  if (a === 'event') { const s = daySpots.filter(s => !s.on_ || s.on_()).sort((p, q) => Math.hypot(p.x - me.position.x, p.z - me.position.z) - Math.hypot(q.x - me.position.x, q.z - me.position.z))[0]; if (s) visit(s); }
  if (a === 'bottle' && bottle) visit(bottle); if (a === 'dig' && cross) { const s = SPOTS.find(s => s.x === cross.x && s.z === cross.z); if (s) visit(s); } if (a === 'cave') { const s = SPOTS.find(s => !s.den && s.x === CAVEAT[0]); if (s) visit(s); }
  if (a === 'fly') goTo('dock'); if (a === 'nest') goTo('nest'); if (a === 'mail') goTo('mailbox');
}
let paperT = 0;
function openPaper() { $('toast').firstElementChild.classList.remove('on'); S.paper = dayNo(); $('newsB').classList.remove('new'); openSheet('news'); }
function tickPaper(dt) { const on = paperOpen(); if ($('newsB').hidden === on) $('newsB').hidden = !on; $('newsB').classList.toggle('new', on && S.paper !== dayNo()); if (paperT > 0 && !sheet && !hello && !toastT && (paperT -= dt) <= 0 && on && !inside && !deco.on && !fishing && !queue.length) { openPaper(); Sound.play('plant'); } }
/* once a day it lands at your feet when you come back */
const deliver = () => { if (paperOpen() && S.paper !== dayNo()) paperT = 1.6; };
