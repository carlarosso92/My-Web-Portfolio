(() => {
  const views = {
    campamento: [0, 'Campamento · 30 misiones y 1.500 XP'],
    mapa: [1, 'Mapa de las tres regiones'],
    misiones: [2, '30 misiones progresivas de SQL'],
    editor: [3, 'Misión 30 · El códice de la compuerta'],
    docente: [5, 'Avance del curso e intentos por estudiante']
  };
  const tabs = document.querySelectorAll('.qq-tab');
  const frame = document.getElementById('qqPreviewFrame');
  const image = frame.querySelector('img');
  const preview = frame.querySelector('button');

  function showView(key) {
    const [index, caption] = views[key];
    const screen = projectDetails.queryquest.screens[index];
    tabs.forEach(tab => {
      const active = tab.dataset.qqTab === key;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-pressed', String(active));
    });
    image.src = screen.src;
    image.alt = screen.label;
    preview.setAttribute('aria-label', 'Abrir captura de ' + screen.label);
    preview.onclick = () => openProjectModal('queryquest', 'capturas', index);
    frame.querySelector('p').textContent = caption;
  }

  tabs.forEach(tab => tab.addEventListener('click', () => showView(tab.dataset.qqTab)));
  showView('campamento');
})();
