// Homio Stay: compara os textos da versão 1 com os da página de agora
//
//   node scripts/conferir/textos-da-versao-1.cjs                 os dois idiomas
//   node scripts/conferir/textos-da-versao-1.cjs --antes <commit> outra versão de partida
//
// O combinado da versão 2 é mudar a forma e não o conteúdo. Esta ferramenta lê a versão 1
// no git, tira os textos das seções (e os rótulos para leitor de tela) e diz o que sumiu e
// o que apareceu. O que mudou de propósito está em COMBINADO, com o motivo: qualquer outra
// diferença é falha. O cabeçalho e o rodapé ficam de fora, por serem réplicas do site.
const fs = require('fs'); const path = require('path'); const { execFileSync } = require('child_process');
const { PROJETO, RAIZ } = require('../chrome.cjs');
const parse5 = require(path.join(PROJETO, 'scripts', 'site-novo', 'node_modules', 'parse5'));
const i = process.argv.indexOf('--antes'); const VERSAO_1 = i > -1 ? process.argv[i + 1] : 'b07b6ce';
const ROTULOS = new Set(['aria-label', 'aria-valuetext', 'title', 'alt', 'placeholder']);
const COMBINADO = {
  sumiu: {
    'Passar as ferramentas': 'rótulo das setas do carrossel, que deu lugar ao quadro de chaves', 'Ferramenta anterior': 'idem', 'Próxima ferramenta': 'idem',
    'Browse the features': 'idem', 'Previous feature': 'idem', 'Next feature': 'idem',
  },
  apareceu: {},
};
// Cada texto e quantas vezes ele aparece. As letras soltas do calendário também contam
function textos(html) {
  const lista = []; const achar = (no, teste) => (no.attrs && teste(no) ? no : (no.childNodes || []).reduce((a, f) => a || achar(f, teste), null));
  const andar = (no) => {
    for (const { name, value } of no.attrs || []) if (ROTULOS.has(name) && value.trim()) lista.push(value.trim());
    if (no.nodeName === '#text') { const t = no.value.replace(/\s+/g, ' ').trim(); if (/[\p{L}\p{N}]/u.test(t)) lista.push(t); }
    (no.childNodes || []).forEach(andar);
  };
  andar(achar(parse5.parse(html), (n) => n.tagName === 'main')); return lista;
}
const contar = (lista) => lista.reduce((m, t) => m.set(t, (m.get(t) || 0) + 1), new Map());
let falhas = 0;
for (const [arquivo, idioma] of [['index.html', 'português'], ['en/index.html', 'inglês']]) {
  const antes = contar(textos(execFileSync('git', ['show', `${VERSAO_1}:${arquivo}`], { cwd: PROJETO, encoding: 'utf8', maxBuffer: 1 << 26 }))); const agora = contar(textos(fs.readFileSync(path.join(RAIZ, arquivo), 'utf8')));
  const sumiu = [...antes.keys()].filter((t) => !agora.has(t)); const apareceu = [...agora.keys()].filter((t) => !antes.has(t));
  const fora = (lista, qual) => lista.filter((t) => !(t in COMBINADO[qual]));
  console.log(`${idioma}: ${antes.size} textos diferentes na versão 1, ${agora.size} agora.`);
  sumiu.concat(apareceu).filter((t) => t in COMBINADO.sumiu || t in COMBINADO.apareceu).forEach((t) => console.log(`  de propósito: "${t}" (${COMBINADO.sumiu[t] || COMBINADO.apareceu[t]})`));
  for (const t of fora(sumiu, 'sumiu')) { falhas += 1; console.log(`  SUMIU: "${t}"`); }
  for (const t of fora(apareceu, 'apareceu')) { falhas += 1; console.log(`  APARECEU: "${t}"`); }
  const vezes = [...agora].filter(([t, n]) => antes.has(t) && antes.get(t) !== n).map(([t, n]) => `"${t}" ${antes.get(t)}→${n}`);
  if (vezes.length) console.log(`  repetido outro número de vezes: ${vezes.join(', ')}`);
}
console.log(falhas ? `${falhas} diferença(s) fora do combinado.` : 'Nada perdido, nada inventado.'); process.exit(falhas ? 1 : 0);
