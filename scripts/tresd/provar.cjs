// Homio Stay: prova a maquete 3D rodando na página, no Chrome sem janela
//
//   node scripts/tresd/provar.cjs            mede e confere, pouco mais de um minuto
//   node scripts/tresd/provar.cjs --freio    só o freio (as trocas pela imagem)
//   node scripts/tresd/provar.cjs --medida   só os quadros por segundo
//   node scripts/tresd/provar.cjs --fotos    grava também uma foto de cada cena ao vivo,
//                                            em .tmp/fotos/vivo-<cena>-<largura>.png
//
// Diz quantos quadros por segundo a maquete faz em cada cena, no computador e num
// celular simulado (tela de 390 px, processador quatro vezes mais lento), e confere o
// freio: fora da tela e com a aba escondida nada é desenhado; se a placa de vídeo cai, se
// o aparelho não acompanha, se o arquivo não chega, sem placa ou com "reduzir movimento",
// fica a imagem. Rodar com o computador livre: aqui se mede tempo.
const fs = require('fs'); const path = require('path');
const { abrir, esperar, servir, RAIZ } = require('../chrome.cjs');
const SO_FREIO = process.argv.includes('--freio'); const SO_MEDIDA = process.argv.includes('--medida');
const FOTOS = process.argv.includes('--fotos'); const PASTA = path.join(RAIZ, '.tmp', 'fotos');
const MINIMO = { computador: 50, celular: 30 };
const ARGS = ['--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'];
let falhas = 0;
const conta = (ok, texto) => { if (!ok) falhas += 1; console.log(`${ok ? '  ok   ' : '  FALHA'} ${texto}`); };

// Entra antes da página: conta os quadros que a maquete desenha e, se pedido, a deixa lenta
const espiao = (demora) => {
  window.__q = []; window.__demora = demora; let guardado;
  Object.defineProperty(window, 'MaqueteStay', { configurable: true, get: () => guardado, set(v) {
    const criar = v.criar;
    guardado = { criar(...a) { const m = criar(...a); const q = m.quadro; m.quadro = (dt, ja) => { const t = performance.now(); if (window.__demora) while (performance.now() - t < window.__demora); q(dt, ja); window.__q.push(t); }; window.__m = m; return m; } };
  } });
};
const estado = (p) => p.evaluate(() => ({ vivo: document.querySelectorAll('.palco--vivo').length, tela: document.querySelectorAll('canvas.palco__tela').length, foto: getComputedStyle(document.querySelector('.palco--topo .palco__foto')).opacity, cena: window.__m ? window.__m.estado() : null, pedido: performance.getEntriesByType('resource').some((r) => r.name.endsWith('tresd/maquete.js')) }));
async function novaPagina(nav, site, { largura = 1366, altura = 800, escala = 1, cpu = 1, demora = 0, reduzir = false, antes } = {}) {
  const ctx = await nav.createBrowserContext(); const p = await ctx.newPage(); p.erros = []; p.on('pageerror', (e) => p.erros.push(e.message));
  await p.setViewport({ width: largura, height: altura, deviceScaleFactor: escala, isMobile: largura < 700, hasTouch: largura < 700 });
  if (reduzir) await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await p.evaluateOnNewDocument(espiao, demora); if (antes) await antes(p);
  if (cpu > 1) await p.emulateCPUThrottling(cpu);
  await p.goto(site.url, { waitUntil: 'load' });
  return p;
}
// Entrou: está ligada, ou já desenhou e saiu antes de a página terminar de carregar (aparelho lento)
const acordar = (p, ms = 15000) => p.waitForFunction(() => document.querySelector('.palco--vivo') || window.__q.length > 0, { timeout: ms }).then(() => true, () => false);
const rolar = (p, seletor, bloco = 'center') => p.evaluate((s, b) => document.querySelector(s).scrollIntoView({ block: b, behavior: 'instant' }), seletor, bloco);

async function medir(nav, site, nome, opcoes) {
  const p = await novaPagina(nav, site, opcoes); console.log(`\n${nome}`);
  conta(await acordar(p), 'a maquete entra depois da página carregada');
  if (nome === 'computador') console.log('         placa: ' + await p.evaluate(() => { const g = document.querySelector('.palco__tela').getContext('webgl2'); const e = g.getExtension('WEBGL_debug_renderer_info'); return e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : '?'; }));
  const cenas = [['topo', '.palco--topo'], ...['canais', 'mensagens', 'limpeza', 'tarifas', 'financeiro'].map((c) => [c, `.frente[data-passo="${c}"]`]), ['agendar', '.palco--agendar']];
  for (const [cena, seletor] of cenas) {
    await rolar(p, seletor, cena === 'topo' ? 'end' : seletor.startsWith('.frente') && opcoes.largura < 961 ? 'end' : 'center'); await esperar(500);
    const r = await p.evaluate(async () => { const de = performance.now(); window.__q.length = 0; await new Promise((f) => setTimeout(f, 1500)); const q = window.__q; let pior = 0; q.forEach((t, i) => { if (i) pior = Math.max(pior, t - q[i - 1]); }); return { qps: q.length / ((performance.now() - de) / 1000), pior }; });
    const e = await estado(p);
    conta(e.cena === cena && e.vivo === 1 && e.tela === 1 && r.qps >= MINIMO[nome], `${cena.padEnd(11)} ${r.qps.toFixed(0).padStart(3)} quadros por segundo, o mais demorado ${r.pior.toFixed(0)} ms${e.cena === cena ? '' : `, mas a cena é ${e.cena}`}`);
    if (FOTOS) { fs.mkdirSync(PASTA, { recursive: true }); await esperar(1400); await p.screenshot({ path: path.join(PASTA, `vivo-${cena}-${opcoes.largura || 1366}.png`) }); }
  }
  await rolar(p, '#planos'); await esperar(400);
  conta(await p.evaluate(async () => { window.__q.length = 0; await new Promise((f) => setTimeout(f, 900)); return window.__q.length; }) === 0, 'fora da tela, nada é desenhado');
  conta(!p.erros.length, `sem erro na página${p.erros.length ? ': ' + p.erros[0] : ''}`);
  await p.browserContext().close();
}

const casos = {
  async 'aba escondida: para, e volta quando reaparece'(nav, site) {
    const p = await novaPagina(nav, site); await acordar(p);
    const n = await p.evaluate(async () => {
      const espera = (ms) => new Promise((f) => setTimeout(f, ms)); let some = true;
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => some }); document.dispatchEvent(new Event('visibilitychange')); await espera(200);
      window.__q.length = 0; await espera(600); const parada = window.__q.length; some = false; document.dispatchEvent(new Event('visibilitychange')); await espera(600); return [parada, window.__q.length];
    }); return [n[0] === 0 && n[1] > 3, `${n[0]} quadros escondida, ${n[1]} ao voltar`, p];
  },
  async 'a placa de vídeo cai: fica a imagem'(nav, site) {
    const p = await novaPagina(nav, site); await acordar(p); await esperar(600);
    const havia = await p.evaluate(() => { const t = document.querySelector('.palco__tela'); if (t) t.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext(); return !!t; });
    if (!havia) return [false, 'a maquete não estava ligada: computador ocupado? Repetir com ele livre', p]; await esperar(1200);
    const e = await estado(p); return [e.vivo === 0 && e.tela === 0 && e.foto === '1', JSON.stringify(e), p];
  },
  async 'aparelho que não acompanha: perde definição e depois dá lugar à imagem'(nav, site) {
    const p = await novaPagina(nav, site, { demora: 60 }); const entrou = await acordar(p);
    const saiu = await p.waitForFunction(() => !document.querySelector('canvas.palco__tela'), { timeout: 25000 }).then(() => true, () => false); await esperar(900);
    const e = await estado(p); return [entrou && saiu && e.foto === '1', JSON.stringify(e), p];
  },
  async 'lentidão que passa: entra a imagem, e a maquete volta sozinha'(nav, site) {
    const p = await novaPagina(nav, site, { demora: 90 }); const entrou = await acordar(p);
    const saiu = await p.waitForFunction(() => !document.querySelector('canvas.palco__tela'), { timeout: 15000 }).then(() => true, () => false);
    await p.evaluate(() => { window.__demora = 0; });
    const voltou = await p.waitForFunction(() => document.querySelector('.palco--vivo canvas.palco__tela'), { timeout: 15000 }).then(() => true, () => false);
    const e = await estado(p); return [entrou && saiu && voltou, JSON.stringify({ entrou, saiu, voltou, ...e }), p];
  },
  // Com cada quadro levando um terço de segundo a maquete ficava ligada: o freio tomava todos por pausas
  async 'aparelho muito lento (3 quadros por segundo): dá lugar à imagem em até 12 s'(nav, site) {
    const p = await novaPagina(nav, site, { demora: 330 }); const entrou = await acordar(p); const t0 = Date.now();
    const saiu = await p.waitForFunction(() => !document.querySelector('canvas.palco__tela'), { timeout: 12000 }).then(() => true, () => false);
    const e = await estado(p); return [entrou && saiu, `${Date.now() - t0} ms, ${JSON.stringify(e)}`, p];
  },
  async 'reduzir movimento: o arquivo 3D nem é pedido'(nav, site) {
    const p = await novaPagina(nav, site, { reduzir: true }); await esperar(2200); const e = await estado(p); return [!e.pedido && e.vivo === 0 && e.foto === '1', JSON.stringify(e), p];
  },
  async 'sem placa de vídeo: fica a imagem, sem erro'(nav, site) {
    const p = await novaPagina(nav, site, { antes: (q) => q.evaluateOnNewDocument(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a); }; }) });
    await esperar(2600); const e = await estado(p); return [e.vivo === 0 && e.foto === '1' && !p.erros.length, JSON.stringify(e) + p.erros.join(), p];
  },
  async 'o arquivo não chega: fica a imagem'(nav, site) {
    const p = await novaPagina(nav, site, { antes: async (q) => { await q.setRequestInterception(true); q.on('request', (r) => (r.url().endsWith('maquete.js') && r.url().includes('tresd') ? r.abort() : r.continue())); } });
    await esperar(2600); const e = await estado(p); return [e.vivo === 0 && e.foto === '1' && !p.erros.length, JSON.stringify(e), p];
  },
  async 'a janela muda de tamanho: a tela acompanha'(nav, site) {
    const p = await novaPagina(nav, site); await acordar(p); await p.setViewport({ width: 820, height: 1000, deviceScaleFactor: 1 }); await esperar(700);
    const m = await p.evaluate(() => { const t = document.querySelector('.palco__tela'); return t ? [t.width / t.height, t.clientWidth / t.clientHeight] : [0, 1]; }); return [Math.abs(m[0] - m[1]) < 0.02, m.map((v) => v.toFixed(3)).join(' e '), p];
  },
};

(async () => {
  const site = await servir(); let nav = await abrir({ args: ARGS });
  try {
    if (!SO_FREIO) await medir(nav, site, 'computador', {});
    if (!SO_FREIO) await medir(nav, site, 'celular', { largura: 390, altura: 844, escala: 3, cpu: 4 });
    console.log('\nfreio');
    const nomes = SO_MEDIDA ? [] : Object.keys(casos);
    for (let i = 0; i < nomes.length; i += 3) for (const [nome, [ok, detalhe, p]] of await Promise.all(nomes.slice(i, i + 3).map(async (n) => [n, await casos[n](nav, site)]))) { conta(ok, `${nome}${ok ? '' : ': ' + detalhe}`); await p.browserContext().close(); }
  } finally { await nav.close(); await site.fechar(); }
  console.log(falhas ? `\n${falhas} falha(s).` : '\nTudo certo.'); process.exit(falhas ? 1 : 0);
})();
