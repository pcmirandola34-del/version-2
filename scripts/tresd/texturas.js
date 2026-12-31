// Homio Stay: os materiais da pousada, desenhados em código (madeira, telha, pedra, folha)
//
// Nada é baixado: cada textura é pintada num quadro escondido quando a cena se monta. As
// de superfície são quase cinza e servem duas vezes, de cor e de relevo: o vão escuro
// entre duas tábuas também é o mais fundo. A cor de cada material vem do modelo.js.
import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three';

// Sorteio com semente: a imagem de espera e a cena ao vivo saem iguais
export function sorteio(semente) {
  let a = semente;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

const quadro = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c.getContext('2d', { willReadFrequently: true }); };
const cinza = (v, a = 1) => `rgba(${v | 0},${v | 0},${v | 0},${a})`;

function textura(x, { repete = true } = {}) {
  const t = new CanvasTexture(x.canvas); t.colorSpace = SRGBColorSpace; t.anisotropy = 2;
  if (repete) t.wrapS = t.wrapT = RepeatWrapping;
  return t;
}

function grao(x, forca, r) {
  const { width: w, height: h } = x.canvas; const d = x.getImageData(0, 0, w, h); const p = d.data;
  for (let i = 0; i < p.length; i += 4) { const n = (r() - 0.5) * forca; p[i] += n; p[i + 1] += n; p[i + 2] += n; }
  x.putImageData(d, 0, 0);
}

// Tábuas deitadas, com veio, nó e emenda
function tabuas(filas = 6) {
  const N = 256; const x = quadro(N); const r = sorteio(7); const h = N / filas;
  for (let i = 0; i < filas; i++) {
    const tom = 176 + r() * 62; x.fillStyle = cinza(tom); x.fillRect(0, i * h, N, h);
    for (let k = 0; k < 16; k++) { x.strokeStyle = cinza(r() < 0.6 ? tom - 46 : tom + 22, 0.16 + r() * 0.2); x.lineWidth = 0.6 + r(); const y = i * h + 3 + r() * (h - 6); x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(N * 0.3, y + (r() - 0.5) * 5, N * 0.7, y + (r() - 0.5) * 5, N, y); x.stroke(); }
    if (r() < 0.6) { x.fillStyle = cinza(tom - 80, 0.45); x.beginPath(); x.ellipse(r() * N, i * h + h / 2, 5, 2.6, 0, 0, 7); x.fill(); }
    x.fillStyle = cinza(48); x.fillRect(0, i * h, N, 2.6); x.fillStyle = cinza(255, 0.25); x.fillRect(0, i * h + 2.6, N, 1.4);
    x.fillStyle = cinza(60, 0.8); x.fillRect(r() * N, i * h, 1.8, h);
  }
  grao(x, 14, r); return textura(x);
}

// Só o veio, sem emenda: caibros, balaústres e troncos. Com a textura das tábuas, a emenda
// se repetia em cada peça fina, e ela parecia bambu
function veio() {
  const N = 128; const x = quadro(N); const r = sorteio(31); x.fillStyle = cinza(200); x.fillRect(0, 0, N, N);
  for (let k = 0; k < 90; k++) { x.strokeStyle = cinza(r() < 0.6 ? 150 : 228, 0.1 + r() * 0.16); x.lineWidth = 0.6 + r() * 1.4; const y = r() * N; x.beginPath(); x.moveTo(0, y); x.lineTo(N, y); x.stroke(); }
  grao(x, 12, r); return textura(x);
}

// Telhas em fiadas que se sobrepõem. A fiada desce pelo eixo u
function telhas() {
  const N = 256; const x = quadro(N); const r = sorteio(21); const fiadas = 8; const f = N / fiadas;
  for (let i = 0; i < fiadas; i++) {
    const quantas = 7; const l = N / quantas; const desvio = (i % 2) * l * 0.5;
    for (let k = -1; k <= quantas; k++) {
      const semente = sorteio(i * 31 + ((k + quantas) % quantas) * 7 + 3); semente(); const tom = 140 + semente() * 90; const y = k * l + desvio;
      const g = x.createLinearGradient(i * f, 0, (i + 1) * f, 0); g.addColorStop(0, cinza(tom - 60)); g.addColorStop(0.25, cinza(tom - 14)); g.addColorStop(0.9, cinza(tom + 16)); g.addColorStop(1, cinza(40));
      x.fillStyle = g; x.fillRect(i * f, y, f, l - 1.6); x.fillStyle = cinza(44); x.fillRect(i * f, y + l - 1.8, f, 1.8);
    }
  }
  grao(x, 20, r); return textura(x);
}

// Pedras de alturas e larguras diferentes, com rejunte
function pedras(alturas, minimo, maximo, semente, rejunte) {
  const N = 256; const x = quadro(N); const r = sorteio(semente); x.fillStyle = cinza(rejunte); x.fillRect(0, 0, N, N);
  let y = 0;
  for (const a of alturas) {
    let u = 0;
    while (u < N - 2) {
      let l = minimo + r() * (maximo - minimo); if (N - u - l < minimo) l = N - u;
      const tom = 138 + r() * 96; x.fillStyle = `rgb(${tom + 6},${tom + 1},${tom - 6})`; x.beginPath(); x.roundRect(u + 1.5, y + 1.5, l - 3, a - 3, 4 + r() * 6); x.fill();
      x.fillStyle = cinza(255, 0.14); x.beginPath(); x.roundRect(u + 3, y + 2.5, l - 7, a * 0.35, 4); x.fill();
      x.fillStyle = cinza(0, 0.16); x.beginPath(); x.roundRect(u + 3, y + a * 0.7, l - 6, a * 0.24, 4); x.fill();
      u += l;
    }
    y += a;
  }
  grao(x, 30, r); return textura(x);
}

function reboco() {
  const N = 128; const x = quadro(N); const r = sorteio(4); x.fillStyle = cinza(232); x.fillRect(0, 0, N, N);
  grao(x, 26, r); return textura(x);
}

function grama() {
  const N = 256; const x = quadro(N); const r = sorteio(11); x.fillStyle = '#456338'; x.fillRect(0, 0, N, N);
  for (let i = 0; i < 1700; i++) {
    const u = r() * N; const v = r() * N; const c = 4 + r() * 9; const a = -Math.PI / 2 + (r() - 0.5) * 1.6;
    x.strokeStyle = `hsla(${84 + r() * 36},${38 + r() * 24}%,${22 + r() * 26}%,.75)`; x.lineWidth = 0.8 + r(); x.beginPath(); x.moveTo(u, v); x.lineTo(u + Math.cos(a) * c, v + Math.sin(a) * c); x.stroke();
  }
  return textura(x);
}

// A luz que a água desenha no fundo da piscina. Emenda nos quatro lados
function agua() {
  const N = 128; const x = quadro(N); const d = x.createImageData(N, N); const V = Math.PI * 2;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const a = (i / N) * V; const b = (j / N) * V;
    const p = Math.sin(a * 2 + 1.6 * Math.sin(b * 2)) + Math.sin(b * 3 + 1.4 * Math.sin(a * 3 + 1)) + Math.sin((a + b) * 2 + 1.2 * Math.sin((a - b) * 2));
    const v = Math.pow(1 - Math.min(1, Math.abs(p) / 2.2), 2) * 130 + 62; const k = (j * N + i) * 4; d.data[k] = d.data[k + 1] = d.data[k + 2] = v; d.data[k + 3] = 255;
  }
  x.putImageData(d, 0, 0); return textura(x);
}

/* ── As folhas: quatro desenhos numa folha só, para sair tudo numa chamada ──
   0: ramo de pinheiro, 1: ramo com folhas, 2: capim, 3: lavanda. O pé fica embaixo */
function folhas() {
  const C = 256; const x = quadro(C * 2); const r = sorteio(5);
  const na = (c, desenhar) => { x.save(); x.translate((c % 2) * C, (c >> 1) * C); x.beginPath(); x.rect(2, 2, C - 4, C - 4); x.clip(); desenhar(); x.restore(); };
  x.lineCap = 'round';
  na(0, () => {
    const galho = (x0, y0, ang, comp, larg) => {
      const x1 = x0 + Math.cos(ang) * comp; const y1 = y0 + Math.sin(ang) * comp;
      x.strokeStyle = '#3d2f22'; x.lineWidth = larg; x.beginPath(); x.moveTo(x0, y0); x.lineTo(x1, y1); x.stroke();
      const n = comp * 1.5;
      for (let i = 0; i < n; i++) {
        const t = i / n; const lado = i % 2 ? 1 : -1; const a = ang + lado * (0.5 + r() * 0.5); const c = 13 + r() * 9;
        x.strokeStyle = `hsl(${112 + r() * 34},${22 + r() * 18}%,${15 + r() * 22 + t * 9}%)`; x.lineWidth = 1.8; const px = x0 + (x1 - x0) * t; const py = y0 + (y1 - y0) * t; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * c, py + Math.sin(a) * c); x.stroke();
      }
    };
    for (let i = 0; i < 9; i++) { const t = i / 9; const y = 236 - t * 196; const c = 112 * (1 - t * 0.78); galho(128, y, -Math.PI / 2 - 1.0, c, 3); galho(128, y - 8, -Math.PI / 2 + 1.0, c, 3); }
    galho(128, 254, -Math.PI / 2, 236, 5);
  });
  na(1, () => {
    for (let i = 0; i < 150; i++) {
      const a = r() * 7; const d = Math.sqrt(r()) * 104; const t = i / 150; x.save(); x.translate(128 + Math.cos(a) * d, 128 + Math.sin(a) * d); x.rotate(r() * 7);
      x.fillStyle = `hsl(${84 + r() * 36},${26 + r() * 20}%,${12 + t * 22 + r() * 8}%)`; x.beginPath(); x.ellipse(0, 0, 15 + r() * 5, 6.5 + r() * 3, 0, 0, 7); x.fill(); x.strokeStyle = 'rgba(210,225,170,.22)'; x.lineWidth = 1; x.beginPath(); x.moveTo(-13, 0); x.lineTo(13, 0); x.stroke(); x.restore();
    }
  });
  na(2, () => {
    for (let i = 0; i < 46; i++) {
      const u = 128 + (r() - 0.5) * 120; const c = 90 + r() * 140; const tomba = (r() - 0.5) * 130; x.strokeStyle = `hsl(${84 + r() * 30},${28 + r() * 18}%,${22 + r() * 26}%)`; x.lineWidth = 3 + r() * 3;
      x.beginPath(); x.moveTo(u, 256); x.quadraticCurveTo(u, 256 - c * 0.6, u + tomba, 256 - c); x.stroke();
    }
  });
  na(3, () => {
    for (let i = 0; i < 24; i++) {
      const u = 40 + r() * 176; const topo = 14 + r() * 80; const pe = 128 + (u - 128) * 0.45; x.strokeStyle = '#51693f'; x.lineWidth = 3; x.beginPath(); x.moveTo(pe, 256); x.lineTo(u, topo + 60); x.stroke();
      for (let k = 0; k < 15; k++) { x.fillStyle = `hsl(${256 + r() * 22},${24 + r() * 18}%,${36 + r() * 30}%)`; x.beginPath(); x.arc(u + (r() - 0.5) * 13, topo + k * 5, 5.4, 0, 7); x.fill(); }
    }
  });
  return textura(x, { repete: false });
}

/* ── O que se vê pelas janelas: quatro cômodos acesos, com cortina e abajur ── */
function comodos() {
  const C = 256; const x = quadro(C * 2); const r = sorteio(9);
  for (let c = 0; c < 4; c++) {
    x.save(); x.translate((c % 2) * C, (c >> 1) * C); x.beginPath(); x.rect(0, 0, C, C); x.clip();
    const g = x.createLinearGradient(0, 0, 0, C); g.addColorStop(0, '#d9b98c'); g.addColorStop(0.62, '#c39a68'); g.addColorStop(0.64, '#6d4a2c'); g.addColorStop(1, '#4c3320'); x.fillStyle = g; x.fillRect(0, 0, C, C);
    x.fillStyle = '#7d5a3a'; x.fillRect(150, 52, 48, 36); x.fillStyle = '#e9dcc4'; x.fillRect(155, 57, 38, 26); // o quadro na parede
    x.fillStyle = '#5b4636'; if (c % 2) { x.beginPath(); x.roundRect(60, 142, 140, 66, 14); x.fill(); x.fillStyle = '#80664f'; x.beginPath(); x.roundRect(74, 128, 112, 44, 12); x.fill(); } else { x.fillRect(52, 150, 150, 54); x.fillStyle = '#efe6d8'; x.beginPath(); x.roundRect(56, 132, 142, 38, 12); x.fill(); }
    const lx = c % 2 ? 214 : 44; const l = x.createRadialGradient(lx, 116, 2, lx, 116, 130); l.addColorStop(0, 'rgba(255,250,230,1)'); l.addColorStop(0.2, 'rgba(255,226,170,.75)'); l.addColorStop(1, 'rgba(255,200,120,0)'); x.fillStyle = l; x.fillRect(0, 0, C, C);
    x.fillStyle = '#fff6df'; x.beginPath(); x.moveTo(lx - 10, 100); x.lineTo(lx + 10, 100); x.lineTo(lx + 17, 126); x.lineTo(lx - 17, 126); x.fill(); x.fillStyle = '#3a2a1e'; x.fillRect(lx - 2, 126, 4, 34);
    for (const lado of [0, 1]) { const w = 34 + r() * 22; for (let k = 0; k < w; k += 5) { x.fillStyle = `rgba(${236 - (k % 10) * 7},${220 - (k % 10) * 7},${192 - (k % 10) * 7},.94)`; x.fillRect(lado ? C - k - 5 : k, 0, 5.5, C); } }
    x.restore();
  }
  return textura(x, { repete: false });
}

export const pintar = () => ({
  tabuas: tabuas(), veio: veio(), telhas: telhas(), reboco: reboco(), grama: grama(), agua: agua(), folhas: folhas(), comodos: comodos(),
  pedra: pedras([34, 26, 40, 30, 36, 24, 38, 28], 34, 82, 13, 74), piso: pedras([64, 64, 64, 64], 58, 110, 17, 66),
});
