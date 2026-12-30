// Gerado de interface/descanso.js do repositório landing-aura-for-stay (scripts/site-novo/gerar.cjs).
//
// Homio Stay, sistema de interface: descanso
//
// As animações sem fim (o pisca e o ponto que pulsa no calendário de reservas, os pontos
// que pulsam nas janelas do sistema e na extranet, o convite do controle da diária e as
// cenas do site próprio e da faixa dos planos) só andam enquanto o bloco delas está
// na tela. Fora dela o bloco ganha a classe "em-descanso"
// (estilo.css), que pausa tudo dentro dele; na volta, cada uma
// continua de onde estava. Sem isto, elas rodariam sem ninguém ver e a página
// trabalharia 60 vezes por segundo até parada nas dúvidas.
//
// O bloco é o menor que contém a animação, e não a seção inteira: o calendário descansa
// quando ELE sai da tela, mesmo com um resto do passo ainda à vista. Por isso há bloco
// dentro de bloco (.mapa dentro de .frente): basta um dos dois estar fora para a
// animação parar. A maquete 3D não passa por aqui: quem a para é o maquete.js.
//
// Animação sem fim nova: pôr o bloco dela em BLOCOS. Para conferir se alguma
// ficou de fora: node scripts/sonda/peso.cjs (coluna "anim"), que usa a mesma
// folga de 50 px.

export default function descanso(H) {
  const BLOCOS = '.hero, .mapa, .frente, .arte__estado, .est--limpando, .conta, .dif, .dif__sinal, .garantia__cena, .extranet__vivo';
  if (!('IntersectionObserver' in window)) return; // sem ele, tudo anda sempre

  // A folga de 50 px acorda o bloco pouco antes de ele aparecer
  const blocos = H.acharTodos(BLOCOS);
  const observador = H.observar(new IntersectionObserver((entradas) => {
    entradas.forEach((e) => e.target.classList.toggle('em-descanso', !e.isIntersecting));
  }, { rootMargin: '50px 0px' }));
  blocos.forEach((b) => observador.observe(b));

  H.aoSair(() => blocos.forEach((b) => b.classList.remove('em-descanso')));
}
