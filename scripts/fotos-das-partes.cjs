// Fotografa cada parte da página com o movimento e a maquete 3D ligados, na ordem em
// que a pessoa vê: o topo, o problema apagado e aceso, os cinco passos de "Um dia", e
// as outras seções, tela por tela.
//
//   node scripts/fotos-das-partes.cjs                      em 1366 x 768, português
//   node scripts/fotos-das-partes.cjs --largura 390 --altura 844
//   node scripts/fotos-das-partes.cjs --ingles
//   node scripts/fotos-das-partes.cjs --projeto            só as fotos de projetos/versao-2/fotos/,
//                                                          em 1366 x 768, em JPEG
//   node scripts/fotos-das-partes.cjs --folha-celular      junta cinco das fotos de 390 px, já tiradas,
//                                                          em projetos/versao-2/fotos/16-celular.jpg
//
// As fotos vão para .tmp/partes/<idioma>-<largura>/NN-nome.png. Até 1024 px de largura o
// Chrome imita um aparelho de toque. Sai com código 1 se a página der erro de JavaScript.
// O scripts/foto.cjs tira uma foto avulsa; este, a página inteira viva.

const fs = require('fs');
const path = require('path');
const { abrir, esperar, servir, RAIZ } = require('./chrome.cjs');

const args = process.argv.slice(2);
const numero = (nome, padrao) => { const i = args.indexOf(`--${nome}`); return i > -1 ? Number(args[i + 1]) : padrao; };
const projeto = args.includes('--projeto');
const ingles = args.includes('--ingles');
const largura = numero('largura', 1366);
const altura = numero('altura', 768);
const pasta = projeto ? path.join(RAIZ, 'projetos', 'versao-2', 'fotos') : path.join(RAIZ, '.tmp', 'partes', `${ingles ? 'en' : 'pt'}-${largura}`);
// As fotos do projeto e o nome de cada uma no documento
const DO_PROJETO = { topo: '01-topo', 'problema-apagado': '02-problema-apagado', 'problema-aceso': '03-problema-aceso', 'dia-canais': '04-dia-canais', 'dia-mensagens': '05-dia-mensagens', 'dia-limpeza': '06-dia-limpeza', 'dia-tarifas': '07-dia-tarifas', 'dia-financeiro': '08-dia-financeiro', reservas: '09-reservas', proprietario: '10-proprietario', resultados: '11-chaves', depoimento: '12-depoimentos', 'para-quem': '13-para-quem', planos: '14-planos', agendar: '15-agendar' };

// As fotos de celular lado a lado, numa imagem só
async function folhaDoCelular() {
  const de = path.join(RAIZ, '.tmp', 'partes', 'pt-390');
  const fotos = ['topo', 'problema-aceso', 'dia-canais', 'resultados', 'planos'].map((nome) => {
    const arquivo = fs.readdirSync(de).find((a) => a.endsWith(`-${nome}.png`));
    return `<img src="data:image/png;base64,${fs.readFileSync(path.join(de, arquivo)).toString('base64')}">`;
  });
  const navegador = await abrir({ largura: 1600, altura: 684 });
  try {
    const pagina = await navegador.newPage();
    await pagina.setContent(`<style>body{margin:0;padding:24px;box-sizing:border-box;width:1600px;background:#e9e6f0;display:flex;gap:20px;align-items:flex-start}img{width:294px;border-radius:18px}</style>${fotos.join('')}`);
    await pagina.screenshot({ path: path.join(RAIZ, 'projetos', 'versao-2', 'fotos', '16-celular.jpg'), type: 'jpeg', quality: 84, fullPage: true });
  } finally { await navegador.close(); }
  console.log('projetos/versao-2/fotos/16-celular.jpg gravada.');
}

(async () => {
  if (args.includes('--folha-celular')) return folhaDoCelular();
  fs.mkdirSync(pasta, { recursive: true });
  const site = await servir();
  const navegador = await abrir({ largura, altura, args: ['--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'] });
  const erros = [];
  let n = 0;
  try {
    const pagina = await navegador.newPage();
    pagina.on('pageerror', (e) => erros.push(e.message));
    const toque = largura <= 1024;
    await pagina.setViewport({ width: largura, height: altura, deviceScaleFactor: 1, isMobile: toque, hasTouch: toque });
    await pagina.goto(site.url + (ingles ? 'en/index.html' : 'index.html'), { waitUntil: 'load' });
    await pagina.evaluate(() => document.fonts.ready.then(() => true));
    // A maquete liga depois da carga: espera até 12 s por ela
    for (let i = 0; i < 60 && !(await pagina.evaluate(() => !!document.querySelector('.palco--vivo'))); i++) await esperar(200);
    await esperar(2600);
    const foto = async (nome) => {
      if (projeto && !DO_PROJETO[nome]) return;
      n += 1;
      const arquivo = path.join(pasta, projeto ? `${DO_PROJETO[nome]}.jpg` : `${String(n).padStart(2, '0')}-${nome}.png`);
      await pagina.screenshot({ path: arquivo, captureBeyondViewport: false, ...(projeto ? { type: 'jpeg', quality: 82 } : {}) });
    };
    const ir = async (y, ms = 1700) => { await pagina.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), y); await esperar(ms); };
    const topoDe = (seletor) => pagina.evaluate((s) => Math.round(document.querySelector(s).getBoundingClientRect().top + window.scrollY), seletor);
    const cabecalho = await pagina.evaluate(() => Math.round(document.querySelector('.cabecalho').getBoundingClientRect().bottom));

    // Uma seção, tela por tela; com --projeto, só a primeira tela
    const secao = async (id) => {
      const de = (await topoDe(`#${id}`)) - (id === 'topo' ? 0 : cabecalho - 10);
      const alta = await pagina.evaluate((id) => document.getElementById(id).offsetHeight, id);
      for (let y = 0, k = 1; y < alta - 40; y += altura - cabecalho - 30, k++) {
        await ir(de + y);
        await foto(k === 1 ? id : `${id}-${k}`);
        if (projeto) break;
      }
    };
    const virar = async () => { await pagina.evaluate(() => document.querySelector('.interruptor__botao').click()); await esperar(1500); };

    await secao('topo');
    await ir((await topoDe('.problema__topo')) - cabecalho - 14, 4200); // ela se acende sozinha
    await virar();
    await foto('problema-apagado');
    await virar();
    await foto('problema-aceso');
    if (!projeto) await secao('problema');
    if (!projeto) { await ir((await topoDe('#plataforma')) - cabecalho + 10); await foto('plataforma'); }
    for (const passo of ['canais', 'mensagens', 'limpeza', 'tarifas', 'financeiro']) {
      const y = await pagina.evaluate((passo) => {
        const f = document.querySelector(`.frente[data-passo="${passo}"]`);
        const quadro = document.querySelector('.dia__fixo').getBoundingClientRect();
        const emCima = quadro.width > document.querySelector('.dia').clientWidth * 0.8;
        // No computador o passo fica no meio da altura; com a maquete no alto, logo abaixo dela
        const r = f.getBoundingClientRect();
        const alvo = emCima ? parseFloat(getComputedStyle(document.querySelector('.dia__fixo')).top || 0) + quadro.height + 18 : Math.max(96, (window.innerHeight - r.height) / 2);
        return Math.round(r.top + window.scrollY - alvo);
      }, passo);
      await ir(y, 3400); // a câmera chega e a cena acontece
      await foto(`dia-${passo}`);
    }
    for (const id of ['reservas', 'proprietario', 'resultados', 'depoimento', 'para-quem', 'planos', 'duvidas']) await secao(id);
    // O título logo abaixo do cabeçalho, para caber o máximo da pousada
    await ir((await topoDe('#agendar h2')) - cabecalho - 64, 3800);
    await foto('agendar');
    if (!projeto) { await ir(1e7, 2500); await foto('rodape'); }
    console.log(`${n} fotos em ${pasta.replace(/\\/g, '/')}; maquete: ${await pagina.evaluate(() => (document.querySelector('.palco__tela') ? 'em 3D' : 'na imagem'))}; erros de JavaScript: ${erros.length ? erros.join(' | ') : 'nenhum'}`);
  } finally {
    await navegador.close();
    await site.fechar();
  }
  process.exitCode = erros.length ? 1 : 0;
})().catch((e) => { console.error(e); process.exit(1); });
