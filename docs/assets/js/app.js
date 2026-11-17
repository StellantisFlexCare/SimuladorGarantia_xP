// ---------- Identidade visual / textos vindos do APP_CONFIG ----------
function applyBranding() {
  const cfg = APP_CONFIG;
  document.title = cfg.pageTitle;
  document.querySelectorAll('link[rel="icon"], link[rel="apple-touch-icon"]').forEach(l => { l.href = cfg.favicon; });

  const logo = document.getElementById('brandLogo');
  logo.src = cfg.logo.src;
  logo.alt = cfg.logo.alt;

  document.getElementById('appTitle').textContent = cfg.pageTitle;
  document.getElementById('introTitle').textContent = cfg.introTitle;
  document.getElementById('introSubtitle').textContent = cfg.introSubtitle;
  document.getElementById('modalSubtitle').textContent = `Pacote de manutenção ${cfg.productName}`;
  document.getElementById('benefitsTitle').textContent = cfg.benefitsTitle;
  document.getElementById('benefitsList').innerHTML = cfg.benefits.map(b => `
    <div class="flex items-center gap-1.5 bg-white/80 p-2 rounded-lg border border-brand-100/50">
      <i class="fa-solid ${b.icon} text-emerald-600"></i>
      <span>${b.text}</span>
    </div>`).join('');

  // Cores usadas pelo style.css
  const root = document.documentElement.style;
  root.setProperty('--brand-600', cfg.colors.brand600);
  root.setProperty('--brand-800', cfg.colors.brand800);
  root.setProperty('--brand-900', cfg.colors.brand900);

  document.getElementById('currentDate').textContent = new Intl.DateTimeFormat('pt-BR', {
    month: 'long', year: 'numeric'
  }).format(new Date());

  // Aviso de início de funcionamento
  const launchNotice = document.getElementById('launchNotice');
  if (!cfg.launchDate) {
    launchNotice.classList.add('hidden');
    return;
  }
  const launchDateLabel = new Intl.DateTimeFormat('pt-BR').format(cfg.launchDate);
  const started = new Date() >= cfg.launchDate;
  document.getElementById('launchNoticeText').textContent = started
    ? `O simulador está em funcionamento desde ${launchDateLabel}.`
    : `O simulador estará em funcionamento a partir do dia ${launchDateLabel}.`;
  if (started) {
    launchNotice.classList.replace('border-amber-200', 'border-emerald-200');
    launchNotice.classList.replace('bg-amber-50', 'bg-emerald-50');
    launchNotice.classList.replace('text-amber-900', 'text-emerald-900');
    launchNotice.querySelector('i').classList.replace('text-amber-600', 'text-emerald-600');
  }
}

document.addEventListener('DOMContentLoaded', applyBranding);

// ---------- Modal de cotação (lead) ----------
function requestQuoteModal() {
  if (simulationCart.length === 0) {
    showToast('Adicione pelo menos um Pacote para salvar o lead!', 'warn');
    return;
  }
  const totalSum = simulationCart.reduce((acc, curr) => acc + curr.price, 0);
  const installmentValue = calculateInstallmentValue(totalSum);
  document.getElementById('modalVehicleName').textContent =
    simulationCart.map(item => `${item.modelName} (${item.year})`).join(', ') || '-';
  document.getElementById('modalSimulationDate').textContent = new Date().toLocaleDateString('pt-BR');
  document.getElementById('modalPackage').textContent =
    simulationCart.map(item => item.packageName).join(', ') || '-';
  document.getElementById('modalTotalCost').textContent = formatCurrency(totalSum);
  document.getElementById('modalInstallment').textContent =
    `${INSTALLMENT_COUNT}x de ${formatCurrency(installmentValue)} sem juros`;
  populateDealershipOptions(simulationCart[0].brand);
  document.getElementById('quoteModal').classList.remove('hidden');
}

function closeQuoteModal() {
  document.getElementById('quoteModal').classList.add('hidden');
}

async function confirmQuote() {
  const name = document.getElementById('clientName').value.trim();
  const phone = document.getElementById('clientPhone').value.trim();
  const email = document.getElementById('clientEmail').value.trim();
  const cpf = document.getElementById('clientCpf').value.trim();
  const dealershipName = document.getElementById('dealershipName').value.trim();

  if (!name || !phone) {
    alert('Por favor, preencha seu Nome e Telefone para prosseguir.');
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email && !emailRegex.test(email)) {
    alert('Por favor, informe um e-mail válido ou deixe o campo em branco.');
    return;
  }

  const totalSum = simulationCart.reduce((acc, curr) => acc + curr.price, 0);
  const quote = {
    id: `quote_${Date.now()}`,
    createdAt: new Date().toISOString(),
    simulationDate: new Date().toLocaleDateString('pt-BR'),
    client: { name, phone, email, cpf },
    dealership: dealershipName,
    vehicle: simulationCart.map(item => `${item.modelName} (${item.year})`).join(', '),
    items: simulationCart.map(item => ({ ...item })),
    total: totalSum,
    installments: INSTALLMENT_COUNT,
    installmentValue: calculateInstallmentValue(totalSum)
  };

  const savedQuotes = JSON.parse(localStorage.getItem(APP_CONFIG.localStorageKey) || '[]');
  savedQuotes.push(quote);
  localStorage.setItem(APP_CONFIG.localStorageKey, JSON.stringify(savedQuotes));

  if (window.saveQuoteToSheets) {
    const result = await window.saveQuoteToSheets(quote);
    if (!result.ok) {
      console.error('Falha ao salvar na planilha:', result);
      alert(`Falha ao salvar na planilha: ${result.reason || 'erro desconhecido'}`);
      return;
    }
  }

  closeQuoteModal();
  showToast('Cotação salva com sucesso! Nossos especialistas entrarão em contato.', 'success');
}

// ---------- Envio por e-mail (mailto) ----------
function sendSimulationEmail() {
  if (simulationCart.length === 0) {
    showToast('Adicione ao menos um pacote antes de enviar!', 'warn');
    return;
  }

  const totalSum = simulationCart.reduce((acc, curr) => acc + curr.price, 0);
  const product = APP_CONFIG.productName;
  const subject = `Simulação de Revisões ${product}`;

  let body = `SIMULAÇÃO DE REVISÕES ${product.toUpperCase()}\n`;
  body += `Data: ${new Date().toLocaleDateString('pt-BR')}\n\n`;
  body += `Pacotes Simulados (${simulationCart.length}):\n`;
  simulationCart.forEach((item, i) => {
    body += `${i + 1}. ${item.brand} ${item.modelName} (${item.year})\n`;
    body += `   Pacote: ${item.packageName}\n`;
    body += `   Tabela: ${item.referenceMonth}\n`;
    body += `   Valor: ${formatCurrency(item.price)}\n\n`;
  });
  body += `------------------------------------\n`;
  body += `VALOR TOTAL SIMULADO: ${formatCurrency(totalSum)}\n`;
  body += `(Parcelamento em até ${INSTALLMENT_COUNT}x sem juros: ${formatCurrency(calculateInstallmentValue(totalSum))} por parcela)\n\n`;
  body += 'Gostaria de fechar essa contratação e agendar o pacote!';

  window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function openInfoModal() {
  alert(APP_CONFIG.infoText);
}

// ---------- Toast ----------
function showToast(msg, type = 'success') {
  const toast = document.getElementById('toast');
  document.getElementById('toastMessage').textContent = msg;
  const toastIcon = document.getElementById('toastIcon');
  if (type === 'warn') {
    toastIcon.className = 'fa-solid fa-triangle-exclamation text-amber-400';
  } else if (type === 'info') {
    toastIcon.className = 'fa-solid fa-info-circle text-blue-400';
  } else {
    toastIcon.className = 'fa-solid fa-circle-check text-emerald-400';
  }
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 3000);
}
