/* The whole site is one timeline. x is the playhead, in pixels from the first frame. */
const B = '../', $ = id => document.getElementById(id), root = document.documentElement;
const CAL = 'https://cal.com/ayush-pratap-singh-xrpdgy/intro-call', MAIL = 'ayushpratap.work@gmail.com';
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches || !!(navigator.connection && navigator.connection.saveData);
const CUTS = [[0, 'clothify'], [1.6, 'story'], [2.867, 'founder'], [4.067, 'eco'], [5.567, 'models'], [6.967, 'trying'], [8, 'banker'], [9.2, 'bot'], [10.533, 'leaving'], [11.933, 'coach'], [13.333, 'brain']];

const IT = [
{ id: 'home', type: 'reel', t: 'Ayush Pratap', l: ['Ayush', 'Pratap'], d: 14.83, n: 59, fps: 4, fw: 284, c: '#2233d6', i: '#fff' },
{ id: 'clothify', t: 'Clothify', d: 33.98, n: 33, fw: 284, r: 16 / 9, c: '#2233d6', i: '#fff', k: 'Launch video', len: '33 seconds', who: 'Evan Yadegari', did: 'the idea, the script, the edit and the motion graphics', a: 'Clothify builds clothing brands with AI. Show how hard that used to be first, so the fast part means something.', b: 'Ten seconds on the old way, then “Until now”, and the rest on the new one. It got 216K views on X.', link: ['https://x.com/EvanYadegari/status/2127827380224016858', 'See the post on X'], made: 1 },
{ id: 'story', t: 'This is my story', l: ['This is', 'my story'], d: 151.7, n: 151, fw: 214, r: 4 / 3, c: '#fef22e', i: '#000', k: 'Founder story', len: '2 minutes 31 seconds', who: 'Angel Stoevski', did: 'the edit, the motion graphics and the type', a: 'Angel Stoevski’s whole story, from making Roblox games to running an app company.', b: 'His childhood photos, office clips and real dashboards carry it, so he’s only on camera when it counts.', link: ['https://x.com/stoevent/status/2137220776122044787', 'See the post on X'] },
{ id: 'founder', t: 'Founder Mode', l: ['Founder', 'Mode'], d: 16.4, n: 16, fw: 284, r: 16 / 9, m: 1, c: '#dc0d04', i: '#fff', k: 'Founder reel', len: '16 seconds, with fast flashes', who: 'Daniel Leung', did: 'the edit and the type', a: 'Two words, and nobody stops to explain them.', b: 'They stay in the middle of the screen while everything behind them changes. The letters change color with whatever is behind them.', link: ['https://www.instagram.com/reel/DeH73wOKlGI/', 'See the reel on Instagram'] },
{ id: 'eco', t: 'Introducing EcoGPT', l: ['Introducing', 'EcoGPT'], d: 90.96, n: 90, fw: 284, r: 16 / 9, c: '#2c4636', i: '#fff', k: 'Launch film', len: '1 minute 30 seconds', who: 'EcoGPT', did: 'the edit and the motion graphics', a: 'Show what EcoGPT does without anyone listing features.', b: 'One question carries the whole film. It starts as a voice note about sustainable cities, then turns into images, a website, a slide deck and a quiz.' },
{ id: 'banker', t: 'The banker they laughed at', l: ['The banker', 'they laughed at'], d: 63.55, n: 63, fw: 284, r: 16 / 9, m: 1, c: '#b8ad88', i: '#000', k: 'Documentary edit', len: '1 minute 3 seconds', did: 'the edit, the motion graphics and the type', a: 'Jamie Dimon and the 2008 crash, told in one minute.', b: 'Film scenes cut against archive footage, with the words landing one or two at a time, so you read it at the speed it’s said.' },
{ id: 'models', t: 'One model will not win', l: ['One model', 'will not win'], d: 35.33, n: 35, fw: 284, r: 16 / 9, c: '#82c1ef', i: '#000', k: 'Podcast intro', len: '35 seconds', did: 'the edit, the motion graphics and the type', a: 'A cold open that gets you into a long conversation about AI models.', b: 'When someone says a number, the number fills the screen. When they get to the big models, all the logos circle in.' },
{ id: 'trying', t: 'Start trying', l: ['Start', 'trying'], d: 16.15, n: 16, fw: 214, r: 4 / 3, m: 1, c: '#e0802f', i: '#000', k: 'Founder reel', len: '16 seconds', who: 'Daniel Leung', did: 'the edit and the type', a: 'If you don’t fail, you’re not even trying.', b: 'One line at a time over night runs, late work and the studio, until it all comes down to two words.', link: ['https://www.instagram.com/reel/DeSHAJoqsgv/', 'See the reel on Instagram'] },
{ id: 'bot', t: 'The bot that beat a pro', l: ['The bot that', 'beat a pro'], d: 60.95, n: 60, fw: 284, r: 16 / 9, c: '#451a13', i: '#eee2ca', k: 'Interview story', len: '60 seconds', did: 'the edit, the motion graphics and the sound', a: 'An OpenAI cofounder tells how their bot took on the best Dota players. You should be able to follow it without knowing the game.', b: 'It’s cut like a short film, with flip cards that keep the score.' },
{ id: 'leaving', t: 'Leaving 10x', l: ['Leaving', '10x'], d: 30.27, n: 30, fw: 284, r: 16 / 9, m: 1, c: '#35b3a4', i: '#000', k: 'Announcement video', len: '30 seconds', who: 'Alby Churven', did: 'the edit, the type and the motion graphics', a: 'Alby Churven is leaving 10x to bet on himself, and this is how he tells everyone.', b: 'One word on screen at a time. When he gets to the name, the logo says it for him.', link: ['https://x.com/albysjourney/status/2097958256400298364', 'See the post on X'] },
{ id: 'coach', t: 'Where do you practice?', l: ['Where do you', 'practice?'], d: 43.47, n: 43, fw: 284, r: 16 / 9, c: '#e3a37f', i: '#000', k: 'Talking head ad', len: '43 seconds', did: 'the edit, the type and the color', a: 'An ad for an AI sales coach that still works on mute.', b: 'The big glowing words are the ones you need if you’re watching without sound.' },
{ id: 'brain', t: 'Your brain can change', l: ['Your brain', 'can change'], d: 18.5, n: 18, fw: 90, r: 9 / 16, c: '#dcdcda', i: '#000', k: 'Podcast clip', len: '18 seconds', did: 'the edit and the motion graphics', a: 'One thought from a long interview: your brain can change.', b: 'It cuts to drawings when the idea is hard to picture, then goes straight back to his face.' },
{ id: 'about', type: 'card', t: 'Hey, I’m Ayush', l: ['Hey,', 'I’m Ayush'], c: '#141c2e', i: '#fff', nm: 'About me' },
{ id: 'contact', type: 'card', t: 'Got an idea?', l: ['Got an', 'idea?'], c: '#fff', i: '#000', nm: 'Your video' }
];
const by = id => IT.find(o => o.id === id), WORK = IT.filter(o => !o.type), TOTAL = WORK.reduce((a, o) => a + o.d, 0);
const mmss = s => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') };
const SM = matchMedia('(max-width:760px),(max-aspect-ratio:19/20)'), small = () => SM.matches;

/* ---------- words ---------- */
const people = `<a href="#clothify">Evan Yadegari</a>, <a href="#story">Angel Stoevski</a>, <a href="#eco">EcoGPT</a>, <a href="#founder">Daniel Leung</a>, <a href="#leaving">Alby Churven</a>, <a href="https://x.com/GeorgeLampro20">George Lampropoulos</a> and <a href="https://x.com/rubin901">Rubin Netai</a>`;
const hey = `<p class="big">I’m a content producer for founders and startups, and I edit for two agencies.</p><p class="big">Editing is where I started. Now I take it the whole way: finding the idea, writing it, making it, and seeing if people cared.</p>`;
const ask = `<p class="big">A project, a role on your team, or half a thought. Rough notes are fine.</p>`;
const words = o => o.id === 'home' ? `<p class="big">I’m a content producer for founders and startups. I find the idea, write it, edit it and hand it over ready to post.</p><p>These are 11 pieces on one timeline. Scroll or drag to move through them.</p>`
  : o.id === 'about' ? hey : o.id === 'contact' ? ask
  : `<p class="big">${o.a}</p><p>${o.b}</p><p>${o.k}${o.who ? ' for ' + o.who : ''}, ${o.len}. I did ${o.did}.</p>${o.made ? '<p><button data-made>How it got made</button></p>' : ''}${o.link ? `<p><a href="${o.link[0]}">${o.link[1]}</a></p>` : ''}`;
const cards = {
  about: `<div class="ab"><div><div class="nar" style="margin-bottom:16px">${hey}</div><dl><div><dt>I edit in</dt><dd>Mainly DaVinci Resolve, also Premiere Pro and After Effects</dd></div><div><dt>I use AI for</dt><dd>Faster turnarounds. I direct it to handle most of the low‑leverage work, without dropping the quality</dd></div><div><dt>I make</dt><dd><span>Launch videos, 30 to 90 seconds</span><span>Founder stories and reels for X and Instagram</span><span>Podcast intros and vertical clips</span><span>Documentary edits and talking head ads</span></dd></div><div><dt>I’ve worked with</dt><dd class="lk">${people}</dd></div><div><dt>My own videos</dt><dd>Me talking to a camera about building this, <a class="link" href="https://www.instagram.com/ayushprataptalks/">@ayushprataptalks</a></dd></div></dl></div><img src="${B}me.jpg" alt="Ayush Pratap, half lit against a dark wall"></div>`,
  contact: `<div class="co"><div class="nar">${ask}</div><p><a class="link bk" href="${CAL}">Book a call</a><small>15 or 30 minutes on Google Meet</small></p><p><a class="link" href="mailto:${MAIL}">${MAIL}</a><small><button class="link" id="cp" aria-live="polite">Copy email</button></small></p><p><a class="link" href="https://x.com/ayush_pratapx">@ayush_pratapx</a><small>X</small></p><p><a class="link" href="https://www.instagram.com/ayushprataptalks/">@ayushprataptalks</a><small>Instagram</small></p></div>`
};

/* ---------- build the strip ---------- */
const strip = $('strip'); let S, TR, total;
const sheets = {}, want = id => sheets[id] ||= new Promise(r => { const m = new Image; m.onload = () => r(m); m.onerror = () => r(null); m.src = 's_' + id + '.webp' });
function build() {
  S = small() ? 7 : 10; TR = parseFloat(getComputedStyle(root).getPropertyValue('--track')); let at = 0;
  strip.querySelectorAll('.cl,.nm').forEach(e => e.remove());
  IT.forEach(o => {
    o.x = at; o.w = o.type === 'card' ? (small() ? 190 : 260) : Math.round(o.d * S); at += o.w + 3; o.drawn = false;
    const e = document.createElement('div'); e.className = 'cl'; e.style.cssText = `left:${o.x}px;width:${o.w}px`;
    if (o.type === 'card') { e.classList.add('solid', 'same'); e.style.setProperty('--c', o.c); e.style.setProperty('--i', o.i); e.textContent = o.nm }
    else { const n = document.createElement('div'); n.className = 'nm'; n.style.cssText = `left:${o.x}px;max-width:${o.w}px;overflow:hidden;text-overflow:clip`; n.textContent = o.id === 'home' ? 'Start' : o.t; strip.append(n) }
    strip.append(e); o.el = e;
  });
  /* the first clip is color bars, one for each video */
  IT[0].el.innerHTML = CUTS.map(([t, id], k) => `<i style="position:absolute;top:0;bottom:0;left:${t / IT[0].d * 100}%;width:${((CUTS[k + 1]?.[0] ?? IT[0].d) - t) / IT[0].d * 100 + .3}%;background:${by(id).c}"></i>`).join('');
  IT[0].el.style.boxShadow = 'inset 0 0 0 2px #fff'; IT[0].el.insertAdjacentHTML('beforeend', '<i style="position:absolute;inset:0;box-shadow:inset 0 0 0 2px #fff"></i>');
  total = at - 3; $('tl').setAttribute('aria-valuemax', Math.round(total / S));
  $('hint').textContent = small() ? 'Drag this' : 'Scroll, or drag this';
}
async function film(o) {
  if (o.drawn || o.type) return; o.drawn = true; const el = o.el, im = await want(o.id); if (!im || o.el !== el) return;
  const c = document.createElement('canvas'), q = Math.min(2, devicePixelRatio || 1), h = TR, w = Math.round(h * o.fw / 160);
  c.width = o.w * q; c.height = h * q; c.style.width = o.w + 'px'; const g = c.getContext('2d');
  for (let X = 0; X < o.w; X += w) { const f = Math.min(o.n - 1, Math.floor((X + w * .4) / S)); g.drawImage(im, f % 10 * o.fw, Math.floor(f / 10) * 160, o.fw, 160, X * q, 0, w * q, h * q) }
  el.append(c);
}

/* ---------- title: one line, stretched with the font's width axis until it fills the screen ---------- */
const probe = document.createElement('span'); probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font-weight:800;letter-spacing:-.012em;left:0;top:0'; document.body.append(probe);
const fits = {};
function fitLine(t, W, base, cap) {
  probe.textContent = t; probe.style.fontSize = base + 'px'; let lo = 62, hi = 125; const w = () => probe.getBoundingClientRect().width;
  probe.style.fontStretch = '125%'; if (w() > W) { for (let n = 0; n < 12; n++) { const m = (lo + hi) / 2; probe.style.fontStretch = m + '%'; w() > W ? hi = m : lo = m } } else lo = 125;
  probe.style.fontStretch = lo + '%'; return `font-stretch:${lo.toFixed(1)}%;font-size:${Math.min(cap, base * W / w()).toFixed(1)}px`;
}
function title(o) {
  const key = o.id + innerWidth + 'x' + innerHeight, sm = small(), W = innerWidth - (sm ? 26 : 38), base = sm ? Math.min(innerWidth * .15, innerHeight * .085) : Math.min(innerWidth * .122, innerHeight * .19);
  return fits[key] ||= (sm && o.l ? o.l : [o.t]).map(t => `<span style="${fitLine(t, W, base, base * 1.32)}">${t}</span>`).join(' ');
}

/* ---------- picture ---------- */
const frame = $('frame'), cv = $('cv'), ctx = cv.getContext('2d'); let cur = $('va'), oth = $('vb');
let x = 0, k = -1, shot = -1, play = !calm, snd = false, token = 0, busy = false, timer, sheet = false;
const src = o => o.type === 'reel' ? 'reel.mp4' : small() && o.m ? 'm_' + o.id + '.mp4' : B + o.id + '.mp4';
const load = (v, o) => { if (v.dataset.id !== o.id) { v.dataset.id = o.id; v.preload = 'auto'; v.src = src(o) } };
const local = () => (x - IT[k].x) / S;
function room(c, i) { root.style.setProperty('--bg', c); root.style.setProperty('--ink', i); document.querySelector('meta[name=theme-color]').content = c }
function shape(r) {
  const st = $('stage'), sm = small(), W = sm ? innerWidth : st.clientWidth - 40 - parseFloat(getComputedStyle(root).getPropertyValue('--col')) - 20, H = sm ? innerHeight * .42 : st.clientHeight - 14;
  const w = Math.round(Math.min(W, H * r)); frame.style.width = w + 'px'; frame.style.height = Math.round(w / r) + 'px';
}
function proxy(o, t) {
  const f = Math.max(0, Math.min(o.n - 1, Math.floor(t * (o.fps || 1))));
  want(o.id).then(im => { if (!im || !busy || IT[k] !== o) return; if (cv.width !== o.fw) { cv.width = o.fw; cv.height = 160 } ctx.drawImage(im, f % 10 * o.fw, Math.floor(f / 10) * 160, o.fw, 160, 0, 0, o.fw, 160); cv.hidden = false });
}
function reelShot(t) { let n = 0; while (n + 1 < CUTS.length && t >= CUTS[n + 1][0]) n++; if (n === shot) return; shot = n; const o = by(CUTS[n][1]); room(o.c, o.i); shape(o.r) }

function enter(n) {
  if (n === k) return; k = n; shot = -1; const o = IT[k], crd = o.type === 'card';
  document.body.className = crd ? 'crd' : 'vid'; $('title').innerHTML = title(o); $('txt').innerHTML = words(o); $('txt').scrollTop = 0;
  if (crd) { $('card').innerHTML = cards[o.id]; cur.pause(); oth.pause() } else $('card').innerHTML = '';
  if (o.type === 'reel') reelShot(local()); else { room(o.c, o.i); if (!crd) shape(o.r) }
  document.querySelectorAll('header nav a').forEach(a => a.hash === '#' + o.id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  document.title = o.id === 'home' ? 'Ayush Pratap, content producer' : (o.nm && o.id === 'contact' ? 'Contact' : o.nm || o.t) + ' | Ayush Pratap';
  labels();
}
function labels() {
  const o = IT[k], c = o.type === 'card';
  $('pp').hidden = $('sn').hidden = $('tc').hidden = c; $('pp').textContent = play ? 'Pause' : 'Play';
  $('sn').textContent = o.type === 'reel' ? 'Play with sound' : snd ? 'Turn sound off' : 'Turn sound on'; $('nx').textContent = k === IT.length - 1 ? 'Back to the start' : 'Next';
}
function clock() { const o = IT[k]; if (o.type === 'card') return; $('tc').innerHTML = o.type === 'reel' ? `${mmss(TOTAL)}<small>of work</small>` : `${mmss(local())}<small>of ${mmss(o.d)}</small>` }
function paint() {
  strip.style.transform = `translate3d(${-x}px,0,0)`; let n = IT.length - 1; while (n && x < IT[n].x) n--; enter(n); const o = IT[k];
  if (o.type === 'reel') reelShot(local()); clock();
  const a = x - innerWidth, b = x + innerWidth * 1.6; IT.forEach(q => { if (!q.drawn && q.x < b && q.x + q.w > a) film(q) });
  const tl = $('tl'); tl.setAttribute('aria-valuenow', Math.round(x / S)); tl.setAttribute('aria-valuetext', o.type === 'card' ? o.nm : `${o.id === 'home' ? 'Start' : o.t}, ${mmss(local())} of ${mmss(o.d)}`);
}
/* the person moved the playhead */
function move(nx, wait = 110) {
  x = Math.max(0, Math.min(total - 1, nx)); busy = true; token++; cur.pause(); paint(); const o = IT[k];
  if (!(o.type === 'card')) proxy(o, local()); clearTimeout(timer); timer = setTimeout(land, wait);
}
/* the playhead stopped: bring in the real picture */
function land() {
  const o = IT[k], my = ++token; if (location.hash.slice(1) !== o.id && !(o.id === 'home' && !location.hash)) history.replaceState(null, '', '#' + o.id);
  if (o.id !== $('say').dataset.id) { $('say').dataset.id = o.id; $('say').textContent = o.nm || o.t }
  if (o.type === 'card') { busy = false; cv.hidden = true; return }
  if (cur.dataset.id !== o.id && oth.dataset.id === o.id) [cur, oth] = [oth, cur];
  load(cur, o); oth.pause(); oth.hidden = true; cur.hidden = false; cur.muted = !snd || o.type === 'reel'; const t = Math.max(0, Math.min(o.d - .15, local()));
  const show = () => { if (my !== token) return; busy = false; cv.hidden = true };
  const go = () => {
    if (my !== token) return; let done = false; const fin = () => { if (done || my !== token) return; done = true; if (play && !sheet) run(); if (cur.requestVideoFrameCallback) { cur.requestVideoFrameCallback(show); setTimeout(show, 500) } else setTimeout(show, 60) };
    if (Math.abs(cur.currentTime - t) < .05 && cur.readyState > 1) return fin(); cur.addEventListener('seeked', fin, { once: true }); cur.currentTime = t;
  };
  cur.readyState > 0 ? go() : cur.addEventListener('loadedmetadata', go, { once: true });
}
function run() { const v = cur; v.muted = !snd || IT[k].type === 'reel'; const p = v.play(); p && p.catch(e => { if (e.name !== 'NotAllowedError' || v !== cur) return; if (!v.muted) { snd = false; v.muted = true; v.play().catch(stop); labels() } else stop() }) }
function stop() { play = false; cur.pause(); labels() }
function toggle() { if (IT[k].type === 'card') return; play = !play; labels(); play ? busy ? land() : run() : cur.pause() }
function jump(n, t = 0) { strip.style.transition = calm ? 'none' : 'transform .3s cubic-bezier(.2,.8,.2,1)'; setTimeout(() => strip.style.transition = '', 320); glide = 0; move(IT[n].x + t * S + .01, 0) }
function sound(on) {
  snd = on; if (on) { play = true; [cur, oth].forEach(v => { if (v.src) { const p = v.play(); if (v !== cur && p) p.then(() => v === cur || v.pause()).catch(() => { }) } }) }
  if (on && IT[k].type === 'reel') return labels(), jump(1); cur.muted = !on; labels(); on && !busy && run();
}
/* while it plays, the strip follows the video */
function tick() {
  if (Math.abs(glide) > .3) { move(x - glide); glide *= .94 } else glide = 0;
  const o = IT[k]; if (!busy && !cur.paused && o.type !== 'card' && cur.dataset.id === o.id) {
    x = o.x + Math.min(o.w - .5, cur.currentTime * S); paint(); const nx = IT[k + 1]; if (nx && !nx.type && o.d - cur.currentTime < 7) load(oth, nx);
  }
  requestAnimationFrame(tick);
}
[$('va'), $('vb')].forEach(v => v.addEventListener('ended', () => { if (v !== cur || busy) return; if (IT[k].type === 'reel') { x = 0; paint(); v.currentTime = 0; run() } else { x = IT[k + 1].x + .01; busy = true; token++; paint(); if (!IT[k].type) proxy(IT[k], 0); land() } }));

/* ---------- hands ---------- */
let glide = 0;
addEventListener('wheel', e => { if (sheet || e.ctrlKey) return; const c = e.target.closest('#txt,.ab dl,#card'); if (c && c.scrollHeight > c.clientHeight + 2 && Math.abs(e.deltaY) > Math.abs(e.deltaX)) { const end = e.deltaY > 0 ? c.scrollTop + c.clientHeight >= c.scrollHeight - 1 : c.scrollTop <= 0; if (!end) return } e.preventDefault(); glide = 0; const u = e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? 400 : 1; move(x + (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * u) }, { passive: false });
function hand(el, tap, swipe) {
  let on = false, sx, sy, lx, lt, v, far, dir;
  el.addEventListener('pointerdown', e => { if (e.button || e.target.closest('a,button')) return; on = true; far = 0; dir = ''; v = 0; glide = 0; sx = lx = e.clientX; sy = e.clientY; lt = e.timeStamp; el.setPointerCapture(e.pointerId) });
  el.addEventListener('pointermove', e => {
    if (!on) return; const dx = e.clientX - lx, X = Math.abs(e.clientX - sx), Y = Math.abs(e.clientY - sy); far = Math.max(far, X, Y); if (!dir && far > 6) dir = swipe && Y > X ? 'y' : 'x'; if (dir !== 'x') return;
    const dt = Math.max(1, e.timeStamp - lt); v = .7 * v + .3 * dx / dt * 16; lx = e.clientX; lt = e.timeStamp; move(x - dx)
  });
  const up = e => { if (!on) return; on = false; if (dir === 'x') { if (e.timeStamp - lt < 60 && Math.abs(v) > 1.5 && !calm) glide = v } else if (dir === 'y') { const d = e.clientY - sy; if (Math.abs(d) > 36) jump(Math.max(0, Math.min(IT.length - 1, k + (d < 0 ? 1 : -1)))) } else if (e.type === 'pointerup') tap(e) };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
}
hand($('tl'), e => { const to = x + e.clientX - $('play').getBoundingClientRect().left; let n = IT.length - 1; while (n && to < IT[n].x) n--; if (to < 0) return; n === k ? (strip.style.transition = 'transform .3s cubic-bezier(.2,.8,.2,1)', setTimeout(() => strip.style.transition = '', 320), move(to, 0)) : jump(n) });
hand(frame, () => IT[k].type === 'reel' || !snd ? sound(true) : toggle(), true); frame.style.touchAction = 'none'; $('tl').style.touchAction = 'none';
frame.addEventListener('dblclick', full);
function full() { if (document.fullscreenElement) return document.exitFullscreen(); if (frame.requestFullscreen) frame.requestFullscreen().catch(() => { }); else if (cur.webkitEnterFullscreen) cur.webkitEnterFullscreen() }
$('pp').onclick = toggle; $('sn').onclick = () => sound(!snd || IT[k].type === 'reel'); $('nx').onclick = () => jump((k + 1) % IT.length);
addEventListener('keydown', e => {
  if (sheet || e.metaKey || e.ctrlKey || e.altKey) return; const b = e.target.closest('a,button'), K = e.key;
  if (K === ' ' && !b) toggle(); else if (K === 'ArrowRight') move(x + (e.shiftKey ? 5 : 1) * S); else if (K === 'ArrowLeft') move(x - (e.shiftKey ? 5 : 1) * S);
  else if (K === 'ArrowDown' || K === 'PageDown') jump(Math.min(IT.length - 1, k + 1)); else if (K === 'ArrowUp' || K === 'PageUp') jump(Math.max(0, k - 1)); else if (K === 'Home') jump(0); else if (K === 'End') jump(IT.length - 1);
  else if (K === 'm') sound(!snd); else if (K === 'f') full(); else return; e.preventDefault();
});

/* ---------- sheets ---------- */
const open = d => { sheet = true; cur.pause(); d.showModal(); d.scrollTop = 0 };
document.querySelectorAll('dialog').forEach(d => { d.addEventListener('close', () => { sheet = false; if (location.hash === '#work') history.replaceState(null, '', '#' + IT[k].id); play && !busy && IT[k].type !== 'card' && run() }); d.querySelector('[data-x]').onclick = () => d.close() });
$('list').querySelector('ol').innerHTML = WORK.map(o => `<li style="--c:${o.c};--i:${o.i}"><button data-go="${o.id}"><b>${o.t}</b><span>${o.k}, ${o.len.replace(', with fast flashes', '')}</span></button></li>`).join('');
const REF = [[32, 347], [33, 216, 1], [26, 177], [68, 128], [30, 124], [29, 103], [40, 94], [11, 59], [23, 58], [52, 36], [30, 26]];
const MO = [['0_3', 'A number that keeps climbing', .05, '0:00'], ['6_6', 'The boring parts, typed out', 4.2, '0:04'], ['9_3', 'The part everyone feels', 8.6, '0:08'], ['12_6', 'Then the logo', 11.5, '0:11'], ['19_5', 'A website out of pixels', 19, '0:19'], ['29_2', 'The first order', 26.4, '0:26']];
$('made').style.cssText = '--bg:#2233d6;--ink:#fff';
$('made').querySelector('.in').innerHTML = `<h2>It started as a list of 10 videos and two rough scripts</h2>
<section><h3>16 November</h3><div><p>Before writing anything, I pulled 10 short videos from X and noted how long each one was and how many people watched. The two most watched ran 32 and 26 seconds. Clothify ended up at 33.</p></div></section>
<section><h3>17 November</h3><div><div class="dr"><p><small>First draft opened with</small>“Starting a clothing brand takes designers, factories, minimum orders, a website… and thousands of dollars.”</p><p><small>Second draft</small>“You’ve got the idea. A hoodie. A line on the chest. A name.”</p><p><small>What went out</small>“For a hundred years, building a clothing brand meant doing it all by hand.”</p></div><p>“Until now” was in the first draft and made it all the way to the video.</p></div></section>
<section><h3>The edit</h3><div><p>The old way is dark and almost black and white, with the words typed out. After “Until now” the color comes in and a brand builds itself on screen.</p><ol class="mo">${MO.map(m => `<li><button data-go="clothify" data-t="${m[2]}"><img loading="lazy" src="${B}n_${m[0]}.jpg" alt=""><b>${m[1]}</b> ${m[3]}</button></li>`).join('')}</ol></div></section>
<section><h3>1 December</h3><div><p>One 33‑second video, wide and vertical, up on X the same day. It passed nine of the 10 videos I’d started from, and 962 people bookmarked it.</p><ol class="br">${REF.map(r => `<li${r[2] ? ' class="me"' : ''} style="--w:${(r[1] / 347).toFixed(3)}"><span>${r[2] ? 'Clothify, ' : ''}${r[0]} sec</span><i></i><span>${r[1]}K</span></li>`).join('')}</ol><p style="font-size:15px">Views on X. The 10 were counted in November, Clothify in December.</p></div></section>`;
$('all').onclick = () => open($('list'));

/* ---------- links ---------- */
document.addEventListener('click', async e => {
  const g = e.target.closest('[data-go]'); if (g) { const n = IT.indexOf(by(g.dataset.go)); g.closest('dialog').close(); play = !calm || play; labels(); return jump(n, +(g.dataset.t || 0)) }
  if (e.target.closest('[data-made]')) return open($('made'));
  const a = e.target.closest('a[href^="#"]'); if (a) { const o = by(a.hash.slice(1)); if (o) { e.preventDefault(); return jump(IT.indexOf(o)) } }
  if (e.target.id === 'cp') { let ok = true; try { await navigator.clipboard.writeText(MAIL) } catch { ok = false } e.target.textContent = ok ? 'Copied' : 'Press and hold the address to copy it'; setTimeout(() => e.target.textContent = 'Copy email', 2200) }
  const b = e.target.closest('.bk'); if (b && !(e.metaKey || e.ctrlKey || e.shiftKey) && self === top) { e.preventDefault(); book(b) }
});
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (h === 'work') return open($('list')); const o = by(h); if (o && o !== IT[k]) jump(IT.indexOf(o)) });

/* book a call: opens the Cal.com calendar over the page, or the plain link if it can't load */
let cal; const calLoad = () => cal ||= new Promise((ok, no) => { (function (C, A, L) { let p = (a, ar) => { a.q.push(ar) }, d = C.document; C.Cal = C.Cal || function () { let c = C.Cal, ar = arguments; if (!c.loaded) { c.ns = {}; c.q = c.q || []; const s = d.head.appendChild(d.createElement('script')); s.src = A; s.onload = ok; s.onerror = no; c.loaded = true } if (ar[0] === L) { const api = function () { p(api, arguments) }, n = ar[1]; api.q = api.q || []; if (typeof n === 'string') { c.ns[n] = c.ns[n] || api; p(c.ns[n], ar); p(c, ['initNamespace', n]) } else p(c, ar); return } p(c, ar) } })(window, 'https://app.cal.com/embed/embed.js', 'init'); Cal('init', 'intro', { origin: 'https://app.cal.com' }); Cal.ns.intro('ui', { theme: 'light', hideEventTypeDetails: false, layout: 'month_view' }) });
function book(a) { Promise.race([calLoad(), new Promise((_, n) => setTimeout(n, 6000))]).then(() => Cal.ns.intro('modal', { calLink: 'ayush-pratap-singh-xrpdgy/intro-call', config: { layout: 'month_view', theme: 'light' } })).catch(() => { location.href = a.href }) }

/* ---------- go ---------- */
function layout() { const o = k >= 0 ? IT[k] : null, t = o ? local() : 0, n = k; build(); if (o) { x = o.x + (o.type === 'card' ? 0 : t * S); k = -1; shot = -1; paint() } }
let rs, lw = innerWidth, lh = innerHeight; addEventListener('resize', () => { if (document.fullscreenElement) return; clearTimeout(rs); rs = setTimeout(() => { if (innerWidth === lw && Math.abs(innerHeight - lh) < 4) return; lw = innerWidth; lh = innerHeight; layout() }, 80) });
document.fonts.load('800 100px Archivo').catch(() => { }).then(() => {
  build(); const h = location.hash.slice(1), o = by(h); $('va').poster = o && o.type !== 'reel' ? '' : 'reel.jpg'; x = o ? o.x + .01 : 0; paint(); if (o && !o.type) { busy = true; proxy(o, 0) } land(); requestAnimationFrame(tick); if (h === 'work') open($('list'));
});
