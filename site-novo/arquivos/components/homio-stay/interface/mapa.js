// Gerado de interface/mapa.js do repositório landing-aura-for-stay (scripts/site-novo/gerar.cjs).
//
// Homio Stay, sistema de interface: mapa
//
// O calendário de reservas, no passo do channel manager. O desenho e o movimento são só
// CSS (.mapa em estilo.css): as reservas assentando uma a uma, o ponto verde e a
// passagem de uma cor à outra. Daqui saem as classes do pisca:
//   mapa--vez-direto, --vez-ota1, --vez-ota2   sozinho, um canal por vez
//   mapa__reserva--acesa e mapa__canal--aceso  a reserva apontada e o canal dela
//   mapa--pulso                                o vaivém da apontada
//   mapa--marca                                o destaque da legenda à vista
// O destaque da legenda é um só e desliza de um canal ao outro: daqui vai o lugar
// dele (--de e --ate, em % da legenda) e a cor (--marca).
// Um relógio só, que troca classe de vez em quando: um canal se apaga enquanto o
// seguinte acende, e a passagem é do CSS. Fora da tela ele não acende nada.

export default function mapa(H) {
  const mapa = H.achar('.mapa');
  const grade = H.achar('.mapa__grade');
  if (mapa && grade) {
    const CANAIS = ['direto', 'ota1', 'ota2'];
    const PASSO = 650; // ms: dois por canal; a volta dos três leva 3,9 s
    let passo = 0;
    let naMao = false;
    const legenda = H.achar('.mapa__legenda');
    const marcar = (nome) => {
      const item = nome && legenda && H.achar(`.mapa__canal--${nome}`);
      mapa.classList.toggle('mapa--marca', !!item);
      if (!item) return;
      const toda = legenda.offsetWidth + 10; // o destaque passa 5 px de cada lado da legenda
      legenda.style.setProperty('--de', `${(item.offsetLeft / toda * 100).toFixed(2)}%`);
      legenda.style.setProperty('--ate', `${(100 - (item.offsetLeft + item.offsetWidth + 10) / toda * 100).toFixed(2)}%`);
      legenda.style.setProperty('--marca', getComputedStyle(item).getPropertyValue('--cor'));
    };
    const apagarVez = () => CANAIS.forEach((c) => mapa.classList.remove(`mapa--vez-${c}`));
    const bater = () => {
      H.depois(bater, PASSO);
      const quieto = H.midia.reduzir.matches || document.hidden || mapa.classList.contains('em-descanso');
      mapa.classList.toggle('mapa--pulso', naMao && !quieto && !mapa.classList.contains('mapa--pulso'));
      if (naMao || quieto) {
        apagarVez();
        if (!naMao) marcar('');
        passo = 0;
        return;
      }
      if (passo % 2 === 0) {
        apagarVez();
        mapa.classList.add(`mapa--vez-${CANAIS[passo / 2]}`);
        marcar(CANAIS[passo / 2]);
      }
      passo = (passo + 1) % 6;
    };
    H.depois(bater, 3000);

    let acesa = null;
    let canal = null;
    const acender = (reserva) => {
      if (reserva === acesa) return;
      if (acesa) acesa.classList.remove('mapa__reserva--acesa');
      if (canal) canal.classList.remove('mapa__canal--aceso');
      acesa = reserva;
      const nome = reserva && /mapa__reserva--(direto|ota1|ota2)/.exec(reserva.className);
      canal = nome ? H.achar(`.mapa__canal--${nome[1]}`) : null;
      if (acesa) acesa.classList.add('mapa__reserva--acesa');
      if (canal) canal.classList.add('mapa__canal--aceso');
      marcar(canal ? nome[1] : '');
    };
    const largar = () => {
      acender(null);
      naMao = false;
      mapa.classList.remove('mapa--pulso');
    };
    const apontar = (e) => {
      if (e.pointerType !== 'mouse') return;
      if (!naMao) {
        naMao = true;
        apagarVez();
        marcar('');
      }
      acender(e.target.closest('.mapa__reserva'));
    };
    H.escutar(grade, 'pointerover', apontar);
    H.escutar(grade, 'pointerleave', largar);
    H.aoSair(() => {
      largar();
      apagarVez();
      marcar('');
    });
  }
}
