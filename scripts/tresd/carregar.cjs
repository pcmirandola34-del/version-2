// Homio Stay: quanto tempo o 3D do topo leva para aparecer, etapa por etapa
//
//   node scripts/tresd/carregar.cjs                     mede esta pasta, menos de um minuto
//   node scripts/tresd/carregar.cjs --pasta C:/Temp/x   mede outra cópia da página
//   node scripts/tresd/carregar.cjs computador          só uma das situações (ou celular)
//   node scripts/tresd/carregar.cjs --fotos             grava também o topo a cada meio segundo,
//                                                       em .tmp/carregar/
//
// Abre a página do zero, sem nada guardado, em duas situações: num computador com internet
// de 20 Mb/s e num celular simulado (processador quatro vezes mais lento, 8 Mb/s). Os
// arquivos vão compactados, como na Vercel. São três aberturas de cada, e vale a do meio.
// Os tempos são em milésimos de segundo, contados da abertura:
//   imagem    a imagem da maquete chegou
//   visível   a pousada apareceu na tela, em imagem ou em 3D
//   pedido    a página pediu o arquivo 3D
//   chegou    o arquivo 3D chegou
//   3D        a tela 3D entrou no lugar da imagem
//   pronto    todas as janelas da pousada acesas: a cena está como na imagem
//   travou    o maior tempo em que a página ficou sem responder
// Rodar com o computador livre: aqui se mede tempo.
const fs = require('fs'); const path = require('path');
const { abrir, esperar, servir, RAIZ } = require('../chrome.cjs');
const FOTOS = process.argv.includes('--fotos'); const PASTA = path.join(RAIZ, '.tmp', 'carregar');
const SITUACOES = {
  computador: { tela: { width: 1366, height: 800, deviceScaleFactor: 1 }, cpu: 1, mbps: 20, espera: 30 },
  celular: { tela: { width: 390, height: 844, deviceScaleFactor: 3, isMobile: true, hasTouch: true }, cpu: 4, mbps: 8, espera: 70 },
};
const SO = Object.keys(SITUACOES).filter((n) => process.argv.includes(n));
const COLUNAS = ['imagem', 'visível', 'pedido', 'chegou', '3D', 'pronto', 'travou'];

// Entra antes da página e anota a hora de cada etapa
const espiao = () => {
  const h = window.__h = { travou: 0, partes: {} };
  new PerformanceObserver((l) => l.getEntries().forEach((e) => { h.travou = Math.max(h.travou, e.duration); })).observe({ type: 'longtask', buffered: true });
  new MutationObserver(() => { if (!h['3D'] && document.querySelector('.palco--topo.palco--vivo')) h['3D'] = performance.now(); }).observe(document, { subtree: true, attributes: true, attributeFilter: ['class'] });
  const olhar = () => {
    const palco = document.querySelector('.palco--topo'); const img = palco && palco.querySelector('img');
    if (img && img.complete && img.naturalWidth && performance.getEntriesByType('paint').length && getComputedStyle(palco).opacity > 0.5) h['visível'] = performance.now(); else requestAnimationFrame(olhar);
  };
  requestAnimationFrame(olhar);
  let guardado;
  Object.defineProperty(window, 'MaqueteStay', { configurable: true, get: () => guardado, set(v) {
    guardado = { criar(...a) {
      const t0 = performance.now(); const m = v.criar(...a); h.partes.criar = performance.now() - t0;
      if (m.preparar) { const pr = m.preparar; m.preparar = () => { const t = performance.now(); const fim = pr(); h.partes.pedir = performance.now() - t; return fim.then(() => { h.partes.preparar = performance.now() - t; }); }; }
      const ir = m.ir; m.ir = (...b) => { const t = performance.now(); ir(...b); h.partes.primeiro ??= performance.now() - t; };
      const q = m.quadro; let n = 0;
      m.quadro = (dt, ja) => { const t = performance.now(); q(dt, ja); n += 1; if (n < 4) h.partes['quadro ' + n] = performance.now() - t; if (!h.pronto && h['3D'] && m.medidas().acesas > 0.95) h.pronto = performance.now(); };
      return m;
    } };
  } });
};

async function uma(nav, site, nome, vez) {
  const s = SITUACOES[nome]; const ctx = await nav.createBrowserContext(); const p = await ctx.newPage();
  await p.setViewport(s.tela); await p.evaluateOnNewDocument(espiao); await p.emulateCPUThrottling(s.cpu);
  await p.emulateNetworkConditions({ download: s.mbps * 125000, upload: s.mbps * 60000, latency: s.espera });
  const fotos = []; const t0 = Date.now(); const ida = p.goto(site.url, { waitUntil: 'domcontentloaded', timeout: 20000 });
  if (FOTOS && vez === 0) {
    fs.mkdirSync(PASTA, { recursive: true });
    for (let i = 1; i <= 12; i++) { await esperar(Math.max(0, i * 500 - (Date.now() - t0))); fotos.push(p.screenshot({ path: path.join(PASTA, `${nome}-${String(i * 500).padStart(4, '0')}.png`) }).catch(() => {})); }
  }
  await ida; await Promise.all(fotos);
  await p.waitForFunction(() => window.__h.pronto, { timeout: 20000 }).catch(() => {});
  const r = await p.evaluate(() => {
    const de = (t) => performance.getEntriesByType('resource').find((e) => t.test(e.name)); const h = window.__h;
    const img = de(/tresd\/topo-/); const arq = de(/tresd\/maquete/);
    return { imagem: img && img.responseEnd, 'visível': h['visível'], pedido: arq && arq.startTime, chegou: arq && arq.responseEnd, '3D': h['3D'], pronto: h.pronto, travou: h.travou, partes: h.partes };
  });
  await ctx.close(); return r;
}

(async () => {
  const site = await servir(RAIZ, { compactar: true }); const nav = await abrir({ args: ['--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'] });
  const meio = (l) => { const o = l.filter((v) => v != null).sort((a, b) => a - b); return o.length ? o[Math.floor(o.length / 2)].toFixed(0) : 'nunca'; };
  try {
    console.log(''.padEnd(12) + COLUNAS.map((c) => c.padStart(9)).join(''));
    for (const nome of SO.length ? SO : Object.keys(SITUACOES)) {
      const r = []; for (let i = 0; i < 3; i++) r.push(await uma(nav, site, nome, i));
      console.log(nome.padEnd(12) + COLUNAS.map((c) => meio(r.map((x) => x[c])).padStart(9)).join(''));
      console.log('            montagem: ' + Object.keys(r[0].partes).map((k) => `${k} ${meio(r.map((x) => x.partes[k]))}`).join(', '));
    }
  } finally { await nav.close(); await site.fechar(); }
})();
