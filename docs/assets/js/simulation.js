// Estado da simulação (atualizado automaticamente ao selecionar modelo e revisões)
let simulationCart = [];
const INSTALLMENT_COUNT = APP_CONFIG.installments;

// Formatação monetária BRL
function formatCurrency(val) {
  return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function formatInstallmentValue(val) {
  const [integerPart, decimalPart] = formatCurrency(val)
    .replace(/^R\$\s?/, '')
    .split(',');
  return `<strong class="text-2xl leading-none">${integerPart}</strong><span class="text-sm leading-none">,${decimalPart}</span>`;
}

function calculateInstallmentValue(totalAmount) {
  return totalAmount / INSTALLMENT_COUNT;
}

function buildInstallmentSummaryMarkup(totalAmount) {
  const installmentValue = calculateInstallmentValue(totalAmount);
  return `
    <span class="flex items-baseline gap-1 font-black leading-none text-emerald-700"><span class="text-[12px]">${INSTALLMENT_COUNT}x</span> ${formatInstallmentValue(installmentValue)}</span>
    <span class="text-[12px] font-black uppercase tracking-[0.08em] leading-none text-emerald-700">Sem juros</span>
  `;
}

// Inicialização ao carregar página
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('#quoteModal input').forEach(input => {
    input.value = '';
  });
  populateMonthOptions();
  populateBrandOptions();
  onBrandChange();
});

// ---------- Passo 1: mês de referência ----------
function getSelectedMonth() {
  const monthKey = document.getElementById('monthSelect').value;
  return PRICE_TABLES.find(month => month.key === monthKey) || PRICE_TABLES[0];
}

function populateMonthOptions() {
  const monthSelect = document.getElementById('monthSelect');
  monthSelect.innerHTML = '';
  PRICE_TABLES.slice(0, APP_CONFIG.visibleMonths).forEach(month => {
    const option = document.createElement('option');
    option.value = month.key;
    option.textContent = month.label.split('/')[0];
    monthSelect.appendChild(option);
  });
  monthSelect.value = PRICE_TABLES[0].key;
}

function onMonthChange() {
  PRICE_DATABASE = getSelectedMonth().cars;
  populateBrandOptions();
  onBrandChange();
}

// ---------- Passo 2: marca ----------
function populateBrandOptions() {
  const brandSelect = document.getElementById('brandSelect');
  const selectedBrand = brandSelect.value;
  const brands = [...new Set(PRICE_DATABASE.map(car => car.brand))];

  brandSelect.innerHTML = '';
  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = 'Selecione uma marca';
  placeholder.disabled = true;
  placeholder.selected = true;
  brandSelect.appendChild(placeholder);

  brands.forEach(brand => {
    const option = document.createElement('option');
    option.value = brand;
    option.textContent = brand.toUpperCase();
    brandSelect.appendChild(option);
  });

  brandSelect.value = brands.includes(selectedBrand) ? selectedBrand : '';
}

// ---------- Passo 3: modelo (agrupado por model) ----------
function onBrandChange() {
  const selectedBrand = document.getElementById('brandSelect').value;
  const modelSelect = document.getElementById('modelSelect');
  modelSelect.innerHTML = '';

  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = selectedBrand ? 'Selecione um modelo' : 'Selecione primeiro uma marca';
  placeholder.disabled = true;
  placeholder.selected = true;
  modelSelect.appendChild(placeholder);

  modelSelect.disabled = !selectedBrand;
  const filtered = PRICE_DATABASE.filter(item => item.brand === selectedBrand);
  const groups = new Map();
  filtered.forEach((car) => {
    if (!groups.has(car.model)) groups.set(car.model, []);
    groups.get(car.model).push(car);
  });
  [...groups.keys()].sort((a, b) => a.localeCompare(b, 'pt-BR')).forEach((model) => {
    const group = document.createElement('optgroup');
    group.label = model.toUpperCase();
    groups.get(model)
      .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR', { numeric: true }))
      .forEach((car) => {
        const opt = document.createElement('option');
        opt.value = car.id;
        opt.textContent = car.name.includes(car.year) ? car.name : `${car.name} (${car.year})`;
        group.appendChild(opt);
      });
    modelSelect.appendChild(group);
  });

  modelSelect.value = '';
  onModelChange();
}

// Foto do modelo: assets/img/models/<marca>-<modelo>.webp (minúsculas, sem acento, hífens).
function getModelImage(car) {
  const slug = value => String(value)
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `assets/img/models/${slug(car.brand)}-${slug(car.model)}.webp`;
}

// ---------- Passo 4: quantidade de revisões e valor tabelado ----------
function getSelectedCar() {
  const modelId = document.getElementById('modelSelect').value;
  return PRICE_DATABASE.find(item => item.id === modelId);
}

function getRevisionQuantity() {
  return parseInt(document.getElementById('revisionQuantitySelect').value, 10);
}

function getPackageQuantities(car) {
  return Object.keys(car.packages).map(Number).sort((a, b) => a - b);
}

function formatPackageDescription(quantity) {
  const months = quantity * 12;
  return `${quantity} Primeiras Revisões Programadas (Duração do contrato ${months} meses)`;
}

let lastSelectedCarId = '';

function updateRevisionQuantityOptions(car, resetSelection = false) {
  const quantitySelect = document.getElementById('revisionQuantitySelect');
  const preferred = resetSelection ? NaN : parseInt(quantitySelect.value, 10);
  const quantities = getPackageQuantities(car);
  const hasValidSelection = quantities.includes(preferred);

  quantitySelect.innerHTML = '';

  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = 'Selecione um pacote';
  placeholder.disabled = true;
  placeholder.selected = !hasValidSelection;
  quantitySelect.appendChild(placeholder);

  quantities.forEach(quantity => {
    const option = document.createElement('option');
    option.value = quantity;
    option.textContent = `${quantity} Primeiras Revisões`;
    option.selected = hasValidSelection && quantity === preferred;
    quantitySelect.appendChild(option);
  });

  quantitySelect.value = hasValidSelection ? String(preferred) : '';
}

function getBrandFormConfig(brand) {
  return (APP_CONFIG.formLinks && APP_CONFIG.formLinks[brand]) || null;
}

function updateBrandFormButton(car) {
  const btn = document.getElementById('brandFormBtn');
  const btnText = document.getElementById('brandFormBtnText');
  if (!btn) return;

  const formCfg = car ? getBrandFormConfig(car.brand) : null;
  if (!formCfg) {
    btn.classList.add('hidden');
    btn.href = '#';
    return;
  }

  btn.href = formCfg.url;
  if (btnText) btnText.textContent = formCfg.label;
  btn.classList.remove('hidden');
}

function onModelChange() {
  const car = getSelectedCar();
  const quantitySelect = document.getElementById('revisionQuantitySelect');

  if (!car) {
    quantitySelect.innerHTML = '';
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = 'Selecione primeiro um modelo';
    placeholder.disabled = true;
    placeholder.selected = true;
    quantitySelect.appendChild(placeholder);
    quantitySelect.value = '';
    quantitySelect.disabled = true;
  } else {
    quantitySelect.disabled = false;
    updateRevisionQuantityOptions(car, true);
  }

  onSelectionChange();
}

function onSelectionChange() {
  const car = getSelectedCar();
  const labelEl = document.getElementById('selectedPackageLabel');
  const priceEl = document.getElementById('selectedPackagePrice');

  if (!car) {
    labelEl.textContent = 'Selecione uma marca e um modelo';
    if (priceEl) {
      priceEl.textContent = '';
      priceEl.innerHTML = '';
    }
    updateBrandFormButton(null);
    simulationCart = [];
    renderCart();
    return;
  }

  const quantity = getRevisionQuantity();
  if (!quantity || !car.packages[String(quantity)]) {
    labelEl.textContent = 'Selecione o tipo de pacote';
    if (priceEl) {
      priceEl.textContent = '';
      priceEl.innerHTML = '';
    }
    updateBrandFormButton(null);
    simulationCart = [];
    renderCart();
    return;
  }

  updateBrandFormButton(car);
  const price = car.packages[String(quantity)] || 0;
  const originalPrice = (car.originalPackages && car.originalPackages[String(quantity)]) || null;
  const hasDiscount = Boolean(originalPrice && originalPrice > price);
  const packageName = formatPackageDescription(quantity);

  labelEl.textContent = packageName;
  if (priceEl) {
    priceEl.textContent = formatCurrency(price);
    priceEl.innerHTML = hasDiscount
      ? `<span class="block text-[11px] font-medium text-slate-400 line-through leading-tight">${formatCurrency(originalPrice)}</span>
         <span class="text-lg font-black text-brand-800 leading-tight">${formatCurrency(price)}</span>`
      : `<span class="text-lg font-black text-brand-800">${formatCurrency(price)}</span>`;
  }

  simulationCart = [{
    id: `${car.id}_${quantity}`,
    brand: car.brand,
    modelName: car.name,
    year: car.year,
    packageName: packageName,
    quantity: quantity,
    price: price,
    originalPrice: hasDiscount ? originalPrice : null,
    referenceMonth: getSelectedMonth().label,
    image: getModelImage(car)
  }];

  renderCart();
}

function clearSelection() {
  document.getElementById('modelSelect').value = '';
  onModelChange();
}

function renderCart() {
  const listContainer = document.getElementById('cartList');
  const emptyState = document.getElementById('emptyState');
  const grandTotalDisplay = document.getElementById('grandTotalDisplay');
  const grandOriginalDisplay = document.getElementById('grandOriginalDisplay');

  listContainer.innerHTML = '';

  if (simulationCart.length === 0) {
    emptyState.classList.remove('hidden');
    if (grandOriginalDisplay) {
      grandOriginalDisplay.textContent = '';
      grandOriginalDisplay.classList.add('hidden');
    }
    grandTotalDisplay.textContent = formatCurrency(0);
    return;
  }

  emptyState.classList.add('hidden');
  let totalSum = 0;
  let totalOriginal = 0;

  simulationCart.forEach((item) => {
    totalSum += item.price;
    totalOriginal += item.originalPrice || item.price;
    const hasDiscount = Boolean(item.originalPrice && item.originalPrice > item.price);
    const card = document.createElement('div');
    card.className = 'rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden';
    card.innerHTML = `
      <div class="bg-white px-4 pt-4 pb-2">
        <img src="${item.image}" alt="${item.brand} ${item.modelName}" class="w-full h-40 object-contain"
          onerror="this.parentElement.remove()">
      </div>
      <div class="border-t border-slate-100 px-4 pt-3 pb-3">
        <div class="flex items-center justify-between gap-2">
          <p class="text-[10px] font-semibold text-slate-500 uppercase tracking-wide">${item.brand}</p>
          ${hasDiscount ? `<span class="text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-1.5 py-0.5 rounded">Economia de ${formatCurrency(item.originalPrice - item.price)}</span>` : ''}
        </div>
        <h4 class="text-sm font-bold text-slate-900 mt-0.5">${item.modelName}</h4>
        <p class="text-xs text-slate-400 mt-0.5">Ano-modelo ${item.year}</p>
        <div class="border-t border-slate-100 mt-3 pt-3 flex items-center justify-between gap-3">
          <span class="text-xs text-slate-500">${item.packageName}</span>
          <div class="text-right whitespace-nowrap">
            ${hasDiscount ? `<span class="block text-[11px] font-normal text-slate-400 line-through leading-tight">${formatCurrency(item.originalPrice)}</span>` : ''}
            <span class="text-sm font-bold text-slate-900">${formatCurrency(item.price)}</span>
          </div>
        </div>
        <button onclick="clearSelection()" class="mt-3 text-xs text-slate-500 underline underline-offset-2 hover:text-rose-600 transition">
          Limpar seleção
        </button>
      </div>
    `;
    listContainer.appendChild(card);
  });

  if (grandOriginalDisplay) {
    if (totalOriginal > totalSum) {
      grandOriginalDisplay.textContent = formatCurrency(totalOriginal);
      grandOriginalDisplay.classList.remove('hidden');
    } else {
      grandOriginalDisplay.textContent = '';
      grandOriginalDisplay.classList.add('hidden');
    }
  }
  grandTotalDisplay.textContent = formatCurrency(totalSum);
}
