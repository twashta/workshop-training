/* ---------- the video and its parts ---------- */
{
  const film = $('film'), P = ITEMS.filter(i => i.course === 'cutmachine' && i.view.id === 'film'), end = 225;
  $('parts').innerHTML = P.map((p, i) => `<button type="button" data-i="${i}" title="${esc(p.t)}" aria-label="${esc(p.t)}" style="--w:${Math.round((P[i + 1]?.at ?? end) - p.at)}"></button>`).join('');
  const name = i => $('part').textContent = i < 0 ? 'Watch it all in under four minutes' : P[i].t, current = () => film.currentTime || !film.paused ? P.findLastIndex(p => film.currentTime >= p.at) : -1;
  const play = () => { const r = film.play(); if (r) r.catch(() => { }); };
  /* a host that sends the video in one piece cannot jump ahead in it, so load all of it first */
  let whole; const loadWhole = () => whole ||= fetch('crash-course.mp4').then(r => { if (!r.ok) throw new Error('video'); return r.blob(); }).then(b => new Promise(done => { film.addEventListener('loadedmetadata', done, { once: true }); film.src = URL.createObjectURL(b); }));
  const jump = t => {
    const go = () => { const s = film.seekable; if (s.length && s.end(s.length - 1) >= t) film.currentTime = t; else loadWhole().then(() => { film.currentTime = t; play(); }, () => { }); };
    if (film.readyState) go(); else { film.addEventListener('loadedmetadata', go, { once: true }); film.load(); } play();
  };
  film.addEventListener('error', () => loadWhole().catch(() => { }), { once: true });
  const mark = () => { const i = current(); [...$('parts').children].forEach((b, k) => k === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); name(i); };
  ['timeupdate', 'play', 'seeked'].forEach(e => film.addEventListener(e, mark));
  $('parts').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) jump(P[b.dataset.i].at + .05); });
  $('parts').addEventListener('pointerover', e => { const b = e.target.closest('[data-i]'); if (b) name(+b.dataset.i); }); $('parts').addEventListener('pointerleave', () => name(current()));
  /* #watch/power-and-speed plays that part */
  document.addEventListener('topic', e => { const [a, b] = location.hash.slice(1).split('/'); if (a === 'watch') { const p = P.find(p => p.id === b); if (p) jump(p.at + .05); film.scrollIntoView({ block: 'center' }); } else if (e.detail.view) film.pause(); });
}

/* ---------- heat in the film: power divided by speed, 1 = the factory setting ---------- */
{
  const sp = [35, 25, 15];
  $('g9').innerHTML = '<i></i>' + sp.map(s => `<i>${s} mm/s</i>`).join('') + [15, 20, 25].map(p => `<i>${p}%</i>` + sp.map(s => { const h = p / s / 0.8, t = Math.min(1, Math.max(0, (h - 0.5) / 1.6)), hot = t > 0.6; return `<span style="background:color-mix(in srgb,#b00f22 ${Math.round(t * 100)}%,#cfe1fc);color:${hot ? '#fff' : '#0a1c3d'}">${h.toFixed(1)}×<small>${p === 20 && s === 25 ? 'factory' : 'heat'}</small></span>`; }).join('')).join('');
}

/* ---------- the simulator ---------- */
Sim.mount($('sim'));
document.addEventListener('topic', e => { if (e.detail.view === 'practice') requestAnimationFrame(() => Sim.fit()); });
HOOK.practice = it => { if (it.block.html === 'simulator') { Sim.start(it.n); return true; } };
