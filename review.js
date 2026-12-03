// ABWEHR 3D — коментарі до моделі на сторінці погодження.
// Клієнт натискає на елемент дверей (або пише загальний коментар), додає текст і фото; знімок екрана, елемент і ракурс
// додаються самі. Коментарі йдуть у Google-таблицю через Apps Script (config.js: window.REVIEW_API); статус і відповідь
// виконавця показуються біля кожного коментаря. Номери коментарів стоять на моделі в тих місцях, до яких вони прив'язані.
(() => {
  const API = (window.REVIEW_API || '').trim();
  const M = window.REVIEW_MODEL || { n: '??', name: document.title };
  const $ = (t, a = {}, ...kids) => { const e = document.createElement(t);
    for (const [k, v] of Object.entries(a)) { if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (v != null) e.setAttribute(k, v); }
    for (const c of kids.flat()) if (c != null) e.append(c.nodeType ? c : document.createTextNode(String(c)));
    return e; };
  const STAT = { 'Нове': 'new', 'В роботі': 'work', 'Питання': 'ask', 'Зроблено': 'done', 'Не зроблено': 'new' };
  const img = id => 'https://drive.google.com/thumbnail?id=' + encodeURIComponent(id) + '&sz=w1200';
  const fmt = iso => { const d = new Date(iso); return isNaN(d) ? '' : d.toLocaleString('uk-UA', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }); };
  let store = {}; try { store = window.localStorage; } catch (e) {}
  const getLS = k => { try { return store.getItem(k) || ''; } catch (e) { return ''; } };
  const setLS = (k, v) => { try { store.setItem(k, v); } catch (e) {} };

  let selected = null, comments = [], photos = [], sending = false, pinsOn = true;

  // ---------- markup ----------
  const fab = $('button', { class: 'rv-fab', type: 'button', 'aria-expanded': 'false', onclick: () => toggle() },
    $('span', {}, 'Коментарі'), $('b', { class: 'rv-count' }, ''));
  const elChip = $('div', { class: 'rv-el' });
  const text = $('textarea', { class: 'rv-text', rows: '4', placeholder: 'Що змінити або що не так? Напишіть якомога конкретніше.' });
  const author = $('input', { class: 'rv-author', type: 'text', placeholder: "Ваше ім'я", value: getLS('rv-author') });
  const file = $('input', { type: 'file', accept: 'image/*', multiple: '', class: 'rv-file', onchange: e => addPhotos(e.target.files) });
  const thumbs = $('div', { class: 'rv-thumbs' });
  const shotChk = $('input', { type: 'checkbox', checked: '' });
  let marked = '';                                   // знімок екрана з обведенням олівцем (замість звичайного знімка)
  const markBox = $('div', { class: 'rv-mark' });
  const send = $('button', { class: 'rv-send', type: 'button', onclick: () => submit() }, 'Надіслати коментар');
  const msg = $('div', { class: 'rv-msg', role: 'status' });
  const list = $('div', { class: 'rv-list' });
  const pinsBtn = $('button', { class: 'rv-link', type: 'button', onclick: () => { pinsOn = !pinsOn; pinsBtn.textContent = pinsOn ? 'Сховати номери на моделі' : 'Показати номери на моделі'; } }, 'Сховати номери на моделі');
  const panel = $('aside', { class: 'rv-panel', 'aria-label': 'Коментарі до моделі' },
    $('div', { class: 'rv-head' },
      $('div', {}, $('small', {}, 'Модель №' + M.n), $('h2', {}, M.name)),
      $('button', { class: 'rv-x', type: 'button', 'aria-label': 'Закрити', onclick: () => toggle(false) }, '×')),
    $('div', { class: 'rv-scroll' },
      $('section', { class: 'rv-form' },
        $('h3', {}, 'Новий коментар'),
        elChip, text,
        $('div', { class: 'rv-row' },
          $('button', { class: 'rv-btn rv-pen', type: 'button', onclick: () => startDraw() }, 'Обвести на моделі'),
          $('label', { class: 'rv-btn' }, file, '+ Фото')),
        markBox,
        $('label', { class: 'rv-chk' }, shotChk, 'додати знімок екрана'),
        thumbs, author, send, msg),
      $('div', { class: 'rv-list-head' }, $('h3', {}, 'Коментарі'), pinsBtn),
      list));
  const pinLayer = $('div', { class: 'rv-pins', 'aria-hidden': 'true' });
  const top = $('div', { class: 'rv-top' }, window.REVIEW_INDEX ? $('a', { class: 'rv-back', href: window.REVIEW_INDEX }, 'Усі моделі') : null, fab);
  document.body.append(pinLayer, panel, top);

  function toggle(on = !document.body.classList.contains('rv-open')) {
    document.body.classList.toggle('rv-open', on); fab.setAttribute('aria-expanded', String(on));
    if (on) load();
  }
  function renderChip() {
    elChip.replaceChildren(selected
      ? $('span', {}, $('b', {}, 'Елемент: '), selected.name, $('button', { class: 'rv-link', type: 'button', onclick: () => { selected = null; renderChip(); } }, 'зробити загальним'))
      : $('span', { class: 'rv-hint' }, 'Загальний коментар до моделі. Щоб прив\'язати його до деталі — натисніть на неї на моделі.'));
  }
  renderChip();
  addEventListener('door-select', e => { if (e.detail) { selected = e.detail; renderChip(); if (!document.body.classList.contains('rv-open')) pulse(); } });
  function pulse() { fab.classList.remove('rv-pulse'); void fab.offsetWidth; fab.classList.add('rv-pulse'); }

  // ---------- photos: resized in the browser to 1600 px JPEG ----------
  function shrink(f) { return new Promise((res, rej) => { const r = new FileReader();
    r.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, 1600 / Math.max(im.width, im.height));
      const c = $('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', 0.85)); }; im.onerror = rej; im.src = r.result; };
    r.onerror = rej; r.readAsDataURL(f); }); }
  async function addPhotos(files) {
    for (const f of [...files].slice(0, 6 - photos.length)) { try { photos.push(await shrink(f)); } catch (e) {} }
    file.value = ''; drawThumbs();
  }
  function drawThumbs() {
    thumbs.replaceChildren(...photos.map((p, i) => $('div', { class: 'rv-th' }, $('img', { src: p, alt: '' }),
      $('button', { type: 'button', 'aria-label': 'Прибрати фото', onclick: () => { photos.splice(i, 1); drawThumbs(); } }, '×'))));
  }

  // ---------- send ----------
  async function submit() {
    if (sending) return;
    const t = text.value.trim();
    if (!t && !photos.length) { say('Напишіть коментар або додайте фото.', true); return; }
    if (!API) { say('Сторінку ще не під\'єднано до таблиці (config.js).', true); return; }
    const D = window.__door; setLS('rv-author', author.value.trim());
    const body = { model: M.n, modelName: M.name, text: t, author: author.value.trim(), photos,
      element: selected ? selected.name : '', elementDesc: selected ? selected.desc : '',
      view: D ? { ...D.state(), point: selected ? selected.p.map(v => +v.toFixed(4)) : null, key: selected ? selected.key : null } : null,
      shot: marked || (shotChk.checked && D ? D.shot(1400) : '') };
    sending = true; send.disabled = true; say('Надсилаю…');
    try {
      const r = await fetch(API, { method: 'POST', body: JSON.stringify(body) });
      const j = await r.json(); if (!j.ok) throw new Error(j.error || 'помилка');
      text.value = ''; photos = []; drawThumbs(); marked = ''; drawMark(); say('Дякуємо! Коментар збережено.'); await load();
    } catch (e) { say('Не вдалося надіслати: ' + e.message + '. Спробуйте ще раз.', true); }
    sending = false; send.disabled = false;
  }
  function say(t, bad) { msg.textContent = t; msg.classList.toggle('bad', !!bad); }

  // ---------- pencil: freeze the current view, draw over it, the result goes as the screenshot ----------
  function drawMark() {
    markBox.replaceChildren(...(marked ? [$('img', { src: marked, alt: 'Знімок з позначками' }),
      $('div', {}, $('b', {}, 'Знімок з позначками'), $('br'), 'буде надіслано з коментарем',
        $('div', { class: 'rv-mark-a' },
          $('button', { class: 'rv-link', type: 'button', onclick: () => startDraw(true) }, 'домалювати'),
          $('button', { class: 'rv-link', type: 'button', onclick: () => { marked = ''; drawMark(); } }, 'прибрати')))] : []));
    shotChk.closest('label').style.display = marked ? 'none' : '';
  }
  function startDraw(again) {
    const D = window.__door; if (!D) return;
    const src = D.renderer.domElement, r = src.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
    const W = innerWidth, H = innerHeight;
    const cv = $('canvas', { class: 'rv-draw-cv' });
    window.__doorPaused = true;                       // the 3D view stops rendering while the pencil is open (it lagged otherwise) cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    const g = cv.getContext('2d', { desynchronized: true }); g.scale(dpr, dpr);
    g.fillStyle = '#f4f4f2'; g.fillRect(0, 0, W, H);
    const finish = bg => { if (bg) g.drawImage(bg, 0, 0, W, H); else g.drawImage(src, r.left, r.top, r.width, r.height); };
    if (again && marked) { const im = new Image(); im.onload = () => finish(im); im.src = marked; } else finish();
    let color = '#e5261d', drawing = false, last = null, mid = null;
    const colors = ['#e5261d', '#ffd200', '#1e7cf2', '#ffffff'];
    const sw = colors.map(c => $('button', { type: 'button', class: 'rv-col', style: 'background:' + c, 'aria-label': 'Колір', 'aria-pressed': String(c === color),
      onclick: () => { color = c; sw.forEach((b, j) => b.setAttribute('aria-pressed', String(colors[j] === c))); } }));
    const ov = $('div', { class: 'rv-draw' }, cv,
      $('div', { class: 'rv-draw-bar' },
        $('span', { class: 'rv-draw-tip' }, 'Обведіть або позначте, про що мова'), ...sw,
        $('button', { type: 'button', class: 'rv-dbtn', onclick: () => { g.fillStyle = '#f4f4f2'; g.fillRect(0, 0, W, H); if (again && marked) { const im = new Image(); im.onload = () => g.drawImage(im, 0, 0, W, H); im.src = marked; } else finish(); } }, 'Очистити'),
        $('button', { type: 'button', class: 'rv-dbtn', onclick: () => close(false) }, 'Скасувати'),
        $('button', { type: 'button', class: 'rv-dbtn rv-dok', onclick: () => close(true) }, 'Готово')));
    const pos = e => [e.clientX, e.clientY];
    // smooth strokes: every intermediate point of the pointer (getCoalescedEvents), joined by quadratic curves
    cv.addEventListener('pointerdown', e => { e.preventDefault(); drawing = true; last = pos(e); mid = last; cv.setPointerCapture(e.pointerId); dot(last); });
    cv.addEventListener('pointermove', e => { if (!drawing) return;
      const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      for (const ev of (evs.length ? evs : [e])) { const p = pos(ev), m = [(last[0] + p[0]) / 2, (last[1] + p[1]) / 2];
        g.strokeStyle = color; g.lineWidth = 5; g.lineCap = g.lineJoin = 'round';
        g.beginPath(); g.moveTo(...mid); g.quadraticCurveTo(last[0], last[1], m[0], m[1]); g.stroke(); last = p; mid = m; } });
    const stop = () => { drawing = false; }; cv.addEventListener('pointerup', stop); cv.addEventListener('pointercancel', stop);
    function line(a, b) { g.strokeStyle = color; g.lineWidth = 5; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); }
    function dot(a) { g.fillStyle = color; g.beginPath(); g.arc(a[0], a[1], 2.5, 0, Math.PI * 2); g.fill(); }
    function close(ok) {
      if (ok) { const k = Math.min(1, 1600 / cv.width), o = $('canvas'); o.width = Math.round(cv.width * k); o.height = Math.round(cv.height * k);
        o.getContext('2d').drawImage(cv, 0, 0, o.width, o.height); marked = o.toDataURL('image/jpeg', 0.85); drawMark(); }
      ov.remove(); document.body.classList.remove('rv-drawing'); window.__doorPaused = false; toggle(true);
    }
    document.body.classList.add('rv-drawing'); toggle(false); document.body.append(ov);
  }

  // ---------- list ----------
  async function load() {
    if (!API) { list.replaceChildren($('p', { class: 'rv-hint' }, 'Сторінку ще не під\'єднано до таблиці коментарів.')); return; }
    try {
      const r = await fetch(API + (API.includes('?') ? '&' : '?') + 'model=' + encodeURIComponent(M.n) + '&t=' + Date.now());
      const j = await r.json(); comments = j.comments || []; draw();
    } catch (e) { list.replaceChildren($('p', { class: 'rv-hint' }, 'Не вдалося завантажити коментарі.')); }
  }
  function draw() {
    fab.querySelector('.rv-count').textContent = comments.length ? String(comments.length) : '';
    if (!comments.length) { list.replaceChildren($('p', { class: 'rv-hint' }, 'Коментарів ще немає.')); return; }
    list.replaceChildren(...comments.map((c, i) => {
      const st = STAT[c.status] || 'new';
      return $('article', { class: 'rv-c', id: 'rv-' + c.id },
        $('div', { class: 'rv-c-top' }, $('span', { class: 'rv-n' }, String(i + 1)),
          $('b', {}, c.element || 'Загальний коментар'), $('span', { class: 'rv-st ' + st }, c.status || 'Нове')),
        c.text ? $('p', { class: 'rv-c-text' }, c.text) : null,
        (c.photos.length || c.shot) ? $('div', { class: 'rv-c-imgs' }, ...[c.shot, ...c.photos].filter(Boolean).map(id =>
          $('a', { href: img(id), target: '_blank', rel: 'noopener' }, $('img', { src: img(id).replace('w1200', 'w300'), alt: '', loading: 'lazy' })))) : null,
        $('div', { class: 'rv-c-meta' }, [c.author, fmt(c.date)].filter(Boolean).join(' · '),
          c.view ? $('button', { class: 'rv-link', type: 'button', onclick: () => show(c) }, 'Показати на моделі') : null),
        c.done ? $('div', { class: 'rv-done' }, $('b', {}, 'Що зроблено: '), c.done) : null,
        c.answer ? $('div', { class: 'rv-ans' }, $('b', {}, 'Відповідь / питання: '), c.answer) : null);
    }));
  }
  function show(c) {
    const D = window.__door; if (!D || !c.view) return;
    if (innerWidth < 760) toggle(false);
    D.setState(c.view);
    if (c.view.point) setTimeout(() => { const P = project(c.view.point); if (P && P.vis) D.select(P.x, P.y); }, 1300);
  }

  // ---------- numbered pins on the model ----------
  function project(p) {
    const D = window.__door; if (!D) return null;
    const v = new D.THREE.Vector3(...p).project(D.camera), r = D.renderer.domElement.getBoundingClientRect();
    return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height, vis: v.z < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 1 };
  }
  const pins = new Map();
  function frame() {
    const live = new Set();
    if (pinsOn && window.__door) comments.forEach((c, i) => {
      if (!c.view || !c.view.point) return;
      const D = window.__door, st = D.state();
      if (!!c.view.section !== st.section || !!c.view.open !== st.open) return;          // only in the state it was written in
      const P = project(c.view.point); if (!P || !P.vis) return;
      let el = pins.get(c.id);
      if (!el) { el = $('button', { class: 'rv-pin', type: 'button', title: c.element || '', onclick: () => { toggle(true); setTimeout(() => {
        const a = document.getElementById('rv-' + c.id); if (a) { a.scrollIntoView({ block: 'center', behavior: 'smooth' }); a.classList.add('rv-flash'); setTimeout(() => a.classList.remove('rv-flash'), 1600); } }, 400); } });
        pinLayer.append(el); pins.set(c.id, el); }
      el.textContent = String(i + 1); el.className = 'rv-pin ' + (STAT[c.status] || 'new');
      el.style.transform = `translate(${P.x}px, ${P.y}px)`; live.add(c.id);
    });
    for (const [id, el] of pins) if (!live.has(id)) { el.remove(); pins.delete(id); }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  load();
})();
