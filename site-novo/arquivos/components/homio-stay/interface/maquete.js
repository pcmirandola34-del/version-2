// Gerado de interface/maquete.js do repositório landing-aura-for-stay (scripts/site-novo/gerar.cjs).
//
// Homio Stay, sistema de interface: maquete
//
// A pousada em 3D. O modelo mora em scripts/tresd/ e chega pronto num arquivo só
// (assets/tresd/maquete.js). Daqui saem três coisas:
//
//   - O passo da vez de "Um dia na hospedagem": conforme a leitura desce, a seção
//     ganha data-hora (canais, mensagens, limpeza, tarifas, financeiro), que muda a
//     cor do céu, a linha da jornada e a imagem. Isto funciona sem 3D nenhum.
//   - A tela 3D. É uma só para a página toda e muda de lugar: fica no palco (.palco)
//     que está à vista. Cada palco tem uma imagem do mesmo modelo, com a mesma câmera,
//     e ela só se apaga quando a tela já desenhou.
//   - A pressa. O arquivo 3D é pedido assim que a página se monta, a placa de vídeo se
//     prepara em segundo plano, e no topo a cena entra já acesa, igual à imagem.
//   - O freio. Fora da tela, ou com a aba escondida, nada é desenhado; parada, ou com
//     o dedo rolando a página, a cena anda a meia velocidade. Se o aparelho não
//     acompanha, a tela perde definição. Se nem assim, entra a imagem, e a maquete
//     tenta mais uma vez depois de 10 segundos: a lentidão pode ter sido de outro
//     programa. Na segunda, fica a imagem até o fim da visita. Também fica a imagem sem placa de vídeo, com "reduzir movimento" e com
//     economia de dados ligada.

export default function maquete(H) {
  const dia = H.achar('.dia');
  const passos = H.acharTodos('.frente[data-passo]');
  let hora = '';
  let aoMudarHora = () => {};

  /* ── O passo da vez ──────────────────────────────────────────────── */

  if (dia && passos.length) {
    const fixo = H.achar('.dia__fixo');
    H.quadro.registrar({
      ler() {
        // A linha de leitura: o meio do espaço em que os passos aparecem. Com o quadro
        // no alto (tablet e celular), é o meio do que sobra embaixo dele
        const quadro = fixo.getBoundingClientRect();
        const emCima = quadro.width > dia.clientWidth * 0.8;
        const linha = emCima ? (Math.max(quadro.bottom, 0) + window.innerHeight) / 2 : window.innerHeight * 0.55;
        let vez = passos[0];
        passos.forEach((p) => { if (p.getBoundingClientRect().top <= linha) vez = p; });
        return vez.dataset.passo;
      },
      escrever(nova) {
        if (nova === hora) return;
        hora = nova;
        dia.dataset.hora = nova;
        aoMudarHora();
      },
    });
    H.aoSair(() => dia.removeAttribute('data-hora'));
  }

  /* ── A tela 3D ───────────────────────────────────────────────────── */

  const palcos = H.acharTodos('.palco[data-cena]');
  const comEndereco = palcos.find((p) => p.dataset.maquete);
  const economia = navigator.connection && navigator.connection.saveData;
  if (!comEndereco || H.midia.reduzir.matches || economia || !('IntersectionObserver' in window) || !('WebGL2RenderingContext' in window)) return;

  const NITIDEZ = [1.5, 1, 0.75]; // pontos desenhados por ponto da tela, do melhor ao mais leve
  const LENTO = 34;               // ms por quadro: acima disso, em média, alivia
  const AMOSTRA = 30;             // quadros por medida, ou
  const PRAZO = 1500;             // ms, o que vier antes: a 3 quadros por segundo, 30 levariam 10 s
  const SOSSEGO = H.midia.comMouse.matches ? 6500 : 2600; // ms até a cena parada baixar o ritmo

  const naTela = new Map();
  let modelo = null;
  let tela = null;
  let palco = null;      // onde a tela está
  let nivel = 0;
  let quadro = 0;
  let ultimo = 0;
  let desde = 0;         // quando a cena mudou pela última vez
  let pulo = false;
  let soma = 0;
  let contados = 0;
  let acabou = false;
  let folga = 0;         // o respiro depois de uma lentidão: até ele acabar, fica a imagem
  let folgas = 0;
  let ajeitar = 0;

  const cenaDe = (p) => (p.dataset.cena === 'dia' ? hora || 'canais' : p.dataset.cena);
  // Com o dedo na tela, rolar vem primeiro: a maquete desenha um quadro sim, outro não
  let yAntes = 0;
  let rolou = -1e3;
  if (!H.midia.comMouse.matches) {
    H.quadro.registrar({ ler: () => window.scrollY, escrever(y) { if (y !== yAntes) { yAntes = y; rolou = performance.now(); } } });
  }

  const nitidez = () => Math.min(window.devicePixelRatio || 1, NITIDEZ[nivel]);

  function medir() {
    if (!modelo || !palco) return;
    const largura = palco.clientWidth;
    const altura = palco.clientHeight;
    if (largura && altura) modelo.tamanho(largura, altura, nitidez());
  }

  function apagar() {
    if (quadro) H.semQuadro(quadro);
    quadro = 0;
    ultimo = 0;
    soma = 0;
    contados = 0;
  }

  // Fica a imagem, e a maquete não volta mais nesta visita
  function desistir() {
    if (acabou) return;
    acabou = true;
    apagar();
    palcos.forEach((p) => p.classList.remove('palco--vivo'));
    if (tela) tela.remove();
    if (modelo) { try { modelo.destruir(); } catch (e) { /* a placa já se foi */ } }
    modelo = null;
  }

  // Conta só os quadros seguidos: a meia velocidade não entra na média
  function aliviar(ms) {
    soma += Math.min(ms, 250); // uma pausa isolada pesa pouco; todas longas é aparelho lento
    contados += 1;
    if (contados < AMOSTRA && (soma < PRAZO || contados < 6)) return;
    const media = soma / contados;
    soma = 0;
    contados = 0;
    if (media <= LENTO) return;
    // Lento demais vai direto ao nível mais leve: a decisão sai antes de a cena sossegar
    if (nivel < NITIDEZ.length - 1) { nivel = media > LENTO * 1.6 ? NITIDEZ.length - 1 : nivel + 1; medir(); } else descansar();
  }

  // A lentidão pode ser de outro programa, e passar: na primeira vez a imagem entra no lugar
  // e a maquete tenta de novo dali a pouco. Na segunda, fica a imagem
  function descansar() {
    if (folgas) { desistir(); return; }
    folgas = 1;
    apagar();
    if (palco) palco.classList.remove('palco--vivo');
    palco = null;
    tela.remove();
    folga = H.depois(() => { folga = 0; mudarDePalco(); }, 10000);
  }

  function desenhar(agora) {
    quadro = 0;
    if (!modelo || !palco || !naTela.get(palco) || document.hidden) { apagar(); return; }
    const parada = agora - desde > SOSSEGO;
    const alterna = parada || agora - rolou < 150;
    pulo = alterna && !pulo;
    if (!pulo) {
      const ms = ultimo ? agora - ultimo : 16;
      ultimo = agora;
      try { modelo.quadro(ms / 1000); } catch (e) { desistir(); return; }
      if (!alterna) aliviar(ms);
    }
    if (!acabou) quadro = H.noQuadro(desenhar);
  }

  function andar() {
    if (!quadro && modelo && palco && naTela.get(palco) && !document.hidden) quadro = H.noQuadro(desenhar);
  }

  // Leva a tela para o palco à vista. Ela já chega com a cena de lá pronta
  function mudarDePalco() {
    if (!modelo || folga) return;
    const novo = palcos.find((p) => naTela.get(p)) || null;
    if (!novo) { apagar(); return; }
    if (novo !== palco) {
      if (palco) palco.classList.remove('palco--vivo');
      palco = novo;
      palco.appendChild(tela);
      medir();
      modelo.ir(cenaDe(palco), true);
      if (palco.dataset.cena === 'agendar') modelo.recomecar(); // as janelas acendem uma a uma
      desde = performance.now();
      palco.classList.add('palco--vivo');
    }
    andar();
  }

  aoMudarHora = () => {
    if (!modelo || !palco || palco.dataset.cena !== 'dia') return;
    modelo.ir(hora);
    desde = performance.now();
    andar();
  };

  function montar() {
    if (acabou || tela || !window.MaqueteStay) return;
    tela = document.createElement('canvas');
    tela.className = 'palco__tela';
    const pequena = Math.min(window.innerWidth, window.innerHeight) < 700;
    let nova = null;
    try {
      nova = window.MaqueteStay.criar(tela, { sombra: pequena ? 1024 : 2048, dpr: nitidez() });
    } catch (e) { // sem placa de vídeo que dê conta
      acabou = true;
      return;
    }
    H.escutar(tela, 'webglcontextlost', (e) => { e.preventDefault(); desistir(); });
    // Enquanto a placa se prepara, a página responde e a imagem continua no lugar
    const ligar = () => {
      if (acabou) { try { nova.destruir(); } catch (e) { /* a placa já se foi */ } return; }
      modelo = nova;
      mudarDePalco();
    };
    nova.preparar().then(ligar, ligar);
  }

  // Montar a cena ocupa a página por um instante. Espera a letra do título chegar (ou um
  // segundo) e a entrada do topo começar: dali em diante ela anda sozinha
  function montarNaHora() {
    const depois = () => H.noQuadro(() => H.noQuadro(montar));
    const letra = document.fonts && document.fonts.load ? document.fonts.load('800 1em Montserrat') : Promise.resolve();
    Promise.race([letra, new Promise((ok) => H.depois(ok, 1000))]).then(depois, depois);
  }

  function pedir() {
    if (window.MaqueteStay) { montarNaHora(); return; }
    const arquivo = document.createElement('script');
    arquivo.src = comEndereco.dataset.maquete;
    arquivo.async = true;
    H.escutar(arquivo, 'load', montarNaHora);
    H.escutar(arquivo, 'error', () => { acabou = true; });
    document.head.appendChild(arquivo);
    H.aoSair(() => arquivo.remove());
  }

  const vigia = H.observar(new IntersectionObserver((entradas) => {
    entradas.forEach((e) => naTela.set(e.target, e.isIntersecting));
    mudarDePalco();
  }));
  palcos.forEach((p) => vigia.observe(p));

  H.escutar(window, 'resize', () => {
    H.desistir(ajeitar);
    ajeitar = H.depois(medir, 60);
  });
  H.escutar(document, 'visibilitychange', andar);
  if (H.midia.reduzir.addEventListener) H.escutar(H.midia.reduzir, 'change', () => { if (H.midia.reduzir.matches) desistir(); });
  H.aoSair(desistir);

  // Já: o arquivo chega enquanto a imagem e a letra chegam, e o texto não espera por ele
  pedir();
}
