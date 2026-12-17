const projectDialog = document.getElementById('projectDialog');
const projModalMeta = document.getElementById('projModalMeta');
const projModalTitle = document.getElementById('projModalTitle');
const projModalBody = document.getElementById('projModalBody');
let currentModalProject = null;
let currentSection;

function renderProjectGallery(key, activeIndex = 0) {
  const data = projectDetails[key];
  if (!data) return;

  const section = data.sections?.[currentSection];
  const currentScreen = data.screens[activeIndex] || data.screens[0];
  projModalBody.innerHTML = `
    ${section ? `<h3 class="text-lilacLight font-bold">${section[0]}</h3><p class="text-ink/90">${section[1]}</p>` : ''}
    ${section?.[2] ? section[2].map(([title, text]) => `
      <section class="pt-3 border-t border-lilac/15">
        <h4 class="font-mono text-xs text-neonCyan mb-2">${title}</h4>
        <p class="text-ink/90">${text}</p>
      </section>`).join('') : ''}
    <div class="space-y-3">
      <button type="button" class="ampliar" data-index="${activeIndex}" aria-label="Ampliar ${currentScreen.label}">
        <img src="${currentScreen.src}" alt="${data.title} — ${currentScreen.label}" />
        <span>⤢ Ampliar</span>
      </button>
      <p class="caption font-mono text-xs text-lilacLight" aria-live="polite">${currentScreen.caption || currentScreen.label}</p>

      ${
        data.screens.length > 1
          ? `
            <div class="flex flex-wrap gap-1.5 font-mono text-[11px]">
              ${data.screens
                .map(
                  (screen, idx) => `
                    <button
                      type="button"
                      onclick="selectProjectScreen(${idx})"
                      class="tab-pill ${idx === activeIndex ? 'active' : ''} px-2.5 py-1 rounded"
                    >
                      ${screen.tab || screen.label}
                    </button>
                  `
                )
                .join('')}
            </div>
          `
          : ''
      }
    </div>

    <p class="text-ink/90">${data.summary}</p>

    <div class="flex flex-wrap gap-1.5 pt-1">
      ${data.stack
        .map(
          (tech) =>
            `<span class="font-mono text-[11px] px-2 py-0.5 rounded bg-obsidian border border-neonCyan/30 text-neonCyan">${tech}</span>`
        )
        .join('')}
    </div>
  `;
}

window.selectProjectScreen = function (index) {
  if (currentModalProject) renderProjectGallery(currentModalProject, index);
};

window.openProjectModal = function (key, mode, index) {
  const data = projectDetails[key];
  if (!data || !projectDialog) return;
  currentModalProject = key;
  currentSection = { participacion: 0, qa: 1, docs: 2 }[mode];

  projModalMeta.textContent = `${data.meta} · ${data.sections?.[currentSection]?.[0].toUpperCase() ?? (mode === 'capturas' ? 'CAPTURAS' : 'DOCUMENTACIÓN')}`;
  projModalTitle.textContent = data.title;
  renderProjectGallery(key, index ?? data.cover);
  projectDialog.showModal();
  projectDialog.scrollTop = 0;
};

document.getElementById('closeProjectModalBtn').addEventListener('click', () => {
  projectDialog.close();
});

// Cerrar modales al hacer clic fuera del contenido
[canastaDialog, projectDialog].forEach((dialog) => {
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
});
