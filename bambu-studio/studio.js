/* the mini course: ticks are remembered on this device */
{
  const all = ITEMS.filter(i => i.course === 'bambu-studio' && i.b), done = new Set(keep.get('lessons', [])), view = $('view-course');
  view.querySelector('.brief').insertAdjacentHTML('afterend', '<div class="prog"><b id="ptext"></b><span><i id="pbar"></i></span></div>');
  const show = () => { view.querySelectorAll('[data-les]').forEach(li => { const on = done.has(li.dataset.les); li.classList.toggle('done', on); li.querySelector('input').checked = on; }); const n = all.filter(l => done.has(l.yt)).length; $('ptext').textContent = `${n} of ${all.length} done`; $('pbar').style.width = n / all.length * 100 + '%'; };
  view.addEventListener('change', e => { const id = e.target.id.slice(2); e.target.checked ? done.add(id) : done.delete(id); keep.set('lessons', [...done]); show(); }); show();
}
/* waste calculator: Bambu Lab's own example, 153 colour changes flushed 83 g */
{
  const calc = () => { const l = +$('w-l').value, c = +$('w-c').value, n = +$('w-n').value, ch = l * (c - 1), g = ch * 83 / 153, r = x => x < 10 ? x.toFixed(1) : Math.round(x);
    $('w-lo').textContent = l; $('w-co').textContent = c; $('w-no').textContent = n; $('w-each').textContent = `${r(g / n)} g`; $('w-all').textContent = `${ch} colour changes, ${r(g)} g in all. ${n > 1 ? `The same as for one copy.` : 'Ten copies waste no more.'}`; };
  ['w-l', 'w-c', 'w-n'].forEach(i => $(i).addEventListener('input', calc)); calc();
}
