// O inglês do que só existe na página avulsa: o <head>, a réplica do cabeçalho da
// Homio e o rodapé. Usado pelo ingles.cjs.
//
// O texto das seções NÃO mora aqui: é o de scripts/site-novo/textos.cjs, o mesmo
// dicionário que vai no pacote do site da Homio. Aqui fica só o que o pacote não
// leva, porque no site quem escreve o cabeçalho, o rodapé e o <head> é o site.
//
// O menu repete o inglês que o site da Homio publica (i18n/comum.ts de lá):
// "Saiba Mais" é "How it works", e não "Learn more". Mudou lá, mude aqui.

module.exports = {
  // português (igual ao do index.html) → inglês
  textos: {
    // <head>: os mesmos do mapa do site, em site-novo/instalar.cjs
    'Homio Stay | Sistema de gestão para pousadas e aluguel por temporada':
      'Homio Stay | Management system for inns and vacation rentals',
    'PMS completo, channel manager, site próprio com reservas diretas e gestão financeira em uma plataforma só. Para pousadas, hotéis boutique e aluguel por temporada, a partir de R$ 147 por mês.':
      'Complete PMS, channel manager, your own website with direct bookings and financial management on a single platform. For inns, boutique hotels and vacation rentals, from R$ 147 per month.',
    'PMS completo, channel manager, site próprio com reservas diretas e gestão financeira em uma plataforma só.':
      'Complete PMS, channel manager, your own website with direct bookings and financial management on a single platform.',

    // A réplica do cabeçalho
    'Pular para o conteúdo': 'Skip to content',
    'Homio Stay, página inicial da Homio': 'Homio Stay, Homio home page',
    'Stay': 'Stay',
    'Menu do site da Homio': 'Homio site menu',
    'Produto': 'Product',
    'Gestão de Vendas': 'Sales Management',
    'Central de Conversas': 'Conversations Hub',
    'Inteligência Artificial': 'Artificial Intelligence',
    'Dados & Analytics': 'Data & Analytics',
    'Saiba Mais': 'How it works',
    'Preços': 'Pricing',
    'Parceiros': 'Partners',
    'Blog': 'Blog',
    'Entrar': 'Log in',
    'Agendar demonstração': 'Book a demo',
    'Abrir menu': 'Open menu',
    'Fechar menu': 'Close menu',

    // O botão de idioma: em cada página ele mostra o OUTRO idioma
    'EN': 'PT',
    'Trocar idioma: English': 'Change language: Português',

    // A réplica do rodapé: o inglês que o site da Homio publica em /en (lido em 29/12/2026)
    'Homio, página inicial': 'Homio, home page',
    'A plataforma completa de marketing e vendas': 'The complete marketing and sales platform',
    'Começar agora': 'Get started',
    'Plataforma': 'Platform',
    'Institucional': 'Company',
    'Programa de Parceiros': 'Partner program',
    'Blog Homio': 'Homio blog',
    'Case de Sucesso: Mivita': 'Customer story: Mivita',
    'Planos': 'Plans',
    'Planos e Preços': 'Plans and pricing',
    'Comparar Planos': 'Compare plans',
    'Aplicativos': 'Apps',
    'Para Android': 'For Android',
    'Para iOS (iPhone)': 'For iOS (iPhone)',
    'Acessar o sistema': 'Go to the platform',
    'Privacidade': 'Privacy',
    'Termos de Uso': 'Terms of Use',
    'Cookies': 'Cookies',
    'Reembolso': 'Refunds',
    'Instagram': 'Instagram',
    'LinkedIn': 'LinkedIn',
    'Facebook': 'Facebook',
    'LGPD Compliant': 'LGPD Compliant',
    'Secure Cloud': 'Secure Cloud',
    '© 2026 Homio Serviços e Sistemas Ltda.': '© 2026 Homio Serviços e Sistemas Ltda.',
    'CNPJ 54.936.237/0001-08': 'CNPJ 54.936.237/0001-08',
  },

  // <meta> cujo content é texto para gente
  metas: ['description', 'og:title', 'og:description'],
};
