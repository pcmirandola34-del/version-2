// Gerado de interface/interruptor.js do repositório landing-aura-for-stay (scripts/site-novo/gerar.cjs).
//
// Homio Stay, sistema de interface: interruptor
//
// "No improviso" e "Com a Homio Stay" (#problema). O interruptor apaga e acende a
// pousada e, com ela, as soluções ao lado de cada situação. Com JavaScript a seção
// começa apagada (classe "problema--sem") e se acende sozinha uma vez, pouco depois de a
// pousada entrar na tela: quem não mexe no interruptor também vê a resposta. Tocou nele,
// quem manda é a pessoa. Com "reduzir movimento" ela já começa acesa.
//
// As soluções estão sempre no HTML e no mesmo lugar: apagadas, só perdem a cor.

export default function interruptor(H) {
  const secao = H.achar('.problema');
  const botao = H.achar('.interruptor__botao');
  if (!secao || !botao) return;

  let mexeu = false;
  let acendeuSozinha = -Infinity; // a hora em que ela se acendeu sem ninguém tocar

  function acender(sim) {
    secao.classList.toggle('problema--sem', !sim);
    botao.setAttribute('aria-checked', String(sim));
  }

  H.escutar(botao, 'click', () => {
    // Tocou para acender no instante em que ela se acendia sozinha: continua acesa
    const juntas = !mexeu && performance.now() - acendeuSozinha < 500;
    mexeu = true;
    if (!juntas) acender(botao.getAttribute('aria-checked') !== 'true');
  });
  // Tocar no nome de um dos lados também vale
  H.escutar(H.achar('.interruptor'), 'click', (e) => {
    const lado = e.target.closest('.interruptor__lado');
    if (!lado) return;
    mexeu = true;
    acender(lado.classList.contains('interruptor__lado--com'));
  });

  if (!H.midia.reduzir.matches && 'IntersectionObserver' in window) {
    acender(false);
    const vigia = H.observar(new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        // A lista já passou do meio da tela sem a pessoa parar na pousada: acende já
        const naLista = e.target.classList.contains('pares');
        if (!e.isIntersecting) return;
        vigia.unobserve(e.target);
        H.depois(() => {
          if (mexeu || botao.getAttribute('aria-checked') === 'true') return;
          acendeuSozinha = performance.now();
          acender(true);
        }, naLista ? 0 : 2200);
      });
    }, { rootMargin: '0px 0px -45% 0px' }));
    [H.achar('.problema__palco'), H.achar('.pares')].forEach((el) => { if (el) vigia.observe(el); });
  }

  H.aoSair(() => acender(true));
}
