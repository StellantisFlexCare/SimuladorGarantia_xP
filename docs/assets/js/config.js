// =====================================================================
// CONFIGURAÇÃO DO SIMULADOR
// Tudo o que é "identidade" (nome do produto, textos, cores, logo,
// planilha) fica aqui. A lógica (simulation.js / app.js) não precisa mudar.
// =====================================================================
window.APP_CONFIG = {
  // Identidade
  productName: 'FlexCare',
  pageTitle: 'Pacotes de Manutenção FlexCare - Simulador',
  logo: { src: 'assets/img/Stellantis-Emblem.png', alt: 'Stellantis' },
  favicon: 'assets/img/favicon.png',

  // Card de introdução
  introTitle: 'Economia Garantida e Preço Fixo',
  introSubtitle: 'Simule os pacotes de manutenção programada',

  // Texto do botão (i) do cabeçalho
  infoText: 'Pacotes de Manutenção FlexCare.\n\nOs Pacotes garantem as manutenções futuras com preços fixos sem reajustes. Utilizando peças genuínas e serviço especializado para preservação da garantia de fábrica.',

  // Bloco "Por que contratar?" (ícones Font Awesome)
  benefitsTitle: 'Por que contratar o FlexCare?',
  benefits: [
    { icon: 'fa-shield-halved', text: 'Preservação da garantia' },
    { icon: 'fa-gears', text: 'Peças e serviços Mopar' },
    { icon: 'fa-car', text: 'Contrato vinculado ao chassi' },
    { icon: 'fa-screwdriver-wrench', text: 'Atendimento em oficinas da marca no BR' }
  ],

  // Aviso de início de funcionamento (null para esconder). Mês começa em 0.
  launchDate: null, // ex.: new Date(2026, 11, 1)

  // Regras da simulação
  installments: 12,          // parcelas sem juros (total ÷ N)
  visibleMonths: 2,          // quantos meses de tabela aparecem (atual + anteriores)

  // Links dos formulários Microsoft Forms por marca (exibidos após preencher a simulação)
  formLinks: {
    'Peugeot': {
      url: 'https://forms.cloud.microsoft/e/xfa1XXh40N',
      label: 'PACOTES DE MANUTENÇÃO PEUGEOT – Preencher o formulário'
    },
    'Citroën': {
      url: 'https://forms.cloud.microsoft/e/2CnG6MJizv',
      label: 'PACOTES DE MANUTENÇÃO CITROËN FLEXCARE – Preencher o formulário'
    }
  },

  // Persistência
  googleSheetsUrl: '',       // URL do App da Web do Apps Script (termina em /exec)
  localStorageKey: 'simulador_quotes',

  // Cores (Tailwind "brand" + CSS)
  colors: {
    brand50: '#eef6ff',
    brand100: '#d9ebff',
    brand600: '#0052a3',
    brand800: '#003366',
    brand900: '#002244'
  }
};
