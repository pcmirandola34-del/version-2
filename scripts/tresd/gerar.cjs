// Homio Stay: junta a maquete 3D num arquivo só, assets/tresd/maquete.js
//
//   npm ci --prefix scripts/tresd        (uma vez neste computador)
//   node scripts/tresd/gerar.cjs         grava o arquivo e diz o tamanho
//   node scripts/tresd/gerar.cjs --conferir   só diz se ele está em dia
//
// O modelo mora em modelo.js, texturas.js e cena.js, nesta pasta. O esbuild junta os três com as
// partes usadas do three.js. A licença dele (MIT) pede o texto inteiro junto do que se
// distribui: por isso ela vai no começo do arquivo gerado. A página
// carrega o arquivo pronto e continua sem etapa de build. O teto é de 200 KB
// compactados: passou disso, a ferramenta sai com erro.
const fs = require('fs'); const path = require('path'); const zlib = require('zlib');
const RAIZ = path.resolve(__dirname, '..', '..'); const SAIDA = path.join(RAIZ, 'assets', 'tresd', 'maquete.js'); const TETO = 200;
const LICENCA = fs.readFileSync(path.join(__dirname, 'node_modules', 'three', 'LICENSE'), 'utf8').replace(/\r\n/g, '\n').replace('©', '(c)').trim();
const r = require('esbuild').buildSync({ entryPoints: [path.join(__dirname, 'entrada.js')], bundle: true, minify: true, write: false, format: 'iife', globalName: 'MaqueteStay', target: ['es2020'], legalComments: 'none',
  banner: { js: `/* Homio Stay: a maquete 3D. Arquivo gerado por scripts/tresd/gerar.cjs, nao editar a mao.\nInclui partes do three.js, sob esta licenca:\n\n${LICENCA}\n*/` } });
const novo = Buffer.from(r.outputFiles[0].contents); const kb = (n) => (n / 1000).toFixed(0) + ' KB';
const gz = zlib.gzipSync(novo, { level: 9 }).length; const br = zlib.brotliCompressSync(novo).length;
if (process.argv.includes('--conferir')) {
  const igual = fs.existsSync(SAIDA) && fs.readFileSync(SAIDA).equals(novo);
  console.log(igual ? 'Maquete em dia.' : 'A maquete ficou para trás: rodar node scripts/tresd/gerar.cjs'); process.exit(igual ? 0 : 1);
}
fs.mkdirSync(path.dirname(SAIDA), { recursive: true }); fs.writeFileSync(SAIDA, novo);
console.log(`assets/tresd/maquete.js: ${kb(novo.length)}, compactado ${kb(gz)} (gzip) ou ${kb(br)} (brotli, o da Vercel). Teto: ${TETO} KB.`);
if (gz > TETO * 1000) { console.error('Passou do teto.'); process.exit(1); }
