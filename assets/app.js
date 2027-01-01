/* Shared by every page: the machines, the top bar, the picture cards, the pop-up and the videos.
   To add a machine: make its folder with index.html and content.js, then add one line to COURSES.
   The top bar, the home page and the search all follow from this list. */
const COURSES = [
  { dir: 'cutmachine', look: 'laser', tab: 'Laser', color: '#1467e0', on: '#fff', art: 'laser', title: 'Cutmachine laser', does: 'Cuts phone films and skins', find: 'bestservices moshidraw' },
  { dir: 'bambu-a1', look: 'a1', tab: 'A1', color: '#0b7a3e', on: '#fff', art: 'a1', title: 'Bambu Lab A1 with AMS', does: 'Prints strong parts, in colour', find: '3d printer fdm filament' },
  { dir: 'bambu-studio', look: 'studio', tab: 'Studio', color: '#ff7d38', field: '#1d2521', on: '#fff', art: 'laptop', title: 'Bambu Studio and MakerWorld', does: 'Prepares models for the A1', find: 'slicer software program' },
  { dir: 'photon-mono-4', look: 'photon', tab: 'Photon', color: '#ffa51f', on: '#1e1300', art: 'photon', title: 'Anycubic Photon Mono 4', does: 'Prints very fine detail in resin', find: 'resin 3d printer sla msla' },
];
/* where the team edits these files */
const REPO = 'https://github.com/twashta/workshop-training/blob/main/';

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const bare = s => String(s ?? '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const slug = s => bare(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'x';
const clock = s => s >= 3600 ? `${Math.floor(s / 3600)}:${String(Math.floor(s % 3600 / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}` : `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
/* small choices are remembered on this device only; works without storage too */
const keep = { get(k, d) { try { return JSON.parse(localStorage.getItem('workshop.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('workshop.' + k, JSON.stringify(v)); } catch { } } };
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const ic = (d, x = '') => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" ${x}><path d="${d}"/></svg>`;
const IC = { home: ic('M3 11l9-8 9 8M6 9v11h12V9'), lens: ic('M16.500 16.500L21 21M18 10.500a7.500 7.500 0 1 1-15 0 7.500 7.500 0 0 1 15 0z'), left: ic('M15 5l-7 7 7 7'), right: ic('M9 5l7 7-7 7'), out: ic('M9 5h10v10M19 5L6 18'), play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 2v20l17-10z" fill="currentColor"/></svg>', warn: ic('M12 3L2 21h20zM12 10v5M12 18v.01') };
const FLAG = { fire: 'Fires the laser', trap: 'Misleading label', leave: 'Ask before changing' };

const HERE = document.body.dataset.course || 'home', UP = HERE === 'home' ? '' : '../';
const SITE = {}, ITEMS = [];          /* everything that can be shown, opened and searched */
const HOOK = {};                      /* a page can open its own items: HOOK.resin = item => true */
const courseOf = dir => COURSES.find(c => c.dir === dir) || { dir: 'home', look: 'home', tab: 'All machines', title: 'Workshop training', color: '#8fa0aa' };
const pageOf = dir => UP + (dir === 'home' ? '' : dir + '/') + 'index.html';
const rich = it => it.more || it.do || it.facts || it.link || it.tip || it.b || it.yt || it.noz;
/* long labels such as UseObjectDefault may break before a capital letter */
const soft = s => s.includes('<') ? s : s.replace(/([a-z])([A-Z])/g, '$1<wbr>$2');
const at = it => '#' + it.view.id + '/' + it.id;

/* every content.js calls this once. The page's own content is drawn, the others are only kept for the search */
function course(dir, c) {
  SITE[dir] = c; Object.assign(c, { dir }, courseOf(dir));
  const add = (it, view, block, i) => { Object.assign(it, { course: dir, view, block, n: i }); let id = slug(it.t), k = 2; while (ITEMS.some(o => o.course === dir && o.view === view && o.id === id)) id = slug(it.t) + '-' + k++; it.id = id; ITEMS.push(it); };
  if (c.stop) { const v = c.stopView = { id: 'safety', t: c.stop.h, pic: 'vdef' }; c.stop.items.forEach((it, i) => add(it, v, c.stop, i)); }
  for (const v of c.views) for (const b of v.blocks || []) { b.id = b.h ? slug(b.h) : ''; (b.items || []).forEach((it, i) => add(it, v, b, i)); }
  if (dir === HERE) build(c);
}

/* OUR-SETTINGS.md, read live: [{ h, head: [], rows: [[]] }], or null when the site is opened from a folder */
let oursOnce; const ours = () => oursOnce ||= fetch(UP + 'OUR-SETTINGS.md').then(r => r.ok ? r.text() : '').then(t => t ? t.split(/^## /m).slice(1).map(p => { const L = p.split('\n').filter(l => /^\s*\|/.test(l)).map(l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim())); return { h: p.split('\n')[0].trim(), head: L[0] || [], rows: L.slice(2).filter(r => r[0]) }; }) : null).catch(() => null);

/* ---------- drawing ---------- */
const only = o => o.only ? ` data-only="${o.only}"` : '';
const art = it => it.col ? PICS.spoolOf(it.col) : pic(it.pic || it.view.pic || it.art || 'dlink');
const href = it => it.go && !it.more ? it.go : rich(it) || it.pic ? at(it) : '';
const ext = h => /^https?:/.test(h) ? ' target="_blank" rel="noopener"' : '';
const box = (it, cls, inner) => { const h = href(it); return `<li${only(it)}>${h ? `<a class="${cls}" id="i-${it.view.id}-${it.id}" href="${h}"${ext(h)}>${inner}</a>` : `<div class="${cls}" id="i-${it.view.id}-${it.id}">${inner}</div>`}</li>`; };
const AMS = { yes: 'AMS ✓', no: 'AMS ✕', dry: 'AMS if dry', never: 'Not on A1' };
const LOOKS = {
  cards: it => box(it, 'card' + (it.hot ? ' red' : ''), `<span class="pic">${art(it)}</span>${it.when ? `<i class="when">${it.when}</i>` : ''}<b>${soft(it.t)}</b>${it.s ? `<span>${it.s}</span>` : ''}`),
  fil: it => box(it, 'card', `<span class="pic">${['lite', 'box'].map(k => `<i class="ams ${it[k]}" data-only="${k}">${AMS[it[k]]}</i>`).join('')}${art(it)}</span><b>${it.t}</b><span>${it.s}</span>${it.noz ? `<span class="tmp"><em>${it.noz}°</em> nozzle, <em>${it.bed}°</em> plate</span>` : ''}`),
  goals: it => box(it, 'card', `<span class="pic">${art(it)}</span><b>${it.t}</b><span class="set">${it.set}<em>${it.from ? `<s>${it.from} →</s> ` : ''}${it.to}</em></span>`),
  rows: it => { const h = href(it); return box(it, 'rowa', `<span class="tx"><b>${soft(it.t)}</b>${it.s ? `<span class="s">${it.s}</span>` : ''}</span>${it.flag ? `<i class="fl ${it.flag}">${FLAG[it.flag]}</i>` : ''}${it.v ? `<span class="v">${it.v}</span>` : it.at !== undefined ? `<span class="v">${clock(it.at)}</span>` : ''}${h ? ext(h) ? IC.out : IC.right : ''}`); },
  videos: it => box(it, 'vid', `<span class="go1">${IC.play}</span><span><b>${it.t}</b><span class="s">${it.s}</span></span><i>${clock(it.len)}</i>`),
  lessons: it => `<li data-les="${it.yt}"><input type="checkbox" id="l-${it.yt}" aria-label="Done: ${esc(it.t)}"><a class="rowa" id="i-${it.view.id}-${it.id}" href="${at(it)}"><span class="tx"><b>${it.t}</b></span><span class="v">${clock(it.len)}</span>${IC.right}</a></li>`,
};
LOOKS.steps = LOOKS.cards;
const LIST = { cards: 'ul class="cards"', steps: 'ol class="cards steps"', fil: 'ul class="cards fils"', goals: 'ul class="cards goals"', rows: 'ul class="rowlist"', videos: 'ul class="rowlist"', lessons: 'ul class="rowlist lessons"' };
function inner(b, v) {
  const items = b.from ? v.blocks.flatMap(x => x === b ? [] : (x.items || []).filter(it => it[b.from])) : b.items || [];
  const list = b.look === 'text' ? `<p class="textonly">${b.text}</p>` : b.look === 'quiet' ? '' : b.look === 'keys'
    ? `<table class="keys">${b.head ? `<thead><tr><th></th>${b.head.map(h => `<th>${h}</th>`).join('')}</tr></thead>` : ''}<tbody>${items.map(it => `<tr id="i-${v.id}-${it.id}"><th>${it.t}</th>${it.k.map(k => `<td>${b.plain ? k : `<kbd>${k}</kbd>`}</td>`).join('')}</tr>`).join('')}</tbody></table>`
      : b.look ? `<${LIST[b.look].replace('"rowlist"', b.num ? '"rowlist num"' : '"rowlist"')}>${items.map(LOOKS[b.look]).join('')}</${LIST[b.look].split(' ')[0]}>` : '';
  const tpl = b.html && $('t-' + b.html);
  return `${b.hint ? `<p class="brief">${b.hint}</p>` : ''}${tpl ? tpl.innerHTML.replace('<!--list-->', () => list) : ''}${tpl && tpl.innerHTML.includes('<!--list-->') ? '' : list}${b.link ? `<p class="src"><a href="${b.link[0]}"${ext(b.link[0])}>${b.link[1]}</a></p>` : ''}`;
}
const amsSwitch = '<div class="chips" role="group" aria-label="Your AMS"><b>Your AMS:</b><button type="button" data-ams-set="lite">AMS lite, open stand</button><button type="button" data-ams-set="box">Box AMS</button></div>';

function topBar() {
  const bar = document.createElement('header'); bar.className = 'top';
  bar.innerHTML = `<div class="wide"><nav aria-label="Machines"><a href="${pageOf('home')}"${HERE === 'home' ? ' aria-current="page"' : ''}>${IC.home}<span class="sr">Home</span></a>${COURSES.map(c => `<a href="${pageOf(c.dir)}" style="--c:${c.color}"${c.dir === HERE ? ' aria-current="page"' : ''}>${c.tab}</a>`).join('')}</nav>${HERE === 'home' ? '' : '<div class="find" role="search"></div>'}</div>`;
  document.body.prepend(bar);
}
function build(c) {
  const main = document.querySelector('main'), intro = document.querySelector('.intro');
  if (intro) intro.innerHTML = `<h1>${c.title}</h1><p class="line">${c.line}</p><ul class="doors">${c.views.filter(v => v.pic).map(v => `<li><a href="${v.go || '#' + v.id}">${pic(v.pic)}<span>${soft(v.t)}</span></a></li>`).join('')}</ul>`;
  if (c.stop) main.insertAdjacentHTML('beforebegin', `<section class="warn" aria-label="Safety"><div class="wide"><h2>${c.stop.h}</h2><ul>${c.stop.items.map(LOOKS.cards).join('')}</ul></div></section>`);
  main.insertAdjacentHTML('beforebegin', `<div id="vtop" hidden><div class="vhead"><div class="wide"><a class="back" href="#" aria-label="Back to ${esc(c.title)}">${IC.left}<span>${c.tab}</span></a><h1 id="vtitle" tabindex="-1"></h1><div class="art" id="vart"></div></div></div>
    ${HERE === 'home' ? '' : `<nav class="vnav" aria-label="${esc(c.title)}"><div class="wide">${c.views.filter(v => v.pic && !v.go).map(v => `<a href="#${v.id}">${v.t}</a>`).join('')}</div></nav>`}</div>`);
  main.innerHTML = c.views.filter(v => v.blocks).map(v => {
    const nx = Array.isArray(v.next) ? v.next : v.next && ['#' + v.next, c.views.find(x => x.id === v.next).t], nh = nx && (c.views.find(x => '#' + x.id === nx[0])?.go ?? nx[0]);
    return `<section class="view wide" id="view-${v.id}" hidden>${v.hint ? `<p class="brief">${v.hint}</p>` : ''}${v.note ? `<p class="care">${IC.warn}${v.note}</p>` : ''}${v.ams ? amsSwitch : ''}
      ${v.tabs ? `<div class="chips" role="tablist">${v.blocks.map((b, i) => `<button type="button" role="tab" data-tab="${b.id}" aria-selected="${!i}"${only(b)}>${b.h}</button>`).join('')}</div>` : ''}
      ${v.blocks.map((b, i) => b.fold ? `<details class="blk" data-b="${b.id}"${only(b)}><summary>${b.h}</summary>${inner(b, v)}</details>` : `<div class="blk" data-b="${b.id}"${only(b)}${v.tabs && i ? ' hidden' : ''}>${b.h && !v.tabs && !b.bare ? `<h2>${b.h}</h2>` : ''}${inner(b, v)}</div>`).join('')}
      ${nx ? `<p class="next"><a class="btn" href="${nh}">${nx[1]} ${IC.right}</a></p>` : ''}</section>`;
  }).join('');
  if (!document.querySelector('footer')) main.insertAdjacentHTML('afterend', `<footer><div class="wide">${c.views.some(v => v.id === 'sources') ? '<a href="#sources">Sources and limits</a>' : ''}<a href="${pageOf('home')}#ours">Our settings</a><a href="${REPO}README.md" target="_blank" rel="noopener">Change this site</a></div></footer>`);
  document.body.insertAdjacentHTML('beforeend', '<dialog class="sheet" id="popup" aria-labelledby="sh-t"></dialog>');
}

/* ---------- the pop-up ---------- */
/* YouTube refuses to play inside a page opened straight from a folder, so there the button opens YouTube instead */
const canEmbed = location.protocol.startsWith('http');
const watch = (id, t) => `https://www.youtube.com/watch?v=${id}${t ? `&t=${t}s` : ''}`;
const frame = (id, t = 0) => `<div class="film"><iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&start=${t}" title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`;
const shown = it => !it.only || it.only === document.body.dataset.ams;
function sheetHTML(it) {
  const sib = (it.block.items || []).filter(shown), i = sib.indexOf(it), pv = sib[i - 1], nx = sib[i + 1], steps = it.block.look === 'steps' || it.block.look === 'lessons';
  const C = courseOf(it.course), facts = it.facts || (it.noz ? [['Nozzle', it.noz + ' °C'], ['Plate', it.bed + ' °C'], ['In the AMS lite', { yes: 'Yes', no: 'No', dry: 'Only when dry' }[it.lite]], ['In a box AMS', { yes: 'Yes', no: 'No', dry: 'Only when dry' }[it.box]]] : it.set ? [['Change', it.set], ['To', (it.from ? it.from + ' → ' : '') + it.to], ['Where', it.tab]] : it.flag || it.v ? it.v ? [[it.more && it.view.id === 'settings' ? 'Factory value' : 'Result', it.v]] : null : null);
  return `<button type="button" class="x" aria-label="Close">×</button>
    ${it.yt ? `<div id="sh-film"><a class="film" href="${watch(it.yt)}" data-play="0" target="_blank" rel="noopener" aria-label="Play: ${esc(it.t)}"><span class="go1">${IC.play}</span></a></div>` : it.pic || it.col ? `<div class="art${it.hot ? ' red' : it.view.id === 'safety' ? ' red' : ''}">${art(it)}</div>` : ''}
    <div class="tx"><p class="eye">${steps && i >= 0 ? `${it.yt ? 'Lesson' : 'Step'} ${i + 1} of ${sib.length}` : it.block.h || it.view.t}${it.when ? ` · ${it.when}` : ''}${it.only ? ` · ${it.only === 'lite' ? 'AMS lite' : 'Box AMS'} only` : ''}${it.flag ? ` <i class="fl ${it.flag}">${FLAG[it.flag]}</i>` : ''}</p>
      <h2 id="sh-t" tabindex="-1">${it.t}</h2>${it.s ? `<p class="lead">${it.s}</p>` : ''}${it.by ? `<p class="soft">${it.by} · ${clock(it.len)}</p>` : ''}
      ${it.at && it.yt ? `<div class="at">${it.at.map(([t, n]) => `<button type="button" data-play="${t}"><b>${clock(t)}</b> ${n}</button>`).join('')}</div>` : ''}
      ${facts ? `<dl>${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}
      ${it.do ? `<ol class="do${it.do.length < 2 ? ' one' : ''}">${it.do.map(d => `<li>${d}</li>`).join('')}</ol>` : ''}${it.b ? `<ul>${it.b.map(d => `<li>${d}</li>`).join('')}</ul>` : ''}
      ${it.more ? `<p>${it.more}</p>` : ''}${it.tip ? `<p class="tip"><b>Tip:</b> ${it.tip}</p>` : ''}
      ${it.link ? `<p><a class="btn" href="${it.link[0]}"${ext(it.link[0])}>${it.link[1]} ${IC.out}</a></p>` : ''}${it.go && it.more ? `<p><a class="btn" href="${it.go}"${ext(it.go)}>Open ${IC.out}</a></p>` : ''}${it.at !== undefined && !it.yt ? `<p><a class="btn w" href="#watch/${it.id}">${IC.play} Play from ${clock(it.at)}</a></p>` : ''}</div>
    <div class="pn">${pv ? `<a href="${at(pv)}" data-swap>${IC.left} ${steps ? 'Back' : 'Previous'}</a>` : ''}${nx ? `<a class="nx" href="${at(nx)}" data-swap>Next ${IC.right}</a>` : ''}</div>`;
}
let canGoBack = false, was = '';
function openSheet(it) {
  const d = $('popup'); d.innerHTML = sheetHTML(it); if (!d.open) d.showModal(); d.scrollTop = 0; $('sh-t').focus({ preventScroll: true });
  if (it.yt && canEmbed && navigator.userActivation?.hasBeenActive) $('sh-film').innerHTML = frame(it.yt);
}
const closeSheet = () => { const d = $('popup'); if (d?.open) { d.close(); d.innerHTML = ''; } };
function leaveSheet() { if (canGoBack) return history.back(); const v = location.hash.slice(1).split('/')[0]; history.replaceState(null, '', v === 'safety' ? location.pathname + location.search : '#' + v); route(); }

/* ---------- which topic is open: #fix or #fix/corners-lift-off-the-plate ---------- */
function route() {
  const c = SITE[HERE], [a = '', b = ''] = decodeURIComponent(location.hash.slice(1)).split('/'), v = c.views.find(x => x.id === a && x.blocks);
  const it = b && ITEMS.find(x => x.course === HERE && x.view.id === a && x.id === b), changed = was.split('/')[0] !== a;
  document.body.classList.toggle('inview', !!v); if ($('vtop')) $('vtop').hidden = !v;
  document.querySelectorAll('.view').forEach(s => s.hidden = s.id !== 'view-' + a);
  document.title = (v ? bare(v.t) + ' · ' : '') + c.title;
  document.querySelectorAll('.lit').forEach(e => e.classList.remove('lit'));
  if (v) {
    $('vtop').classList.toggle('slim', !!v.slim); $('vtitle').textContent = bare(v.t); $('vart').innerHTML = pic(v.pic || v.art || 'dlink');
    document.querySelectorAll('.vnav a').forEach(l => { const on = l.hash === '#' + a; on ? l.setAttribute('aria-current', 'page') : l.removeAttribute('aria-current'); if (on && changed) l.parentElement.scrollLeft = l.offsetLeft - l.parentElement.clientWidth / 2 + l.offsetWidth / 2 - l.parentElement.offsetLeft; });
    if (v.tabs) { const want = it ? it.block.id : v.blocks.find(x => x.id === b)?.id; if (want || changed) showTab(v, want || v.blocks[0].id); }
  }
  if (changed) { closeSheet(); if (!it || v) scrollTo(0, 0); if (v && !it && was) $('vtitle').focus({ preventScroll: true }); }
  canGoBack = it ? canGoBack || (was !== '' || !changed) && was.split('/')[0] === a && !was.includes('/') : false;
  document.dispatchEvent(new CustomEvent('topic', { detail: { view: a, item: it } }));
  if (it) {
    const own = HOOK[a]?.(it), e = $('i-' + a + '-' + it.id);
    if (!own && (rich(it) || it.pic || it.at !== undefined && !it.yt)) openSheet(it);
    else if (!own && e) { closeSheet(); e.closest('details')?.setAttribute('open', ''); e.classList.add('lit'); e.scrollIntoView({ block: 'center' }); }
  } else closeSheet();
  was = location.hash.slice(1);
}
function showTab(v, id) { const s = $('view-' + v.id); s.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === id)); s.querySelectorAll('.blk').forEach(b => b.hidden = b.dataset.b !== id); }
function setAMS(k) { document.body.dataset.ams = k; keep.set('ams', k); document.querySelectorAll('[data-ams-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.amsSet === k)); document.querySelectorAll('.view').forEach(s => { const on = s.querySelector('[data-tab][aria-selected=true]'); if (on && on.dataset.only && on.dataset.only !== k) s.querySelector('[data-tab]').click(); }); }

document.addEventListener('click', e => {
  const t = e.target, swap = t.closest('[data-swap]'), tab = t.closest('[data-tab]'), play = t.closest('[data-play]'), ams = t.closest('[data-ams-set]');
  if (swap) { e.preventDefault(); history.replaceState(null, '', swap.hash); route(); }
  else if (tab) { const s = tab.closest('.view'), v = SITE[HERE].views.find(x => 'view-' + x.id === s.id); showTab(v, tab.dataset.tab); history.replaceState(null, '', '#' + v.id + '/' + tab.dataset.tab); was = location.hash.slice(1); }
  else if (ams) setAMS(ams.dataset.amsSet);
  else if (play && $('sh-film')) { const it = ITEMS.find(x => x.course === HERE && at(x) === location.hash); if (canEmbed && !e.metaKey && !e.ctrlKey) { e.preventDefault(); $('sh-film').innerHTML = frame(it.yt, play.dataset.play); $('popup').scrollTop = 0; } else if (play.tagName === 'BUTTON') open(watch(it.yt, play.dataset.play), '_blank', 'noopener'); }
  else if (t.id === 'popup' || t.closest('.sheet .x')) leaveSheet();
  else if (t.closest('.back') && HERE !== 'x') { e.preventDefault(); history.pushState(null, '', location.pathname + location.search); route(); }
});
topBar();
document.addEventListener('DOMContentLoaded', () => { $('popup').addEventListener('cancel', e => { e.preventDefault(); leaveSheet(); }); if (document.querySelector('[data-ams-set]')) setAMS(keep.get('ams', 'lite') === 'box' ? 'box' : 'lite'); route(); addEventListener('hashchange', route); addEventListener('popstate', () => { if (!location.hash && was) route(); }); });
