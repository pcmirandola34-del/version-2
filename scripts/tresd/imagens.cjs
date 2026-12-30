// Homio Stay: fotografa a maquete 3D e grava as imagens que a página usa
//
//   node scripts/tresd/imagens.cjs            refaz todas, em assets/tresd/*.webp
//   node scripts/tresd/imagens.cjs topo uma   só as que têm esse nome
//
// Nas de "Um dia" para tela estreita, a maquete sai inteira, com uma folga em volta: o
// quadro de lá muda de formato conforme o aparelho, e a imagem não pode aparecer cortada.
// São três famílias: a imagem de espera de cada cena ao vivo (é a que fica quando não
// há 3D), as duas do interruptor (apagada e acesa) e as três de "Para quem". Rodar
// depois de mexer em modelo.js, texturas.js, cena.js ou perfis.js, junto com o gerar.cjs.
const fs = require('fs'); const path = require('path');
const { abrir, PROJETO } = require('../chrome.cjs');
const PASTA = path.join(PROJETO, 'assets', 'tresd');
const CENAS = [];
for (const e of ['topo', 'apagada', 'acesa', 'agendar']) CENAS.push([`${e}-1600`, e, 800, 330, 2], [`${e}-780`, e, 390, 300, 2]);
for (const e of ['canais', 'mensagens', 'limpeza', 'tarifas', 'financeiro']) CENAS.push([`dia-${e}-1200`, e, 600, 440, 2], [`dia-${e}-780`, e, 390, 215, 2, e === 'mensagens' ? 1 : 1.1]);
const PERFIS = ['uma', 'varias', 'rede'].map((q) => [`${q}-800`, q, 400, 270, 2]);

(async () => {
  const so = process.argv.slice(2); const quer = ([n, e]) => !so.length || so.includes(e) || so.includes(n);
  const codigo = require('esbuild').buildSync({ entryPoints: [path.join(__dirname, 'perfis.js')], bundle: true, minify: true, write: false, format: 'iife', globalName: 'M3', target: ['es2020'] }).outputFiles[0].text;
  fs.mkdirSync(PASTA, { recursive: true });
  const nav = await abrir({ largura: 1000, altura: 700, args: ['--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'] });
  try {
    const p = await nav.newPage(); p.on('pageerror', (e) => { console.error(e.message); process.exitCode = 1; });
    await p.setContent('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@800&display=block"><p style="font:800 20px Montserrat">R$ 480</p><canvas></canvas>');
    await p.evaluate(() => document.fonts.load('800 54px Montserrat').then(() => document.fonts.ready));
    await p.addScriptTag({ content: codigo });
    const gravar = (n, url) => { const b = Buffer.from(url.split(',')[1], 'base64'); fs.writeFileSync(path.join(PASTA, n + '.webp'), b); console.log(`${(n + '.webp').padEnd(22)} ${(b.length / 1000).toFixed(0)} KB`); };
    for (const c of CENAS.filter(quer)) gravar(c[0], await p.evaluate((e, w, h, d, folga = 1) => { const cv = document.createElement('canvas'); const m = M3.criar(cv, { sombra: 4096, dpr: d, folga }); m.tamanho(w, h, d); m.ir(e, true); m.quadro(0.0001, true); m.quadro(0.0001, true); const u = cv.toDataURL('image/webp', 0.45); m.destruir(); return u; }, ...c.slice(1)));
    for (const c of PERFIS.filter(quer)) gravar(c[0], await p.evaluate((q, w, h, d) => M3.perfil(document.createElement('canvas'), q, w, h, d), ...c.slice(1)));
  } finally { await nav.close(); }
})();
