// Gerado de interface/chaves.js do repositório landing-aura-for-stay (scripts/site-novo/gerar.cjs).
//
// Homio Stay, sistema de interface: chaves
//
// O quadro de chaves da recepção (#resultados): doze ganchos, um por ferramenta. Tocar
// numa chave, ou apertar Enter ou espaço com o foco nela, abre a ficha: o desenho, o que
// a ferramenta faz e em qual plano entra. Fica sempre uma aberta. As setas do teclado
// andam pelos ganchos. A chave tocada, ou com o mouse em cima, balança no gancho.
//
// O quadro só existe com esta classe, "chaves--vivo": sem JavaScript as doze fichas
// aparecem abertas, em cartões (estilo.css).

export default function chaves(H) {
  const quadro = H.achar('.chaves');
  const fichas = quadro ? [...quadro.querySelectorAll('.ficha')] : [];
  const botoes = fichas.map((f) => f.querySelector('.chave__botao'));
  if (!fichas.length || botoes.some((b) => !b)) return;

  let aberta = -1;

  function balancar(i) {
    if (H.midia.reduzir.matches) return;
    const chave = botoes[i].parentElement;
    if (chave.classList.contains('chave--balanca')) return;
    chave.classList.add('chave--balanca');
    H.depois(() => chave.classList.remove('chave--balanca'), 1550);
  }

  function abrir(i) {
    if (i === aberta) return;
    aberta = i;
    fichas.forEach((f, n) => {
      f.classList.toggle('ficha--aberta', n === i);
      botoes[n].setAttribute('aria-expanded', String(n === i));
    });
    // O desenho da ficha se monta um quadro depois de ela aparecer
    fichas[i].classList.remove('vista');
    H.noQuadro(() => H.noQuadro(() => fichas[i].classList.add('vista')));
  }

  quadro.classList.add('chaves--vivo');
  abrir(0);

  botoes.forEach((botao, i) => {
    H.escutar(botao, 'click', () => {
      quadro.classList.add('chaves--troca');
      abrir(i);
      balancar(i);
    });
    H.escutar(botao, 'pointerenter', (e) => { if (e.pointerType === 'mouse') balancar(i); });
    H.escutar(botao, 'keydown', (e) => {
      const passo = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      const alvo = e.key === 'Home' ? 0 : e.key === 'End' ? botoes.length - 1 : passo ? i + passo : -1;
      if (alvo < 0 || alvo >= botoes.length) return;
      e.preventDefault();
      botoes[alvo].focus();
    });
  });

  H.aoSair(() => {
    quadro.classList.remove('chaves--vivo', 'chaves--troca');
    fichas.forEach((f) => f.classList.remove('ficha--aberta', 'vista'));
  });
}
