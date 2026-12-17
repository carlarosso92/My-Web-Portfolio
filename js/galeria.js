const projectDialog = document.getElementById('projectDialog');
const projModalMeta = document.getElementById('projModalMeta');
const projModalTitle = document.getElementById('projModalTitle');
const projModalBody = document.getElementById('projModalBody');
let currentModalProject = null;
let currentModalScreen = 0;
let currentSection = null;

function renderProjectGallery(key, activeIndex = 0) {
  const data = projectDetails[key];
  if (!data) return;

  currentModalScreen = activeIndex;
  const currentScreen = data.screens[activeIndex] || data.screens[0];
  const section = currentSection !== null ? data.sections?.[currentSection] : null;
  const metaParts = data.meta.split('·').map((s) => s.trim());
  const categoryLabel = metaParts.slice(1).join(' · ') || data.meta;

  const sectionTabs = data.sections?.length
    ? `
      <div class="flex flex-wrap gap-1.5 font-mono text-[11px]" role="tablist" aria-label="Secciones del proyecto">
        <button type="button" onclick="selectProjectSection(null)" class="tab-pill ${currentSection === null ? 'active' : ''} px-2.5 py-1 rounded">Resumen</button>
        ${data.sections
          .map(
            (sec, idx) => `
              <button type="button" onclick="selectProjectSection(${idx})" class="tab-pill ${currentSection === idx ? 'active' : ''} px-2.5 py-1 rounded">
                ${sec[0]}
              </button>
            `
          )
          .join('')}
      </div>
    `
    : '';

  const detailHtml = section
    ? `
      <div class="space-y-3">
        <h4 class="text-sm font-bold text-lilacLight">${section[0]}</h4>
        <p class="text-ink/90">${section[1]}</p>
        ${
          section[2]
            ? section[2]
                .map(
                  ([title, text]) => `
                    <section class="pt-2.5 border-t border-lilac/15">
                      <h5 class="font-mono text-[11px] text-neonCyan mb-1">${title}</h5>
                      <p class="text-xs sm:text-sm text-ink/90 leading-relaxed">${text}</p>
                    </section>
                  `
                )
                .join('')
            : ''
        }
      </div>
    `
    : `<p class="text-ink/90 leading-relaxed">${data.summary}</p>`;

  const externalBtn = data.externalLink
    ? `
      <div class="pt-3 border-t border-lilac/15">
        <a href="${data.externalLink.url}" target="_blank" rel="noopener noreferrer" class="btn-lilac font-mono text-xs px-4 py-2 rounded inline-flex items-center gap-1.5">
          ${data.externalLink.label}
        </a>
      </div>
    `
    : key === 'canasta'
      ? `
        <div class="pt-3 border-t border-lilac/15">
          <button type="button" onclick="openCanastaReport()" class="btn-lilac font-mono text-xs px-4 py-2 rounded inline-flex items-center gap-1.5">
            Explorar informe interactivo ↗
          </button>
        </div>
      `
      : '';

  projModalBody.innerHTML = `
    <div class="project-modal-grid">
      <div class="space-y-3">
        <p class="modal-screen-caption font-mono text-xs text-lilacLight" aria-live="polite">${currentScreen.caption || currentScreen.label}</p>

        <button type="button" class="ampliar" data-index="${activeIndex}" aria-label="Ampliar ${currentScreen.label}">
          <img src="${currentScreen.src}" alt="${data.title} — ${currentScreen.label}" />
          <span>⤢ Ampliar</span>
        </button>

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

      <div class="space-y-4">
        <div class="space-y-2">
          <span class="inline-block font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border border-neonCyan/35 text-neonCyan bg-neonCyan/10">
            ${categoryLabel}
          </span>
          <h3 class="text-xl font-bold text-ink leading-tight">${data.title}</h3>
        </div>

        ${sectionTabs}

        ${detailHtml}

        <div class="flex flex-wrap gap-1.5 pt-1">
          ${data.stack
            .map(
              (tech) =>
                `<span class="font-mono text-[11px] px-2 py-0.5 rounded bg-obsidian border border-neonCyan/30 text-neonCyan">${tech}</span>`
            )
            .join('')}
        </div>

        ${externalBtn}
      </div>
    </div>
  `;
}

window.selectProjectScreen = function (index) {
  if (currentModalProject) renderProjectGallery(currentModalProject, index);
};

window.selectProjectSection = function (sectionIndex) {
  currentSection = sectionIndex;
  if (currentModalProject) renderProjectGallery(currentModalProject, currentModalScreen);
};

window.openProjectModal = function (key, mode, index) {
  const data = projectDetails[key];
  if (!data || !projectDialog) return;
  currentModalProject = key;
  currentSection = { participacion: 0, qa: 1, docs: 2 }[mode] ?? null;

  projModalMeta.textContent = data.meta;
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
