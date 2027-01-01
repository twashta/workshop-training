/* The live slicer at the top of the page.
   The part is a drawer knob, 48 mm wide and 34 mm tall. REAL (in knob-times.js) holds the time and weight that
   Bambu Studio itself gave for every combination. Only the picture is simplified: its layers are 6 times too thick. */
{
  const HEIGHTS = [0.08, 0.12, 0.16, 0.20, 0.24, 0.28], NAMES = ['Extra Fine', 'Fine', 'Optimal', 'Standard', 'Draft', 'Extra Draft'], WALLS = [2, 3, 4, 6], FILL = [5, 15, 25, 50];
  const KNOB = [[0, 8], [18, 8], [22, 24], [31, 24], [34, 21]], TALL = 34, ZOOM = 6, PX = 9, MID = 330, FLOOR = 400;
  const C = { outer: '#ff7d38', inner: '#ffe64d', fill: '#c9372d', solid: '#a566dd', help: '#35c65c' };
  const s = { up: 'cap', help: false, h: 3, w: 0, f: 1, cut: 100 };
  const real = (o = s) => { const [t, g, n] = REAL[`${HEIGHTS[o.h].toFixed(2)}_${WALLS[o.w]}_${FILL[o.f]}_${o.up === 'cap' ? 'd' : o.help ? 's' : 'u'}`]; return { min: t / 60, g, n }; };
  const radius = z => { const y = s.up === 'cap' ? TALL - z : z; for (let i = 1; i < KNOB.length; i++) { const [z1, r1] = KNOB[i - 1], [z2, r2] = KNOB[i]; if (y <= z2) return r1 + (r2 - r1) * (y - z1) / (z2 - z1); } return KNOB.at(-1)[1]; };
  const bar = (x1, x2, y, h, c) => x2 - x1 > .4 ? `<rect x="${x1.toFixed(1)}" y="${y.toFixed(1)}" width="${(x2 - x1).toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(h / 2, 3).toFixed(1)}" fill="${c}"/>` : '';

  function draw() {
    const th = HEIGHTS[s.h] * ZOOM, n = Math.round(TALL / th), lh = TALL / n, H = lh * PX - .7, R = Array.from({ length: n }, (_, i) => radius((i + .5) * lh) * PX);
    const line = 6.2, walls = WALLS[s.w], shell = Math.max(1, Math.round(2.2 / lh)), gap = Math.max(9, 76 / (FILL[s.f] / 5) ** .8), show = Math.ceil(n * s.cut / 100); let o = '';
    for (let i = 0; i < show; i++) {
      const y = FLOOR - (i + 1) * lh * PX, r = R[i], under = i ? R[i - 1] : r, air = s.up === 'stem' && !s.help && r - under > 10;
      /* a layer that sticks out over nothing sags */
      if (air) { for (const d of [-1, 1]) for (let k = 0; k < 3; k++) { const a = MID + d * (under - 4), b = MID + d * (r - 4 - k * 5), q = y + 5 + k * 6; o += `<path d="M${a} ${q}Q${(a + b) / 2} ${q + 30 + (i * 7 + k * 13) % 22} ${b} ${q + 8 + (i * 5 + k * 9) % 16}" fill="none" stroke="${k ? C.inner : C.outer}" stroke-width="5" stroke-linecap="round"/>`; } o += core(Math.min(r, under + 6), y, i); continue; }
      o += core(r, y, i);
    }
    function core(r, y, i) {
      let t = ''; const edge = walls * line, inside = r - edge;
      for (const d of [-1, 1]) for (let w = 0; w < walls && r - w * line > 2; w++) { const a = MID + d * (r - w * line), b = MID + d * Math.max(0, r - (w + 1) * line + .8); t += bar(Math.min(a, b), Math.max(a, b), y, H, w ? C.inner : C.outer); }
      if (inside > 3) {
        const above = i + shell >= n ? 0 : Math.min(...R.slice(i + 1, i + 1 + shell)), below = i < shell ? 0 : Math.min(...R.slice(i - shell, i)), open = Math.max(0, Math.min(inside, above, below));
        if (open < inside - 2) { t += bar(MID - inside, MID - open, y, H, C.solid) + bar(MID + open, MID + inside, y, H, C.solid); }
        for (let x = gap / 2; x < open; x += gap) t += bar(MID - x - 3, MID - x + 3, y, H, C.fill) + bar(MID + x - 3, MID + x + 3, y, H, C.fill);
      }
      return t;
    }
    if (s.up === 'stem' && s.help) { /* tree support: each branch leans from the trunk to its tip under the cap */
      for (const d of [-1, 1]) for (const tip of [100, 128, 156, 184, 206]) { const top = (18 + (tip / PX - 8) / 4) ; for (let z = 0, i = 0; z + lh < top - .4 && i < show; z += lh, i++) { const k = Math.max(0, z / top - .35) / .65, x = MID + d * (150 + (tip - 150) * k * k * (3 - 2 * k)); o += bar(x - 5, x + 5, FLOOR - z * PX - lh * PX, H, C.help); } }
    }
    const nozzle = s.cut < 100 ? `<path d="M${MID + R[Math.max(0, show - 1)] - 9} ${FLOOR - show * lh * PX - 26}h18v12l-6 12h-6l-6-12z" fill="#d6a04a"/>` : '';
    $('cut').innerHTML = `<rect x="60" y="${FLOOR}" width="540" height="10" rx="2" fill="#b98544"/><path d="M60 ${FLOOR + 10}h540v16H60z" fill="#58645e"/>${o}${nozzle}`;
    const now = real(), std = real({ up: 'cap', help: false, h: 3, w: 0, f: 1 }), m = Math.round(now.min);
    $('time').textContent = m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`; $('gram').textContent = `${now.g.toFixed(1)} g`; $('layers').textContent = now.n;
    const dt = Math.round(now.min - std.min), dg = now.g - std.g;
    $('diff').textContent = !dt && Math.abs(dg) < .05 ? 'This is the starting point. Change something.' : `Against the starting point: ${dt > 0 ? '+' : dt < 0 ? '−' : ''}${Math.abs(dt)} min, ${dg > 0 ? '+' : dg < 0 ? '−' : ''}${Math.abs(dg).toFixed(1)} g.`;
    $('tip').innerHTML = tip(now, std);
    for (const [id, v] of [['o-h', `${HEIGHTS[s.h].toFixed(2)} mm ${NAMES[s.h]}`], ['o-w', WALLS[s.w]], ['o-f', FILL[s.f] + '%']]) $(id).textContent = v;
    document.querySelectorAll('#way button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === s.up));
    $('help').disabled = s.up === 'cap'; $('help').checked = s.up === 'stem' && s.help; $('helpnote').textContent = s.up === 'cap' ? 'Not needed this way up' : '';
  }
  function tip(now, std) {
    if (s.up === 'stem' && !s.help) return '<b>The cap hangs in the air.</b> Its first lines have nothing to lie on, so they sag. Enable support, or turn the part over.';
    if (s.up === 'stem') { const no = real({ ...s, help: false }); return `<b>Support costs ${Math.round(now.min - no.min)} minutes and ${(now.g - no.g).toFixed(1)} g here,</b> and it leaves marks. Turn the part over and you need none.`; }
    if (s.f === 3) return '<b>50% infill is rarely worth it.</b> Try 15% with four walls: it is lighter, quicker and strong.';
    if (s.w >= 2) { const two = real({ ...s, w: 0 }); return `<b>Extra walls are cheap.</b> They add ${(now.g - two.g).toFixed(1)} g and ${Math.max(0, Math.round(now.min - two.min))} min here, and make the part much stronger.`; }
    if (s.h < 3) return '<b>Thin layers smooth the slope.</b> Look at the steps on the sloping side. You pay with time, not plastic.';
    if (s.h > 3) return '<b>Thick layers are fast, but the steps show.</b> Fine for jigs and test parts.';
    if (s.f === 0) return '<b>5% infill saves plastic.</b> The top may dip between the red lines, so add a top layer or two.';
    return '<b>Flat side down is the best way up.</b> It grips the plate and needs no support.';
  }
  $('way').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { s.up = b.dataset.k; draw(); } });
  $('help').addEventListener('change', e => { s.help = e.target.checked; draw(); });
  for (const [id, k] of [['r-h', 'h'], ['r-w', 'w'], ['r-f', 'f'], ['r-cut', 'cut']]) $(id).addEventListener('input', e => { s[k] = +e.target.value; draw(); });
  draw();
}
