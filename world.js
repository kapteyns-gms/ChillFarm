/* Chill Farm: the big island: beaches, stream, bridges, sky, light, weather and small living things. */
const $ = id => document.getElementById(id);
const REDUCED = matchMedia('(prefers-reduced-motion:reduce)').matches;
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas: $('c'), antialias: true, powerPreference: 'high-performance' }); } catch (e) { boot0('This game needs WebGL, and this browser has it turned off.'); throw e; }
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
let dpr = Math.min(2, window.devicePixelRatio || 1); renderer.setPixelRatio(dpr);
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, 1, 1, 400);
const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

const CELL = 1.3;
const wob = (a, R, p) => R + 1.5 * Math.sin(2 * a + 1 + p) + 1.1 * Math.sin(3 * a + 2.2 - p) + .6 * Math.sin(5 * a + p * 2);
/* three islands: home, the misty hot spring island to the north, the blossom island to the east */
const LANDS = [{ x: 0, z: 0, R: 28.5, p: 0, size: 70, tex: 2560, seg: 160 }, { x: -3, z: -54, R: 17, p: 1.3, size: 44, tex: 1536, seg: 88, n: 'Misty Pines', cost: 350, lv: 4 }, { x: 53, z: -4, R: 17.5, p: 2.6, size: 46, tex: 1536, seg: 92, n: 'Blossom Isle', cost: 900, lv: 6 }];
const inlandOf = (i, x, z) => { const l = LANDS[i]; return wob(Math.atan2(z - l.z, x - l.x), l.R, l.p) - Math.hypot(x - l.x, z - l.z); };
const landAt = (x, z) => { let b = 0, d = -1e9; for (let i = 0; i < 3; i++) { const q = inlandOf(i, x, z); if (q > d) { d = q; b = i; } } return b; };
const inland = (x, z) => Math.max(inlandOf(0, x, z), inlandOf(1, x, z), inlandOf(2, x, z));          /* metres from the water's edge */
const shoreR = a => wob(a, 28.5, 0);
const open = i => i === 0 || !!S?.lands?.[i];
const streamX = z => 9.6 + 2.2 * Math.sin(z * .17 + .6);
const streamD = (x, z) => inlandOf(0, x, z) < -5 ? 99 : Math.abs(x - streamX(z)) / Math.sqrt(1 + (.374 * Math.cos(z * .17 + .6)) ** 2);
const POOLS = [{ x: 52, z: -5.5, r: 4.6, k: 'lake' }, { x: -4, z: -56, r: 2.3, k: 'spring' }];
const poolR = (p, a) => p.r * (1 + .08 * Math.sin(a * 2 + 1) + .05 * Math.sin(a * 3));
const poolD = (x, z) => Math.min(...POOLS.map(p => Math.hypot(x - p.x, z - p.z) - poolR(p, Math.atan2(z - p.z, x - p.x))));   /* metres from a pool's edge */
const span = (f, a, b, i) => { let s = a, e = b; for (let t = a; t !== b && Math.abs(t - b) > .1; t += Math.sign(b - a) * .1) { if (inlandOf(0, ...f(t)) > 1.3) s = t; if (inlandOf(i, ...f(t)) > 1.3) { e = t; break; } } return [(s + e) / 2, Math.abs(e - s) / 2]; };
const nb = span(t => [-3, t], -15, -54, 1), eb = span(t => [t, -4], 15, 53, 2);
const BRIDGES = [{ x: streamX(10), z: 10, h: 2.4 }, { x: streamX(-9), z: -9, h: 2.4 }, { x: -3, z: nb[0], h: nb[1], v: 1, land: 1 }, { x: eb[0], z: -4, h: eb[1], land: 2 }];
const PIER = [-9, (() => { let z = 15; while (inlandOf(0, -9, z) > .6) z += .1; return z + 2.9; })()];
const bridgeU = (b, x, z) => b.v ? [z - b.z, x - b.x] : [x - b.x, z - b.z];
const onBridge = (x, z) => BRIDGES.find(b => { const [u, w] = bridgeU(b, x, z); return Math.abs(u) < b.h && Math.abs(w) < .72 && (!b.land || open(b.land)); });
const onPier = (x, z) => Math.abs(x - PIER[0]) < .62 && z > PIER[1] - 4.2 && z < PIER[1] + 3.3;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
function groundY(x, z) { const d = inland(x, z), e = clamp((3 - d) / 4.6); return Math.max(-2, -1.9 * e * e - .06 * e - .8 * (1 - smooth(1, 1.75, streamD(x, z))) - .9 * (1 - smooth(-.55, .15, poolD(x, z)))); }
const bridgeY = (b, u) => .16 + .5 * Math.cos(clamp(u / (b.h - .25), -1, 1) * 1.35);
const surfaceY = (x, z) => { const b = onBridge(x, z); return b ? bridgeY(b, bridgeU(b, x, z)[0]) : onPier(x, z) ? .17 : Math.max(-.3, groundY(x, z)); };
const isGrass = (x, z) => inland(x, z) > 4 && streamD(x, z) > 2.1 && poolD(x, z) > 1 && open(landAt(x, z));
const isLand = (x, z) => inland(x, z) > 1.7 && streamD(x, z) > 1.75 && poolD(x, z) > .6 && open(landAt(x, z));
const isWater = (x, z) => !onBridge(x, z) && !onPier(x, z) && (inland(x, z) < .5 || streamD(x, z) < 1.4 || Math.hypot(x - POOLS[0].x, z - POOLS[0].z) < POOLS[0].r - .2);

/* ground: painted texture on a gently shaped island */
function groundTexture(L, main) {
  const N = L.tex, SIZE = L.size, k = N / SIZE, F = N * N / 6553600, shore = a => wob(a, L.R, L.p), c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), X = v => (v + SIZE / 2) * k;
  g.fillStyle = '#93d77f'; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 150 * F; i++) { const x = rnd(N), y = rnd(N), r = rnd(60, 230), q = g.createRadialGradient(x, y, 0, x, y, r), C = i % 2 ? '168,228,142' : '122,201,116'; q.addColorStop(0, `rgba(${C},.6)`); q.addColorStop(1, `rgba(${C},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); }
  for (let i = 0; i < 16000 * F; i++) { const x = rnd(N), y = rnd(N), s = rnd(3, 7); g.fillStyle = i % 2 ? 'rgba(182,236,154,.5)' : 'rgba(98,180,102,.3)'; g.beginPath(); g.moveTo(x - s * .7, y); g.lineTo(x, y - s * 1.9); g.lineTo(x + s * .7, y); g.fill(); }
  g.lineCap = g.lineJoin = 'round';
  if (main) for (const [w, col] of [[4.1, '#7cc573'], [3.8, '#f0d6a2'], [3.3, '#fbe8bf'], [2.2, '#d9cfa6']]) { g.beginPath(); for (let z = -35; z <= 35; z += .5) g[z > -35 ? 'lineTo' : 'moveTo'](X(streamX(z)), X(z)); g.lineWidth = w * k; g.strokeStyle = col; g.stroke(); }
  for (const p of POOLS) if (LANDS[landAt(p.x, p.z)] === L) for (const [w, col] of p.k === 'lake' ? [[.95, '#7cc573'], [.75, '#f0d6a2'], [.5, '#fbe8bf'], [-.3, '#bfd8b0']] : [[1.1, '#7cc573'], [.9, '#c9bfc4'], [.6, '#ddd3d6'], [-.2, '#b9cfd0']]) { g.beginPath(); for (let i = 0; i <= 80; i++) { const a = i / 80 * PI * 2, q = poolR(p, a) + w; g[i ? 'lineTo' : 'moveTo'](X(p.x - L.x + Math.cos(a) * q), X(p.z - L.z + Math.sin(a) * q)); } g.fillStyle = col; g.fill(); }
  const coast = (o, fill) => { g.beginPath(); g.rect(0, 0, N, N); for (let i = 0; i <= 260; i++) { const a = -i / 260 * PI * 2, r = shore(a) - o + .16 * Math.sin(a * 23) + .1 * Math.sin(a * 41); g[i ? 'lineTo' : 'moveTo'](X(Math.cos(a) * r), X(Math.sin(a) * r)); } g.fillStyle = fill; g.fill('evenodd'); };
  coast(3.5, '#7cc573'); coast(3.3, '#f0d6a2'); coast(2.95, '#fbe8bf'); coast(.7, '#ecd3a0');
  for (let i = 0; i < (main ? 2600 : 1500); i++) { const a = rnd(6.283), r = shore(a) - rnd(.4, 2.9); g.fillStyle = i % 3 ? 'rgba(226,196,142,.55)' : 'rgba(255,250,232,.8)'; g.beginPath(); g.ellipse(X(Math.cos(a) * r), X(Math.sin(a) * r), rnd(1, 3.2), rnd(1, 2.2), 0, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
LANDS.forEach((L, k) => {
  const g = new THREE.PlaneGeometry(L.size, L.size, L.seg, L.seg); g.rotateX(-PI / 2); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, groundY(p.getX(i) + L.x, p.getZ(i) + L.z)); g.computeVertexNormals();
  const m = new THREE.Mesh(g, natural(new THREE.MeshLambertMaterial({ map: groundTexture(L, !k) }), 2)); m.position.set(L.x, 0, L.z); m.receiveShadow = true; m.frustumCulled = false; L.g = new THREE.Group(); scene.add(L.g, m); L.ground = m;
});

/* sea, pond, sky */
const SPRING = { value: col('#ffffff') };
const LIGHT = { uBend: BEND, uT: { value: 0 }, uTint: { value: col('#fff') }, uTop: { value: col('#8fd4f0') }, uBot: { value: col('#fff') }, uNight: { value: 0 } };
const F1 = v => v.toFixed(3);
const SHORE = LANDS.map(l => `{ vec2 q=vp.xz-vec2(${F1(l.x)},${F1(l.z)}); float a=atan(q.y,q.x); d0=min(d0,length(q)-(${F1(l.R)}+1.5*sin(2.*a+${F1(1 + l.p)})+1.1*sin(3.*a+${F1(2.2 - l.p)})+.6*sin(5.*a+${F1(l.p * 2)}))+.5); }`).join('\n');
const waterMat = (pond, sea) => new THREE.ShaderMaterial({
  uniforms: LIGHT, transparent: !pond,
  vertexShader: `uniform vec3 uBend; attribute float d; varying float vd; varying vec3 vp; void main(){ vd=d; vec4 w=modelMatrix*vec4(position,1.); vp=w.xyz; float bz=w.z-uBend.x; w.y-=uBend.y*bz*bz; gl_Position=projectionMatrix*viewMatrix*w; }`,
  fragmentShader: `uniform float uT,uNight; uniform vec3 uTint,uBot; varying float vd; varying vec3 vp;
  float w(vec2 p){ return sin(p.x*1.1+uT*.5)+sin(p.y*1.3-uT*.42+sin(p.x*.6+uT*.2)*1.6)+sin((p.x+p.y)*.8+uT*.33); }
  void main(){ float d0=${sea ? '1e5' : 'vd'}; ${sea ? SHORE + ' if(d0<0.) discard;' : ''} float n=w(vp.xz*.9), d=d0+n*.12;
    vec3 c=mix(vec3(.30,.79,.80),vec3(.13,.55,.76),smoothstep(.3,7.,d)); c=mix(c,vec3(.10,.46,.70),smoothstep(7.,34.,d));
    float glint=smoothstep(2.25,2.7,w(vp.xz*1.7+4.)); c+=glint*.13*(1.-smoothstep(10.,40.,d0));
    float f=smoothstep(.16,.0,abs(d-.5-.28*sin(uT*.7)))*.85 + smoothstep(.09,.0,abs(d-1.5-.35*sin(uT*.55+1.)))*.4; f+=1.-smoothstep(.0,.12,d);
    c=mix(c,vec3(1.),clamp(f,0.,1.)*.8); c*=uTint; c=mix(c,uBot,smoothstep(30.,75.,d0));
    gl_FragColor=vec4(c, mix(.62,1.,smoothstep(.0,2.6,d0))); if(${pond ? 'true' : 'false'}) gl_FragColor.a=1.;
    #include <colorspace_fragment>
  }`,
});
function waterMesh(rFn, rings, pond) {
  const S = 120, P = [], D = [], I = [], g = new THREE.BufferGeometry();
  rings.forEach(d => { for (let s = 0; s <= S; s++) { const a = s / S * PI * 2, r = Math.max(0, rFn(a) + (pond ? -d : d)); P.push(Math.cos(a) * r, 0, Math.sin(a) * r); D.push(d); } });
  for (let r = 0; r < rings.length - 1; r++) for (let s = 0; s < S; s++) { const a = r * (S + 1) + s, b = a + S + 1; pond ? I.push(a, b, a + 1, b, b + 1, a + 1) : I.push(a, a + 1, b, b, a + 1, b + 1); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('d', new THREE.Float32BufferAttribute(D, 1)); g.setIndex(I);
  const mt = waterMat(pond); mt.side = THREE.DoubleSide; return new THREE.Mesh(g, mt);
}
{
  const sg = new THREE.PlaneGeometry(330, 300, 110, 100); sg.rotateX(-PI / 2); const sea = new THREE.Mesh(sg, waterMat(false, true)); sea.position.set(20, -.32, -20); sea.frustumCulled = false; scene.add(sea);
  for (const p of POOLS) { const m = waterMesh(a => poolR(p, a) + .12, [0, .3, .6, 1, 1.5, 2.2, 3, 4, 6], true); m.position.set(p.x, -.24, p.z); m.frustumCulled = false; if (p.k === 'spring') m.material.uniforms = { ...LIGHT, uTint: SPRING }; scene.add(m); }
  /* the stream: a ribbon with foam along both banks */
  const P = [], D = [], I = [], W = [-1.55, -1.2, -.8, -.4, 0, .4, .8, 1.2, 1.55], g = new THREE.BufferGeometry(); let n = 0;
  for (let z = -34; z <= 34; z += .5) { if (inlandOf(0, streamX(z), z) < -.2) continue; const s = .374 * Math.cos(z * .17 + .6), l = Math.hypot(1, s); W.forEach(w => { P.push(streamX(z) + w / l, 0, z - w * s / l); D.push((1.55 - Math.abs(w)) * 1.5); }); if (n) for (let i = 0; i < 8; i++) { const a = (n - 1) * 9 + i, b = a + 9; I.push(a, b, a + 1, b, b + 1, a + 1); } n++; }
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('d', new THREE.Float32BufferAttribute(D, 1)); g.setIndex(I); const mt = waterMat(false); mt.side = THREE.DoubleSide; const m = new THREE.Mesh(g, mt); m.position.y = -.3; m.frustumCulled = false; scene.add(m);
}
function at(o, x, z, y = 0, ry = 0, s = 1) { o.position.set(x, y, z); o.rotation.y = ry; o.scale.setScalar(s); return o; }
const sky = new THREE.Mesh(new THREE.SphereGeometry(180, 24, 16), new THREE.ShaderMaterial({
  uniforms: LIGHT, side: THREE.BackSide, depthWrite: false,
  vertexShader: `varying vec3 v; void main(){ v=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `varying vec3 v; uniform vec3 uTop,uBot; uniform float uNight,uT; float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
  void main(){ vec3 c=mix(uBot,uTop,smoothstep(-.02,.42,v.y)); vec2 q=vec2(atan(v.z,v.x)*34.,v.y*60.),i=floor(q); float s=step(.93,h(i))*smoothstep(.22,.0,length(fract(q)-.5))*(.6+.4*sin(uT*1.5+h(i+3.)*30.)); c+=s*uNight*smoothstep(.02,.2,v.y); gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  }` })); scene.add(sky);
const clouds = []; for (let i = 0; i < 7; i++) { const c = new THREE.Mesh(model('cloud', .12), softMat({ emissive: '#ffffff', emissiveIntensity: .22, userData: { flat: true } }, .21)); at(c, -70 + i * 24, -80 - (i % 3) * 14, 2 + (i * 5) % 14, 0, 2.2 + (i % 3) * .7); clouds.push(c); scene.add(c); }
const boat = mesh(model('boat'), MAT, false, false); scene.add(boat);

/* light */
const sun = new THREE.DirectionalLight('#fff', 2.4), hemi = new THREE.HemisphereLight('#dff4ff', '#b9d99a', 1.7);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -18, right: 18, top: 18, bottom: -18, near: 5, far: 90 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .035; sun.shadow.radius = 3; scene.add(sun, sun.target, hemi);
/* time of day keys: t, sun colour, sun power, sky light, ground light, sky power, sky top, sky bottom, water tint, night */
const KEYS = [
  [0, '#ffd3a8', 1.9, '#ffe6e0', '#c9cf9f', 1.75, '#92cdf0', '#ffe3cf', '#fff0e6', 0],
  [.12, '#fff0d2', 2.5, '#e3f5ff', '#bfdc9d', 1.75, '#6fc3f0', '#d9f4fb', '#ffffff', 0],
  [.55, '#fff0d2', 2.5, '#e3f5ff', '#bfdc9d', 1.75, '#6fc3f0', '#d9f4fb', '#ffffff', 0],
  [.68, '#ffb27a', 2.2, '#ffd9dc', '#c9b897', 1.65, '#8f9fe0', '#ffc6a6', '#ffd9cc', .1],
  [.76, '#c7a4ff', 1.1, '#b9b4f5', '#8290b0', 1.75, '#5a62b8', '#d79bc8', '#a99fd6', .7],
  [.82, '#a9baff', 1.0, '#a3aef2', '#6f88a8', 1.7, '#37408f', '#7a80cc', '#7d86c4', 1],
  [.94, '#a9baff', 1.0, '#a3aef2', '#6f88a8', 1.7, '#37408f', '#7a80cc', '#7d86c4', 1],
  [1, '#ffd3a8', 1.9, '#ffe6e0', '#c9cf9f', 1.75, '#92cdf0', '#ffe3cf', '#fff0e6', 0]].map(k => k.map(v => typeof v === 'string' ? col(v) : v));
const sunOff = new THREE.Vector3(), sunAt = new THREE.Vector3();
let night = 0, wetness = 0;
function setDay(t) {
  let i = 0; while (i < KEYS.length - 2 && KEYS[i + 1][0] <= t) i++;
  const a = KEYS[i], b = KEYS[i + 1], f = clamp((t - a[0]) / (b[0] - a[0])), n = j => lerp(a[j], b[j], f), dim = 1 - wetness * .3;
  sun.color.lerpColors(a[1], b[1], f); sun.intensity = n(2) * (1 - wetness * .55); hemi.color.lerpColors(a[3], b[3], f); hemi.groundColor.lerpColors(a[4], b[4], f); hemi.intensity = n(5);
  LIGHT.uTop.value.lerpColors(a[6], b[6], f).multiplyScalar(dim); LIGHT.uBot.value.lerpColors(a[7], b[7], f).multiplyScalar(dim); LIGHT.uTint.value.lerpColors(a[8], b[8], f).multiplyScalar(dim); night = LIGHT.uNight.value = n(9); SPRING.value.copy(LIGHT.uTint.value).multiply(WARM).multiplyScalar(1.12);
  RIM.value.copy(sun.color).multiplyScalar(lerp(1, .55, night));
  const ang = lerp(-.75, .75, clamp(t / .75)); sunOff.set(Math.sin(ang) * 26, 30, 17); if (night > .7) sunOff.set(-12, 30, 14); const fx = Math.round(sunAt.x * 2) / 2, fz = Math.round(sunAt.z * 2) / 2; sun.target.position.set(fx, 0, fz); sun.position.set(sunOff.x + fx, 30, sunOff.z + fz);
  GLOW.color.set('#a8d7ea').lerp(GL2, clamp(night * 1.6 + wetness * .5)); glowMat.opacity = night * .55;
}
const WARM = col('#ffeef6');
const GL2 = col('#ffd98a');
function dotTex(stops, s = 64) { const c = document.createElement('canvas'); c.width = c.height = s; const g = c.getContext('2d'), q = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2); stops.forEach(([a, b]) => q.addColorStop(a, b)); g.fillStyle = q; g.fillRect(0, 0, s, s); return new THREE.CanvasTexture(c); }
const softDot = dotTex([[0, 'rgba(255,255,255,1)'], [.3, 'rgba(255,255,255,.45)'], [1, 'rgba(255,255,255,0)']]);
const glowMat = new THREE.SpriteMaterial({ map: softDot, color: '#ffc46b', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 });
const glow = (x, y, z, s, parent = scene) => { const q = new THREE.Sprite(glowMat); q.position.set(x, y, z); q.scale.setScalar(s); parent.add(q); return q; };

/* the four seasons */
const SEASONS = [{ n: 'Spring', a: '#a5e06c', b: '#c5ea86', amt: .5, snow: 0 }, { n: 'Summer', a: '#8fd46a', b: '#8fd46a', amt: 0, snow: 0 }, { n: 'Autumn', a: '#ffb545', b: '#ff7a45', amt: .95, snow: 0 }, { n: 'Winter', a: '#c3d8c0', b: '#b5d0c4', amt: .7, snow: 1 }].map(q => ({ ...q, a: col(q.a), b: col(q.b) }));
let seasonNow = 0;
function tickSeason(dt) {
  const q = SEASONS[seasonNow], k = Math.min(1, dt * .9); SEASON.uLeafA.value.lerp(q.a, k); SEASON.uLeafB.value.lerp(q.b, k); SEASON.uAmt.value = lerp(SEASON.uAmt.value, q.amt, k); SEASON.uSnow.value = lerp(SEASON.uSnow.value, q.snow, k); if (REDUCED) return;
  const n = [3, 0, 3.5, 26][seasonNow]; if (Math.random() < dt * n) { const x = sunAt.x + Math.random() * 20 - 10, z = sunAt.z + Math.random() * 18 - 11, w = seasonNow === 3; Parts.add(w ? '#fff' : seasonNow ? any_(['#ffae3d', '#ff7a45', '#ffd05c']) : any_(['#ffc9d8', '#ffe3ec']), x, 5.5, z, .5, w ? -1.3 : -.9, .2, w ? 4 : 5.5, w ? .07 : .085, w ? 0 : .05, w ? 1 : .35); }
}
/* a star falls now and then */
let cometT = 8;
function tickComet(dt) { if (REDUCED || night < .7 || inside || (cometT -= dt) > 0) return; cometT = 12 + Math.random() * 24; const d = document.createElement('i'); d.className = 'comet'; d.style.left = Math.random() * 60 + '%'; d.style.top = 1 + Math.random() * 5 + '%'; $('fx').append(d); setTimeout(() => d.remove(), 1500); }

/* wild scenery. TREES can be shaken; SOLID blocks walking and placing. */
const CAVEAT = [-10, -62], SOLID = [[CAVEAT[0], CAVEAT[1] - .4, 2.1], [CAVEAT[0], CAVEAT[1] + 2.4, .01]], TREES = [], DUMMY = new THREE.Object3D();
const HOME = [0, 9.5], nearHome = (x, z) => Math.abs(x - HOME[0]) < 9 && Math.abs(z - HOME[1]) < 9.5;
function instances(geo, list, cast = true, land = 0) { const m = new THREE.InstancedMesh(geo, geo === CACHE.pine || geo === CACHE.palm || geo === CACHE.rock || geo === CACHE.mushroom ? EVER : LEAFY, list.length), o = DUMMY; list.forEach(([x, z, s = 1, r = rnd(6.28)], i) => { o.position.set(x, groundY(x, z), z); o.scale.setScalar(s); o.rotation.set(0, r, 0); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.castShadow = cast; m.receiveShadow = true; m.frustumCulled = false; LANDS[land].g.add(m); return m; }
{
  const spots = []; let tries = 0;
  const put = (land, kind, n, ok, gap) => { let k = 0, L = LANDS[land], R = L.R + 2; tries = 0; while (k < n && tries++ < 6000) { const x = L.x + rnd(-R, R), z = L.z + rnd(-R, R); if (!ok(x, z) || nearHome(x, z) || Math.hypot(CAVEAT[0] - x, CAVEAT[1] + 2 - z) < 4.4 || spots.some(s => Math.hypot(s.x - x, s.z - z) < gap) || BRIDGES.some(b => { const [u, w] = bridgeU(b, x, z); return Math.abs(u) < b.h + 3 && Math.abs(w) < 2.6; }) || Math.hypot(PIER[0] - x, PIER[1] - 5 - z) < 3) continue; spots.push({ land, kind, x, z, s: rnd(.88, 1.2), r: rnd(6.28) }); k++; } };
  const g = (x, z) => inland(x, z) > 4.6 && streamD(x, z) > 2.7 && poolD(x, z) > 1.8, sand = (x, z) => inland(x, z) > 2 && inland(x, z) < 3 && streamD(x, z) > 3.4;
  put(0, 'apple', 10, (x, z) => g(x, z) && x > 12, 3.1); put(0, 'pine', 13, (x, z) => g(x, z) && z < -9 && x < 5, 2.8); put(0, 'tree', 16, (x, z) => g(x, z) && (x < -11 || z < -6), 3.8); put(0, 'tree', 5, (x, z) => g(x, z) && x > 13, 3); put(0, 'palm', 12, sand, 5.5);
  put(1, 'pine', 24, (x, z) => g(x, z) && poolD(x, z) > 3, 2.6); put(1, 'tree', 3, (x, z) => g(x, z) && poolD(x, z) > 4, 4); put(2, 'blossom', 13, (x, z) => g(x, z) && poolD(x, z) > 2.2, 3.4); put(2, 'apple', 3, g, 3.5); put(2, 'palm', 5, sand, 6);
  for (const q of spots) { if (q.kind === 'palm') q.s *= .78; if (q.kind === 'blossom') q.s *= .92; }
  for (const land of [0, 1, 2]) for (const kind of ['apple', 'pine', 'tree', 'palm', 'blossom']) { const l = spots.filter(s => s.kind === kind && s.land === land); if (!l.length) continue; const m = instances(model(kind === 'blossom' ? 'cherry' : kind), l.map(s => [s.x, s.z, s.s, s.r]), true, land); l.forEach((s, i) => { TREES.push({ ...s, m, i, shake: 0, cd: 0, h: kind === 'palm' ? 3.2 : 2.6 }); SOLID.push([s.x, s.z, kind === 'palm' ? .3 : .5]); }); }
  const free = (x, z, q = 1) => !nearHome(x, z) && !SOLID.some(([a, b, r]) => Math.hypot(a - x, b - z) < r + q);
  const scatter = (land, n, q, home) => { const l = [], L = LANDS[land], R = L.R; tries = 0; while (l.length < n && tries++ < 9e3) { const x = L.x + rnd(-R, R), z = L.z + rnd(-R, R); if (inland(x, z) > 3.9 && streamD(x, z) > 2.2 && poolD(x, z) > 1.2 && (home || free(x, z, q)) && !(q > .5 && (l.some(p => Math.hypot(p[0] - x, p[1] - z) < 2) || BRIDGES.some(b => { const [u, w] = bridgeU(b, x, z); return Math.abs(u) < b.h + 3 && Math.abs(w) < 2; })))) l.push([x, z, rnd(.7, 1.25)]); } return l; };
  var WILD = []; const wild = (name, l, land) => { const m = instances(model(name), l, false, land); WILD.push({ m, l, base: l.map((_, i) => { const M = new THREE.Matrix4(); m.getMatrixAt(i, M); return M; }) }); };
  [[0, 10, 16, 10, 480, 210], [1, 9, 5, 9, 190, 40], [2, 3, 6, 2, 170, 90]].forEach(([land, a, b, c, d, e]) => {
    const rocks = scatter(land, a, 1.2), bushes = scatter(land, b, 1); rocks.forEach(([x, z, s]) => SOLID.push([x, z, .42 * s])); bushes.forEach(([x, z, s]) => SOLID.push([x, z, .45 * s]));
    instances(model('rock'), rocks, true, land); instances(model('bush'), bushes, true, land); instances(model('mushroom'), scatter(land, c, .6), false, land);
    wild('tuft', scatter(land, d, .3, true), land); wild('daisy', scatter(land, e, .3, true), land); if (land === 2) wild('tulip', scatter(2, 150, .3, true), 2);
  });
  /* stones along the banks */
  const B = []; for (let z = -26; z < 27; z += 1.15) for (const s of [-1, 1]) { const x = streamX(z) + s * rnd(1.65, 1.95); if (inland(x, z) > 2.5 && rnd() > .35 && !BRIDGES.some(b => !b.land && Math.abs(b.z - z) < 1.6)) B.push([x, z, rnd(.3, .55)]); } instances(model('rock'), B);
  for (const p of POOLS) { const l = [], n = Math.round(p.r * 6); for (let i = 0; i < n; i++) { const a = i / n * PI * 2, q = poolR(p, a) + .3; if (p.k === 'spring' || rnd() > .45) l.push([p.x + Math.cos(a) * q, p.z + Math.sin(a) * q, p.k === 'spring' ? rnd(.6, .85) : rnd(.35, .6)]); } instances(model('rock'), l, true, landAt(p.x, p.z)); }
  scene.add(at(mesh(model('lilies')), 52, -5.5));
}
BRIDGES.forEach(b => { if (!b.land) return scene.add(at(mesh(model('bridge')), b.x, b.z)); b.whole = at(mesh(make(q => bridgeModel(q, b.h, 0))), b.x, b.z, 0, b.v ? -PI / 2 : 0); b.broken = at(mesh(make(q => bridgeModel(q, b.h, 1))), b.x, b.z, 0, b.v ? -PI / 2 : 0); b.sign = b.v ? [b.x + 1.5, b.z + b.h + .5] : [b.x - b.h - .3, b.z + 1.5]; b.post = at(mesh(model('sign')), b.sign[0], b.sign[1], 0, b.v ? 0 : -.3); scene.add(b.whole, b.broken, b.post); });
function drawBridges() { for (const b of BRIDGES) if (b.land) { b.whole.visible = open(b.land); b.broken.visible = b.post.visible = !b.whole.visible; } }
function tickLands() { LANDS.forEach((L, i) => { const d = Math.hypot(sunAt.x - L.x, sunAt.z - L.z); L.g.visible = d < L.R + 33; L.ground.visible = d < L.R + 48; }); } scene.add(at(mesh(model('pier')), ...PIER));
const NONE = new THREE.Matrix4().makeScale(0, 0, 0);
function clearWild(taken) { for (const w of WILD) { w.l.forEach(([x, z], i) => w.m.setMatrixAt(i, taken(x, z) ? NONE : w.base[i])); w.m.instanceMatrix.needsUpdate = true; } }
function tickTrees(dt, t) { for (const q of TREES) { q.cd = Math.max(0, q.cd - dt); if (q.shake <= 0) continue; q.shake = Math.max(0, q.shake - dt * 1.6); const o = DUMMY; o.position.set(q.x, groundY(q.x, q.z), q.z); o.scale.setScalar(q.s); o.rotation.set(Math.sin(t * 24) * .07 * q.shake, q.r, Math.cos(t * 21) * .07 * q.shake); o.updateMatrix(); q.m.setMatrixAt(q.i, o.matrix); q.m.instanceMatrix.needsUpdate = true; } }
const fishes = Array.from({ length: 7 }, (_, i) => { const m = new THREE.Mesh(model('fish'), new THREE.MeshBasicMaterial({ color: '#2f8fae', transparent: true, opacity: .55 })); m.userData = { z: -18 + i * 6, v: i % 2 ? .8 : -.6, o: (i % 3 - 1) * .4 }; m.frustumCulled = false; scene.add(m); return m; });

/* pooled particles */
const Parts = (() => {
  const N = 160, m = new THREE.InstancedMesh(GEO.lo, new THREE.MeshBasicMaterial(), N), o = new THREE.Object3D(), P = []; let k = 0; m.frustumCulled = false;
  for (let i = 0; i < N; i++) { P.push({ l: 0 }); o.scale.setScalar(0); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, col('#fff')); } scene.add(m);
  return { m,
    add(c, x, y, z, vx, vy, vz, l, s, g = 6, flat = 1) { const i = k++ % N; P[i] = { x, y, z, vx, vy, vz, l, t: l, s, g, flat }; m.setColorAt(i, col(c)); m.instanceColor.needsUpdate = true; },
    burst(cs, x, y, z, n, v = 2, s = .07) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, q = v * (.4 + Math.random() * .6); this.add(cs[i % cs.length], x, y, z, Math.cos(a) * q, v * (.8 + Math.random()), Math.sin(a) * q, .55 + Math.random() * .4, s * (.6 + Math.random() * .7)); } },
    tick(dt) { P.forEach((p, i) => { if (p.l <= 0 && !p.on) return; p.l -= dt; p.on = p.l > 0; p.vy -= p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; const s = p.on ? p.s * Math.min(1, p.l / p.t * 2.5) : 0; o.position.set(p.x, p.y, p.z); o.scale.set(s, s * p.flat, s); o.rotation.set(p.flat < 1 ? p.l * 3 : 0, p.l * 2, 0); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true; },
  };
})();

/* rain */
const rain = (() => { const N = 260, m = new THREE.InstancedMesh(cyl(1, 1, 5), new THREE.MeshBasicMaterial({ color: '#e4f6ff', transparent: true, opacity: .55, depthWrite: false }), N), o = new THREE.Object3D(), d = Array.from({ length: N }, () => [rnd(-15, 15), rnd(12), rnd(-13, 14)]); m.visible = false; m.frustumCulled = false; scene.add(m); return { tick(dt) { m.position.set(sunAt.x, 0, sunAt.z); m.visible = wetness > .05 && seasonNow !== 3; if (!m.visible) return; d.forEach((p, i) => { p[1] -= dt * 11; if (p[1] < 0) p[1] += 12; o.position.set(...p); o.scale.set(.014, i < N * wetness ? .42 : 0, .014); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true; } }; })();

/* butterflies by day, fireflies by night */
const fire = Array.from({ length: 26 }, (_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot, color: '#e9ff8a', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); s.scale.setScalar(.34); s.userData = [rnd(-19, 19), rnd(-17, 21), i * 1.7]; scene.add(s); return s; });
function tickWorld(dt, t) {
  LIGHT.uT.value = t;
  clouds.forEach((c, i) => { c.position.x += dt * (.25 + i * .04); if (c.position.x > 95) c.position.x = -95; });
  boat.position.set(4 + Math.sin(t * .04) * 3, -.3 + Math.sin(t * 1.1) * .06, 36 + Math.cos(t * .04) * 1.5); boat.rotation.set(Math.sin(t * .9) * .04, t * .04 + 1.5, Math.sin(t * 1.3) * .06);
  fire.forEach(s => { const [x, z, p] = s.userData; s.material.opacity = night * clamp(Math.sin(t * 1.1 + p) * 1.3); s.position.set(sunAt.x + (((x - sunAt.x) % 38) + 57) % 38 - 19 + Math.sin(t * .3 + p) * 1.3, .8 + Math.sin(t * .5 + p * 2) * .5, sunAt.z + (((z - sunAt.z) % 38) + 57) % 38 - 19 + Math.cos(t * .26 + p) * 1.3); });
  fishes.forEach((m, i) => { const u = m.userData; u.z += u.v * dt; if (Math.abs(u.z) > 24) { u.v *= -1; u.z = Math.sign(u.z) * 24; } const x = streamX(u.z) + u.o; m.position.set(x, -.27, u.z); m.rotation.y = Math.atan2((streamX(u.z + .1) - streamX(u.z)) * 10 * Math.sign(u.v), Math.sign(u.v)) + Math.sin(t * 7 + i) * .22; });
  tickTrees(dt, t); tickLands(); tickSeason(dt); tickComet(dt);
  if (Math.random() < dt * 5 && Math.hypot(sunAt.x + 4, sunAt.z + 56) < 26) Parts.add('#fff', -4 + Math.random() * 3 - 1.5, .1, -56 + Math.random() * 3 - 1.5, .1, .5, 0, 2.4, .22, 0);
  rain.tick(dt); Parts.tick(dt);
}
