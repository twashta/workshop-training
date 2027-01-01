/* Cutmachine practice simulator.
   Labels are the ones in the program's own English.ini, spelling mistakes included.
   Editor and output windows follow the developer's 2014 manual; the model window is rebuilt from its label list.
   Everything a click does goes through act(name, arg), so lessons and the video can drive it too. */
window.Sim = (() => {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const BRANDS = ['HUAWEI', 'XIAOMI', 'HONGMI', 'OPPO', 'VIVO', 'APPLE', 'SAMSUNG'];
  const MODELS = BRANDS.flatMap((b, i) => [
    { id: b + ' front', b, n: 'Practice front film', w: 70 + i % 3, h: 150 + i % 4 * 2, r: 9, holes: [{ t: 'circle', x: 0.5, y: 6, d: 4.5 }] },
    { id: b + ' back', b, n: 'Practice back skin', w: 72 + i % 3, h: 154 + i % 4 * 2, r: 10, holes: [{ t: 'rect', x: 5, y: 5, w: 27, h: 30, r: 7 }] },
    { id: b + ' lens', b, n: 'Practice lens film', w: 32, h: 36, r: 8, holes: [{ t: 'circle', x: 0.32, y: 11, d: 11 }, { t: 'circle', x: 0.32, y: 25, d: 11 }] }
  ]);

  /* what each control means, shown when it is pointed at */
  const HELP = {
    icon: 'BestServices. The installer names the shortcut this, although the program inside is Cutmachine (MoshiDraw).',
    q: 'BranfModel. Brand and model search. Put a space between words to narrow it, for example: samsung back',
    search: 'Search. Filters the template list.',
    download: 'Download. Opens Data Update, which fetches the phone templates. The installer contains none.',
    view: 'Veiw. Opens a larger preview of the selected template.',
    mOut: 'Output (large button). FIRES THE LASER and cuts the selected template.',
    mPos: 'Output (small, beside X and Y). Only moves the head to that position. In Chinese this button says "Position".',
    option: 'Option. Opens the full output window with power, speed and position.',
    rot: 'Rotate 90 deg. Turns the template on its side. Check that it still fits on the film.',
    pan: 'PanFace. Tablet mode, with bigger touch buttons.',
    oper: 'Operation. "Turn off" shuts down the whole computer. "Edit window" opens the drawing editor.',
    cutSpeed: 'Cut speed in mm per second. Slower puts more heat into the film.',
    cutPow: 'Cut power, as a percentage of the laser. Higher burns deeper.',
    engSpeed: 'Engrave (carve) speed in cm per second, so 25 here means 250 mm per second.',
    engPow: 'Engrave power, as a percentage of the laser.',
    travel: 'Normal. Travel speed between cuts, with the beam off.',
    corner: 'Reference corner. Which corner of the design sits on X and Y.',
    x: 'X. Distance from the machine\'s zero corner, left to right, in mm.',
    y: 'Y. Distance from the machine\'s zero corner, top to bottom, in mm.',
    fixed: 'Fixed. Traces the outer frame of the job so that you can see where it will land.',
    move: 'Move. Sends the head to the X and Y position.',
    oOut: 'Output. FIRES THE LASER and runs the job.',
    stop: 'Stop. Stops the job from the computer. For smoke or flame, use the machine\'s emergency stop.',
    free: 'FreeMotor. Releases the motors so you can push the head by hand.',
    save: 'Save. Stores this position under a name so you can choose it again.',
    positions: 'Positions. The list of saved positions.',
    test: 'Test. FIRES THE BEAM for about one second at this power, wherever the head is.',
    o1: 'O1. Sends the head to zero (the home corner).',
    o2: 'O2. Sends the head to the current X and Y.',
    step: 'Step. How far one press of an arrow moves the position.',
    task: 'CreateTask. Stores this job in the task list instead of running it now.',
    saveopt: 'SaveOption. Makes the settings in this window the new defaults.',
    outline: 'Outline. Cut along the lines.',
    engrave: 'Engrave. Scan back and forth and burn filled areas.',
    useobj: 'UseObjectDefault. Each object uses its own Engrave or Cut tick from the editor.',
    route: 'RouteOptimize. Takes the shortest path between shapes.',
    inside: 'FirstDoInside. Cuts holes before the outer edge, so the piece cannot shift.',
    closed: 'Closed. Runs slightly past the start point so the shape closes fully.',
    loop: 'Loop. Repeats the job. Tick WaitForClick so that it pauses while you change the film.', waitc: 'WaitForClick. Waits for you between repeats. Always use it when you change film by hand.',
    distance: 'Distance. Gap between engraving lines. 1 is finest and slowest.',
    aver: 'Convex and Concave are swapped in English. "Convex" sinks the text in. "Concave" leaves it raised.',
    mirror: 'Versa is mirrored text. Normal is readable text.',
    over: 'Compeleted. What happens at the end: Reset goes home, MotorFree releases the motors, ToPosition returns to X and Y.',
    work: 'WorkSize. The usable bed area. Never set it larger than the real bed.',
    bidir: 'Bidirectional. Engraves in both directions, which is faster. Correction lines the two directions up.',
    select: 'SelectObject. Click a shape to select it.', rect: 'Rectangle. Click the tool, then drag on the page.',
    circle: 'Circle. Click the tool, then drag on the page.', text: 'Text. Click the tool, then click on the page.',
    round: 'RoundDiameter. Rounds the corners of a rectangle.', undo: 'Undo (Ctrl + Z).', redo: 'Redo (Ctrl + Shift + Z).',
    outBtn: 'OutputToMachine. Opens the output window. It does not fire yet.', stopBtn: 'Stop. Stops the machine.',
    objE: 'Engrave. This object is scanned when UseObjectDefault is on.', objC: 'Cut. This object is cut along its outline when UseObjectDefault is on.',
    new: 'New page (Ctrl + N).', del: 'Clear all. Removes every object from the page.', model: 'OpenWithModel. Goes back to the phone templates.'
  };

  const fresh = () => ({
    screen: 'desktop', dlg: null, data: false, dl: 0, q: '', brand: '', model: '',
    cutSpeed: 25, cutPow: 20, engSpeed: 25, engPow: 16, travel: 200, x: 20, y: 10, corner: 0, step: 5,
    outType: 'outline', useObj: false, sel3: 0, distance: 3, mirror: 'normal', sunk: 'convex', over: 2, waitc: false,
    route: true, inside: true, closed: false, loop: false, times: 1, left: 0, again: 0, rot: false, bidir: true, openCat: 'fav',
    from: 'model', tool: 'select', tab: 'prop', objs: [], sel: -1, undo: [], redo: [], menu: '',
    power: false, fan: false, lid: 'open', film: null, est: false, usb: 'Closed',
    hx: 0, hy: 0, run: null, last: null, fumes: 0, flare: false, alert: '', saved: [], pos: 'None', tasks: [],
    framed: false, moved: false, saw: {}, note: ''
  });

  let S = fresh(), root, el = {}, timers = [], lesson = null, step = 0, onChange = () => {}, manual = false, helpKey = '';
  const RATE = 4; // the simulated machine runs four times faster than the real one

  /* ---------- geometry (all in mm) ---------- */
  const rr = (x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); return r > 0 ? `M${x + w / 2} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z` : `M${x + w / 2} ${y}H${x + w}V${y + h}H${x}V${y}Z`; };
  const circ = (x, y, d) => rr(x, y, d, d, d / 2);
  const box = o => o.t === 'text' ? { x: o.x, y: o.y, w: Math.max(4, o.str.length * o.s * 0.68), h: o.s } : { x: o.x, y: o.y, w: o.w, h: o.h };
  const model = () => MODELS.find(m => m.id === S.model);
  const modelObjs = m => turn(m, [
    ...m.holes.map(h => h.t === 'circle' ? { t: 'circle', x: m.w * h.x - h.d / 2, y: h.y - h.d / 2, w: h.d, h: h.d, cut: true } : { ...h, cut: true }),
    { t: 'rect', x: 0, y: 0, w: m.w, h: m.h, r: m.r, cut: true }]);
  const turn = (m, os) => S.rot ? os.map(o => ({ ...o, x: m.h - o.y - o.h, y: o.x, w: o.h, h: o.w })) : os;
  const jobObjs = () => S.from === 'model' ? (model() ? modelObjs(model()) : []) : S.objs;
  const bounds = os => { const b = os.map(box), x = Math.min(...b.map(a => a.x)), y = Math.min(...b.map(a => a.y)); return { x, y, w: Math.max(...b.map(a => a.x + a.w)) - x, h: Math.max(...b.map(a => a.y + a.h)) - y }; };
  const offset = b => ({ dx: S.x - b.x - [0, 0, b.w, b.w, b.w / 2][S.corner], dy: S.y - b.y - [0, b.h, 0, b.h, b.h / 2][S.corner] });
  const pathOf = o => o.t === 'circle' ? circ(o.x, o.y, o.w) : rr(o.x, o.y, o.w, o.h, o.r || 0);
  const kindOf = o => S.from === 'model' ? 'cut' : S.useObj ? (o.eng ? 'eng' : 'cut') : S.outType === 'engrave' ? 'eng' : 'cut';

  /* ---------- simulated machine ---------- */
  const quality = (kind, thick) => {
    const e = kind === 'cut' ? S.cutPow / S.cutSpeed : S.engPow / S.engSpeed;
    const [lo, hi] = kind === 'cut' ? (thick ? [1.3, 1.9] : [0.6, 1.05]) : [0.4, 1];
    return e < lo ? 'under' : e > hi ? 'burn' : 'clean';
  };
  const warn = m => { S.alert = m; };
  function canFire() {
    if (!S.power || S.est) { S.usb = 'Closed'; S.dlg = { k: 'msg', t: 'Error', m: 'USB connect fail times:1,check ground line and USB port/line.' }; return false; }
    if (S.run) { S.dlg = { k: 'msg', t: 'Message', m: 'Running..., please try again later!' }; return false; }
    return true;
  }
  function startRun(type) {
    const os = jobObjs(); if (!os.length) { warn('There is nothing to output. Pick a template or draw a shape first.'); return; }
    if (!canFire()) return;
    if (type === 'job') {
      if (S.lid !== 'closed') { warn('Stop: the lid is open. The beam is invisible and can burn your eyes. Close the lid before you press this Output button.'); return; }
      if (!S.fan) { warn('Stop: the extractor fan is off. Switch it on before you fire the laser.'); return; }
      if (!S.film) { warn('There is no film on the bed. Load a sheet first.'); return; }
    }
    if (type === 'frame' && S.lid !== 'closed') { warn('Close the lid before you press Fixed. The files do not say whether the beam is off while the frame is traced.'); return; }
    const b = bounds(os), o = offset(b);
    if (b.x + o.dx < 0 || b.y + o.dy < 0 || b.x + b.w + o.dx > 300 || b.y + b.h + o.dy > 200) { warn('The job runs off the 300 × 200 mm bed. Change X, Y or the reference corner.'); return; }
    const segs = [];
    let px = S.hx, py = S.hy;
    const go = (x, y) => { const d = Math.hypot(x - px, y - py); if (d > 0.1) segs.push({ k: 'go', x0: px, y0: py, x1: x, y1: y, len: d, v: S.travel * 1.5 }); px = x; py = y; };
    if (type === 'frame') {
      const d = rr(b.x + o.dx, b.y + o.dy, b.w, b.h, 0), p = mkPath(d), p0 = p.getPointAtLength(0); go(p0.x, p0.y);
      segs.push({ k: 'frame', d, p, len: p.getTotalLength(), v: 260 }); px = p0.x; py = p0.y;
    } else {
      const order = os.map(q => ({ q, kind: kindOf(q), a: box(q).w * box(q).h })).filter(q => S.useObj ? (S.sel3 === 0 || (S.sel3 === 1) === (q.kind === 'cut')) : true)
        .sort((m, n) => (m.kind === 'eng' ? 0 : 1) - (n.kind === 'eng' ? 0 : 1) || (S.inside ? m.a - n.a : 0));
      if (!order.length) { warn('No object is set for that output choice.'); return; }
      for (const { q, kind } of order) {
        const c = box(q), th = S.film.thick, on = c.x + o.dx >= S.film.x && c.y + o.dy >= S.film.y && c.x + c.w + o.dx <= S.film.x + S.film.w && c.y + c.h + o.dy <= S.film.y + S.film.h;
        const mark = { kind, q: quality(kind, th), on, mir: S.mirror === 'versa', con: S.sunk === 'concave', o: { ...q, x: q.x + o.dx, y: q.y + o.dy } };
        if (kind === 'eng' || q.t === 'text') { go(c.x + o.dx, c.y + o.dy); segs.push({ k: 'eng', b: { x: c.x + o.dx, y: c.y + o.dy, w: c.w, h: c.h }, len: 1, v: 0.1 * (kind === 'eng' ? S.engSpeed / 25 * S.distance / 3 : S.cutSpeed / 25), mark }); px = c.x + o.dx + c.w; py = c.y + o.dy + c.h; }
        else { const d = pathOf(mark.o), p = mkPath(d), p0 = p.getPointAtLength(0); go(p0.x, p0.y); segs.push({ k: 'cut', d, p, len: p.getTotalLength(), v: S.cutSpeed, mark }); px = p0.x; py = p0.y; }
      }
      S.film.marks = S.film.marks || [];
    }
    S.run = { type, i: 0, at: 0, total: segs.reduce((a, s) => a + s.len / s.v, 0), done: 0 }; el.segs = segs; S.usb = 'Busy...'; S.last = null; S.alert = '';
  }
  const mkPath = d => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); return p; };
  function moveTo(x, y, why) {
    if (!canFire()) return;
    x = Math.max(0, Math.min(300, x)); y = Math.max(0, Math.min(200, y));
    const len = Math.hypot(x - S.hx, y - S.hy);
    if (len < 0.1) { S.moved = why; return; }
    el.segs = [{ k: 'go', x0: S.hx, y0: S.hy, x1: x, y1: y, len, v: S.travel * 1.2 }];
    S.run = { type: 'move', why, i: 0, at: 0, total: len / (S.travel * 1.2), done: 0 }; S.usb = 'Busy...';
  }
  function endRun(stopped) {
    const r = S.run; S.run = null; S.usb = S.power && !S.est ? 'Idle' : 'Closed';
    if (r.type === 'frame' && !stopped) S.framed = true;
    if (r.type === 'move' && !stopped) S.moved = r.why;
    if (r.type === 'job') {
      const m = (S.film.marks || []).slice(-(el.segs.filter(s => s.mark).length));
      S.fumes = 3;
      S.last = { stopped, on: m.every(a => a.on), cut: (m.find(a => a.kind === 'cut') || {}).q, eng: (m.find(a => a.kind === 'eng') || {}).q, thick: S.film.thick, n: ((S.last && S.last.n) || 0) + 1 };
      if (stopped) S.left = 0;
      else if (S.loop && S.times > 1) {
        S.left = (S.left || S.times) - 1;
        if (S.left > 0 && S.waitc) S.dlg = { k: 'msg', t: 'Practice note', m: `Loop: ${S.times - S.left} of ${S.times} done. Change the film, close the lid, then press OK for the next one.`, go: 1 };
        else if (S.left > 0) S.again = 1;
      }
      if (!stopped && S.over !== 1) { S.hx = S.over ? S.x : 0; S.hy = S.over ? S.y : 0; }
    }
  }
  function tick(dt) {
    let dirty = false;
    if (S.dl > 0 && S.dl < 100) { S.dl = Math.min(100, S.dl + dt * 45); dirty = true; if (S.dl >= 100) { S.dl = 0; S.data = true; S.dlg = { k: 'msg', t: 'Message', m: 'Update compelete' }; } }
    if (S.fumes > 0 && !S.run && S.fan) { const a = Math.ceil(S.fumes); S.fumes = Math.max(0, S.fumes - dt); if (Math.ceil(S.fumes) !== a) dirty = true; }
    if (S.again && !S.run) { S.again = 0; startRun('job'); if (S.run) S.alert = 'Loop is cutting the same film again, because WaitForClick is off.'; dirty = true; }
    if (S.run) {
      let left = dt * (S.run.type === 'job' ? RATE : 1.4);
      while (left > 0 && S.run) {
        const s = el.segs[S.run.i]; if (!s) { endRun(false); dirty = true; break; }
        const need = (s.len - S.run.at) / s.v, use = Math.min(left, need); S.run.at += use * s.v; S.run.done += use; left -= use;
        const f = Math.min(1, S.run.at / s.len);
        if (s.k === 'go') { S.hx = s.x0 + (s.x1 - s.x0) * f; S.hy = s.y0 + (s.y1 - s.y0) * f; }
        else if (s.k === 'eng') { const rows = 14, rf = f * rows, k = rf % 1; S.hy = s.b.y + s.b.h * f; S.hx = s.b.x + s.b.w * (Math.floor(rf) % 2 ? 1 - k : k); }
        else { const p = s.p.getPointAtLength(S.run.at); S.hx = p.x; S.hy = p.y; }
        if (S.flareAt && S.run.type === 'job' && S.run.done / S.run.total > S.flareAt) { S.flare = true; S.flareAt = 0; dirty = true; }
        if (need <= use + 1e-9) { if (s.mark) S.film.marks.push(s.mark); S.run.i++; S.run.at = 0; }
      }
    }
    drawMachine(); if (dirty) changed(); else bar();
  }

  /* ---------- actions ---------- */
  const push = () => { S.undo.push(JSON.stringify(S.objs)); if (S.undo.length > 40) S.undo.shift(); S.redo = []; };
  const A = {
    open() { S.screen = 'model'; if (!S.data) S.dlg = null; },
    msgok() { const d = S.dlg; S.dlg = null; if (d && d.go) { startRun('job'); if (!S.run && !S.dlg) S.dlg = d; } },
    download() { S.dlg = { k: 'data' }; },
    downall() { S.dlg = { k: 'ask', t: 'Question', m: 'Need long time, continue?', yes: 'dlgo' }; },
    dlgo() { S.dlg = { k: 'load' }; S.dl = 1; },
    dlgx() { S.dlg = null; },
    brand(b) { S.brand = S.brand === b ? '' : b; },
    model(id) { S.model = id; S.from = 'model'; S.framed = false; S.moved = ''; },
    search() {}, view() { S.dlg = model() ? { k: 'view' } : null; },
    mout() { S.from = 'model'; startRun('job'); },
    mpos() { S.from = 'model'; moveTo(S.x, S.y, 'pos'); },
    option() { S.from = 'model'; if (!model()) { warn('Choose a template first.'); return; } S.back = 'model'; S.screen = 'output'; },
    editor() { S.screen = 'editor'; S.from = 'editor'; S.menu = ''; S.dlg = null; },
    tomodel() { S.screen = 'model'; S.from = 'model'; S.menu = ''; },
    desktop() { S.screen = 'desktop'; S.dlg = null; },
    turnoff() { S.dlg = { k: 'msg', t: 'Practice note', m: 'On the real computer, "Turn off" shuts Windows down. It is not the laser switch.' }; },
    oout() { startRun('job'); }, frame() { startRun('frame'); }, move() { moveTo(S.x, S.y, 'pos'); }, o1() { moveTo(0, 0, 'home'); }, o2() { moveTo(S.x, S.y, 'pos'); },
    stop() { if (S.run) endRun(true); },
    free() { S.note = 'Motors released. On the real machine you can now push the head by hand.'; },
    close() { S.screen = S.back || 'model'; if (S.screen === 'editor') S.from = 'editor'; },
    nudge(d) { const m = { u: [0, -1], d: [0, 1], l: [-1, 0], r: [1, 0] }[d]; S.x = Math.max(0, S.x + m[0] * S.step); S.y = Math.max(0, S.y + m[1] * S.step); S.framed = false; moveTo(S.x, S.y, 'nudge'); },
    test() { if (!canFire()) return; if (S.lid !== 'closed') { warn('Test fires the beam. Close the lid first.'); return; } if (!S.fan) { warn('Test fires the beam. Switch the fan on first.'); return; } S.note = 'The beam fired for one second at the head\'s position.'; if (S.film) (S.film.marks = S.film.marks || []).push({ kind: 'cut', q: 'burn', on: true, o: { t: 'circle', x: S.hx - 0.7, y: S.hy - 0.7, w: 1.4, h: 1.4 } }); },
    savepos() { const n = 'Film corner ' + (S.saved.length + 1); S.saved.push({ n, x: S.x, y: S.y }); S.pos = n; },
    pickpos(n) { S.pos = n; const p = S.saved.find(a => a.n === n); if (p) { S.x = p.x; S.y = p.y; S.framed = false; } },
    positions() { S.dlg = { k: 'msg', t: 'Position', m: S.saved.length ? S.saved.map(p => `${p.n}: X ${p.x}, Y ${p.y}`).join('\n') : 'No saved positions yet. Set X and Y, then press Save.' }; },
    task() { S.tasks.push('Task ' + (S.tasks.length + 1)); S.note = 'Saved to the TaskManager tab as a .JH task.'; },
    saveopt() { S.dlg = { k: 'msg', t: 'Message', m: 'Saved successfully' }; },
    cat(c) { S.openCat = S.openCat === c ? '' : c; },
    set(a) { const i = a.indexOf('='), k = a.slice(0, i), v = a.slice(i + 1); S[k] = v === 'true' ? true : v === 'false' ? false : isNaN(v) || v === '' ? v : +v; if (['x', 'y', 'corner'].includes(k)) S.framed = false; },
    toggle(k) { S[k] = !S[k]; if (k === 'rot') S.framed = false; if (k === 'loop') S.left = 0; },
    tool(t) { S.tool = t; if (t !== 'select') S.sel = -1; }, tab(t) { S.tab = t; },
    pick(i) { S.sel = +i; S.tool = 'select'; if (S.sel >= 0) S.tab = 'prop'; },
    add(j) { push(); S.objs.push(typeof j === 'string' ? JSON.parse(j) : j); S.sel = S.objs.length - 1; S.tool = 'select'; S.tab = 'prop'; },
    round(r) { const o = S.objs[S.sel]; if (o && o.t === 'rect') { push(); o.r = r / 2; } },
    objkind(k) { const o = S.objs[S.sel]; if (o) { push(); o.eng = k === 'eng'; } },
    del() { if (S.sel >= 0) { push(); S.objs.splice(S.sel, 1); S.sel = -1; } },
    clear() { push(); S.objs = []; S.sel = -1; },
    undo() { if (S.undo.length) { S.redo.push(JSON.stringify(S.objs)); S.objs = JSON.parse(S.undo.pop()); S.sel = -1; } },
    redo() { if (S.redo.length) { S.undo.push(JSON.stringify(S.objs)); S.objs = JSON.parse(S.redo.pop()); S.sel = -1; } },
    menu(m) { S.menu = S.menu === m ? '' : m; },
    info(t) { S.menu = ''; S.note = t; },
    outbtn() { S.menu = ''; if (!S.objs.length) { warn('The page is empty. Draw a shape first.'); return; } S.from = 'editor'; S.back = 'editor'; S.screen = 'output'; S.framed = false; },
    /* machine side */
    power() { S.power = !S.power; if (S.power) { S.usb = S.est ? 'Closed' : 'Idle'; S.hx = S.hy = 0; } else { if (S.run) endRun(true); S.usb = 'Closed'; } },
    fan() { S.fan = !S.fan; },
    lid() {
      if (S.lid === 'closed') { if (S.flare) { warn('Do not open the lid on a flame. Air feeds it. Hit the emergency stop.'); return; } if (S.run && S.run.type === 'job') { warn('Never open the lid while the laser is running. Press Stop first.'); return; } if (S.fumes > 0) { warn('Wait. The extractor is still clearing the fumes.'); return; } }
      S.lid = S.lid === 'closed' ? 'open' : 'closed';
    },
    film(k) { if (S.lid !== 'open') { warn('Open the lid before you change the film.'); return; } const far = k === 'far' || S.far; S.film = { x: far ? 150 : 12, y: far ? 14 : 4, w: 120, h: 184, thick: k === 'thick' || !!S.thick, marks: [] }; S.last = null; },
    estop() { S.est = !S.est; if (S.est) { if (S.run) endRun(true); S.flare = false; S.fumes = 5; S.usb = 'Closed'; } else { S.usb = S.power ? 'Idle' : 'Closed'; S.hx = S.hy = 0; } }
  };
  function act(name, arg) { S.note = ''; S.alert = ''; if (!['menu', 'info', 'outbtn'].includes(name)) S.menu = ''; S.saw[name + (arg ? ':' + arg : '')] = 1; A[name](arg); changed(); }

  /* ---------- lessons ---------- */
  const inside = (a, b) => { a = box(a); b = box(b); return a.x >= b.x && a.y >= b.y && a.x + a.w <= b.x + b.w && a.y + a.h <= b.y + b.h; };
  const cleanCut = () => S.last && !S.last.stopped && S.last.cut === 'clean' && S.last.on;
  const readyMachine = [
    { t: 'Switch the machine on.', w: 'The status in the machine panel changes from Closed to Idle when the computer can talk to it.', h: 'power', ok: () => S.power, a: [['power']] },
    { t: 'Switch the extractor fan on.', w: 'Cutting plastic makes fumes. The fan always goes on before the beam.', h: 'fan', ok: () => S.fan, a: [['fan']] },
    { t: 'Load a sheet of film, flat, against the top left corner.', w: 'The lid is open, so the machine is safe to reach into.', h: 'film', ok: () => S.film, a: [['film']] }
  ];
  const closeLid = { t: 'Close the lid.', w: 'The beam is invisible. The closed lid is what protects your eyes.', h: 'lid', ok: () => S.lid === 'closed', a: [['lid']] };
  const lift = { t: 'Wait for the fumes to clear, then open the lid.', w: 'Leave the fan running after the head stops.', h: 'lid', ok: () => S.lid === 'open' && !S.run, a: [['wait'], ['lid']] };
  const LESSONS = [
    { n: 'Your first cut', d: 'Download templates, choose a phone film, place it and cut it.', steps: [
      { t: 'Open BestServices from the desktop.', w: 'That is the name the installer gives the Cutmachine program.', h: 'icon', ok: () => S.screen !== 'desktop', a: [['open']] },
      { t: 'The template list is empty. Press Download.', w: 'The installer has no phone templates inside. You fetch them once, over the internet.', h: 'download', ok: () => S.data || (S.dlg && S.dlg.k === 'data'), a: [['download']] },
      { t: 'Press DownAll, then Yes, and wait for the update.', w: 'DownAll fetches everything. Later, DownNew fetches only what is new. The real program needs the user code from your supplier here.', h: 'downall', ok: () => S.data, a: [['downall'], ['dlgo']] },
      { t: 'Press OK, open SAMSUNG and choose "Practice front film".', w: 'You can also type words in the search box, with a space between them.', h: 'model', ok: () => S.model === 'SAMSUNG front', a: [['msgok'], ['brand', 'SAMSUNG'], ['model', 'SAMSUNG front']] },
      ...readyMachine,
      closeLid,
      { t: 'Press the small Output button beside X and Y.', w: 'This one only moves the head. It is the Chinese "Position" button, badly translated.', h: 'mpos', ok: () => S.moved === 'pos' && !S.run, a: [['mpos']] },
      { t: 'Now press the large Output button to cut.', w: 'This one fires the laser. Holes are cut first and the outer edge last.', h: 'mout', ok: () => S.last, a: [['mout']] },
      lift
    ], end: 'You made a clean cut with the factory settings: 20% power at 25 mm/s. Every phone film job follows this same path.' },
    { n: 'Power and speed', d: 'The film is thicker, so the factory settings fail. Fix them.', init() { ready(); S.thick = true; S.film = { x: 12, y: 4, w: 120, h: 184, thick: true, marks: [] }; pickModel('OPPO lens'); S.x = 20; S.y = 12; }, steps: [
      { t: 'Press the large Output button and see what 20% at 25 mm/s does.', w: 'This practice film is thicker than the last one.', h: 'mout', ok: () => S.last, a: [['mout']] },
      { t: 'It did not cut through. Raise Cut% to about 38.', w: 'More power burns deeper. Change one setting at a time so you know what helped.', h: 'cutPow', ok: () => S.cutPow >= 33 && S.cutPow <= 47, a: [['set', 'cutPow=38']] },
      { t: 'Set X to 70, so that you test on fresh film.', w: 'Cutting over an old line hides the result.', h: 'x', ok: () => S.x >= 55 && S.x <= 99, a: [['set', 'x=70']] },
      { t: 'Press the large Output button again.', w: 'Watch the message beside the machine when it stops.', h: 'mout', ok: () => cleanCut(), a: [['mout']] },
      { t: 'Clean. Now go too far on purpose: set the Cut speed to 12.', w: 'Half the speed means twice the heat in every millimetre.', h: 'cutSpeed', ok: () => S.cutSpeed <= 14, a: [['set', 'cutSpeed=12']] },
      { t: 'Set Y to 60 for another fresh patch.', w: 'Y moves the job down the bed.', h: 'y', ok: () => S.y >= 50 && S.y <= 150, a: [['set', 'y=60']] },
      { t: 'Press the large Output button.', w: 'It takes twice as long, too.', h: 'mout', ok: () => S.last && S.last.cut === 'burn', a: [['mout']] },
      { t: 'The edge is scorched. Put the Cut speed back to 25.', w: 'Write the good pair down for this film: 38% at 25 mm/s.', h: 'cutSpeed', ok: () => S.cutSpeed >= 21 && S.cutSpeed <= 28, a: [['set', 'cutSpeed=25']] }
    ], end: 'Too little heat leaves the film joined. Too much scorches it. These numbers belong to the simulator, so find your own on scrap film.' },
    { n: 'Place the job', d: 'The film is in a different spot. Aim before you cut.', init() { ready(); S.far = true; S.lid = 'open'; S.film = { x: 150, y: 14, w: 120, h: 184, marks: [] }; pickModel('VIVO front'); }, steps: [
      { t: 'The film is on the right of the bed. Press Option to open the output window.', w: 'Option shows every power, speed and position setting.', h: 'option', ok: () => S.screen === 'output', a: [['option']] },
      closeLid,
      { t: 'Press Fixed and watch the machine.', w: 'Fixed traces the frame of the job. Here it misses the film completely.', h: 'fixed', ok: () => S.framed, a: [['frame']] },
      { t: 'Set X to 170.', w: 'X runs from left to right, starting at the zero corner.', h: 'x', ok: () => S.x >= 152 && S.x <= 197, a: [['set', 'x=170']] },
      { t: 'Set Y to 24.', w: 'Y runs from top to bottom.', h: 'y', ok: () => S.y >= 15 && S.y <= 45, a: [['set', 'y=24']] },
      { t: 'Press Fixed again.', w: 'The whole frame must land on the film, with a margin all round.', h: 'fixed', ok: () => S.framed && S.x >= 152, a: [['frame']] },
      { t: 'Press Save to store this position.', w: 'If you always tape film to the same marks, you can pick the saved name every time.', h: 'save', ok: () => S.saved.length, a: [['savepos']] },
      { t: 'Press Output to cut.', w: 'In this window there is only one Output button, and it fires.', h: 'oout', ok: () => S.last, a: [['oout']] }
    ], end: 'Trace with Fixed, adjust, trace again, then cut. It costs ten seconds and saves a sheet of film.' },
    { n: 'Draw your own shape', draw: true, d: 'Use the editor to make a rounded card with a hole.', init() { ready(); S.outType = 'engrave'; }, steps: [
      { t: 'In Operation, press "Edit window".', w: 'This opens the drawing editor. Its neighbour "Turn off" shuts down Windows, so aim carefully.', h: 'editor', ok: () => S.screen === 'editor', a: [['editor']] },
      { t: 'Choose the Rectangle tool and drag a shape about 80 × 50 mm on the page.', w: 'The page is the machine bed, 300 × 200 mm. Each grid square is 10 mm.', h: 'rect', ok: () => S.objs.some(o => o.t === 'rect' && o.w >= 40 && o.w <= 110 && o.h >= 30 && o.h <= 150), x: () => { const o = S.objs.find(q => q.t === 'rect'); return o ? `Yours is ${o.w} × ${o.h} mm. Type 80 into W and 50 into H on the right.` : ''; }, a: [['clear'], ['tool', 'rect'], ['add', { t: 'rect', x: 30, y: 30, w: 80, h: 50, r: 0, cut: true }]] },
      { t: 'Under RoundDiameter, press 10.', w: 'Rounded corners cut more cleanly and do not lift.', h: 'round', ok: () => S.objs.some(o => o.t === 'rect' && o.r >= 2), a: [['round', 10]] },
      { t: 'Choose the Circle tool and drag a small hole inside the card.', w: 'Keep a few millimetres between the hole and the edge.', h: 'circle', ok: () => { const c = S.objs.find(o => o.t === 'circle'), k = S.objs.find(o => o.t === 'rect'); return c && k && inside(c, k); }, x: () => S.objs.some(o => o.t === 'circle') ? 'Your circle crosses the edge. Drag it until it lies inside the card.' : '', a: [['tool', 'circle'], ['add', { t: 'circle', x: 95, y: 36, w: 8, h: 8, cut: true }]] },
      { t: 'Press the output button in the toolbar (the pen with a red line).', w: 'This opens the output window. Nothing fires yet.', h: 'outBtn', ok: () => S.screen === 'output', a: [['outbtn']] },
      { t: 'OutputType is on Engrave. Change it to Outline.', w: 'Outline cuts along the lines. Engrave would burn the whole surface instead.', h: 'outline', ok: () => S.outType === 'outline', a: [['set', 'outType=outline']] },
      { t: 'Press Output.', w: 'FirstDoInside is on, so the hole is cut before the edge.', h: 'oout', ok: () => S.last, a: [['oout']] }
    ], end: 'You can also bring in DXF, AI, PLT, JPG and BMP files with File, Import.' },
    { n: 'Engrave, then cut', draw: true, d: 'Burn a word into the film, then cut the shape out.', init() { ready(); S.data = true; S.screen = 'editor'; S.from = 'editor'; S.objs = [{ t: 'rect', x: 30, y: 30, w: 80, h: 50, r: 5, cut: true }]; }, steps: [
      { t: 'Choose the Text tool and click inside the card.', w: 'You can change the words in the panel on the right.', h: 'text', ok: () => { const c = S.objs.find(o => o.t === 'text'), k = S.objs.find(o => o.t === 'rect'); return c && k && inside(c, k); }, x: () => S.objs.some(o => o.t === 'text') ? 'Your text crosses the edge. Drag it until it sits inside the card.' : '', a: [['tool', 'text'], ['add', { t: 'text', x: 42, y: 48, s: 12, str: 'HELLO', eng: false }]] },
      { t: 'With the text selected, choose Engrave in its properties.', w: 'Every object carries its own Engrave or Cut choice.', h: 'objE', ok: () => S.objs.some(o => o.t === 'text' && o.eng), a: [['objkind', 'eng']] },
      { t: 'Press the output button in the toolbar.', w: 'Nothing fires yet.', h: 'outBtn', ok: () => S.screen === 'output', a: [['outbtn']] },
      { t: 'Tick UseObjectDefault and leave the list on Engrave+Cut.', w: 'Now each object follows its own setting instead of one setting for all.', h: 'useobj', ok: () => S.useObj && S.sel3 === 0, a: [['set', 'useObj=true']] },
      { t: 'Press Output.', w: 'Engraving always runs first. Once the piece is cut free it can move.', h: 'oout', ok: () => S.last, a: [['oout']] }
    ], end: 'Engrave first and cut last. If the text comes out mirrored, switch between Versa and Normal.' },
    { n: 'When it goes wrong', d: 'Handle a flare-up in the right order.', init() { ready(); S.data = true; pickModel('APPLE back'); S.cutPow = 34; S.flareAt = 0.35; }, steps: [
      { t: 'Press the large Output button and keep watching the machine.', w: 'Never walk away from a running laser. This is why.', h: 'mout', ok: () => S.flare, a: [['mout']] },
      { t: 'Flame! Hit the emergency stop on the machine.', w: 'Use the red button, not the mouse. It cuts the power at once.', h: 'estop', ok: () => S.est, a: [['estop']] },
      { t: 'Keep the lid closed and let the fan clear the smoke. Then open the lid.', w: 'Opening it early feeds the flame with air. If it is still burning, use the fire extinguisher.', h: 'lid', ok: () => S.lid === 'open' && S.est, a: [['wait'], ['lid']] },
      { t: 'Load a fresh sheet of film.', w: 'On a real machine, also check the lens and the bed for soot.', h: 'film', ok: () => S.film && !S.film.marks.length, a: [['film']] },
      { t: 'Bring Cut% back down to 20.', w: 'Too much heat caused the flare. Fix the cause before you try again.', h: 'cutPow', ok: () => S.cutPow <= 26 && S.cutPow >= 15, a: [['set', 'cutPow=20']] },
      closeLid,
      { t: 'Release the emergency stop.', w: 'The head goes back to the zero corner, so keep the lid closed.', h: 'estop', ok: () => !S.est, a: [['estop']] },
      { t: 'Press the large Output button to cut again.', w: 'Stay beside it this time too.', h: 'mout', ok: () => cleanCut(), a: [['mout']] }
    ], end: 'Emergency stop, lid shut, fan on, find the cause, start again. Practise until you do not have to think about it.' }
  ];
  const ready = () => { S.screen = 'model'; S.data = true; S.power = true; S.usb = 'Idle'; S.fan = true; S.lid = 'closed'; S.film = { x: 12, y: 4, w: 120, h: 184, marks: [] }; };
  const pickModel = id => { S.model = id; S.brand = id.split(' ')[0]; S.from = 'model'; };
  function start(i) { S = fresh(); lesson = i; step = 0; if (i === null) { ready(); S.screen = 'model'; pickModel('SAMSUNG front'); } else if (LESSONS[i].init) LESSONS[i].init(); changed(); }
  function progress() { if (lesson === null) return; const st = LESSONS[lesson].steps; let n = 0; while (step < st.length && st[step].ok() && n++ < 20) step++; }
  function showMe() {
    if (lesson === null) return; const s = LESSONS[lesson].steps[step]; if (!s) return;
    const q = [...s.a]; const next = () => { if (!q.length) return; const [n, a] = q[0]; if (n === 'wait') { if (S.fumes > 0 || S.run) return void timers.push(setTimeout(next, 200)); q.shift(); return next(); } if (S.run && n !== 'estop') return void timers.push(setTimeout(next, 200)); q.shift(); act(n, a); timers.push(setTimeout(next, 450)); }; next();
  }

  /* ---------- drawing the PC ---------- */
  const B = (id, label, a, arg, cls = '') => `<button type="button" class="b ${cls}" data-h="${id}" data-act="${a}"${arg !== undefined ? ` data-arg="${esc(arg)}"` : ''}>${label}</button>`;
  const lab = k => (HELP[k] || k).split('. ')[0];
  const num = (k, unit = '', w = 58, cls = '') => `<span class="num ${cls}"><input id="s-${k}" data-h="${k}" data-bind="${k}" type="number" step="any" value="${+(+S[k]).toFixed(2)}" style="width:${w}px" aria-label="${lab(k)}">${unit ? `<i>${unit}</i>` : ''}</span>`;
  const chk = (k, label, id = k) => `<label class="ck" data-h="${id}"><input id="s-${k}" type="checkbox" data-tog="${k}" ${S[k] ? 'checked' : ''}>${label}</label>`;
  const rad = (k, v, label, id) => `<label class="ck" data-h="${id}"><input type="radio" id="s-${k}-${v}" name="${k}" data-set="${k}=${v}" ${String(S[k]) === String(v) ? 'checked' : ''} ${k === 'outType' && S.useObj ? 'disabled' : ''}>${label}</label>`;
  const opt = (k, list, id = k, w = 104) => `<select id="s-${k}" data-h="${id}" data-bind="${k}" style="width:${w}px" aria-label="${lab(id)}">${list.map((o, i) => `<option value="${i}" ${+S[k] === i ? 'selected' : ''}>${o}</option>`).join('')}</select>`;
  const win = (title, body, cls = '', close = 'desktop') => `<div class="win ${cls}"><div class="tb"><b>${title}</b><button type="button" data-act="${close}" aria-label="Close window">×</button></div>${body}</div>`;
  const drawObj = (o, i, sel) => { const a = `data-obj="${i}" class="ob${sel ? ' on' : ''}"`; return o.t === 'text' ? `<text ${a} x="${o.x}" y="${o.y + o.s * 0.82}" font-size="${o.s}" font-family="Arial" font-weight="700" fill="${o.eng ? '#111' : 'none'}" stroke="#111" stroke-width=".25">${esc(o.str)}</text>` : `<path ${a} d="${pathOf(o)}" fill="${o.eng ? '#333' : '#fff'}" fill-opacity="${o.eng ? 1 : 0}" stroke="${o.eng ? '#111' : '#e00'}" stroke-width=".6"/>`; };
  const preview = (os, pad = 6) => { if (!os.length) return '<div class="none">No template selected</div>'; const b = bounds(os); return `<svg viewBox="${b.x - pad} ${b.y - pad} ${b.w + pad * 2} ${b.h + pad * 2}">${os.map(o => drawObj(o, -1)).join('')}</svg>`; };

  const scr = {
    desktop: () => `<div class="desk"><button type="button" class="ico" data-h="icon" data-act="open"><svg viewBox="0 0 48 48"><rect width="48" height="48" rx="6" fill="#fff"/><rect x="13" y="6" width="22" height="36" rx="4" fill="#dbe9ff" stroke="#1467e0" stroke-width="2"/><path d="M13 30 35 14" stroke="#ff2a3c" stroke-width="3"/></svg>BestServices</button></div>`,
    model: () => {
      const words = S.q.toLowerCase().split(/\s+/).filter(Boolean);
      const list = S.data ? MODELS.filter(m => words.every(w => (m.id + ' ' + m.n).toLowerCase().includes(w))) : [];
      const br = BRANDS.filter(b => list.some(m => m.b === b)), m = model();
      return win('Open with model', `<div class="mrow"><span class="lbl">BranfModel</span><input id="s-q" data-h="q" data-bind="q" value="${esc(S.q)}" class="grow" autocomplete="off" aria-label="Brand and model">${B('search', 'Search', 'search')}${B('download', 'Download', 'download')}${chk('rot', 'Rotate 90 deg')}</div>
      <div class="mcols"><div class="tree">${br.length ? br.map(b => { const op = S.brand === b || words.length; return `<button type="button" class="br" data-act="brand" data-arg="${b}" data-id="model">${op ? '▾' : '▸'} ${b}</button>${op ? list.filter(a => a.b === b).map(a => `<button type="button" class="md${a.id === S.model ? ' on' : ''}" data-act="model" data-arg="${a.id}" ${b === 'SAMSUNG' ? 'data-id="model"' : ''}>${a.n}</button>`).join('') : ''}`; }).join('') : `<p>${S.data ? 'Nothing matches.' : 'No data yet.'}</p>`}</div>
      <div class="prev">${m ? preview(modelObjs(m)) : '<div class="none">No template selected</div>'}${m ? `<small>${S.rot ? m.h : m.w} × ${S.rot ? m.w : m.h} mm</small>` : ''}</div>
      <div class="side"><fieldset><legend>Speed</legend><p>Cut(mm)${num('cutSpeed')}</p><p>Normal(mm)${num('travel')}</p><p>Carve(cm)${num('engSpeed')}</p></fieldset>
      <fieldset><legend>LaserPower</legend><p>Cut%${num('cutPow')}</p><p>Carve%${num('engPow')}</p></fieldset>
      <fieldset><legend>Position(mm)</legend><p>${opt('corner', ['Left+Top', 'Left+Bottom', 'Right+Top', 'Right+Bottom', 'Center'], 'corner', 150)}</p><p>X${num('x', '', 48)} Y${num('y', '', 48)}</p><p>${B('mPos', 'Output', 'mpos', undefined, 'mposb')}</p></fieldset>
      <fieldset data-h="oper"><legend>Operation</legend><div class="ops">${B('oper', 'Turn off', 'turnoff')}${B('oper', 'Exit', 'desktop')}${B('editor', 'Edit window', 'editor')}</div></fieldset></div></div>
      <div class="mfoot">${B('view', 'Veiw', 'view')}${B('option', 'Option', 'option')}<span class="grow"></span>${S.run ? B('stop', 'Stop', 'stop') : ''}${B('mOut', 'Output', 'mout', undefined, 'big')}${B('close', 'Close', 'desktop')}</div>`, 'full');
    },
    editor: () => {
      const M = {
        File: [['New', 'clear'], ['Open', 'info', 'Open loads a saved .MDR drawing. Open files from in here: double-clicking them in Windows may not work with this installer.'], ['SaveTo...', 'info', 'Saves the drawing as .MDR so that you can edit it later.'], ['Import...', 'info', 'Brings in AI, DXF, PLT, BMP, JPG, EMF or WMF files. For DXF, choose "mm (uint 1=1 mm)".'], ['Export...', 'info', 'Writes the page out in another format.'], ['OpenWithModel', 'tomodel'], ['Exit', 'desktop']],
        Edit: [['Undo', 'undo'], ['Redo', 'redo'], ['Delete', 'del'], ['PastList', 'info', 'Pastes many copies in a grid. You set the number and the gap across and down.']],
        Tool: [['ToOutline', 'info', 'Turns a picture into lines that the laser can cut.'], ['EditBitmap', 'info', 'Prepares a photo for engraving: Floyd-Steinberg, 1bit, Gray, Brightness/Contrast.'], ['Language', 'info', 'Changes the menu language. Choose English.']],
        View: [['Page', 'info', 'Page size and colour. Match the page to the real bed, 300 × 200 mm by default.'], ['Grid', 'info', 'Shows or hides the 10 mm grid.']],
        Output: [['MachineControl', 'outbtn'], ['OutputToMachine', 'outbtn'], ['Stop', 'stop'], ['OpenOutputRecord', 'info', 'A log of jobs that were sent to the machine.']],
        Window: [['ZoomIn', 'info', 'Alt + mouse wheel also zooms.'], ['PageFix', 'info', 'Fits the whole page in the window.']],
        Help: [['Home', 'info', 'Opens the software manual page on the maker\'s website.'], ['About', 'info', 'Version, serial number and support contact.']],
        Video: [['Video', 'info', 'Opens the camera window, if your machine has a camera fitted.']]
      };
      const o = S.objs[S.sel], tl = (id, ic, a, g) => `<button type="button" class="ti${S.tool === g && a === 'tool' ? ' on' : ''}" data-h="${id}" data-act="${a}" ${g ? `data-arg="${g}"` : ''} aria-label="${id}" title="${id}"><svg viewBox="0 0 20 20" fill="none" stroke="#234" stroke-width="1.6">${ic}</svg></button>`;
      let grid = ''; for (let i = 10; i < 300; i += 10) grid += `M${i} 0V200`; for (let i = 10; i < 200; i += 10) grid += `M0 ${i}H300`;
      const page = `<svg id="page" viewBox="-4 -4 308 208" class="t-${S.tool}"><rect x="0" y="0" width="300" height="200" fill="#fff" stroke="#333" stroke-width=".5"/><path d="${grid}" stroke="#e3e3e3" stroke-width=".3"/>${S.objs.map((q, i) => drawObj(q, i, i === S.sel)).join('')}${o ? (b => `<rect x="${b.x - 1.5}" y="${b.y - 1.5}" width="${b.w + 3}" height="${b.h + 3}" fill="none" stroke="#1467e0" stroke-width=".5" stroke-dasharray="2 1.4"/>`)(box(o)) : ''}</svg>`;
      const prop = o ? `<h5>Property 1</h5><p>Layer <b>Default</b></p><h5>Property 2</h5><p class="ty">${{ rect: 'Rectangle', circle: 'Circle', text: 'Text' }[o.t]}</p>${o.t === 'text' ? `<p>Text<input id="o-str" data-o="str" value="${esc(o.str)}" maxlength="14" aria-label="Text"></p>` : ''}
        <p>X<input id="o-x" type="number" data-o="x" value="${+o.x.toFixed(1)}" aria-label="X">Y<input id="o-y" type="number" data-o="y" value="${+o.y.toFixed(1)}" aria-label="Y"></p>
        ${o.t === 'text' ? `<p>Height<input id="o-s" type="number" data-o="s" value="${o.s}" aria-label="Height"></p>` : `<p>W<input id="o-w" type="number" data-o="w" value="${+o.w.toFixed(1)}" aria-label="Width">H<input id="o-h" type="number" data-o="h" value="${+o.h.toFixed(1)}" aria-label="Height"></p>`}
        ${o.t === 'rect' ? `<p>RoundDiameter</p><div class="rd" data-h="round">${[0, 4, 6, 8, 10, 12, 16, 20].map(r => `<button type="button" data-act="round" data-arg="${r}" data-id="${r === 10 ? 'round' : ''}" class="${o.r * 2 === r ? 'on' : ''}">${r}</button>`).join('')}</div>` : ''}
        <p class="kd"><label class="ck" data-h="objE"><input type="radio" id="k-e" name="ok" data-kind="eng" ${o.eng ? 'checked' : ''}>Engrave</label><label class="ck" data-h="objC"><input type="radio" id="k-c" name="ok" data-kind="cut" ${o.eng ? '' : 'checked'}>Cut</label></p>${B('del', 'Delete', 'del')}` : '<p>Select an object to see its properties.</p>';
      const tabs = { mgr: ['ObjectManager', S.objs.map((q, i) => `<button type="button" class="md${i === S.sel ? ' on' : ''}" data-act="pick" data-arg="${i}">${q.t} ${i + 1}${q.eng ? ' (Engrave)' : ''}</button>`).join('') || '<p>ObjectCount:0</p>'], prop: ['ObjectProperties', prop], opt: ['Option', `<h5>Resolution</h5><p>Length(mm) <b>25.4</b></p><p>Pulse <b>2000</b></p><h5>Others</h5><p>OutputSelectObjects</p><p>LeftTop</p><p>X ResetToLeft</p><p>Y ResetToUp</p>`], task: ['TaskManager', S.tasks.map(t => `<p>☑ ${t}</p>`).join('') || '<p>No tasks yet. CreateTask in the output window adds one.</p>'] };
      return win('BestServices - [No name]', `<div class="menu">${Object.keys(M).map(k => `<span><button type="button" data-act="menu" data-arg="${k}" class="${S.menu === k ? 'on' : ''}">${k}</button>${S.menu === k ? `<div class="drop">${M[k].map(([n, a, t]) => `<button type="button" data-act="${a}"${t ? ` data-arg="${esc(t)}"` : ''}>${n}</button>`).join('')}</div>` : ''}</span>`).join('')}</div>
      <div class="bar">${tl('new', '<path d="M5 2h7l3 3v13H5z"/>', 'clear')}${tl('model', '<path d="M2 6h6l2 2h8v9H2z"/>', 'tomodel')}<s></s>${tl('undo', '<path d="M4 8h8a4 4 0 0 1 0 8H8M4 8l4-4M4 8l4 4"/>', 'undo')}${tl('redo', '<path d="M16 8H8a4 4 0 0 0 0 8h4M16 8l-4-4M16 8l-4 4"/>', 'redo')}<s></s>${tl('outBtn', '<path d="M6 3h8v7l-4 7-4-7z"/><path d="M10 3v14" stroke="#e00"/>', 'outbtn')}${tl('stopBtn', '<path d="M6 3h8v7l-4 7-4-7z"/>', 'stop')}<em>W 300.000 &nbsp; H 200.000 &nbsp; millimeters</em></div>
      <div class="ed"><div class="tools">${tl('select', '<path d="M5 2l10 8-5 1 3 6-2 1-3-6-3 3z"/>', 'tool', 'select')}${tl('rect', '<rect x="3" y="5" width="14" height="10"/>', 'tool', 'rect')}${tl('circle', '<circle cx="10" cy="10" r="7"/>', 'tool', 'circle')}${tl('text', '<path d="M4 17 10 3l6 14M6 12h8"/>', 'tool', 'text')}${tl('del', '<path d="M4 4l12 12M16 4 4 16"/>', 'clear')}</div><div class="cv">${page}</div>
      <div class="rt"><div class="tabs">${Object.entries(tabs).map(([k, v]) => `<button type="button" class="${S.tab === k ? 'on' : ''}" data-act="tab" data-arg="${k}">${v[0]}</button>`).join('')}</div><div class="pn">${tabs[S.tab][1]}</div></div></div>
      <div class="stat"><span>${S.objs.length} objects</span><span>Default</span><span>Machine ${S.usb}</span></div>`, 'full');
    },
    output: () => {
      const os = jobObjs(), b = bounds(os), cat = (k, n, c) => `<div class="cat"><button type="button" class="ch" data-act="cat" data-arg="${k}">${S.openCat === k ? '▾' : '▸'} ${n}</button>${S.openCat === k ? `<div class="cc">${c}</div>` : ''}</div>`;
      return win('Output', `<div class="otop">${B('positions', 'Positions', 'positions')}${B('save', 'Save', 'savepos')}<span class="grow"></span>${B('move', 'Move', 'move')}${B('fixed', 'Fixed', 'frame')}${B('task', 'CreateTask', 'task')}${B('saveopt', 'SaveOption', 'saveopt')}${B('close', 'Close', 'close')}</div>
      <div class="ocols"><div class="ol"><div class="oc"><div><p>Position <select id="s-pos" data-pos aria-label="Saved position"><option>None</option>${S.saved.map(p => `<option ${p.n === S.pos ? 'selected' : ''}>${p.n}</option>`).join('')}</select></p><p>X ${num('x', '', 62)} Y ${num('y', '', 62)}</p><p>Width <b>${b.w.toFixed(1)}</b> Height <b>${b.h.toFixed(1)}</b></p></div>
      <div><p>Step <select id="s-step" data-h="step" data-bind="step" aria-label="Step">${[0.1, 0.5, 1, 5, 10].map(v => `<option ${v === S.step ? 'selected' : ''}>${v}</option>`).join('')}</select></p><div class="pad">${B('o1', 'O1', 'o1')}${B('step', '↑', 'nudge', 'u')}${B('o2', 'O2', 'o2')}${B('step', '←', 'nudge', 'l')}${B('step', '↓', 'nudge', 'd')}${B('step', '→', 'nudge', 'r')}</div></div>
      <div class="go">${B('oOut', 'Output', 'oout', undefined, 'big')}${B('stop', 'Stop', 'stop')}${B('free', 'FreeMotor', 'free')}</div></div><div class="op">${preview(os, 10)}</div></div>
      <div class="or">${cat('norm', 'NormalOption', `<p>WorkSize X <b data-h="work">300</b> Y <b>200</b></p><p>${chk('bidir', 'Bidirectional')}</p><p>${chk('loop', 'Loop')} Times${num('times', '', 40)}</p><p>${chk('waitc', 'WaitForClick')}</p><p>${chk('route', 'RouteOptimize')}</p><p>${chk('inside', 'FirstDoInside')}</p><p>${chk('closed', 'Closed')}</p>`)}
      ${cat('fav', 'FavoritesOption', `<p>Engrave${num('engSpeed', 'cm/s')}</p><p>Power1${num('engPow', '%', 46)}${B('test', 'Test', 'test')}</p><p>Cut${num('cutSpeed', 'mm/s')}</p><p>Power2${num('cutPow', '%', 46)}${B('test', 'Test', 'test')}</p><p>Normal${num('travel', 'mm/s')}</p><p>Distance${num('distance', 'Line')}</p><p>Compeleted ${opt('over', ['Reset', 'MotorFree', 'ToPosition'], 'over', 90)}</p>
      <fieldset><legend>OutputType</legend>${rad('outType', 'engrave', 'Engrave', 'engrave')}${rad('outType', 'outline', 'Outline', 'outline')}</fieldset><p>${chk('useObj', 'UseObjectDefault', 'useobj')}</p><p>${opt('sel3', ['Engrave+Cut', 'Cut', 'Engrave'], 'useobj', 118)}</p>
      <fieldset class="two">${rad('mirror', 'versa', 'Versa', 'mirror')}${rad('sunk', 'convex', 'Convex', 'aver')}${rad('mirror', 'normal', 'Normal', 'mirror')}${rad('sunk', 'concave', 'Concave', 'aver')}</fieldset>`)}
      ${cat('mach', 'Machine', '<p>LaserType <b>CO2</b></p><p>PWM <b>20</b></p><p>SetMotor: leave as supplied.</p>')}${cat('vid', 'VideoCorrection', '<p>Only for machines with a camera.</p>')}</div></div>
      <div class="stat"><span>X=${(+S.x).toFixed(2)}</span><span>Y=${(+S.y).toFixed(2)}</span><span>Machine ${S.usb}</span></div>`, 'full out', 'close');
    }
  };
  const dlg = d => {
    if (!d) return '';
    if (d.k === 'data') return `<div class="shade">${win('Data Update', '<p>Code1 <b>PRACTICE-0001</b></p><p>Code2 <b>PRACTICE-0002</b></p><p>Lastdate <b>2017/01/01</b></p><p>User <b>practice</b></p><div class="row">' + B('download', 'DownNew', 'downall') + B('downall', 'DownAll', 'downall') + B('close', 'CLose', 'dlgx') + '</div>', 'dl', 'dlgx')}</div>`;
    if (d.k === 'load') return `<div class="shade">${win('Data Update', `<p>Wait a moment...</p><div class="pg"><i style="width:${S.dl}%"></i></div>`, 'dl', 'dlgx')}</div>`;
    if (d.k === 'view') return `<div class="shade">${win('View', `<div class="vw">${preview(modelObjs(model()))}</div>`, 'dl', 'dlgx')}</div>`;
    return `<div class="shade">${win(d.t, `<p class="pre">${esc(d.m)}</p><div class="row">${d.k === 'ask' ? `<button type="button" class="b" data-id="downall" data-act="${d.yes}">Yes</button><button type="button" class="b" data-act="dlgx">No</button>` : '<button type="button" class="b" data-id="model" data-act="msgok">OK</button>'}</div>`, 'dl', 'dlgx')}</div>`;
  };

  /* ---------- drawing the machine ---------- */
  function markSvg(m, inFilm) {
    const c = m.q === 'under' ? '#eef5ff' : m.q === 'burn' ? '#5a2a12' : '#0a1c3d', w = m.q === 'burn' ? 2.4 : m.q === 'under' ? 1.1 : 1, da = m.q === 'under' ? 'stroke-dasharray="3 2"' : '';
    if (m.o.t === 'text') {
      const b = box(m.o), cut = m.kind === 'cut', raised = m.con && !cut, flip = m.mir ? ` transform="translate(${2 * b.x + b.w} 0) scale(-1 1)"` : '';
      return `<g${flip}>${raised ? `<rect x="${b.x - 2}" y="${b.y - 2}" width="${b.w + 4}" height="${b.h + 4}" fill="${c}"/>` : ''}<text x="${b.x}" y="${b.y + b.h * 0.86}" font-size="${m.o.s}" font-family="Arial" font-weight="700" fill="${cut ? 'none' : raised ? '#8cbcff' : c}"${cut ? ` stroke="${c}" stroke-width=".6"` : ''}>${esc(m.o.str)}</text></g>`;
    }
    if (m.kind === 'eng') return `<path d="${pathOf(m.o)}" fill="${c}"/>`;
    const lifted = inFilm && S.lid === 'open' && m.q === 'clean' && m.on;
    return `<path d="${pathOf(m.o)}" fill="${lifted ? '#ffffff' : 'none'}" fill-opacity="${lifted ? 0.55 : 0}" stroke="${c}" stroke-width="${w}" ${da}/>`;
  }
  function drawMachine() {
    if (!el.m) return;
    const f = S.film; let prog = '';
    if (S.run) {
      const s = el.segs[S.run.i];
      if (s && (s.k === 'cut' || s.k === 'frame')) prog = `<path d="${s.d}" fill="none" stroke="${s.k === 'frame' ? '#ff2a3c' : '#0a1c3d'}" stroke-width="${s.k === 'frame' ? 1.2 : 1.1}" stroke-dasharray="${S.run.at} 99999" ${s.k === 'frame' ? 'opacity=".8"' : ''}/>`;
      if (s && s.k === 'eng') prog = `<clipPath id="ec"><rect x="${s.b.x - 2}" y="${s.b.y - 2}" width="${s.b.w + 4}" height="${s.b.h * S.run.at / s.len + 2}"/></clipPath><g clip-path="url(#ec)">${markSvg(s.mark)}</g>`;
    }
    const seg = S.run && el.segs[S.run.i], fire = seg && (seg.k === 'cut' || seg.k === 'eng'), aim = seg && seg.k === 'frame';
    el.m.innerHTML = `<defs><pattern id="hc" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#29344a"/><path d="M0 4 4 0 8 4 4 8z" fill="none" stroke="#46546f" stroke-width=".8"/></pattern><linearGradient id="fg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#7fb8ff"/><stop offset="1" stop-color="#4a93f3"/></linearGradient></defs>
      <rect x="-22" y="-26" width="344" height="252" rx="12" fill="#e9edf3"/><rect x="-22" y="206" width="344" height="20" fill="#cfd6e1"/><rect x="-8" y="-12" width="316" height="224" rx="5" fill="#172136"/>
      <rect width="300" height="200" fill="url(#hc)"/>
      ${f ? `<rect x="${f.x + 2}" y="${f.y + 2}" width="${f.w}" height="${f.h}" fill="#0a1222" opacity=".45"/><rect x="${f.x}" y="${f.y}" width="${f.w}" height="${f.h}" rx="1.5" fill="url(#fg)" opacity="${f.thick ? 1 : 0.92}"/><path d="M${f.x} ${f.y + f.h * 0.75} ${f.x + f.w * 0.75} ${f.y}h14L${f.x} ${f.y + f.h * 0.86}z" fill="#fff" opacity=".22"/>` : ''}
      ${(f && f.marks || []).map(m => markSvg(m, true)).join('')}${prog}
      <rect x="-6" y="${S.hy - 3.5}" width="312" height="7" fill="#aab6c9"/><rect x="-6" y="${S.hy - 3.5}" width="312" height="2" fill="#dfe6f0"/>
      ${fire ? `<circle cx="${S.hx}" cy="${S.hy}" r="15" fill="#ff2a3c" opacity=".25"/>` : ''}
      <rect x="${S.hx - 8}" y="${S.hy - 9}" width="16" height="18" rx="2.5" fill="#1d3f86"/><rect x="${S.hx - 8}" y="${S.hy - 9}" width="16" height="5" rx="2.5" fill="#3e68bd"/><circle cx="${S.hx}" cy="${S.hy}" r="${fire ? 4 : 3}" fill="${fire || aim ? '#ff2a3c' : '#0b1a38'}"/>${fire ? `<circle cx="${S.hx}" cy="${S.hy}" r="1.6" fill="#fff"/>` : ''}
      ${S.flare ? `<path d="M${S.hx - 13} ${S.hy + 9}c-6-17 7-19 5-34 11 7 9 15 12 19 2-3 2-7 1-10 11 9 13 27-2 33-6 2-13 0-16-8z" fill="#ff7a1a"/><path d="M${S.hx - 4} ${S.hy + 11}c-4-9 4-11 4-19 7 6 9 16 2 20-3 1-5 1-6-1z" fill="#ffe14d"/>` : ''}
      ${S.fumes > 0 || fire ? `<g fill="#dfe5ee" opacity="${S.fan ? 0.28 : 0.55}"><circle cx="${S.hx + 14}" cy="${S.hy - 12}" r="9"/><circle cx="${S.hx + 27}" cy="${S.hy - 21}" r="13"/></g>` : ''}
      ${S.lid === 'closed' ? '<rect x="-8" y="-12" width="316" height="224" rx="5" fill="#ff9a3c" opacity=".17"/><path d="M20-12h46L-8 74V20z" fill="#fff" opacity=".12"/><rect x="118" y="206" width="64" height="7" rx="3" fill="#7d8aa2"/>' : '<path d="M-8-12h316l-10-12H2z" fill="#ff9a3c" opacity=".5"/>'}
      <circle cx="290" cy="217" r="4" fill="${S.est ? '#c1121f' : S.power ? '#17b26a' : '#7d8aa2'}"/><text x="-14" y="220" font-size="8.5" font-family="Arial" fill="#26344f">0,0 is the top left corner</text>`;
  }
  const mbtn = (id, label, state, a, arg, cls = '') => `<button type="button" class="mb ${cls}" data-act="${a}" ${arg ? `data-arg="${arg}"` : ''} data-id="${id}" aria-pressed="${state}">${label}</button>`;
  const verdict = () => {
    const l = S.last; if (!l) return ['', ''];
    if (l.stopped) return ['no', 'Stopped before the end. This sheet is spoiled.'];
    if (!l.on) return ['no', 'Part of the job missed the film. Trace the frame with Fixed first.'];
    if (l.cut && l.cut !== 'clean') return ['no', l.cut === 'under' ? 'Not cut through. It needs more power or less speed.' : 'Scorched edge. It needs less power or more speed.'];
    if (l.eng && l.eng !== 'clean') return ['no', l.eng === 'under' ? 'The engraving is too faint. Raise Power1 or lower the Engrave speed.' : 'The engraving is scorched. Lower Power1 or raise the Engrave speed.'];
    return ['ok', !l.cut ? 'Clean engraving.' : S.lid === 'open' ? 'Clean cut. The piece lifts out.' : 'Finished cleanly.'];
  };
  function bar() { if (el.pg && S.run && S.run.type === 'job') el.pg.style.width = Math.min(100, S.run.done / S.run.total * 100) + '%'; }

  /* ---------- coach ---------- */
  function coach() {
    const L = lesson === null ? null : LESSONS[lesson], st = L && L.steps[step], done = L && !st;
    if (done && !manual) { try { const d = JSON.parse(localStorage.cmDone || '[]'); if (!d.includes(lesson)) localStorage.cmDone = JSON.stringify([...d, lesson]); } catch (e) { } }
    let dn = []; try { dn = JSON.parse(localStorage.cmDone || '[]'); } catch (e) { }
    el.les.innerHTML = LESSONS.map((l, i) => `<button type="button" data-lesson="${i}" aria-pressed="${lesson === i}">${l.n}${dn.includes(i) ? ' ✓' : ''}</button>`).join('') + `<button type="button" data-lesson="free" aria-pressed="${lesson === null}">Free practice</button>`;
    el.coach.innerHTML = L ? `<div class="cn">${done ? '✓' : `${step + 1}<small>of ${L.steps.length}</small>`}</div><div class="ct"><p class="do">${done ? 'Lesson finished.' : st.t}</p><p class="why">${done ? L.end : (st.x && st.x()) || st.w}</p></div><div class="cb">${done ? (lesson < LESSONS.length - 1 ? `<button type="button" class="go" data-lesson="${lesson + 1}">Next lesson</button>` : '<button type="button" class="go" data-lesson="free">Free practice</button>') : '<button type="button" class="go" data-show>Show me</button>'}<button type="button" data-lesson="${lesson}">Restart</button></div>`
      : `<div class="cn">∞</div><div class="ct"><p class="do">Free practice. Nothing here can break.</p><p class="why">Try the thick film, draw in the editor, or press things you would not dare to press on the real machine.</p></div><div class="cb"><button type="button" data-lesson="free">Reset</button></div>`;
    el.al.innerHTML = S.alert ? `<b>${esc(S.alert)}</b>` : S.note ? esc(S.note) : helpKey && HELP[helpKey] ? esc(HELP[helpKey]) : 'Point at any control to see what it does.'; el.al.className = 'al' + (S.alert ? ' bad' : '');
    root.querySelectorAll('.hint').forEach(e => e.classList.remove('hint'));
    if (st) point(st);
  }
  function point(st) {
    const all = q => [...root.querySelectorAll(q)], own = { mout: '[data-act="mout"]', mpos: '[data-act="mpos"]', oout: '[data-act="oout"]', editor: '[data-act="editor"]', icon: '.ico', round: '[data-id="round"]' }[st.h];
    let n = own ? all(own) : all(`[data-id="${st.h}"],[data-h="${st.h}"]`);
    if (st.h === 'model') n = S.dlg ? n.filter(e => e.textContent === 'OK') : all(S.brand === 'SAMSUNG' ? '[data-arg="SAMSUNG front"]' : '[data-arg="SAMSUNG"]');
    if (S.dlg) { n = n.filter(e => e.closest('.shade') || e.closest('.mc')); if (!n.length) n = all('.shade .row .b'); }
    const drawn = LESSONS[lesson].draw;
    if (!n.length) n = all(S.screen === 'desktop' ? '.ico' : S.screen === 'editor' ? (S.tab !== 'prop' ? '[data-act="tab"][data-arg="prop"]' : S.sel < 0 && S.objs.length ? '.tools [data-arg="select"]' : drawn ? '[data-act="outbtn"]' : '[data-act="tomodel"]')
      : S.screen === 'output' ? (['cutPow', 'cutSpeed', 'outline', 'useobj'].includes(st.h) && S.openCat !== 'fav' ? '[data-act="cat"][data-arg="fav"]' : '.otop [data-act="close"]') : drawn ? '[data-act="editor"]' : '[data-act="option"]');
    const e = n[0]; if (!e) return; e.classList.add('hint');
    const k = lesson + '/' + step + S.screen + (S.dlg ? S.dlg.k : ''); if (k === el.k) return; const first = !el.k; el.k = k;
    if (el.wrap.contains(e)) { const a = e.getBoundingClientRect(), b = el.wrap.getBoundingClientRect(); if (a.right > b.right - 8 || a.left < b.left + 8) el.wrap.scrollLeft += a.left + a.width / 2 - b.left - b.width / 2; }
    if (!first && !manual && root.offsetParent && innerWidth <= 1020) e.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  function render() {
    late = false;
    const f = document.activeElement, mine = f && f !== document.body && root.contains(f), id = mine && f.id, sel = id && f.selectionStart;
    const same = mine && !id && f.tagName === 'BUTTON' ? [...root.querySelectorAll('button')].filter(e => key(e) === key(f)).indexOf(f) : -1, k0 = same >= 0 && key(f);
    el.pc.innerHTML = scr[S.screen]() + dlg(S.dlg);
    el.mc.innerHTML = `<div class="ms"><span>Machine: <b>${S.est ? 'Emergency stop' : S.usb === 'Idle' && S.power ? 'Idle' : S.usb}</b></span><span class="rs ${verdict()[0]}">${S.run && S.run.type === 'job' ? '<span class="pg"><i></i></span>' : S.fumes > 0 && S.last ? `Clearing fumes ${Math.ceil(S.fumes)} s` : verdict()[1]}</span></div>
      <div class="mbs">${mbtn('power', S.power ? 'Power on' : 'Power off', S.power, 'power')}${mbtn('fan', S.fan ? 'Fan on' : 'Fan off', S.fan, 'fan')}${mbtn('lid', S.lid === 'closed' ? 'Lid closed' : 'Lid open', S.lid === 'closed', 'lid')}${mbtn('film', 'Load film', false, 'film')}${lesson === null ? mbtn('film2', 'Load thick film', false, 'film', 'thick') : ''}${mbtn('estop', S.est ? 'Release emergency stop' : 'Emergency stop', S.est, 'estop', '', 'es')}</div>`;
    el.pg = el.mc.querySelector('.rs .pg i'); bar(); drawMachine(); coach();
    if (id) { const n = document.getElementById(id); if (n) { n.focus({ preventScroll: true }); try { n.setSelectionRange(sel, sel); } catch (e) { } } }
    else if (k0) { const n = [...root.querySelectorAll('button')].filter(e => key(e) === k0)[same]; if (n) n.focus({ preventScroll: true }); }
  }
  const key = e => { const { act: a, arg, lesson: l, show } = e.dataset; return show !== undefined ? 'show' : [a, arg, l].join('|'); };
  let down = false, late = false;
  function changed() { progress(); if (down) { late = true; return; } render(); onChange(S); }
  function fit() { const w = el.wrap.clientWidth, z = Math.max(0.78, Math.min(1.5, w / 880)); el.pc.style.transform = `scale(${z})`; el.in.style.width = 880 * z + 'px'; el.in.style.height = 600 * z + 'px'; }

  function mount(node, o = {}) {
    root = node; manual = !!o.manual;
    root.innerHTML = `<div class="les" role="group" aria-label="Lessons"></div><div class="coach" aria-live="polite"></div><div class="stage"><div class="left"><div class="wrap"><div class="in"><div class="pc"></div></div></div><p class="al" role="status"></p></div><div class="mach"><svg class="msvg" viewBox="-24 -28 348 256" role="img" aria-label="Simulated laser machine, seen from above"></svg><div class="mc"></div></div></div>`;
    const g = c => root.querySelector(c); el = { les: g('.les'), coach: g('.coach'), wrap: g('.wrap'), in: g('.in'), pc: g('.pc'), al: g('.al'), m: g('.msvg'), mc: g('.mc'), segs: [] };
    root.addEventListener('click', e => {
      const l = e.target.closest('[data-lesson]'); if (l) { timers.forEach(clearTimeout); return start(l.dataset.lesson === 'free' ? null : +l.dataset.lesson); }
      if (e.target.closest('[data-show]')) return showMe();
      const b = e.target.closest('[data-act]'); if (b) return act(b.dataset.act, b.dataset.arg);
      if (S.menu) { S.menu = ''; changed(); }
    });
    root.addEventListener('input', e => { const t = e.target; if (t.dataset.bind === 'q') { S.q = t.value; changed(); } });
    root.addEventListener('change', e => {
      const t = e.target, d = t.dataset;
      if (d.bind && d.bind !== 'q') { const lim = { cutPow: [0, 100], engPow: [0, 100], cutSpeed: [1, 300], engSpeed: [1, 80], travel: [10, 500], x: [0, 300], y: [0, 200], times: [1, 99] }[d.bind] || [0, 999]; const v = Math.max(lim[0], Math.min(lim[1], parseFloat(t.value) || 0)); act('set', d.bind + '=' + v); }
      else if (d.tog) act('toggle', d.tog); else if (d.set) act('set', d.set); else if (d.kind) act('objkind', d.kind);
      else if ('pos' in d) act('pickpos', t.value);
      else if (d.o) { const q = S.objs[S.sel]; if (q) { push(); q[d.o] = d.o === 'str' ? (t.value || 'TEXT') : Math.max(d.o === 'x' || d.o === 'y' ? 0 : 2, parseFloat(t.value) || 0); if (q.t === 'circle' && (d.o === 'w' || d.o === 'h')) q.w = q.h = q[d.o]; changed(); } }
    });
    const hov = e => { const h = e.target.closest && e.target.closest('[data-h]'), k = h ? h.dataset.h : ''; if (k && k !== helpKey) { helpKey = k; if (!S.alert) { S.note = ''; coach(); } } };
    root.addEventListener('pointerover', hov); root.addEventListener('focusin', hov);
    const up = () => { down = false; if (late) setTimeout(() => { if (late && !down) { late = false; changed(); } }); };
    root.addEventListener('pointerdown', () => { down = true; }, true); addEventListener('pointerup', up, true); addEventListener('pointercancel', up, true);
    /* drawing on the page */
    let drag = null; const pt = e => { const s = root.querySelector('#page'); if (!s) return null; const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(s.getScreenCTM().inverse()); return { x: Math.max(0, Math.min(300, p.x)), y: Math.max(0, Math.min(200, p.y)) }; };
    root.addEventListener('pointerdown', e => {
      if (!e.target.closest('#page')) return; const p = pt(e); e.preventDefault();
      if (S.tool === 'text') { act('add', { t: 'text', x: +p.x.toFixed(1), y: +(p.y - 6).toFixed(1), s: 12, str: 'HELLO', eng: false }); return; }
      if (S.tool === 'rect' || S.tool === 'circle') { drag = { ...p, t: S.tool }; push(); S.objs.push({ t: S.tool, x: p.x, y: p.y, w: 1, h: 1, r: 0, cut: true }); S.sel = S.objs.length - 1; drag.n = 1; render(); return; }
      const o = e.target.closest('[data-obj]'); if (o) { const i = +o.dataset.obj; S.sel = i; S.tab = 'prop'; drag = { ...p, t: 'mv', ox: S.objs[i].x, oy: S.objs[i].y, i }; push(); render(); } else { S.sel = -1; render(); }
    });
    addEventListener('pointermove', e => {
      if (!drag) return; const p = pt(e); if (!p) return;
      if (drag.t === 'mv') { const o = S.objs[drag.i]; o.x = Math.max(0, Math.round((drag.ox + p.x - drag.x) * 2) / 2); o.y = Math.max(0, Math.round((drag.oy + p.y - drag.y) * 2) / 2); }
      else { const o = S.objs[S.sel]; let w = Math.abs(p.x - drag.x), h = Math.abs(p.y - drag.y); if (o.t === 'circle') w = h = Math.max(w, h); Object.assign(o, { x: Math.round(Math.min(drag.x, p.x)), y: Math.round(Math.min(drag.y, p.y)), w: Math.max(1, Math.round(w)), h: Math.max(1, Math.round(h)) }); }
      render();
    });
    addEventListener('pointerup', () => { if (!drag) return; const o = S.objs[S.sel]; if (drag.n && o && o.w < 4 && o.h < 4) { if (o.t === 'rect') { o.w = 80; o.h = 50; } else o.w = o.h = 8; } drag = null; S.tool = 'select'; S.tab = 'prop'; changed(); });
    addEventListener('keydown', e => { if (S.screen !== 'editor' || /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName) || !root.offsetParent) return; if (e.key === 'Delete' || e.key === 'Backspace') { if (S.sel >= 0) { e.preventDefault(); act('del'); } } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); act(e.shiftKey ? 'redo' : 'undo'); } });
    const ro = new ResizeObserver(fit); ro.observe(el.wrap); fit();
    if (!manual) { let t = 0; const loop = n => { const dt = Math.min(0.05, (n - t) / 1000 || 0); t = n; if (root.offsetParent && (S.run || S.dl || S.fumes)) tick(dt); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
    start(o.lesson === undefined ? 0 : o.lesson);
  }
  return { mount, act, tick, start, fit, LESSONS, HELP, get S() { return S; }, get step() { return step; }, get lesson() { return lesson; }, onChange: f => onChange = f,
    snapshot: () => ({ S: { ...S, run: null }, lesson, step }), restore(d) { if (d && d.S) { S = Object.assign(fresh(), d.S); lesson = d.lesson; step = d.step; S.usb = S.power && !S.est ? 'Idle' : 'Closed'; changed(); } } };
})();
