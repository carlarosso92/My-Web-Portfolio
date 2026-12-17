function formatCLP(value) {
  return '$' + value.toLocaleString('es-CL');
}

function buildRangeBarHTML(item) {
  const leftPct = (item.min / MAX_PRICE) * 100;
  const widthPct = ((item.max - item.min) / MAX_PRICE) * 100;
  const avgPct = (item.avg / MAX_PRICE) * 100;

  return `
    <div>
      <div class="flex items-center justify-between font-mono text-[11px] mb-1">
        <span class="text-ink">${item.name}</span>
        <span class="text-muted tabular">
          ${formatCLP(item.min)} — <span class="text-lilacLight">${formatCLP(item.avg)}</span> — ${formatCLP(item.max)}
        </span>
      </div>
      <div class="relative h-2 bg-surface rounded-full overflow-hidden border border-lilac/15">
        <div
          class="absolute top-0 bottom-0 bg-lilac/35 rounded-full"
          style="left: ${leftPct.toFixed(1)}%; width: ${Math.max(widthPct, 4).toFixed(1)}%;"
        ></div>
        <div
          class="absolute top-0 bottom-0 w-1.5 bg-neonCyan rounded-full"
          style="left: ${avgPct.toFixed(1)}%;"
          title="Promedio: ${formatCLP(item.avg)}"
        ></div>
      </div>
    </div>
  `;
}

document.getElementById('canastaMiniChart').innerHTML = canastaData.map(buildRangeBarHTML).join('');

const canastaDialog = document.getElementById('canastaDialog');
const modalFilters = document.getElementById('modalFilters');
const modalBars = document.getElementById('modalBars');
const modalTableBody = document.getElementById('modalTableBody');
let activeProductFilter = 'todos';

function renderCanastaModal() {
  const filters = [{ id: 'todos', name: 'Todos (4)' }, ...canastaData.map((d) => ({ id: d.id, name: d.name }))];
  modalFilters.innerHTML = filters
    .map(
      (f) => `
      <button
        type="button"
        onclick="setCanastaFilter('${f.id}')"
        class="tab-pill ${activeProductFilter === f.id ? 'active' : ''} px-3 py-1 rounded"
      >
        ${f.name}
      </button>
    `
    )
    .join('');

  const rows =
    activeProductFilter === 'todos'
      ? canastaData
      : canastaData.filter((d) => d.id === activeProductFilter);

  modalBars.innerHTML = rows.map(buildRangeBarHTML).join('');

  modalTableBody.innerHTML = rows
    .map(
      (item) => `
      <tr class="hover:bg-lilac/5">
        <td class="py-2.5 px-4 font-medium text-ink">${item.name}</td>
        <td class="py-2.5 px-4 text-right font-mono">
          <span class="text-ink">${formatCLP(item.min)}</span>
          <span class="block text-[10px] text-muted">${item.minBrand}</span>
        </td>
        <td class="py-2.5 px-4 text-right font-mono text-lilacLight font-semibold">
          ${formatCLP(item.avg)}
        </td>
        <td class="py-2.5 px-4 text-right font-mono">
          <span class="text-ink">${formatCLP(item.max)}</span>
          <span class="block text-[10px] text-muted">${item.maxBrand}</span>
        </td>
      </tr>
    `
    )
    .join('');
}

window.setCanastaFilter = function (id) {
  activeProductFilter = id;
  renderCanastaModal();
};

window.openCanastaReport = function () {
  if (typeof projectDialog !== 'undefined' && projectDialog.open) {
    projectDialog.close();
  }
  renderCanastaModal();
  canastaDialog.showModal();
};

const openCanastaBtn = document.getElementById('openCanastaModalBtn');
if (openCanastaBtn) {
  openCanastaBtn.addEventListener('click', window.openCanastaReport);
}

document.getElementById('closeCanastaModalBtn').addEventListener('click', () => {
  canastaDialog.close();
});
