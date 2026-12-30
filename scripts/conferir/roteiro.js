// Homio Stay: roteiro de conferência (scripts/conferir/conferir.cjs)
//
// Injetado em cada página antes de qualquer script dela. Guarda os erros de
// JavaScript desde o começo e expõe window.__conferir: cada função é um item
// da conferência, roda em tempo real dentro da página e devolve
// { ok, detalhe } (e aviso: true quando a parte ainda não foi feita, o que não
// derruba a rodada). O conferir.cjs chama uma por uma e faz o que só o navegador
// de fora consegue: recarregar, mudar o tamanho da janela, ligar "reduzir
// movimento", desligar o JavaScript, abrir do disco.
//
// Não se roda sozinho:  node scripts/conferir/conferir.cjs
//
// É o roteiro da versão 2 da landing, "Um dia na hospedagem" (topo, problema, os
// cinco passos do dia, reservas diretas, proprietário, quadro de chaves, depoimento,
// para quem, planos, dúvidas e agendar), com a prévia do cabeçalho da Homio, que é o
// único menu. A ordem das chamadas importa: os dados são lidos antes de qualquer item
// mexer na conta. A maquete 3D tem uma prova só dela: scripts/tresd/provar.cjs.
(() => {
  'use strict';

  /* ══ DADOS_DO_AURA ═══════════════════════════════════════════════════════
     Tudo que a página afirma e que vem do site do Aura for Stay
     (auraforstay.com.br), num lugar só. MUDOU PREÇO, PRAZO OU DEPOIMENTO LÁ?
     Mude aqui e no index.html: a conferência acusa a diferença entre
     os dois. O que está entre aspas é procurado no texto da página como está
     escrito aqui (espaços e quebras de linha não contam). */
  const DADOS_DO_AURA = {
    // Um cartão por plano, em #planos: preço por mês, preço por ano, economia do
    // plano anual e o endereço do botão (o checkout do Aura, em outra aba)
    planos: [
      { nome: 'Start', mes: 'R$ 147', ano: 'R$ 1.570', economia: 'R$ 194', checkout: 'https://www.auraforstay.com.br/checkout?plano=start' },
      { nome: 'Core', mes: 'R$ 247', ano: 'R$ 2.670', economia: 'R$ 294', checkout: 'https://www.auraforstay.com.br/checkout?plano=core' },
      { nome: 'Max', mes: 'R$ 397', ano: 'R$ 4.370', economia: 'R$ 394', checkout: 'https://www.auraforstay.com.br/checkout?plano=max' },
    ],
    // O cartão em destaque e o que diz o selo dele
    maisEscolhido: { plano: 'Core', selo: 'Mais escolhido' },
    // Taxa única do onboarding assistido (opcional)
    onboarding: 'R$ 197',
    // Channel manager: módulo adicional por mês, só nos planos Core e Max
    channelManager: { preco: 'R$ 97', planos: ['Core', 'Max'] },
    // A conta da comissão como vem escrita no HTML (sem JavaScript é o que se lê):
    // diária de R$ 1.000, 15% para a OTA
    conta: { diaria: 'R$ 1.000', voce: 'R$ 850', ota: 'R$ 150', direta: 'R$ 1.000' },
    // A conta que a conferência faz ao mexer no controle (85%, 15% e 100% de R$ 2.000)
    contaDeProva: { valor: 2000, diaria: 'R$ 2.000', voce: 'R$ 1.700', ota: 'R$ 300', direta: 'R$ 2.000' },
    // Frases com número ou nome próprio, e as seções em que cada uma tem de estar
    frases: [
      ['15% de comissão', ['reservas']],
      ['(15%)', ['reservas']],
      ['48 horas', ['planos', 'duvidas']],
      ['menos de 2 horas', ['planos', 'duvidas']],
      ['mais 40 canais', ['problema', 'plataforma', 'duvidas']],
      ['Channex', ['plataforma', 'duvidas']],
      ['R$ 97 por mês', ['plataforma', 'duvidas']],
    ],
    // Os três depoimentos publicados no site do Aura, na ordem em que aparecem na página,
    // cada um na seção do que ele comprova. A fala é literal, palavra por palavra: eles
    // dizem "Aura", o nome que o produto tinha quando falaram
    depoimentos: [
      { secao: 'proprietario', nome: 'Eduardo Marianelli', cargo: 'Investidor', hospedagem: 'Cabana Horizon', cidade: 'Santa Teresa, ES',
        fala: 'Como investidor, eu precisava de visibilidade sem depender de relatório manual toda semana. A extranet da Aura me dá acesso em tempo real para ver ocupação, receita e repasses, de qualquer lugar, em qualquer hora.' },
      { secao: 'depoimento', nome: 'Fabrício Decuzzi', cargo: 'Proprietário', hospedagem: 'The Barn', cidade: 'Santa Teresa, ES',
        fala: 'Antes da Aura, eu dependia de planilha, WhatsApp e memória para gerir tudo. Hoje o sistema cuida da operação e eu cuido da experiência dos hóspedes, que é o que realmente importa para um negócio como o nosso.' },
      { secao: 'depoimento', nome: 'Julio Lira', cargo: 'Gerente', hospedagem: 'Cabin Folk', cidade: 'Pedra Azul, ES',
        fala: 'Gerenciar uma hospedagem envolve dezenas de detalhes simultâneos. A Aura centralizou tudo, reservas, financeiro, resumo de tarefas, em uma única tela. Minha operação ficou mais profissional e meu dia mais produtivo.' },
    ],
    // As oito perguntas de #duvidas, na ordem
    perguntas: [
      'Quanto tempo leva para estar funcionando?',
      'Preciso migrar dados do sistema atual?',
      'O channel manager é o mesmo sistema ou um serviço separado?',
      'Posso gerenciar mais de uma propriedade?',
      'Existe fidelidade ou contrato mínimo?',
      'O site próprio substitui meu site atual?',
      'Como funciona o suporte?',
      'E se eu já uso Airbnb e Booking, vale mudar?',
    ],
    // Para onde os botões do fim levam: a agenda da Homio e o WhatsApp da equipe do produto
    agenda: 'https://www.homio.com.br/agendar-demo',
    whatsapp: '5527997274747',
  };

  // As seções da página, na ordem (os id de main > section)
  const SECOES = ['topo', 'problema', 'plataforma', 'reservas', 'proprietario', 'resultados', 'depoimento', 'para-quem', 'planos', 'duvidas', 'agendar'];
  const FICHAS = 12; // ferramentas no quadro de chaves de #resultados
  const PASSOS = ['canais', 'mensagens', 'limpeza', 'tarifas', 'financeiro']; // os passos de "Um dia", na ordem

  /* O que não pode aparecer. No texto: tudo que está escrito no <body> e no
     <title>, também dentro dos desenhos. Nos atributos: classes, endereços, alt,
     aria-label. "Pedra Azul" é a cidade de um depoimento, e fica. */
  const PERMITIDO = [/Pedra Azul/g];
  const PROIBIDO_NO_TEXTO = [
    ['travessão', /[\u2014\u2013]/],
    ['"Sem cartão de crédito"', /sem\s+cart[ãa]o\s+de\s+cr[ée]dito/i],
    ['"18%"', /(?<!\d)18\s*%/],
    ['"Stones"', /\bstones?\b/i],
    ['"Stonera"', /stonera/i],
    ['"pedra"', /\bpedr(?:a|as|eira|eiras)\b/i],
    ['"chapa"', /\bchapas?\b/i],
    ['"bundle"', /bundle/i],
    ['"Lorem"', /lorem/i],
    // A equipe não tem prazo para responder (decisoes/dados-do-aura.md)
    ['prazo de 24 horas', /\b24\s*(?:horas|hours)\b/i],
  ];
  const PROIBIDO_NOS_ATRIBUTOS = [
    ['travessão', /[\u2014\u2013]/],
    ['"Stones" ou "Stonera"', /stone/i],
    ['"pedra"', /pedra|pedreira/i],
    ['"chapa"', /chapa/i],
    ['"bundle"', /bundle/i],
    ['"Lorem"', /lorem/i],
  ];

  /* ══ Ferramentas ═════════════════════════════════════════════════════════ */

  const erros = [];
  addEventListener('error', (e) => erros.push(String(e.message || e)));
  addEventListener('unhandledrejection', (e) => erros.push('promessa: ' + String(e.reason)));
  const erroOriginal = console.error;
  console.error = function (...a) {
    erros.push(a.map(String).join(' '));
    return erroOriginal.apply(this, a);
  };


  const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms));
  // Um quadro desenhado. Com o computador ocupado ou a aba escondida o quadro
  // demora ou não vem: não espera mais que um quarto de segundo
  const quadro = () => new Promise((ok) => {
    let feito = false;
    const fim = () => { if (!feito) { feito = true; ok(); } };
    requestAnimationFrame(fim);
    setTimeout(fim, 250);
  });
  const $ = (s, raiz = document) => raiz.querySelector(s);
  const $$ = (s, raiz = document) => [...raiz.querySelectorAll(s)];
  const css = (el, p) => getComputedStyle(el).getPropertyValue(p).trim();
  const num = (el, p) => parseFloat(css(el, p)) || 0;
  const opacidade = (el) => parseFloat(getComputedStyle(el).opacity);
  // A opacidade que se vê: a do elemento vezes a de cada pai
  const opacidadeReal = (el) => {
    let o = 1;
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) o *= opacidade(n);
    return o;
  };
  const fmt = (v, casas = 2) => Number(v).toFixed(casas).replace('.', ',');
  const simNao = (v) => (v ? 'sim' : 'NÃO');
  const r = (ok, detalhe, aviso) => ({ ok: !!ok, detalhe, aviso: !!aviso });
  const limpo = (s) => String(s).replace(/[\s\u00a0]+/g, ' ').trim();
  const colado = (s) => String(s).replace(/[\s\u00a0]+/g, '');
  // Topo na página pelo layout (sem as animações)
  const topo = (el) => { let y = 0; for (let n = el; n; n = n.offsetParent) y += n.offsetTop; return y; };
  // Até onde vai o cabeçalho da Homio, do alto da tela para baixo
  const alturaHeader = () => num(document.documentElement, '--cabecalho');
  const maxRolagem = () => document.documentElement.scrollHeight - innerHeight;
  const linhaDosOlhos = () => alturaHeader() + (innerHeight - alturaHeader()) * 0.3;
  const exibido = (el) => !!el && getComputedStyle(el).display !== 'none' && el.getClientRects().length > 0;
  const comMouse = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Nome curto para achar o elemento no HTML
  function nome(el) {
    if (!el) return '(nada)';
    let n = el.tagName.toLowerCase();
    if (el.id) n += '#' + el.id;
    else if (typeof el.className === 'string' && el.className.trim()) n += '.' + el.className.trim().split(/\s+/)[0];
    const texto = limpo(el.textContent || '').slice(0, 28);
    return texto ? `${n} "${texto}"` : n;
  }

  // O texto de um trecho da página, sem scripts e (a não ser que se peça) sem os
  // desenhos, que são enfeite e trazem valores de exemplo
  function textoDe(raiz, comDesenhos) {
    const partes = [];
    const andador = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
    for (let no = andador.nextNode(); no; no = andador.nextNode()) {
      const pai = no.parentElement;
      if (!pai || pai.closest('script, style, noscript')) continue;
      if (!comDesenhos && pai.closest('[aria-hidden="true"]')) continue;
      partes.push(no.nodeValue);
    }
    return partes.join(' ');
  }

  // O texto traz a expressão? Espaços não contam ("R$" e "147" vêm em caixas
  // separadas), e número não pode ser pedaço de outro: "R$ 147" não vale em "R$ 1.470"
  function contem(palheiro, agulha) {
    const a = colado(agulha);
    const antes = /^\d/.test(a) ? '(?<!\\d)(?<!\\d[.,])' : '';
    const depois = /\d$/.test(a) ? '(?!\\d|[.,]\\d)' : '';
    return new RegExp(antes + a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + depois).test(colado(palheiro));
  }

  // O menor elemento que traz a expressão, dentro de raiz (ou null)
  function elementoCom(raiz, agulha) {
    if (!raiz || !contem(textoDe(raiz), agulha)) return null;
    let el = raiz;
    for (;;) {
      const filho = [...el.children].find((f) => !f.matches('[aria-hidden="true"], script, style') && contem(textoDe(f), agulha));
      if (!filho) return el;
      el = filho;
    }
  }

  // Dá para ler? Está desenhado, ou é a resposta de uma dúvida fechada (que abre com um clique)
  const legivel = (el) => !!el && (el.getClientRects().length > 0 || !!el.closest('details:not([open])'));

  // Textos de leitura que estão apagados ou escondidos (fora os de leitor de tela,
  // os desenhos e as respostas das dúvidas fechadas)
  function textosApagados() {
    const vistos = new Set();
    const ruins = [];
    const andador = document.createTreeWalker($('main') || document.body, NodeFilter.SHOW_TEXT);
    for (let no = andador.nextNode(); no; no = andador.nextNode()) {
      const el = no.parentElement;
      if (!no.nodeValue.trim() || !el || vistos.has(el)) continue;
      vistos.add(el);
      if (el.closest('script, style, .visualmente-oculto, [aria-hidden="true"], details:not([open]) > :not(summary)')) continue;
      // Sem caixa nenhuma (display: none) é arrumação da largura, e não entrada por terminar
      if (!el.getClientRects().length) continue;
      if (getComputedStyle(el).visibility === 'hidden' || opacidadeReal(el) < 0.5) ruins.push(el);
    }
    return ruins;
  }

  // Rola como uma pessoa: em passos, para as molas e a cena receberem o movimento,
  // e espera quadros desenhados (só o relógio não basta com o computador ocupado)
  async function rolarAte(y, passos = 14, intervalo = 30) {
    y = Math.max(0, Math.min(y, maxRolagem()));
    const de = scrollY;
    for (let i = 1; i <= passos; i++) {
      scrollTo({ top: de + (y - de) * i / passos, behavior: 'instant' });
      await esperar(intervalo);
      await quadro();
    }
    await quadro();
  }

  // Lê um bloco de cima a baixo: tudo que aparece ao entrar na tela aparece,
  // mesmo quando o bloco é mais alto que a janela (as listas no celular)
  async function lerBloco(el) {
    const inicio = topo(el) - innerHeight * 0.7;
    const fim = topo(el) + el.offsetHeight - innerHeight * 0.55;
    await rolarAte(inicio);
    await esperar(500);
    if (fim > inicio) await rolarAte(fim, Math.max(14, Math.ceil((fim - inicio) / 120)), 40);
  }

  async function pronto() {
    const t0 = performance.now();
    while (!(window.homioPronto && document.documentElement.classList.contains('pronto')) && performance.now() - t0 < 8000) {
      await esperar(50);
    }
    await esperar(400);
  }

  // A entrada do topo acabou quando nenhuma animação com fim ainda anda nele (as
  // que não têm fim, como a respiração do mapa, não contam). Espera até 8 s
  async function fimDaEntrada() {
    const hero = $('.hero');
    const andando = () => hero.getAnimations({ subtree: true }).filter((a) => {
      const t = a.effect && a.effect.getComputedTiming();
      return t && t.iterations !== Infinity && (a.playState === 'running' || a.playState === 'pending');
    }).length;
    const t0 = performance.now();
    await esperar(700);
    while (andando() && performance.now() - t0 < 8000) await esperar(100);
    await quadro();
    return { ms: Math.round(performance.now() - t0), sobraram: andando() };
  }

  // Espera uma condição, olhando de 100 em 100 ms, até o prazo. Devolve se ela chegou
  async function ate(condicao, prazo) {
    const t0 = performance.now();
    while (!condicao() && performance.now() - t0 < prazo) await esperar(100);
    return !!condicao();
  }

  // Depois de ler um bloco: espera o que acontece, e não um tempo fixo. Cada
  // data-revelar dele recebeu a classe "visivel" e nenhuma entrada (animação ou
  // transição com fim) ainda anda lá dentro. Com o computador ocupado isso passa
  // de 2 s; desiste em 7 s, e o item diz o que ficou apagado
  async function assentarBloco(el) {
    const pendentes = () => [el, ...$$('[data-revelar]', el)].filter((n) => n.hasAttribute('data-revelar') && !n.classList.contains('visivel')).length;
    const andando = () => el.getAnimations({ subtree: true }).filter((a) => {
      const t = a.effect && a.effect.getComputedTiming();
      return t && t.iterations !== Infinity && (a.playState === 'running' || a.playState === 'pending');
    }).length;
    await esperar(300);
    await ate(() => !pendentes() && !andando(), 7000);
    await quadro();
    await esperar(120);
  }

  // Espera a rolagem até uma seção acabar: a página diz que parou de rolar sozinha
  // e a posição não muda por três olhadas seguidas (até 7 s). Um quadro demorado no
  // meio do caminho não conta como parada
  async function fimDaRolagem() {
    const t0 = performance.now();
    let paradas = 0;
    let ultimo = scrollY;
    await esperar(150);
    while (performance.now() - t0 < 7000 && paradas < 3) {
      await esperar(100);
      await quadro();
      const sozinha = !!(window.Homio && window.Homio.estado && window.Homio.estado.rolagemAutomatica);
      paradas = !sozinha && Math.abs(scrollY - ultimo) < 0.5 ? paradas + 1 : 0;
      ultimo = scrollY;
    }
  }

  // Espera uma leitura parar de mudar (a mola assentar): igual por meio segundo, até 6 s
  async function assentar(ler) {
    let ultimo = JSON.stringify(ler());
    let desde = performance.now();
    let iguais = 0;
    const t0 = desde;
    while (performance.now() - t0 < 9000) {
      const desenhou = await quadroDeVerdade();
      await esperar(60);
      const agora = JSON.stringify(ler());
      if (agora !== ultimo) { ultimo = agora; desde = performance.now(); iguais = 0; }
      else {
        // Só conta como parado o que ficou igual por quadros desenhados: com o
        // computador ocupado o relógio anda e a página não, e ela pareceria parada
        if (desenhou) iguais++;
        if (iguais >= 6 && performance.now() - desde >= 500) break;
      }
    }
    return ler();
  }

  // Um quadro desenhado de verdade (devolve false se nenhum veio em 1,5 s)
  const quadroDeVerdade = () => new Promise((ok) => {
    let feito = false;
    const fim = (veio) => { if (!feito) { feito = true; ok(veio); } };
    requestAnimationFrame(() => fim(true));
    setTimeout(() => fim(false), 1500);
  });

  // A última largura de janela que a página já tratou. Este ouvinte entra depois
  // dos da página, então roda depois deles no mesmo aviso de "resize"
  let larguraTratada = innerWidth;
  addEventListener('resize', () => { larguraTratada = innerWidth; });

  // O que está preso no alto da tela, por cima da leitura, além do cabeçalho da
  // Homio: uma barra (ocupa mais da metade da largura) ou um menu. O brilho do
  // fundo também é preso, mas fica atrás de tudo e não recebe o mouse
  const presosNoAlto = () => $$('body *').filter((el) => {
    if (el.closest('.cabecalho, .gaveta, .fundo-brilho, .cabecalho__pular')) return false;
    const c = getComputedStyle(el);
    if (c.position !== 'fixed' && c.position !== 'sticky') return false;
    const q = el.getBoundingClientRect();
    const barra = q.width > innerWidth * 0.5 || el.matches('nav') || !!el.querySelector('nav');
    return barra && q.width && q.height && c.visibility !== 'hidden' && opacidade(el) > 0 && q.top < alturaHeader() + 120 && q.bottom > 0;
  }).map((el) => el.className || el.tagName.toLowerCase());

  // Uma dúvida: quanto da resposta está aberto, em px (a altura dela menos a da pergunta)
  const respostaAVista = (pergunta) => Math.round(pergunta.offsetHeight - pergunta.querySelector('summary').offsetHeight);

  // Quantas colunas um bloco tem: quantas faixas, da esquerda para a direita, os filhos
  // dele ocupam sem pisar uma na outra. Contar só onde cada filho começa dava coluna a
  // mais na arte do tablet (celular/celular.css), em que um depoimento recua para um
  // lado e o seguinte para o outro, e os dois continuam um embaixo do outro.
  // Um filho que vai de ponta a ponta por cima dos outros é uma linha, e não uma
  // coluna: fica fora da conta quando sobram pelo menos dois. É o caso dos dois
  // cartões largos de reservas diretas, no celular, com os outros quatro em duas
  // colunas (a mesma conta está em scripts/sonda/sonda3.cjs)
  const colunas = (s) => {
    const el = $(s);
    if (!el) return 0;
    const todas = [...el.children].filter(exibido).map((f) => f.getBoundingClientRect()).filter((q) => q.width)
      .map((q) => [q.left, q.right]);
    const comeco = Math.min(...todas.map((f) => f[0]));
    const termino = Math.max(...todas.map((f) => f[1]));
    const semLinha = todas.filter(([esquerda, direita]) => !(esquerda <= comeco + 1 && direita >= termino - 1));
    const faixas = (semLinha.length >= 2 ? semLinha : todas).sort((a, b) => a[0] - b[0]);
    let quantas = 0;
    let fim = -Infinity;
    for (const [esquerda, direita] of faixas) {
      if (esquerda >= fim - 1) quantas++;
      fim = Math.max(fim, direita);
    }
    return quantas;
  };

  // Uma lista que desliza de lado (na arte do celular, em celular/celular.css, os
  // planos). Passa cartão por cartão, como o dedo faria, e diz o que viu:
  //   inteiros  quantos cartões cabem inteiros na tela ao chegar
  //   ponta     com a lista no começo, a ponta do cartão seguinte fica à vista
  //             (é ela que avisa que há mais)
  //   marcas    em quantas paradas a aba ou o ponto marcado era o do próprio cartão
  //             (quem marca é o interface/celular.js); null se a lista não tem nem um
  //             nem outro, o que na arte do celular é defeito
  //   cortados  quantos cartões, na parada deles, têm o conteúdo passando do pé da
  //             própria caixa. A fileira dos planos tem a altura do plano da vez
  //             (o interface/celular.js mede cada cartão e escreve a altura): se a
  //             medida sai menor que o cartão, ele corta o próprio pé
  //   sobra     o maior pé vazio, em px: quanto a caixa do cartão da vez passa do
  //             fim do conteúdo dele. Só é defeito na fileira que pede a altura da
  //             vez (quem cobra é o item dos planos)
  //   alturas   a altura do cartão da vez em cada parada, em px
  // No fim a lista volta para onde estava. Se ela não desliza nesta largura, não é
  // tocada, e a resposta vem com "desliza: false" e "ok: true"
  async function percorrerFileira(lista) {
    const cartoes = lista ? [...lista.children] : [];
    const desliza = !!lista && /auto|scroll/.test(getComputedStyle(lista).overflowX) && lista.scrollWidth > lista.clientWidth + 1;
    if (!desliza) return { desliza: false, total: cartoes.length, inteiros: cartoes.length, ponta: true, marcas: null, cortados: 0, sobra: 0, alturas: [], ok: true };
    const tela = document.documentElement.clientWidth;
    const de = lista.scrollLeft;
    const antes = lista.previousElementSibling;
    const depois = lista.nextElementSibling;
    const abas = antes && antes.classList.contains('abas') ? [...antes.children] : [];
    const pontos = depois && depois.classList.contains('pontos') ? [...depois.children] : [];
    const marcado = () => (abas.length ? abas.findIndex((b) => b.getAttribute('aria-current') === 'true') : pontos.findIndex((p) => p.classList.contains('ativo')));
    const parada = (i) => cartoes[i].getBoundingClientRect().left - cartoes[0].getBoundingClientRect().left;
    lista.scrollIntoView({ block: 'center', behavior: 'instant' });
    lista.scrollTo({ left: 0, behavior: 'instant' });
    await esperar(500);
    const segundo = cartoes[1] ? cartoes[1].getBoundingClientRect() : null;
    const ponta = !!segundo && segundo.left < tela - 24 && segundo.right > tela;
    // Onde acaba o conteúdo do cartão: o pé do último filho que ocupa lugar, mais o respiro e a borda de baixo
    const px = (valor) => parseFloat(valor) || 0;
    const fimDoConteudo = (cartao) => {
      const ultimo = [...cartao.children].reverse().find((f) => !/absolute|fixed/.test(getComputedStyle(f).position));
      if (!ultimo) return cartao.getBoundingClientRect().bottom;
      const cs = getComputedStyle(cartao);
      return ultimo.getBoundingClientRect().bottom + px(getComputedStyle(ultimo).marginBottom) + px(cs.paddingBottom) + px(cs.borderBottomWidth);
    };
    let inteiros = 0;
    let marcas = abas.length || pontos.length ? 0 : null;
    let cortados = 0;
    let sobra = 0;
    const alturas = [];
    for (let i = 0; i < cartoes.length; i++) {
      lista.scrollTo({ left: parada(i), behavior: 'instant' });
      await esperar(450);
      const q = cartoes[i].getBoundingClientRect();
      if (q.left >= -1 && q.right <= tela + 1) inteiros++;
      if (marcas !== null && marcado() === i) marcas++;
      const fim = fimDoConteudo(cartoes[i]);
      if (fim > q.bottom + 2) cortados++;
      sobra = Math.max(sobra, Math.round(q.bottom - fim));
      alturas.push(Math.round(q.height));
    }
    lista.scrollTo({ left: de, behavior: 'instant' });
    await esperar(450);
    return { desliza: true, total: cartoes.length, inteiros, ponta, marcas, cortados, sobra, alturas, ok: ponta && inteiros === cartoes.length && marcas === cartoes.length && cortados === 0 };
  }
  // O que a fileira diz, para o relatório (nada, se a lista não desliza)
  const ditoDaFileira = (f, oQue) => (!f.desliza ? '' : `; ${oQue} deslizam de lado: ${f.inteiros} de ${f.total} cabem inteiros na tela ao chegar, a ponta do segundo à vista: ${simNao(f.ponta)}, ` +
    (f.marcas === null ? 'SEM aba nem ponto para dizer onde se está' : `a aba ou o ponto acompanha em ${f.marcas} de ${f.total}`) +
    (f.cortados ? `, ${f.cortados} COM O PÉ CORTADO (o conteúdo passa da caixa do cartão)` : ', nenhum com o pé cortado'));

  // Quantas chaves o quadro das ferramentas tem na primeira fileira
  const chavesPorLinha = () => {
    const chaves = $$('.chave__botao').filter(exibido).map((b) => Math.round(b.getBoundingClientRect().top));
    return chaves.filter((y) => Math.abs(y - chaves[0]) <= 2).length;
  };

  // O cartão de um plano, pelo nome dele
  const cartaoDoPlano = (nomeDoPlano) => $$('#planos .plano').find((c) => $$('h3, .plano__nome', c).some((h) => limpo(h.textContent) === nomeDoPlano));

  // A conta de #reservas, como está escrita agora
  const lerConta = () => {
    const v = (s) => { const el = $(s); return el ? limpo(el.textContent) : '(sem ' + s + ')'; };
    return { diaria: v('.conta__diaria'), voce: v('.conta__voce'), ota: v('.conta__ota'), direta: v('.conta__direta') };
  };
  const contaIgual = (lida, certa) => ['diaria', 'voce', 'ota', 'direta'].every((k) => colado(lida[k]) === colado(certa[k]));
  const contaEscrita = (c) => `diária ${c.diaria}: ${c.voce} para você e ${c.ota} para a OTA; pelo site próprio, ${c.direta}`;

  /* ══ Os itens ════════════════════════════════════════════════════════════ */

  window.__conferir = {
    pronto,

    semErros() {
      return r(!erros.length, erros.length ? erros.slice(0, 3).join(' | ') : 'nenhum');
    },

    async carregou() {
      await pronto();
      const classes = document.documentElement.className;
      const cabecalho = $('.cabecalho');
      const barraSolta = !!cabecalho && cabecalho.classList.contains('rolou'); // no alto, ele é só uma faixa transparente
      const ok = /\bjs\b/.test(classes) && /\bpronto\b/.test(classes) && scrollY === 0 && !erros.length && !barraSolta;
      return r(ok, `classes "${classes}"; rolagem ${scrollY}; cabeçalho no alto: ${barraSolta ? 'JÁ VIROU BARRA' : 'transparente'}; erros: ${erros.length}${erros.length ? ' (' + erros[0] + ')' : ''}`);
    },

    async irPara(y) {
      await pronto();
      await rolarAte(y);
      await esperar(700);
      return r(true, `rolagem ${Math.round(scrollY)}`);
    },

    async recarregou() {
      await pronto();
      return r(scrollY === 0, `rolagem ${scrollY} depois de recarregar`);
    },

    /* ── Estrutura: as seções na ordem, um h1, títulos ligados, nenhum id repetido e
       os cinco pares de problema e solução completos ── */
    estrutura() {
      const falhas = [];
      const ordem = $$('main > section').map((s) => s.id || '(sem id)');
      if (ordem.join(', ') !== SECOES.join(', ')) falhas.push(`seções fora do combinado: ${ordem.join(', ')} (esperado ${SECOES.join(', ')})`);
      const h1 = $$('h1');
      if (h1.length !== 1) falhas.push(`${h1.length} títulos h1 (o certo é um)`);
      const semTitulo = $$('main > section').filter((s) => {
        const id = s.getAttribute('aria-labelledby');
        const titulo = id && document.getElementById(id);
        return !titulo || !s.contains(titulo) || !/^H[12]$/.test(titulo.tagName) || !limpo(titulo.textContent);
      }).map((s) => '#' + s.id);
      if (semTitulo.length) falhas.push(`seção sem título ligado por aria-labelledby: ${semTitulo.join(', ')}`);
      const ids = {};
      $$('[id]').forEach((el) => { ids[el.id] = (ids[el.id] || 0) + 1; });
      const repetidos = Object.keys(ids).filter((id) => ids[id] > 1);
      if (repetidos.length) falhas.push(`id repetido: ${repetidos.map((id) => `#${id} (${ids[id]} vezes)`).join(', ')}`);
      // O problema e a solução: cinco pares, e nenhum problema sem a solução dele
      // (a situação, o nome da ferramenta e a frase, os três escritos no HTML)
      const pares = $$('#problema .pares .par');
      const PARTES = [['.par__dor', 'a situação'], ['.par__saida .tarja', 'o nome da ferramenta'], ['.par__saida .par__texto', 'a frase da solução']];
      const incompletos = pares.map((p, i) => {
        const faltam = PARTES.filter(([s]) => { const el = p.querySelector(s); return !el || !limpo(el.textContent); }).map(([, oQue]) => oQue);
        return faltam.length ? `o ${i + 1} está sem ${faltam.join(' e sem ')}` : '';
      }).filter(Boolean);
      if (pares.length !== 5) falhas.push(`${pares.length} pares de problema e solução em #problema (o certo são 5)`);
      if (incompletos.length) falhas.push(`par de problema e solução incompleto: ${incompletos.join('; ')}`);
      return r(!falhas.length, falhas.length ? falhas.join('; ')
        : `${ordem.length} seções na ordem (${ordem.join(', ')}); um h1 ("${limpo(h1[0].textContent)}"); cada seção com o título ligado; ${Object.keys(ids).length} ids, nenhum repetido; ${pares.length} pares de problema e solução, todos completos`);
    },

    /* ── Dados reais: os planos, cartão por cartão ── */
    dadosPlanos() {
      const D = DADOS_DO_AURA;
      const faltas = [];
      const lidos = [];
      for (const p of D.planos) {
        const cartao = cartaoDoPlano(p.nome);
        if (!cartao) { faltas.push(`não achei o cartão do plano ${p.nome}`); continue; }
        const t = textoDe(cartao);
        const fora = [];
        if (!contem(t, p.mes)) fora.push(`${p.mes} por mês`);
        if (!contem(t, p.ano)) fora.push(`${p.ano} por ano`);
        if (!contem(t, 'economia de ' + p.economia)) fora.push(`economia de ${p.economia}`);
        const comCanal = contem(t, D.channelManager.preco);
        const deviaTer = D.channelManager.planos.includes(p.nome);
        if (comCanal !== deviaTer) fora.push(deviaTer ? `o channel manager por ${D.channelManager.preco}` : `(tem o channel manager de ${D.channelManager.preco}, que não é deste plano)`);
        if (!legivel(cartao)) fora.push('(o cartão não está desenhado)');
        if (fora.length) faltas.push(`no plano ${p.nome} falta ${fora.join(', ')}`);
        else lidos.push(`${p.nome} ${p.mes} por mês (${p.ano} por ano, economia de ${p.economia}${deviaTer ? `, channel manager + ${D.channelManager.preco}` : ''})`);
      }
      const destaque = $$('#planos .plano').length === 3 ? $$('#planos .plano')[1] : null;
      const selo = destaque && $$('*', destaque).find((el) => !el.children.length && limpo(el.textContent) === D.maisEscolhido.selo);
      const doMeio = destaque && cartaoDoPlano(D.maisEscolhido.plano) === destaque;
      if (!doMeio || !selo) faltas.push(`o selo "${D.maisEscolhido.selo}" não está no cartão do meio, o ${D.maisEscolhido.plano}`);
      const caixa = $('#planos .onboarding') || $('#planos');
      const onboarding = caixa && /onboarding/i.test(textoDe(caixa)) && contem(textoDe(caixa), D.onboarding);
      if (!onboarding) faltas.push(`falta o onboarding por ${D.onboarding}`);
      return r(!faltas.length, faltas.length ? 'FALTA: ' + faltas.join('; ')
        : `${lidos.join('; ')}; selo "${D.maisEscolhido.selo}" no ${D.maisEscolhido.plano}; onboarding ${D.onboarding}`);
    },

    /* ── Dados reais: a conta da comissão como vem escrita e as frases com número ── */
    dadosFrases() {
      const D = DADOS_DO_AURA;
      const faltas = [];
      const achadas = [];
      for (const [frase, secoes] of D.frases) {
        const sem = secoes.filter((id) => {
          const el = elementoCom(document.getElementById(id), frase);
          return !el || !legivel(el);
        });
        if (sem.length) faltas.push(`"${frase}" em #${sem.join(' e #')}`);
        else achadas.push(`"${frase}" (#${secoes.join(', #')})`);
      }
      const conta = lerConta();
      const contaOk = contaIgual(conta, D.conta);
      if (!contaOk) faltas.push(`a conta padrão (esperado ${contaEscrita(D.conta)}; na página, ${contaEscrita(conta)})`);
      return r(!faltas.length, faltas.length ? 'FALTA: ' + faltas.join('; ')
        : `conta padrão: ${contaEscrita(conta)}; ${achadas.join('; ')}`);
    },

    /* ── Dados reais: quem fala em cada depoimento (nome, cargo, hospedagem e cidade) e
       em qual seção: o do investidor fica com a extranet ── */
    dadosDepoimentos() {
      const caixas = $$('main .depoimento');
      const faltas = [];
      const lidos = [];
      DADOS_DO_AURA.depoimentos.forEach((d, i) => {
        const caixa = caixas.find((c) => contem(textoDe(c), d.nome));
        if (!caixa) { faltas.push(`não achei o depoimento de ${d.nome}`); return; }
        const t = textoDe(caixa);
        const fora = [d.cargo, d.hospedagem, d.cidade].filter((x) => !contem(t, x));
        const secao = caixa.closest('section').id;
        if (fora.length) faltas.push(`com ${d.nome} falta ${fora.join(', ')}`);
        else if (secao !== d.secao) faltas.push(`${d.nome} está em #${secao}, e não em #${d.secao}`);
        else if (caixas.indexOf(caixa) !== i) faltas.push(`${d.nome} está na posição ${caixas.indexOf(caixa) + 1}, e não na ${i + 1}`);
        else lidos.push(`${d.nome}, ${d.cargo}, ${d.hospedagem}, em ${d.cidade} (#${secao})`);
      });
      if (caixas.length !== DADOS_DO_AURA.depoimentos.length) faltas.push(`${caixas.length} depoimentos na página (o certo são ${DADOS_DO_AURA.depoimentos.length})`);
      return r(!faltas.length, faltas.length ? 'FALTA: ' + faltas.join('; ') : lidos.join('; '));
    },

    /* ── Depoimentos literais: a fala de cada pessoa igual, palavra por palavra, à guardada
       aqui. É lida dentro do depoimento de quem assina: fala trocada de dono também acusa ── */
    depoimentosLiterais() {
      const caixas = $$('main .depoimento');
      const falas = [];
      const diferentes = [];
      DADOS_DO_AURA.depoimentos.forEach((d) => {
        const caixa = caixas.find((c) => contem(textoDe($('.depoimento__quem', c) || c), d.nome));
        const fala = caixa && $('blockquote', caixa) ? limpo($('blockquote', caixa).textContent) : '';
        if (fala) falas.push(fala);
        if (fala === limpo(d.fala)) return;
        let p = 0;
        while (p < fala.length && fala[p] === d.fala[p]) p++;
        diferentes.push(`a de ${d.nome} ${fala ? `muda a partir de "${fala.slice(Math.max(0, p - 12), p + 28)}" (o certo: "${d.fala.slice(Math.max(0, p - 12), p + 28)}")` : 'não está na página'}`);
      });
      const todas = $$('main blockquote').length;
      if (todas !== DADOS_DO_AURA.depoimentos.length) diferentes.push(`${todas} falas na página`);
      return r(!diferentes.length, diferentes.length ? 'DIFERENTE: ' + diferentes.join('; ')
        : `as ${falas.length} falas saem palavra por palavra (${falas.map((f) => f.split(' ').length + ' palavras').join(', ')})`);
    },

    /* ── Dados reais: as oito perguntas, na ordem ── */
    dadosPerguntas() {
      const lidas = $$('#duvidas summary').map((s) => limpo(s.textContent));
      const certas = DADOS_DO_AURA.perguntas;
      const faltas = certas.filter((p) => !lidas.includes(p)).map((p) => `falta "${p}"`);
      lidas.filter((p) => !certas.includes(p)).forEach((p) => faltas.push(`sobra "${p}"`));
      if (!faltas.length && lidas.join('|') !== certas.join('|')) faltas.push('as perguntas estão fora da ordem');
      const semResposta = $$('#duvidas .pergunta').filter((p) => limpo(textoDe(p)).length - limpo(p.querySelector('summary').textContent).length < 20).length;
      if (semResposta) faltas.push(`${semResposta} pergunta(s) sem resposta`);
      return r(!faltas.length, faltas.length ? faltas.join('; ') : `as ${lidas.length} perguntas do site do Aura, na ordem, cada uma com resposta`);
    },

    /* ── O que não pode aparecer ── */
    proibido() {
      const achados = [];
      const semOPermitido = (t) => PERMITIDO.reduce((s, re) => s.replace(re, ''), t);
      const trecho = (t, i) => `"${limpo(t.slice(Math.max(0, i - 20), i + 26))}"`;
      const andador = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
      let textos = 0;
      for (let no = andador.nextNode(); no; no = andador.nextNode()) {
        const pai = no.parentElement;
        if (!pai || pai.closest('script, style, noscript') || !no.nodeValue.trim()) continue;
        textos++;
        const t = semOPermitido(no.nodeValue);
        for (const [oQue, re] of PROIBIDO_NO_TEXTO) {
          const m = re.exec(t);
          if (m) achados.push(`${oQue} no texto de ${nome(pai).split(' ')[0]}: ${trecho(t, m.index)}`);
        }
      }
      let atributos = 0;
      for (const el of $$('*')) {
        for (const a of el.attributes) {
          atributos++;
          // O desenho de um traço (d="M5 12...") não é texto
          if (a.name === 'd' || a.name === 'points') continue;
          const t = semOPermitido(a.name + '=' + a.value);
          for (const [oQue, re] of PROIBIDO_NOS_ATRIBUTOS) {
            const m = re.exec(t);
            if (m) achados.push(`${oQue} no atributo ${a.name} de ${nome(el).split(' ')[0]}: ${trecho(t, m.index)}`);
          }
        }
      }
      const unicos = [...new Set(achados)];
      return r(!unicos.length, unicos.length ? `${unicos.length} achado(s): ${unicos.slice(0, 8).join('; ')}${unicos.length > 8 ? '; ...' : ''}`
        : `${textos} trechos de texto e ${atributos} atributos lidos: nenhum travessão, "Sem cartão de crédito", "18%", "Stones", "Stonera", "pedra" (fora a cidade de Pedra Azul), "chapa", "bundle" ou "Lorem"`);
    },

    /* ── Links: checkout dos planos, agenda, WhatsApp e âncoras ── */
    links() {
      const D = DADOS_DO_AURA;
      const falhas = [];
      for (const p of D.planos) {
        const cartao = cartaoDoPlano(p.nome);
        const botao = cartao && $$('a[href]', cartao).find((a) => /checkout/.test(a.getAttribute('href')));
        if (!botao) { falhas.push(`o plano ${p.nome} não tem botão para o checkout`); continue; }
        const href = botao.getAttribute('href');
        if (href !== p.checkout) falhas.push(`o botão do ${p.nome} vai para ${href} (o certo é ${p.checkout})`);
        if (botao.getAttribute('target') !== '_blank') falhas.push(`o botão do ${p.nome} não abre em outra aba`);
        if (!/\bnoopener\b/.test(botao.getAttribute('rel') || '')) falhas.push(`o botão do ${p.nome} está sem rel="noopener"`);
      }
      const agenda = $$('#agendar a[href]').filter((a) => a.getAttribute('href') === D.agenda);
      if (agenda.length !== 1) falhas.push(`${agenda.length} botões em #agendar levando a ${D.agenda} (o certo é um)`);
      const whats = $$('a[href*="wa.me"], a[href*="whatsapp"]');
      const whatsCertos = whats.filter((a) => a.getAttribute('href').startsWith(`https://wa.me/${D.whatsapp}`));
      if (!whats.length) falhas.push('não há link para o WhatsApp');
      else if (whatsCertos.length !== whats.length) falhas.push(`WhatsApp com outro número: ${whats.filter((a) => !whatsCertos.includes(a)).map((a) => a.getAttribute('href').slice(0, 40)).join(', ')}`);
      const ancoras = $$('a[href^="#"]');
      const semDestino = ancoras.filter((a) => { const id = decodeURIComponent(a.getAttribute('href').slice(1)); return !id || !document.getElementById(id); });
      if (semDestino.length) falhas.push(`âncora sem destino: ${semDestino.map((a) => `${a.getAttribute('href')} em ${nome(a)}`).join(', ')}`);
      const deFora = $$('a[target="_blank"]').filter((a) => !/\bnoopener\b/.test(a.getAttribute('rel') || ''));
      if (deFora.length) falhas.push(`link que abre outra aba sem rel="noopener": ${deFora.map(nome).join(', ')}`);
      const destinos = [...new Set(ancoras.map((a) => a.getAttribute('href')))];
      return r(!falhas.length, falhas.length ? falhas.join('; ')
        : `os três planos abrem o checkout (start, core e max) em outra aba, com noopener; "Agendar demonstração" vai a ${D.agenda}; WhatsApp no ${D.whatsapp}; ${ancoras.length} âncoras, todas com destino (${destinos.join(', ')})`);
    },

    /* ── Botão de idioma: troca o idioma DESTA página, não leva ao site da Homio ── */
    idioma() {
      const CERTO = 'en/index.html';
      const botoes = $$('a[hreflang]');
      const falhas = [];
      if (botoes.length !== 2) falhas.push(`${botoes.length} botões de idioma (o certo é dois: o da barra e o do menu do celular)`);
      for (const a of botoes) {
        const href = a.getAttribute('href');
        const qual = a.closest('#cabecalho-gaveta') ? 'do menu do celular' : 'da barra';
        if (href !== CERTO) falhas.push(`o botão de idioma ${qual} leva a ${href} (o certo é ${CERTO}, a página em inglês daqui)`);
        if (a.getAttribute('hreflang') !== 'en') falhas.push(`o botão de idioma ${qual} está com hreflang="${a.getAttribute('hreflang')}" (o certo é "en")`);
        if (a.hasAttribute('target')) falhas.push(`o botão de idioma ${qual} abre outra aba`);
      }
      return r(!falhas.length, falhas.length ? falhas.join('; ')
        : `os dois botões (barra e menu do celular) levam a ${CERTO}, a página em inglês daqui, na mesma aba`);
    },

    /* ── Topo: o texto entra em sequência, e a pousada fica embaixo dele. Ela é uma imagem
       até o 3D chegar: uma das duas tem de estar à vista (e nunca nenhuma) ── */
    async topo() {
      await pronto();
      const entrada = await fimDaEntrada();
      const blocos = $$('.hero .titulo__linha, .hero__sub, .hero__acoes');
      const apagados = blocos.filter((el) => opacidadeReal(el) < 0.99).length;
      const linhas = $$('.titulo__linha').map((l) => Math.round(l.getBoundingClientRect().height / parseFloat(getComputedStyle(l).lineHeight)));
      const palco = $('.palco--topo');
      const foto = palco && $('.palco__foto img', palco);
      if (!foto) return r(false, 'não achei a imagem da pousada (.palco--topo .palco__foto img)');
      await ate(() => foto.complete, 4000);
      const temFoto = foto.complete && foto.naturalWidth > 0;
      const mostra = () => {
        const tela = $('.palco__tela', palco);
        if (tela && opacidadeReal(tela) >= 0.99) return 'o 3D';
        return temFoto && opacidadeReal(foto) >= 0.99 ? 'a imagem' : '';
      };
      await ate(() => mostra(), 4000);
      const oQue = mostra();
      // A maquete vem embaixo do texto, vai de um lado ao outro e não sai do topo
      const caixa = palco.getBoundingClientRect();
      const hero = $('.hero').getBoundingClientRect();
      const naTela = Math.min(caixa.bottom, hero.bottom, innerHeight) - Math.max(caixa.top, $('.hero__acoes').getBoundingClientRect().bottom);
      const largo = caixa.width >= innerWidth * 0.95;
      const ok = blocos.length >= 4 && !apagados && !entrada.sobraram && temFoto && !!oQue && largo && naTela >= innerHeight * 0.2;
      return r(ok, `${blocos.length - apagados} de ${blocos.length} blocos do texto opacos; título em ${linhas.join(' + ')} linha(s); a entrada acabou em ${fmt(entrada.ms / 1000, 1)} s${entrada.sobraram ? ` (${entrada.sobraram} animações AINDA ANDANDO)` : ''}; ` +
        `a imagem da pousada carregou: ${simNao(temFoto)}; à vista: ${oQue || 'NADA'}; de ponta a ponta: ${simNao(largo)}; na primeira tela, embaixo dos botões, aparecem ${Math.round(naTela)} px dela (mínimo ${Math.round(innerHeight * 0.2)})`);
    },

    /* ── Primeira tela: título e botões cabem sem rolar ── */
    async primeiraTela() {
      await pronto();
      await fimDaEntrada();
      scrollTo({ top: 0, behavior: 'instant' });
      await quadro();
      const cabecalho = $('.cabecalho');
      const teto = cabecalho ? Math.min(cabecalho.getBoundingClientRect().bottom, alturaHeader() || Infinity) : 0;
      const titulo = $('h1').getBoundingClientRect();
      const botoes = $$('.hero__acoes .btn').filter(exibido);
      const fimBotoes = Math.max(...botoes.map((b) => b.getBoundingClientRect().bottom));
      const lados = [$('h1'), ...botoes].every((el) => { const q = el.getBoundingClientRect(); return q.left >= 0 && q.right <= document.documentElement.clientWidth + 1; });
      const ok = botoes.length === 2 && titulo.top >= teto - 1 && titulo.bottom <= innerHeight && fimBotoes <= innerHeight && lados;
      return r(ok, `janela de ${innerWidth} × ${innerHeight} px: título de ${Math.round(titulo.top)} a ${Math.round(titulo.bottom)} px (o cabeçalho acaba em ${Math.round(teto)}); os ${botoes.length} botões acabam em ${Math.round(fimBotoes)} px; tudo dentro da primeira tela: ${simNao(ok)}`);
    },

    /* ── O calendário do primeiro passo: letra nítida (nada movido nem ampliado em volta
       dela), a reserva apontada acende com o canal dela, e um canal acende por vez ── */
    async mapa() {
      await pronto();
      const mapa = $('.mapa');
      if (!mapa) return r(false, 'não achei o calendário (.mapa)');
      await lerBloco(mapa.closest('.frente'));
      mapa.scrollIntoView({ block: 'center', behavior: 'instant' });
      await assentarBloco(mapa.closest('.frente'));
      const letras = $$('*', mapa).filter((el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.trim()) && el.getClientRects().length);
      const apagadas = letras.filter((el) => opacidadeReal(el) < 0.4).length;
      const movidos = new Set();
      letras.forEach((letra) => {
        for (let el = letra; el && el !== mapa.parentElement; el = el.parentElement) {
          const s = getComputedStyle(el);
          if (['transform', 'translate', 'rotate', 'scale', 'perspective', 'filter'].some((p) => s[p] !== 'none' && !/^1( 1)*$/.test(s[p]))) movidos.add(nome(el));
        }
      });
      const menor = Math.min(...letras.map((el) => parseFloat(getComputedStyle(el).fontSize)));
      const alterna = await ate(() => /mapa--vez-/.test(mapa.className), 6000);
      const grade = $('.mapa__grade');
      const errados = [];
      const reservas = $$('.mapa__reserva');
      for (const reserva of reservas) {
        reserva.dispatchEvent(new PointerEvent('pointerover', { bubbles: true, pointerType: 'mouse' }));
        const canal = /--(direto|ota1|ota2)/.exec(reserva.className)[1];
        const certo = !/mapa--vez/.test(mapa.className) && $$('.mapa__reserva--acesa').length === 1 && reserva.classList.contains('mapa__reserva--acesa')
          && $$('.mapa__canal--aceso').length === 1 && $(`.mapa__canal--${canal}`).classList.contains('mapa__canal--aceso');
        if (!certo) errados.push(limpo(reserva.textContent) || 'sem nome');
      }
      grade.dispatchEvent(new PointerEvent('pointerleave', { pointerType: 'mouse' }));
      const largou = !$('.mapa__reserva--acesa') && !$('.mapa__canal--aceso');
      return r(!apagadas && !movidos.size && menor >= 12 && alterna && reservas.length > 0 && !errados.length && largou,
        `${letras.length} textos, ${apagadas} apagados, o menor com ${fmt(menor, 1)} px (mínimo 12); movidos ou ampliados: ${[...movidos].join(', ') || 'nenhum'}; sozinho, acende um canal por vez: ${simNao(alterna)}; ` +
        `${reservas.length - errados.length} de ${reservas.length} reservas acendem só elas e o canal delas${errados.length ? ` (erradas: ${errados.join(', ')})` : ''}; com o mouse fora, tudo apaga: ${simNao(largou)}`);
    },

    // Rolando, o cabeçalho da Homio vira uma barra escura solta, que acaba em 84 px
    // (--cabecalho), e o botão de voltar ao topo aparece com o anel de leitura
    async cabecalho() {
      await pronto();
      // Uma tela abaixo do alto: já sobre o problema
      await rolarAte(innerHeight);
      await esperar(900);
      const c = $('.cabecalho').getBoundingClientRect();
      const barra = $('.cabecalho').classList.contains('rolou') && Math.abs(c.bottom - alturaHeader()) <= 1;
      const botao = $('.topo');
      const lido = num(botao, '--lido');
      const anel = botao.classList.contains('mostrar') && lido > 0;
      return r(barra && anel, `cabeçalho solto, acabando em ${fmt(c.bottom, 1)} px (esperado ${alturaHeader()}): ${simNao(barra)}; botão de voltar ao topo à vista, com o anel em ${fmt(lido * 100, 0)}% lido: ${simNao(anel)}`);
    },

    /* ── "Um dia na hospedagem": os cinco passos aparecem, cada um com o desenho dele; ao
       ler cada um, a seção marca a hora certa (data-hora), a imagem é a daquele passo e a
       maquete continua presa na tela, sem cobrir o texto ── */
    async plataforma() {
      await pronto();
      const dia = $('.dia');
      const frentes = $$('.dia__passos > .frente');
      const quadroFixo = $('.dia__quadro');
      if (!dia || !quadroFixo || !frentes.length) return r(false, 'não achei "Um dia" (.dia, .dia__quadro e .dia__passos > .frente)');
      const ordem = frentes.map((f) => f.dataset.passo).join(', ');
      const erradas = [];
      const semImagem = [];
      const foraDaTela = [];
      const cobertas = [];
      let acesas = 0;
      for (const f of frentes) {
        await lerBloco(f);
        await assentarBloco(f);
        // O título do passo na linha de leitura
        const titulo = $('h3', f);
        const emCima = quadroFixo.getBoundingClientRect().width > dia.clientWidth * 0.8;
        const linha = () => (emCima ? (quadroFixo.getBoundingClientRect().bottom + innerHeight) / 2 : innerHeight * 0.4);
        await rolarAte(scrollY + titulo.getBoundingClientRect().top - linha(), 8, 30);
        await ate(() => dia.dataset.hora === f.dataset.passo, 2000);
        const qual = f.dataset.passo;
        if (dia.dataset.hora !== qual) erradas.push(`em ${qual}, ${dia.dataset.hora || 'nenhuma'}`);
        const fotos = $$('.dia__foto').filter(exibido);
        const img = fotos.length === 1 && fotos[0].classList.contains(`dia__foto--${qual}`) ? $('img', fotos[0]) : null;
        if (img) await ate(() => img.complete && img.naturalWidth > 0, 4000);
        if (!img || !img.naturalWidth) semImagem.push(qual);
        const q = quadroFixo.getBoundingClientRect();
        if (q.top < -1 || q.bottom > innerHeight + 1 || q.height < 150) foraDaTela.push(`${qual} (de ${Math.round(q.top)} a ${Math.round(q.bottom)} px)`);
        const h = titulo.getBoundingClientRect();
        if (h.top < q.bottom && h.bottom > q.top && h.left < q.right && h.right > q.left) cobertas.push(qual);
        if (f.classList.contains('visivel') && opacidadeReal(f) >= 0.99) acesas++;
      }
      const vazias = frentes.filter((f) => { const a = $('.frente__arte', f); return !a || !a.children.length; }).length;
      const titulos = frentes.filter((f) => $('h3', f) && limpo($('h3', f).textContent)).length;
      const telas = $$('.dia__passos img');
      await ate(() => telas.every((i) => i.complete), 4000);
      const quebradas = telas.filter((i) => !i.complete || !i.naturalWidth).map((i) => i.getAttribute('src'));
      const ok = ordem === PASSOS.join(', ') && acesas === 5 && titulos === 5 && !vazias && !erradas.length && !semImagem.length && !foraDaTela.length && !cobertas.length && !quebradas.length;
      return r(ok, `${acesas} de ${frentes.length} passos à vista (esperado 5: ${PASSOS.join(', ')}), ${titulos} com título, ${frentes.length - vazias} com desenho; a hora do dia acompanha a leitura: ${erradas.length ? 'NÃO, ' + erradas.join('; ') : 'sim, nos cinco'}; ` +
        `a imagem é a do passo: ${semImagem.length ? 'NÃO em ' + semImagem.join(', ') : 'sim, nos cinco'}; a maquete fica inteira na tela: ${foraDaTela.length ? 'NÃO em ' + foraDaTela.join(', ') : 'sim'}; cobre o título: ${cobertas.length ? 'SIM em ' + cobertas.join(', ') : 'não'}${quebradas.length ? '; imagem QUEBRADA: ' + quebradas.join(', ') : ''}`);
    },

    /* ── A conta: o controle muda a diária, e os três valores acompanham ── */
    async conta(esqueleto) {
      await pronto();
      const D = DADOS_DO_AURA;
      const caixa = $('.conta');
      const faixa = $('#conta-diaria');
      if (!caixa || !faixa) return r(false, 'não achei a conta (.conta) ou o controle dela (#conta-diaria)');
      await lerBloco(caixa);
      const antes = await assentar(lerConta);
      const padrao = contaIgual(antes, D.conta);
      if (esqueleto) {
        return r(padrao, `ainda não implementado: interface/conta.js é só o esqueleto; parada, a conta mostra ${contaEscrita(antes)}${padrao ? '' : ' (ERRADO: esperado ' + contaEscrita(D.conta) + ')'}`, padrao);
      }
      const mexer = (valor) => {
        faixa.value = String(valor);
        faixa.dispatchEvent(new Event('input', { bubbles: true }));
        faixa.dispatchEvent(new Event('change', { bubbles: true }));
      };
      const barras = () => $$('.conta__barra', caixa).map((b) => Math.round(Math.max(b.getBoundingClientRect().width, ...$$('*', b).map((p) => p.getBoundingClientRect().right - b.getBoundingClientRect().left))));
      const barrasAntes = barras();
      const convidava = !caixa.classList.contains('conta--tocada');
      mexer(D.contaDeProva.valor);
      const depois = await assentar(lerConta);
      const certo = contaIgual(depois, D.contaDeProva);
      const barrasDepois = barras();
      const valorDito = faixa.getAttribute('aria-valuetext');
      mexer(1000);
      const volta = await assentar(lerConta);
      const voltou = contaIgual(volta, D.conta);
      const parou = caixa.classList.contains('conta--tocada');
      const ok = padrao && certo && voltou && convidava && parou;
      return r(ok, `ao chegar: ${contaEscrita(antes)}${padrao ? '' : ' (ERRADO)'}; com o controle em ${D.contaDeProva.valor}: ${contaEscrita(depois)}${certo ? '' : ` (ERRADO: esperado ${contaEscrita(D.contaDeProva)})`}; ` +
        `barras de ${barrasAntes.join(' e ')} px foram a ${barrasDepois.join(' e ')} px; o controle diz "${valorDito || '(sem aria-valuetext)'}"; de volta a 1000: ${contaEscrita(volta)}${voltou ? '' : ' (ERRADO)'}; o balanço do botão ${convidava && parou ? 'parou no primeiro uso' : 'NÃO parou no primeiro uso, ou já chegou parado'}`);
    },

    /* ── As cenas desenhadas (o site próprio e as quatro garantias dos planos): todas com
       desenho, andam com elas à vista e param com elas fora da tela ── */
    async cenas() {
      await pronto();
      const cenas = $$('main .cena');
      if (cenas.length !== 5) return r(false, `${cenas.length} cenas desenhadas (o certo são 5: a do site próprio e as quatro garantias)`);
      const vazias = cenas.filter((c) => { const s = $('svg', c); return !s || !s.children.length; }).length;
      const andam = () => cenas.filter((c) => document.getAnimations().some((a) => a.playState === 'running' && a.effect && a.effect.target && c.contains(a.effect.target))).length;
      const paradas = [];
      let apagadas = 0;
      for (const c of cenas) {
        c.scrollIntoView({ block: 'center', behavior: 'instant' });
        await esperar(1200);
        if (opacidadeReal(c) < 0.99) await ate(() => opacidadeReal(c) >= 0.99, 4000);
        if (opacidadeReal(c) < 0.99) apagadas++;
        if (!document.getAnimations().some((a) => a.playState === 'running' && a.effect && a.effect.target && c.contains(a.effect.target))) paradas.push(c.className.replace(/.*cena--/, ''));
      }
      scrollTo({ top: 0, behavior: 'instant' });
      await esperar(900);
      const longe = andam();
      return r(!vazias && !paradas.length && !apagadas && !longe, `${cenas.length} cenas, ${vazias} vazias, ${apagadas} apagadas; à vista, paradas: ${paradas.join(', ') || 'nenhuma'}; com elas longe, andando: ${longe}`);
    },

    /* ── O proprietário: a extranet no celular desenhado e, ao lado, quem a usa ── */
    async proprietario() {
      await pronto();
      const secao = $('#proprietario');
      await lerBloco(secao);
      await assentarBloco(secao);
      const celular = $('.celular', secao);
      const extranet = $('.extranet', secao);
      const fala = $('.depoimento', secao);
      const aVista = (el) => exibido(el) && opacidadeReal(el) >= 0.99;
      const quadros = $$('.extranet__quadro', secao);
      const acesos = quadros.filter(aVista).length;
      const cabe = celular && extranet.getBoundingClientRect().width > 150 && $$('*', extranet).filter((el) => el.textContent.trim()).every((el) => el.scrollWidth <= el.clientWidth + 1 || getComputedStyle(el).display === 'inline');
      const ok = aVista(celular) && acesos === 3 && cabe && aVista(fala);
      return r(ok, `o celular à vista: ${simNao(aVista(celular))}; ${acesos} de ${quadros.length} quadros da extranet acesos (esperado 3), sem texto cortado: ${simNao(cabe)}; o depoimento do investidor à vista: ${simNao(aVista(fala))}`);
    },

    /* ── O problema: cinco pares (a situação e a ferramenta que a resolve) e o interruptor.
       A seção chega apagada e se acende sozinha; daí em diante quem manda é a pessoa ── */
    async problema() {
      await pronto();
      const secao = $('#problema');
      const botao = $('.interruptor__botao');
      if (!secao || !botao) return r(false, 'não achei #problema ou o interruptor (.interruptor__botao)');
      const pares = $$('.par', secao);
      const saidas = () => pares.map((p) => $('.par__saida', p)).filter((s) => s && opacidadeReal(s) >= 0.99).length;
      const ligado = () => botao.getAttribute('aria-checked') === 'true';
      const comecouApagado = !ligado() && saidas() === 0;
      await rolarAte(topo($('.problema__palco')) - innerHeight * 0.35);
      const acendeu = await ate(() => ligado(), 9000);
      await lerBloco(secao);
      await assentarBloco(secao);
      await ate(() => saidas() === 5, 3000);
      const acesas = saidas();
      const fotos = $$('.problema__foto img');
      await ate(() => fotos.every((i) => i.complete), 4000);
      const comFoto = fotos.length === 2 && fotos.every((i) => i.naturalWidth > 0);
      // A situação vem antes da solução dela: ao lado no computador, em cima no tablet e no celular
      const deitado = matchMedia('(orientation: landscape) and (max-height: 500px) and (min-width: 641px) and (max-width: 960px)').matches;
      const aoLado = innerWidth > 960;
      const naOrdem = pares.filter((p) => {
        const a = $('.par__dor', p).getBoundingClientRect();
        const b = $('.par__saida', p).getBoundingClientRect();
        return aoLado ? a.right <= b.left + 1 && a.top < b.bottom && b.top < a.bottom : a.bottom <= b.top + 1;
      }).length;
      // A pessoa apaga e acende. As situações nunca somem, e o nome do botão é o do lado aceso
      botao.click();
      await ate(() => saidas() === 0 && pares.every((p) => opacidadeReal($('.par__saida', p)) < 0.02), 3000);
      const apagou = !ligado() && saidas() === 0;
      const situacoes = pares.filter((p) => opacidadeReal($('.par__dor', p)) >= 0.99).length;
      const palco = $('.problema__foto--com');
      const escura = await ate(() => opacidade(palco) < 0.05, 3000);
      await esperar(2600); // mexeu: não volta a acender sozinha
      const respeitou = !ligado();
      $('.interruptor__lado--com').click();
      await ate(() => saidas() === 5 && opacidade(palco) > 0.99, 3000);
      const voltou = ligado() && saidas() === 5 && opacidade(palco) > 0.99;
      const nomeado = botao.getAttribute('role') === 'switch' && !!limpo((document.getElementById(botao.getAttribute('aria-labelledby')) || { textContent: '' }).textContent);
      const alvo = Math.min(botao.offsetWidth, botao.offsetHeight);
      const fecho = $('.pares__fecho', secao);
      const fechoOk = !!fecho && opacidadeReal(fecho) >= 0.99;
      const ok = pares.length === 5 && comecouApagado && acendeu && acesas === 5 && naOrdem === 5 && comFoto && apagou && situacoes === 5 && escura && respeitou && voltou && nomeado && fechoOk;
      return r(ok, `chega apagada: ${simNao(comecouApagado)}, e se acende sozinha: ${simNao(acendeu)}; ${acesas} de ${pares.length} soluções à vista (esperado 5), ${naOrdem} com a situação ${aoLado ? 'ao lado' : 'em cima'}${deitado ? ' (celular deitado)' : ''}; ` +
        `o interruptor apaga as soluções e a pousada: ${simNao(apagou && escura)}, sem sumir com as situações (${situacoes} de 5), não se acende contra a vontade: ${simNao(respeitou)}; tocar em "Com a Homio Stay" acende tudo: ${simNao(voltou)}; é um interruptor com nome para o leitor de tela: ${simNao(nomeado)}, com ${alvo} px no menor lado; as duas imagens carregaram: ${simNao(comFoto)}; o fecho à vista: ${simNao(fechoOk)}`);
    },

    /* ── Os dois depoimentos da página aberta: um grande e um menor ── */
    async depoimento() {
      await pronto();
      await lerBloco($('#depoimento'));
      await assentarBloco($('#depoimento'));
      const caixas = $$('#depoimento .depoimento');
      const acesos = caixas.filter((el) => exibido(el) && opacidadeReal(el) >= 0.99).length;
      const porLinha = colunas('#depoimento .falas__grade');
      const esperadas = innerWidth > 960 ? 2 : 1;
      const letra = caixas.map((c) => parseFloat(getComputedStyle($('blockquote p', c)).fontSize));
      const ok = caixas.length === 2 && acesos === 2 && porLinha === esperadas && letra[0] > letra[1] * 1.2;
      return r(ok, `${acesos} de ${caixas.length} depoimentos à vista (esperado 2), ${porLinha} por linha (esperado ${esperadas}); a letra do primeiro tem ${fmt(letra[0], 1)} px e a do segundo, ${fmt(letra[1] || 0, 1)}`);
    },

    /* ── Para quem: três perfis e os seis tipos de hospedagem ── */
    async paraQuem() {
      await pronto();
      await lerBloco($('#para-quem'));
      await assentarBloco($('#para-quem'));
      const perfis = $$('#para-quem .perfil');
      const tipos = $$('#para-quem .fecho__lista li');
      const aVista = (lista) => lista.filter((el) => el.getClientRects().length && opacidadeReal(el) >= 0.99).length;
      const porLinha = colunas('#para-quem .perfis');
      const esperadas = innerWidth > 960 ? 3 : innerWidth <= 640 ? 1 : porLinha;
      const ok = perfis.length === 3 && aVista(perfis) === 3 && tipos.length === 6 && aVista(tipos) === 6 && porLinha === esperadas;
      return r(ok, `${aVista(perfis)} de ${perfis.length} perfis à vista (esperado 3), ${porLinha} por linha (esperado ${esperadas}); ${aVista(tipos)} de ${tipos.length} tipos de hospedagem à vista (esperado 6)`);
    },

    /* ── O quadro de chaves: doze chaves, uma ficha aberta por vez. Cada chave, tocada,
       abre a ficha dela, com o desenho, a frase e o plano; as setas do teclado andam
       pelos ganchos sem abrir, e o botão diz ao leitor de tela qual está aberta ── */
    async chaves() {
      await pronto();
      const quadroDeChaves = $('.chaves');
      if (!quadroDeChaves || !quadroDeChaves.classList.contains('chaves--vivo')) return r(false, 'o quadro de chaves NÃO LIGOU (interface/chaves.js não pôs "chaves--vivo")');
      await lerBloco(quadroDeChaves);
      await assentarBloco(quadroDeChaves);
      const fichas = $$('.ficha', quadroDeChaves);
      const botoes = fichas.map((f) => $('.chave__botao', f));
      const abertas = () => fichas.filter((f) => exibido($('.ficha__aberta', f)));
      const primeira = abertas().length === 1 && abertas()[0] === fichas[0];
      const erradas = [];
      const planosLidos = [];
      for (let i = fichas.length - 1; i >= 0; i--) { // de trás para a frente, para a primeira também ser aberta de novo
        botoes[i].click();
        await quadro();
        await ate(() => fichas[i].classList.contains('vista') && opacidadeReal($('.ficha__aberta', fichas[i])) >= 0.99, 3000);
        const caixa = $('.ficha__aberta', fichas[i]);
        const desenho = $('.desenho', caixa);
        const plano = limpo(($('.ficha__ferramenta', caixa) || { textContent: '' }).textContent);
        planosLidos.unshift(plano);
        const certa = abertas().length === 1 && abertas()[0] === fichas[i]
          && botoes.every((b, n) => b.getAttribute('aria-expanded') === String(n === i))
          && botoes[i].getAttribute('aria-controls') === caixa.id
          && desenho && desenho.children.length && desenho.getBoundingClientRect().width > 100
          && limpo($('.ficha__texto', caixa).textContent).length > 20 && plano.length > 4 && opacidadeReal(caixa) >= 0.99;
        if (!certa) erradas.push(limpo(botoes[i].textContent));
      }
      // Teclado: a seta leva o foco à vizinha, sem abrir; Home e End vão às pontas
      const tecla = (i, key) => botoes[i].dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
      botoes[0].focus();
      tecla(0, 'ArrowRight');
      const andou = document.activeElement === botoes[1] && abertas()[0] === fichas[0];
      tecla(1, 'End');
      const fim = document.activeElement === botoes[botoes.length - 1];
      tecla(botoes.length - 1, 'Home');
      const comeco = document.activeElement === botoes[0];
      document.activeElement.blur();
      const alvo = Math.min(...botoes.map((b) => Math.min(b.offsetWidth, b.offsetHeight)));
      // Nenhum nome sai do chaveiro
      const vazam = botoes.filter((b) => { const n = $('.chave__nome', b); return n.scrollWidth > n.clientWidth + 1 || n.scrollHeight > n.clientHeight + 1; }).map((b) => limpo(b.textContent));
      const porLinha = chavesPorLinha();
      const esperadas = innerWidth > 860 ? 4 : innerWidth > 350 ? 3 : 2;
      const ok = fichas.length === FICHAS && primeira && !erradas.length && andou && fim && comeco && alvo >= 44 && !vazam.length && porLinha === esperadas;
      return r(ok, `${fichas.length} chaves (esperado ${FICHAS}), ${porLinha} por linha (esperado ${esperadas}); ao chegar, só a primeira aberta: ${simNao(primeira)}; ${fichas.length - erradas.length} de ${fichas.length} abrem a própria ficha, sozinha, com desenho, frase e plano${erradas.length ? ' (ERRADAS: ' + erradas.join(', ') + ')' : ''}; ` +
        `as setas andam pelos ganchos sem abrir: ${simNao(andou)}, Home e End vão às pontas: ${simNao(fim && comeco)}; a menor área de toque tem ${alvo} px (mínimo 44); nome saindo do chaveiro: ${vazam.join(', ') || 'nenhum'}; planos lidos: ${[...new Set(planosLidos)].join(', ')}`);
    },

    /* ── Planos: três cartões, o do meio com o selo, botões alinhados. No celular (até
       640 px) os três deslizam de lado, com uma parte no alto para cada plano (o nome e
       o preço), e a lista abre no plano em destaque ── */
    async planos() {
      await pronto();
      const D = DADOS_DO_AURA;
      await lerBloco($('#planos'));
      const cartoes = $$('#planos .plano');
      if (cartoes.length !== 3) return r(false, `${cartoes.length} cartões de plano (o certo são três)`);
      // Antes de mexer na fileira: o cartão que está inteiro na tela é o do plano em destaque?
      const inteiroNaTela = cartoes.find((c) => { const q = c.getBoundingClientRect(); return q.width && q.left >= -1 && q.right <= document.documentElement.clientWidth + 1; });
      const abreNoDestaque = !!inteiroNaTela && inteiroNaTela.matches('.plano--destaque');
      const fila = await percorrerFileira($('#planos .planos__lista'));
      await assentarBloco($('#planos'));
      const aVista = cartoes.filter((c) => c.getClientRects().length && opacidadeReal(c) >= 0.99).length;
      const selos = $$('#planos .plano__selo').filter(exibido);
      const seloOk = selos.length === 1 && cartoes[1].contains(selos[0]) && limpo(selos[0].textContent) === D.maisEscolhido.selo && opacidadeReal(selos[0]) >= 0.99;
      const botoes = cartoes.map((c) => $$('a[href]', c).find((a) => /checkout/.test(a.getAttribute('href')))).filter(Boolean);
      const caixas = cartoes.map((c) => c.getBoundingClientRect());
      const largura = document.documentElement.clientWidth;
      const sobra = document.documentElement.scrollWidth - largura;
      // O que sai pelos lados de um cartão (texto, botão, etiqueta)
      const vazam = cartoes.flatMap((c, i) => $$('*', c).filter((el) => { const q = el.getBoundingClientRect(); return q.width && !el.closest('.visualmente-oculto') && (q.right > caixas[i].right + 1 || q.left < caixas[i].left - 1); })).map(nome);
      const onboarding = $('#planos .onboarding');
      const onboardingOk = !!onboarding && opacidadeReal(onboarding) >= 0.99 && contem(textoDe(onboarding), D.onboarding);
      let arranjo;
      let arranjoOk;
      const lado = caixas.every((c, i) => !i || (Math.abs(c.top - caixas[0].top) <= 2 && c.left >= caixas[i - 1].right - 1));
      if (lado) {
        const topos = botoes.map((b) => b.getBoundingClientRect().top);
        const desnivel = Math.max(...topos) - Math.min(...topos);
        arranjoOk = botoes.length === 3 && desnivel <= 2;
        arranjo = `lado a lado, botões na mesma altura (diferença de ${fmt(desnivel, 1)} px, até 2): ${simNao(arranjoOk)}`;
      } else {
        const empilhados = caixas.every((c, i) => !i || c.top >= caixas[i - 1].bottom - 1);
        const dentro = caixas.every((c) => c.left >= 0 && c.right <= largura + 1);
        arranjoOk = botoes.length === 3 && empilhados && dentro && sobra <= 1;
        arranjo = `um embaixo do outro: ${simNao(empilhados)}, dentro da tela de ${largura} px: ${simNao(dentro && sobra <= 1)}`;
      }
      // No computador o combinado é lado a lado. No celular, uma fileira que desliza
      // de lado, com as três partes no alto, aberta no plano em destaque
      if (innerWidth > 960 && !lado) { arranjoOk = false; arranjo += ' (no computador o certo é lado a lado)'; }
      if (innerWidth <= 640) {
        // A fileira dos planos tem a altura do plano da vez: nenhum cartão fica com pé vazio (até 3 px de arredondamento)
        const semPeVazio = fila.desliza && fila.sobra <= 3;
        arranjoOk = arranjoOk && lado && fila.desliza && fila.ok && semPeVazio && abreNoDestaque && sobra <= 1;
        arranjo += `${ditoDaFileira(fila, 'os planos') || ' (no celular o certo é a fileira que desliza de lado)'}` +
          (fila.desliza ? `; a altura acompanha o plano da vez (${fila.alturas.join(', ')} px), maior pé vazio de ${fila.sobra} px (até 3)${semPeVazio ? '' : ': PÉ VAZIO'}` : '') +
          `; abre no plano em destaque: ${simNao(abreNoDestaque)}; a página passa da tela em ${sobra} px`;
      }
      const ok = aVista === 3 && seloOk && arranjoOk && !vazam.length && onboardingOk;
      return r(ok, `${aVista} de 3 cartões à vista; selo "${D.maisEscolhido.selo}" no do meio: ${simNao(seloOk)}; ${arranjo}; ${vazam.length ? 'SAI DO CARTÃO: ' + [...new Set(vazam)].slice(0, 4).join(', ') : 'nada sai dos cartões'}; onboarding de ${D.onboarding} à vista: ${simNao(onboardingOk)}`);
    },

    /* ── Dúvidas: oito, só a primeira aberta; clicar abre e fecha com mola, sem mexer nas outras nem na rolagem ── */
    async duvidas() {
      await pronto();
      const perguntas = $$('.pergunta');
      if (perguntas.length < 3) return r(false, `${perguntas.length} dúvidas na página (o certo são 8)`);
      await lerBloco($('.perguntas'));
      await assentarBloco($('#duvidas'));
      const aVista = perguntas.filter((p) => opacidadeReal(p) >= 0.99).length;
      const soAPrimeira = perguntas[0].open && perguntas.slice(1).every((p) => !p.open);
      const alvo = perguntas[2];
      const pergunta = alvo.querySelector('summary');
      await rolarAte(topo(alvo) - innerHeight * 0.4);
      await esperar(500);
      const y0 = scrollY;
      const fechada = respostaAVista(alvo);
      const sinal = () => { const e = getComputedStyle(pergunta, '::after'); return `${e.rotate}|${e.transform}`; };
      const sinalFechado = sinal();
      // Clica e acompanha a altura quadro a quadro, até ela parar por 0,4 s (ou 5 s): com
      // mola, ela passa por alturas do meio do caminho
      const acompanhar = async () => {
        const alturas = new Set();
        const t0 = performance.now();
        let ultima = -1;
        let desde = t0;
        while (performance.now() - t0 < 5000) {
          const a = respostaAVista(alvo);
          alturas.add(a);
          if (a !== ultima) { ultima = a; desde = performance.now(); } else if (performance.now() - desde > 400 && performance.now() - t0 > 600) break;
          await quadro();
        }
        return alturas;
      };
      pergunta.click();
      const subindo = await acompanhar();
      const aberta = respostaAVista(alvo);
      const abriu = alvo.open && aberta > 40;
      const noCaminho = [...subindo].filter((a) => a > fechada + 2 && a < aberta - 2).length;
      const sinalAberto = sinal();
      const virouX = getComputedStyle(pergunta, '::after').rotate === '45deg' || (sinalAberto !== sinalFechado && /matrix|deg/.test(sinalAberto));
      pergunta.click();
      // A mola anda por quadro: com o computador ocupado, fechar leva mais de 1 s
      for (let i = 0; i < 40 && (i < 10 || alvo.open); i++) await esperar(100);
      const fechou = !alvo.open && respostaAVista(alvo) <= fechada + 1;
      const outras = perguntas[0].open && perguntas.filter((p) => p.open).length === 1;
      const parada = Math.abs(scrollY - y0) < 2;
      const ok = perguntas.length === 8 && aVista === 8 && soAPrimeira && abriu && noCaminho >= 2 && virouX && fechou && outras && parada;
      return r(ok, `${aVista} de ${perguntas.length} dúvidas à vista (esperado 8); só a primeira aberta ao chegar: ${simNao(soAPrimeira)}; clique em "${limpo(pergunta.textContent)}": abriu ${aberta} px de resposta (${simNao(abriu)}), com mola (${noCaminho} alturas no meio do caminho): ${simNao(noCaminho >= 2)}; o "+" virou "×": ${simNao(virouX)}; outro clique fechou: ${simNao(fechou)}; as outras ficaram como estavam: ${simNao(outras)}; a rolagem não se mexeu: ${simNao(parada)}`);
    },

    /* ── Agendar: o botão do cabeçalho rola até a chamada final; o de lá sai para a agenda ── */
    async agendar() {
      await pronto();
      const D = DADOS_DO_AURA;
      const alvo = document.getElementById('agendar');
      const internos = $$('a[href="#agendar"]');
      const doCabecalho = internos.find(exibido);
      if (!doCabecalho) return r(false, `nenhum botão "Agendar demonstração" à vista (há ${internos.length} na página)`);
      await rolarAte(0, 1);
      await esperar(500);
      doCabecalho.click();
      await fimDaRolagem();
      const destino = Math.min(topo(alvo) - alturaHeader(), maxRolagem());
      const chegada = Math.round(scrollY);
      const chegou = Math.abs(scrollY - destino) < 3;
      const foco = document.activeElement === alvo;
      await assentarBloco(alvo);
      // A pousada à noite, atrás do texto: a imagem ou o 3D
      const palco = $('.palco--agendar');
      const cenaAVista = () => !!palco && (opacidadeReal($('.palco__foto', palco)) >= 0.99 || (!!$('.palco__tela', palco) && opacidadeReal($('.palco__tela', palco)) >= 0.99));
      await ate(cenaAVista, 4000);
      const cartaoAVista = cenaAVista();
      const botoes = $$('.agende__acao a').filter(exibido);
      const sai = botoes.length > 0 && botoes[0].getAttribute('href') === D.agenda;
      const planos = botoes.some((b) => b.getAttribute('href') === '#planos');
      const apagados = $$('#agendar h2, #agendar p, #agendar a').filter((el) => el.getClientRects().length && opacidadeReal(el) < 0.99).length;
      const whats = $('#agendar a[href*="wa.me"]');
      const whatsOk = exibido(whats) && whats.getAttribute('target') === '_blank';
      const ok = internos.length === 2 && chegou && foco && cartaoAVista && sai && planos && !apagados && whatsOk;
      return r(ok, `${internos.length} botões levam à chamada final (esperado 2: o do cabeçalho e o do menu do celular); o do cabeçalho rolou até ${chegada} de ${Math.round(destino)} px, com o foco na seção: ${simNao(foco)} e a pousada à vista: ${simNao(cartaoAVista)}${apagados ? ` (${apagados} texto(s) APAGADOS)` : ''}; o primeiro botão de lá sai para ${botoes.length ? botoes[0].getAttribute('href') : '(nenhum)'}; o segundo leva aos planos: ${simNao(planos)}; WhatsApp à vista, em outra aba: ${simNao(whatsOk)}`);
    },

    /* ── Rolagem: "Conhecer os planos", no topo, leva a #planos logo abaixo do cabeçalho;
       mexer na roda no meio do caminho devolve o controle ── */
    async rolagem() {
      await pronto();
      const botao = $('.hero a[href="#planos"]');
      const alvo = document.getElementById('planos');
      if (!botao || !alvo) return r(false, 'não achei o botão a[href="#planos"] do topo ou a seção #planos');
      await rolarAte(0, 1);
      await esperar(500);
      botao.click();
      let pelomeio = 0;
      const t0 = performance.now();
      const destinoAgora = () => Math.min(topo(alvo) - alturaHeader(), maxRolagem());
      // Até a página parar no destino (ou 4 s): conta os quadros do caminho
      let parada = 0;
      let ultimo = -1;
      while (performance.now() - t0 < 6000 && parada < 12) {
        if (scrollY > 40 && scrollY < destinoAgora() - 40) pelomeio++;
        parada = !window.Homio.estado.rolagemAutomatica && Math.abs(scrollY - ultimo) < 0.5 && performance.now() - t0 > 600 ? parada + 1 : 0;
        ultimo = scrollY;
        await quadro();
      }
      const destino = destinoAgora();
      const chegada = Math.round(scrollY);
      const sobCabecalho = Math.round(alvo.getBoundingClientRect().top);
      const chegou = Math.abs(scrollY - destino) < 3 && Math.abs(sobCabecalho - alturaHeader()) < 3;
      const foco = document.activeElement === alvo;
      // Interromper: volta ao começo e mexe na roda no meio do caminho
      await rolarAte(0, 1);
      await esperar(300);
      botao.click();
      // Espera a página sair do lugar (e não um tempo fixo: com o computador ocupado os
      // primeiros quadros demoram), e aí mexe na roda
      await ate(() => scrollY > 60, 3000);
      dispatchEvent(new WheelEvent('wheel', { deltaY: 40 }));
      await quadro();
      const y1 = scrollY;
      await esperar(400);
      await quadro();
      const parou = y1 > 0 && y1 < destino && Math.abs(scrollY - y1) < 2 && !window.Homio.estado.rolagemAutomatica;
      return r(chegou && foco && pelomeio > 6 && parou, `"${limpo(botao.textContent)}": chegou em ${chegada} de ${Math.round(destino)} px, em ${pelomeio} quadros de caminho; a seção começa a ${sobCabecalho} px do alto (o cabeçalho acaba em ${alturaHeader()}); foco na seção: ${simNao(foco)}; a roda no meio do caminho (${Math.round(y1)} px) parou a rolagem: ${simNao(parou)}`);
    },

    /* ── Voltar ao topo: o botão do canto aparece depois do topo e leva de volta ── */
    async voltarAoTopo() {
      await pronto();
      const botao = $('.topo');
      if (!botao) return r(false, 'não achei o botão de voltar ao topo (.topo)');
      await rolarAte(0, 1);
      await esperar(500);
      const escondidoNoAlto = !botao.classList.contains('mostrar');
      await rolarAte(maxRolagem() * 0.6);
      // Em tela estreita o botão sai da frente do texto enquanto se desce (classe
      // "descendo") e volta quando a pessoa sobe um pouco: é o que ela faz antes de usá-lo
      await rolarAte(scrollY - 120, 6, 40);
      await ate(() => botao.classList.contains('mostrar') && opacidade(botao) > 0.9, 3000);
      const mostrado = botao.classList.contains('mostrar') && opacidade(botao) > 0.9;
      const lido = num(botao, '--lido');
      // A medida do layout: enquanto aparece, o botão ainda está encolhido pela animação
      const lado = Math.min(botao.offsetWidth, botao.offsetHeight);
      botao.click();
      await fimDaRolagem();
      const voltou = scrollY < 2;
      const ok = escondidoNoAlto && mostrado && lido > 0.3 && voltou && lado >= 44;
      return r(ok, `no alto da página o botão fica escondido: ${simNao(escondidoNoAlto)}; a 60% da página, subindo um pouco, aparece: ${simNao(mostrado)}, com ${botao.offsetWidth} × ${botao.offsetHeight} px (mínimo 44) e o anel em ${fmt(lido * 100, 0)}%; o clique voltou ao topo: ${simNao(voltou)} (rolagem ${Math.round(scrollY)})`);
    },

    // Só o menu da Homio: da virada do topo à agenda, nenhuma outra barra fica
    // presa no alto da tela, e não sobra outra navegação na página
    async menuSo() {
      await pronto();
      const presos = new Set();
      const secoes = SECOES.slice(1).filter((id) => document.getElementById(id));
      for (const id of secoes) {
        const y = topo(document.getElementById(id));
        for (const parada of [y - alturaHeader() - 60, y + 200]) {
          await rolarAte(parada, 6, 25);
          await esperar(300);
          presosNoAlto().forEach((p) => presos.add(p));
        }
      }
      // As barras de navegação da página são as do cabeçalho da Homio: a do computador e a do celular
      const outras = $$('nav').filter((n) => !n.closest('.cabecalho, .gaveta')).length;
      return r(!presos.size && !outras, `${secoes.length * 2} paradas: ${presos.size ? 'PRESO NO ALTO: ' + [...presos].join(', ') : 'no alto da tela, só o cabeçalho da Homio'}; outras barras de navegação na página: ${outras}`);
    },

    async prepararLeitura() {
      await pronto();
      const item = $$('.pergunta')[3];
      await rolarAte(topo(item) + item.offsetHeight / 2 - linhaDosOlhos());
      await esperar(700);
      return r(true, `rolagem ${Math.round(scrollY)}`);
    },

    marcarLeitura() {
      const a = window.Homio && window.Homio.adaptacao && window.Homio.adaptacao.ancora();
      window.__leitura = a;
      if (!a) return r(false, 'sem âncora de leitura');
      const quem = a.el ? `${a.el.tagName.toLowerCase()} "${limpo(a.el.textContent).slice(0, 32)}"` : a.tipo;
      return r(true, `âncora ${quem}`);
    },

    // A página repõe a leitura quando o navegador avisa da mudança da janela ("resize"),
    // e o aviso só chega no quadro seguinte: mede depois de ela ter tratado esta largura.
    // Medir antes dá um desvio que não existe (o layout já é o novo e a rolagem, a velha)
    async desvioAssentado(largura) {
      const tratou = await ate(() => innerWidth === largura && larguraTratada === largura, 5000);
      return { ...this.desvio(), tratou };
    },

    desvio() {
      const a = window.__leitura;
      if (!a) return { desvio: 9999 };
      if (a.tipo === 'topo') return { desvio: scrollY };
      if (a.tipo === 'fim') return { desvio: Math.abs(maxRolagem() - scrollY) };
      const ponto = topo(a.el) + (a.distancia !== undefined ? a.distancia : a.proporcao * a.el.offsetHeight);
      return { desvio: Math.round(Math.abs(ponto - scrollY - linhaDosOlhos()) * 10) / 10 };
    },

    // Como a página está arrumada nesta largura (para ver as trocas de arranjo)
    layout() {
      return {
        chaves: chavesPorLinha(),
        planos: colunas('#planos .planos__lista'),
        perfis: colunas('#para-quem .perfis'),
        dia: $('.dia__fixo').getBoundingClientRect().width > $('.dia').clientWidth * 0.8 ? 'em cima' : 'ao lado',
        falas: colunas('#depoimento .falas__grade'),
        mapa: exibido($('.mapa')),
        sobra: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      };
    },

    // No celular, o menu é o da Homio: um painel de tela cheia
    async menuCelular() {
      await pronto();
      const botao = $('.cabecalho__abrir');
      const painel = $('.gaveta');
      if (css(botao, 'display') === 'none') return r(false, 'o botão do menu não apareceu');
      await rolarAte(600);
      botao.click();
      await esperar(700);
      const c = painel.getBoundingClientRect();
      const abriu = !painel.hidden && botao.getAttribute('aria-expanded') === 'true' && $('main').inert;
      const inteiro = Math.abs(c.top) < 1 && Math.abs(c.left) < 1 && Math.abs(c.width - innerWidth) < 1 && Math.abs(c.height - innerHeight) < 1;
      const foco = document.activeElement === $('.gaveta__fechar');
      $('.gaveta__agendar').click();
      await esperar(500);
      const fechouNoLink = painel.hidden && !$('main').inert;
      await esperar(400);
      await fimDaRolagem();
      const rolou = Math.abs(scrollY - Math.min(topo($('#agendar')) - alturaHeader(), maxRolagem())) < 3;
      botao.click();
      await esperar(600);
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await esperar(600);
      const fechouNoEsc = painel.hidden && document.activeElement === botao;
      const ok = abriu && inteiro && foco && fechouNoLink && rolou && fechouNoEsc;
      return r(ok, `o painel abriu: ${simNao(abriu)}, na tela inteira: ${simNao(inteiro)}, com o foco no X: ${simNao(foco)}; "Agendar demonstração" o fechou: ${simNao(fechouNoLink)} e rolou até a chamada final: ${simNao(rolou)}; Esc fechou e devolveu o foco: ${simNao(fechouNoEsc)}`);
    },

    async linkDireto(id) {
      await pronto();
      // A página espera a entrada do topo (0,9 s) antes de rolar até a seção do endereço
      await ate(() => scrollY > 60, 4000);
      await fimDaRolagem();
      const alvo = document.getElementById(id);
      const destino = Math.min(topo(alvo) - alturaHeader(), maxRolagem());
      const ok = location.hash === '' && Math.abs(scrollY - destino) < 3;
      return r(ok, `o # saiu do endereço: ${location.hash === '' ? 'sim' : 'NÃO'}; rolou até ${Math.round(scrollY)} de ${Math.round(destino)} px`);
    },

    /* ── "Reduzir movimento": tudo à vista de uma vez, nada contando, girando ou deslizando ── */
    async reduzido(contaEsqueleto) {
      await pronto();
      await esperar(600);
      const D = DADOS_DO_AURA;
      const escondidos = $$('[data-revelar]').filter((el) => opacidade(el) < 1).length;
      const apagados = textosApagados();
      const doTopo = $$('.hero .titulo__linha, .hero__sub, .hero__acoes, .palco--topo .palco__foto').filter((el) => el.getClientRects().length && opacidadeReal(el) < 0.99).length;
      const cenasAndando = document.getAnimations().filter((a) => a.playState === 'running' && a.effect && a.effect.target && a.effect.target.closest('.cena')).length;
      // A maquete fica na imagem: nem a tela 3D é criada nem o arquivo dela é pedido
      const com3D = $$('.palco__tela').length + $$('script[src*="tresd/"]').length;
      // O problema já chega resolvido, e a chave tocada abre a ficha sem balançar
      const aceso = $('.interruptor__botao').getAttribute('aria-checked') === 'true' && !$('.problema--sem');
      const segunda = $$('.ficha')[1];
      $('.chave__botao', segunda).click();
      await esperar(80);
      const chave = exibido($('.ficha__aberta', segunda)) && opacidadeReal($('.ficha__aberta', segunda)) >= 0.99 && !$('.chave--balanca');
      // O botão leva direto, sem rolagem animada
      const alvo = document.getElementById('planos');
      $('.hero a[href="#planos"]').click();
      await esperar(250);
      const destino = Math.min(topo(alvo) - alturaHeader(), maxRolagem());
      const direto = Math.abs(scrollY - destino) < 3;
      // A dúvida abre de uma vez
      const pergunta = $$('.pergunta')[2];
      pergunta.querySelector('summary').click();
      await esperar(120);
      const logo = respostaAVista(pergunta);
      await esperar(700);
      const depois = respostaAVista(pergunta);
      pergunta.querySelector('summary').click();
      const duvida = logo === depois && logo > 40;
      // A conta troca direto de valor
      let conta = 'a conta ainda não foi implementada';
      let contaOk = true;
      const faixa = $('#conta-diaria');
      if (!contaEsqueleto && faixa) {
        faixa.value = String(D.contaDeProva.valor);
        faixa.dispatchEvent(new Event('input', { bubbles: true }));
        await quadro();
        await quadro();
        const lida = lerConta();
        contaOk = contaIgual(lida, D.contaDeProva);
        conta = `a conta trocou direto para ${contaEscrita(lida)}: ${simNao(contaOk)}`;
        faixa.value = '1000';
        faixa.dispatchEvent(new Event('input', { bubbles: true }));
      }
      const ok = escondidos === 0 && !apagados.length && doTopo === 0 && !cenasAndando && !com3D && aceso && chave && direto && duvida && contaOk;
      return r(ok, `elementos esperando para aparecer: ${escondidos}; textos apagados: ${apagados.length}${apagados.length ? ' (' + apagados.slice(0, 3).map(nome).join(', ') + ')' : ''}; partes do topo apagadas: ${doTopo}; cenas dos cartões andando: ${cenasAndando}; ` +
        `a maquete fica na imagem, sem 3D: ${simNao(!com3D)}; o problema já chega com as soluções acesas: ${simNao(aceso)}; a chave abre a ficha de uma vez, sem balançar: ${simNao(chave)}; ` +
        `"Conhecer os planos" levou direto à seção: ${simNao(direto)}; a dúvida abriu de uma vez: ${simNao(duvida)} (${logo} px); ${conta}`);
    },

    /* ── Sem JavaScript. O navegador de fora desliga o JavaScript da página, e por isso
       estas funções não esperam nada (sem "await"): só leem ── */
    semJs() {
      const D = DADOS_DO_AURA;
      const classes = document.documentElement.className;
      const escondidos = $$('[data-revelar]').filter((el) => opacidade(el) < 0.99);
      const apagados = textosApagados();
      const doTopo = $$('.hero .titulo__linha, .hero__sub, .hero__acoes, .palco--topo .palco__foto').filter((el) => el.getClientRects().length && opacidadeReal(el) < 0.99).length;
      const conta = lerConta();
      const contaOk = contaIgual(conta, D.conta);
      // O controle da conta não faz nada sem JavaScript: tem de sumir
      const controle = exibido($('.conta__controle')) || exibido($('#conta-diaria'));
      const abertas = $$('.pergunta[open]').length;
      const ancoras = $$('a[href^="#"]').filter(exibido);
      const semDestino = ancoras.filter((a) => !document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1))));
      const fechadas = $$('.ficha__aberta').filter((f) => !exibido(f)).length; // sem JavaScript as doze fichas ficam abertas
      // O interruptor não faz nada sem JavaScript: não pode dar para tocar nele
      const interruptor = exibido($('.interruptor__botao')) && getComputedStyle($('.interruptor__botao')).pointerEvents !== 'none';
      const sobra = document.documentElement.scrollWidth - document.documentElement.clientWidth;
      const partes = [];
      if (/\bjs\b/.test(classes)) partes.push('a classe "js" está no <html> (o JavaScript não foi desligado)');
      if (escondidos.length) partes.push(`${escondidos.length} blocos invisíveis (${escondidos.slice(0, 3).map(nome).join(', ')})`);
      if (apagados.length) partes.push(`${apagados.length} textos apagados (${apagados.slice(0, 3).map(nome).join(', ')})`);
      if (doTopo) partes.push(`${doTopo} partes do topo apagadas`);
      if (!contaOk) partes.push(`a conta não mostra os valores padrão (${contaEscrita(conta)})`);
      if (controle) partes.push('o controle da conta aparece, e sem JavaScript não muda nada');
      if (abertas !== 1) partes.push(`${abertas} dúvidas abertas ao chegar (o certo é uma)`);
      if (semDestino.length) partes.push(`${semDestino.length} âncoras sem destino`);
      if (fechadas) partes.push(`${fechadas} fichas de ferramenta fechadas, e sem JavaScript ninguém as abre`);
      if (interruptor) partes.push('o interruptor do problema aparece, e sem JavaScript não muda nada');
      if (sobra > 1) partes.push(`a página rola ${sobra} px para o lado`);
      return r(!partes.length, partes.length ? partes.join('; ')
        : `classes "${classes}"; tudo à vista (${$$('[data-revelar]').length} blocos, nenhum texto apagado), conta em ${contaEscrita(conta)} e sem o controle; ${ancoras.length} âncoras à vista, todas com destino`);
    },
    // Onde clicar de verdade num elemento (o meio dele), depois de trazê-lo para a tela
    pontoDe(seletor, indice) {
      const el = $$(seletor)[indice || 0];
      if (!el) return null;
      el.scrollIntoView({ block: 'center', behavior: 'instant' });
      const c = el.getBoundingClientRect();
      return { x: Math.round(c.left + Math.min(c.width / 2, 60)), y: Math.round(c.top + c.height / 2) };
    },
    // Depois de um clique de verdade num link para #seção, sem JavaScript: o navegador levou até lá?
    chegouA(id) {
      const alvo = document.getElementById(id);
      const y = alvo ? Math.round(alvo.getBoundingClientRect().top) : NaN;
      const ok = location.hash === '#' + id && y > -6 && y < innerHeight * 0.5;
      return r(ok, `o endereço ficou com ${location.hash || '(sem #)'} e a seção #${id} começa a ${y} px do alto da tela`);
    },
    duvidaAberta(indice) {
      const p = $$('.pergunta')[indice];
      return !!p && p.open && respostaAVista(p) > 40;
    },

    async arquivo() {
      const c = await this.carregou();
      await document.fonts.ready;
      const letra = document.fonts.check('800 1em Montserrat');
      return r(c.ok && letra, `${c.detalhe}; Montserrat: ${letra ? 'carregada' : 'NÃO carregou'}`);
    },
  };
})();
