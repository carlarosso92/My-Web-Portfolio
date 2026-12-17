// Visor compartido. La escala 1 corresponde al encuadre completo.
(() => {
  const el = id => document.getElementById(id);
  const dialog = el('visor');
  const stage = el('lienzo');
  const image = stage.querySelector('img');
  const pointers = new Map();
  let index, project, zoom = 1, x = 0, y = 0;
  let tap = null;
  const clamp = (v, limit) => Math.max(-limit, Math.min(limit, v));

  function paint() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!image.naturalWidth || !w || !h) return;
    const fit = Math.min(w / image.naturalWidth, h / image.naturalHeight);
    const width = image.naturalWidth * fit, height = image.naturalHeight * fit;
    x = clamp(x, Math.max(0, (width * zoom - w) / 2));
    y = clamp(y, Math.max(0, (height * zoom - h) / 2));
    image.style.width = width + 'px';
    image.style.height = height + 'px';
    image.style.transform = 'translate(' + ((w - width * zoom) / 2 + x) + 'px,' +
      ((h - height * zoom) / 2 + y) + 'px) scale(' + zoom + ')';
    stage.classList.toggle('con-zoom', zoom > 1);
    el('escala').value = Math.round(zoom * 100) + '%';
    el('alejar').disabled = zoom <= 1;
    el('acercar').disabled = zoom >= 6;
  }

  function scale(value, cx = 0, cy = 0) {
    const next = Math.min(6, Math.max(1, value));
    x = cx + (x - cx) * next / zoom;
    y = cy + (y - cy) * next / zoom;
    zoom = next;
    if (zoom === 1) x = y = 0;
    paint();
  }

  function show(n) {
    const count = project.screens.length;
    index = (n + count) % count;
    const screen = project.screens[index];
    el('vista-titulo').textContent = project.title + ' · ' + screen.label;
    el('vista-indice').textContent = 'CAPTURA ' + (index + 1) + ' / ' + count;
    const desc = el('vista-descripcion');
    if (desc) desc.textContent = screen.caption || '';
    el('anterior').disabled = el('siguiente').disabled = count === 1;
    zoom = 1;
    x = y = 0;
    image.alt = el('vista-titulo').textContent;
    image.src = screen.src;
    if (image.complete) paint();
  }
  image.onload = paint;
  new ResizeObserver(paint).observe(stage);
  projModalBody.addEventListener('click', event => {
    const trigger = event.target.closest('.ampliar');
    if (!trigger) return;
    project = projectDetails[currentModalProject];
    dialog.showModal();
    show(Number(trigger.dataset.index));
  });
  dialog.onclose = () => {
    pointers.clear();
    tap = null;
    if (projectDialog.open && Number(projModalBody.querySelector('.ampliar').dataset.index) !== index) {
      renderProjectGallery(currentModalProject, index);
      projModalBody.querySelector('.ampliar').focus({preventScroll:true});
    }
  };
  el('vista-cerrar').onclick = () => dialog.close();
  el('anterior').onclick = () => show(index - 1);
  el('siguiente').onclick = () => show(index + 1);
  el('acercar').onclick = () => scale(zoom * 1.5);
  el('alejar').onclick = () => scale(zoom / 1.5);
  el('ajustar').onclick = () => scale(1);
  dialog.onkeydown = event => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const actions = {ArrowLeft:'anterior',ArrowRight:'siguiente','+':'acercar','=':'acercar','-':'alejar','0':'ajustar'};
    if (!Object.hasOwn(actions,event.key)) return;
    event.preventDefault();
    el(actions[event.key]).click();
  };

  // Coordenadas relativas al centro para mantener el detalle bajo el puntero.
  function point(event) {
    const rect = stage.getBoundingClientRect();
    return {x:event.clientX - rect.left - rect.width/2, y:event.clientY - rect.top - rect.height/2};
  }
  stage.addEventListener('wheel', event => {
    if (event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    const p = point(event);
    scale(zoom * Math.exp(-Math.sign(event.deltaY) * .18), p.x, p.y);
  }, {passive:false});
  const distance = (a,b) => Math.hypot(a.x-b.x,a.y-b.y);
  stage.onpointerdown = event => {
    if (event.button !== 0 || pointers.size >= 2) return;
    const p = point(event);
    stage.setPointerCapture(event.pointerId);
    pointers.set(event.pointerId,p);
    tap = pointers.size === 1 ? p : null;
  };
  stage.onpointermove = event => {
    const prev = pointers.get(event.pointerId);
    if (!prev) return;
    const p = point(event);
    if (tap && distance(tap,p)>4) tap = null;
    pointers.set(event.pointerId,p);
    if (pointers.size === 2) {
      const other = [...pointers.values()].find(v => v !== p);
      const before = distance(prev,other);
      if (before > 1) scale(zoom * distance(p,other)/before, other.x,other.y);
    } else {
      x += p.x-prev.x;
      y += p.y-prev.y;
      paint();
    }
  };
  stage.onpointerup = event => {
    if (!pointers.delete(event.pointerId)) return;
    if (tap && distance(tap,point(event))<5) scale(zoom === 1 ? 2 : 1,tap.x,tap.y);
    tap = null;
  };
  stage.onlostpointercapture = stage.onpointercancel = event => {
    pointers.delete(event.pointerId);
    tap = null;
  };
})();
