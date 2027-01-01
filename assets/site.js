/* Shared by every page. To add a new course: make its folder, then add one line to COURSES below.
   The top bar and the home page are both built from this list. */
const COURSES = [
  { dir: 'cutmachine', name: 'Cutmachine', color: '#1467e0', on: '#fff', art: 'laser',
    title: 'Cutmachine laser', does: 'Cuts phone films and skins', learn: 'Video, simulator and guide' },
  { dir: 'bambu-a1', name: 'Bambu Lab A1', color: '#0b7a3e', on: '#fff', art: 'a1',
    title: 'Bambu Lab A1 with AMS', does: 'Prints strong plastic parts, in up to four colours', learn: 'Set up, first print, fixes' },
  { dir: 'bambu-studio', name: 'Bambu Studio', color: '#ff7d38', field: '#1d2521', on: '#fff', art: 'laptop',
    title: 'MakerWorld and Bambu Studio', does: 'Finds models and prepares them for the A1', learn: 'Mini course and live slicer' },
  { dir: 'photon-mono-4', name: 'Photon Mono 4', color: '#ffa51f', on: '#1e1300', art: 'photon',
    title: 'Anycubic Photon Mono 4', does: 'Prints very fine detail in liquid resin', learn: 'Safety, levelling, resin settings' },
];

/* where the team edits these files. Links to .md files open there, where GitHub shows them properly */
const REPO = 'https://github.com/twashta/workshop-training/blob/main/';

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
/* remember small choices (ticks, which AMS) on this device only; works without storage too */
const keep = { get(k, d) { try { return JSON.parse(localStorage.getItem('workshop.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('workshop.' + k, JSON.stringify(v)); } catch {} } };
const calm = matchMedia('(prefers-reduced-motion: reduce)');

{ /* top bar: <nav class="top" data-here="bambu-a1"> */
  const nav = document.querySelector('.top');
  if (nav) {
    const here = nav.dataset.here, up = here === 'home' ? '' : '../';
    nav.innerHTML = '<div><a href="' + up + 'index.html"' + (here === 'home' ? ' aria-current="page"' : '') + '>Workshop training</a>' +
      COURSES.map(c => `<a href="${up}${c.dir}/index.html" style="--c:${c.color}"${c.dir === here ? ' aria-current="page"' : ''}>${esc(c.name)}</a>`).join('') + '</div>';
    nav.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }
  /* section links: every <section id> or <article id> that has an <h2>; data-toc gives a shorter name */
  const toc = document.querySelector('.toc');
  if (toc) toc.innerHTML = [...document.querySelectorAll('main [id]')].filter(s => s.dataset.toc).map(s => `<a href="#${s.id}">${esc(s.dataset.toc)}</a>`).join('');
  document.querySelectorAll('a[href$=".md"]').forEach(a => a.href = REPO + a.getAttribute('href').replace(/^(\.\.\/)+/, ''));
  /* tables marked .stack become label and value lists on a phone */
  const label = () => document.querySelectorAll('.stack td:not([data-l])').forEach(td => td.dataset.l = td.closest('table').rows[0].cells[td.cellIndex]?.textContent || '');
  label(); new MutationObserver(label).observe(document.body, { childList: true, subtree: true });
}

/* Video lists. Page code calls videos('place', [{ id, title, by, len, date, views, likes, why, at: [[seconds, 'text']] }]).
   Nothing is loaded from YouTube until someone presses play. */
const clock = s => s >= 3600 ? `${Math.floor(s / 3600)}:${String(Math.floor(s % 3600 / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}` : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const short = n => n >= 1e6 ? (n / 1e6).toFixed(2).replace(/0$/, '') + ' million' : n >= 1e4 ? Math.round(n / 1e3) + ',000' : n.toLocaleString('en-US');
const watch = (id, t) => `https://www.youtube.com/watch?v=${id}${t ? `&t=${t}s` : ''}`;
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2v20l18-10z" fill="currentColor"/></svg>';
/* YouTube refuses to play inside a page opened straight from a folder, so there the link opens YouTube instead */
const canEmbed = location.protocol.startsWith('http');
function play(e, holder) {
  const a = e.target.closest('[data-yt]'); if (!a || !canEmbed || e.metaKey || e.ctrlKey) return;
  e.preventDefault(); let box = holder.querySelector('.player');
  if (!box) { box = document.createElement('div'); box.className = 'player'; holder.append(box); }
  box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${a.dataset.yt}?autoplay=1&rel=0&start=${a.dataset.t || 0}" title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
  box.scrollIntoView({ block: 'nearest', behavior: calm.matches ? 'auto' : 'smooth' });
}
function videos(place, list) {
  const ul = $(place);
  ul.innerHTML = list.map(v => `<li><a class="play" href="${watch(v.id)}" data-yt="${v.id}" target="_blank" rel="noopener" aria-label="Play: ${esc(v.title)}">${PLAY}</a>
    <div><h3>${esc(v.title)}</h3><p class="by">${esc(v.by)}, ${v.date}</p><p>${esc(v.why)}</p>${v.at ? `<div class="at">${v.at.map(([t, n]) => `<a href="${watch(v.id, t)}" data-yt="${v.id}" data-t="${t}" target="_blank" rel="noopener"><b>${clock(t)}</b> ${esc(n)}</a>`).join('')}</div>` : ''}</div>
    <div class="num"><b>${clock(v.len)}</b> ${short(v.views)} views${v.likes ? `<br>${(v.likes / v.views * 100).toFixed(1)} likes per 100 views` : ''}</div></li>`).join('');
  ul.addEventListener('click', e => { const li = e.target.closest('li'); if (li) play(e, li); });
}
