// Homio Stay: as peças da maquete (chalé, cabana, bangalô, recepção, árvores)
//
// Tudo é modelado aqui, em código, com formas simples: não há arquivo de modelo
// nem de terceiros. As peças são juntadas por material (poucas chamadas à placa de
// vídeo por casa). 1 unidade = 1 metro e meio, mais ou menos. A frente é +z.
import {
  BoxGeometry, BufferAttribute, BufferGeometry, ConeGeometry, CylinderGeometry, ExtrudeGeometry, Group,
  IcosahedronGeometry, Matrix4, Mesh, MeshStandardMaterial, Quaternion, Shape, ShapeGeometry,
  Vector3, Euler,
} from 'three';

// As cores da maquete: grafite e branco, com o roxo da Homio. Só a luz das janelas é quente
export const CORES = {
  parede: '#f1eef7', madeira: '#c9c2d8', telhado: '#5a35a8', telhado2: '#3d3753', escuro: '#211e2c', deck: '#a49cb8',
  chao: '#3b3748', borda: '#1b1922', caminho: '#8d86a0', copa: '#6f6789', copa2: '#565069', tronco: '#3a3446',
  vidro: '#1a1626', luz: '#ffa24d', agua: '#4b33c9', roxo: '#7a32e0', roxoVivo: '#a551fb', azul: '#0187fe', ok: '#34d399', claro: '#f4f1fb',
};

export function materiais() {
  const fosco = (cor, extra) => new MeshStandardMaterial({ color: cor, roughness: 0.82, metalness: 0, ...extra });
  const m = {};
  for (const n of ['parede', 'madeira', 'telhado', 'telhado2', 'escuro', 'deck', 'chao', 'borda', 'caminho', 'copa', 'copa2', 'tronco']) m[n] = fosco(CORES[n]);
  m.telhado.roughness = m.telhado2.roughness = 0.6;
  m.agua = new MeshStandardMaterial({ color: CORES.agua, roughness: 0.15, emissive: '#3a18c8', emissiveIntensity: 0.5 });
  return m;
}

/* ── Juntar peças ── */

const _m = new Matrix4(); const _q = new Quaternion(); const _p = new Vector3(); const _e = new Vector3(); const _r = new Euler();
export class Pecas {
  constructor() { this.por = new Map(); }

  por_(material, geo, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1, sx = s, sy = s, sz = s } = {}) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone();
    g.applyMatrix4(_m.compose(_p.set(x, y, z), _q.setFromEuler(_r.set(rx, ry, rz)), _e.set(sx, sy, sz)));
    if (!this.por.has(material)) this.por.set(material, []);
    this.por.get(material).push(g);
    return this;
  }

  // Uma malha por material, dentro de um grupo
  grupo(sombra = true) {
    const grupo = new Group();
    for (const [material, lista] of this.por) {
      const total = lista.reduce((n, g) => n + g.attributes.position.count, 0);
      const pos = new Float32Array(total * 3); const nor = new Float32Array(total * 3);
      let i = 0;
      for (const g of lista) { pos.set(g.attributes.position.array, i); nor.set(g.attributes.normal.array, i); i += g.attributes.position.array.length; }
      const junta = new BufferGeometry();
      junta.setAttribute('position', new BufferAttribute(pos, 3));
      junta.setAttribute('normal', new BufferAttribute(nor, 3));
      const malha = new Mesh(junta, material);
      malha.castShadow = sombra && !material.isMeshBasicMaterial; malha.receiveShadow = !material.isMeshBasicMaterial;
      grupo.add(malha);
    }
    return grupo;
  }
}

/* ── Formas ── */

export function retangulo(w, h, r) {
  const s = new Shape(); const x = -w / 2; const y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  return s;
}

// Placa deitada, de cantos redondos e quina chanfrada: o chão, os decks, os caminhos
export function placa(w, d, h, r, quina = 0.05) {
  const g = new ExtrudeGeometry(retangulo(w - quina * 2, d - quina * 2, Math.max(0.01, r - quina)), { depth: Math.max(0.001, h - quina * 2), bevelEnabled: quina > 0, bevelSize: quina, bevelThickness: quina, bevelSegments: 2, curveSegments: 10 });
  g.rotateX(-Math.PI / 2); g.translate(0, quina, 0);
  return g;
}

// Bloco com quina chanfrada: a luz pega na quina, e a peça parece feita à mão
export function bloco(w, h, d, quina = 0.03) {
  const g = new ExtrudeGeometry(retangulo(w - quina * 2, h - quina * 2, 0.005), { depth: d - quina * 2, bevelEnabled: true, bevelSize: quina, bevelThickness: quina, bevelSegments: 1, curveSegments: 1 });
  g.translate(0, h / 2, -d / 2 + quina);
  return g;
}

const triangulo = (w, h) => { const s = new Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath(); return s; };
const prisma = (w, h, d) => { const g = new ExtrudeGeometry(triangulo(w, h), { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return g; };

// Duas águas: duas placas inclinadas que passam da parede (o beiral)
function duasAguas(p, mat, { w, h, d, y, esp = 0.13, beiral = 0.28, frente = 0.3, x = 0, z = 0 }) {
  const ang = Math.atan2(h, w / 2); const c = Math.hypot(h, w / 2) + beiral;
  for (const lado of [-1, 1]) {
    const g = new BoxGeometry(c, esp, d + frente * 2);
    g.translate(-c / 2, esp / 2, 0); // a ponta de cima na cumeeira
    if (lado > 0) g.rotateY(Math.PI);
    p.por_(mat, g, { x: x + lado * 0.0, y: y + h, z, rz: lado < 0 ? ang : -ang });
  }
}

function janela(p, m, vidro, { x, y, z, w, h, ry = 0, folhas = 2 }) {
  const n = new Vector3(Math.sin(ry), 0, Math.cos(ry)); const t = new Vector3(Math.cos(ry), 0, -Math.sin(ry));
  p.por_(m.escuro, new BoxGeometry(w + 0.12, h + 0.12, 0.07), { x, y, z, ry });
  p.por_(vidro, new BoxGeometry(w, h, 0.03), { x: x + n.x * 0.035, y, z: z + n.z * 0.035, ry });
  for (let i = 1; i < folhas; i++) {
    const a = -w / 2 + (w * i) / folhas;
    p.por_(m.escuro, new BoxGeometry(0.045, h, 0.05), { x: x + t.x * a + n.x * 0.045, y, z: z + t.z * a + n.z * 0.045, ry });
  }
}

const vidroNovo = () => new MeshStandardMaterial({ color: CORES.vidro, roughness: 0.25, emissive: CORES.luz, emissiveIntensity: 0 });

/* ── As casas. Cada uma devolve { grupo, vidro, porta?, altura } ── */

export function chale(m, telhado = m.telhado) {
  const p = new Pecas(); const vidro = vidroNovo();
  const W = 2.9; const H = 3.25; const D = 3;
  p.por_(m.deck, placa(W + 0.9, D + 2, 0.22, 0.12), { z: 0.55 });
  p.por_(m.parede, prisma(W - 0.12, H - 0.12, D - 0.1), { y: 0.22 });
  duasAguas(p, telhado, { w: W, h: H, d: D, y: 0.24, beiral: 0.16, frente: 0.32 });
  p.por_(m.escuro, new BoxGeometry(0.2, 0.12, D + 0.66), { y: H + 0.32 });
  // A fachada de vidro: um triângulo com caixilhos
  const zf = D / 2 - 0.02;
  const g = new ShapeGeometry(triangulo(1.62, 1.72)); g.translate(0, 1.5, 0);
  p.por_(vidro, g, { z: zf + 0.035 });
  p.por_(m.escuro, new BoxGeometry(1.86, 0.07, 0.08), { y: 1.48, z: zf + 0.04 });
  p.por_(m.escuro, new BoxGeometry(0.06, 1.7, 0.08), { y: 2.32, z: zf + 0.04 });
  p.por_(m.escuro, new BoxGeometry(1.0, 0.05, 0.08), { y: 2.12, z: zf + 0.04 });
  janela(p, m, vidro, { x: 0.58, y: 0.86, z: zf + 0.02, w: 0.72, h: 0.92 });
  // O vão da porta (a luz de dentro) e a porta, solta, para abrir
  p.por_(vidro, new BoxGeometry(0.66, 1.1, 0.03), { x: -0.45, y: 0.79, z: zf + 0.02 });
  for (const x of [-1.6, 1.6]) for (const z of [1.65, 2.65]) p.por_(m.madeira, new BoxGeometry(0.07, 0.62, 0.07), { x, y: 0.5, z });
  for (const x of [-1.6, 1.6]) p.por_(m.madeira, new BoxGeometry(0.06, 0.06, 1.1), { x, y: 0.8, z: 2.15 });
  p.por_(m.madeira, new BoxGeometry(1.0, 0.12, 0.42), { y: 0.06, z: 3.2 });
  const grupo = p.grupo();
  const folha = new Pecas().por_(m.madeira, bloco(0.7, 1.12, 0.06, 0.012), { x: 0.35 }).por_(m.escuro, new BoxGeometry(0.05, 0.16, 0.05), { x: 0.6, y: 0.56, z: 0.05 }).grupo();
  folha.position.set(-0.8, 0.23, zf + 0.06);
  grupo.add(folha);
  return { grupo, vidro, porta: folha, altura: 3.7 };
}

export function cabana(m, telhado = m.telhado2) {
  const p = new Pecas(); const vidro = vidroNovo();
  p.por_(m.deck, placa(4.2, 4.1, 0.2, 0.12), { z: 0.35 });
  p.por_(m.parede, bloco(3.3, 1.65, 2.5), { y: 0.2, z: -0.1 });
  p.por_(m.parede, prisma(3.3, 1.15, 2.44), { y: 1.84, z: -0.1 });
  duasAguas(p, telhado, { w: 3.3, h: 1.18, d: 2.5, y: 1.86, z: 0.18, beiral: 0.34, frente: 0.5 });
  p.por_(m.escuro, new BoxGeometry(0.24, 0.1, 3.52), { y: 3.17, z: 0.18 });
  for (const x of [-1.62, 1.62]) p.por_(m.madeira, new BoxGeometry(0.11, 1.72, 0.11), { x, y: 1.0, z: 1.85 });
  p.por_(m.madeira, new BoxGeometry(3.4, 0.1, 0.1), { y: 1.86, z: 1.85 });
  janela(p, m, vidro, { x: 0.72, y: 1.1, z: 1.16, w: 1.15, h: 0.85, folhas: 3 });
  p.por_(vidro, new BoxGeometry(0.62, 1.12, 0.05), { x: -0.8, y: 0.8, z: 1.17 });
  p.por_(m.escuro, new BoxGeometry(0.06, 1.12, 0.08), { x: -0.8, y: 0.8, z: 1.18 });
  janela(p, m, vidro, { x: 1.66, y: 1.1, z: -0.15, w: 1.0, h: 0.75, ry: Math.PI / 2 });
  janela(p, m, vidro, { x: -1.66, y: 1.1, z: -0.15, w: 1.0, h: 0.75, ry: -Math.PI / 2 });
  p.por_(vidro, new CylinderGeometry(0.24, 0.24, 0.05, 20), { y: 2.35, z: 1.16, rx: Math.PI / 2 });
  p.por_(m.madeira, bloco(0.42, 1.5, 0.42), { x: 0.95, y: 1.9, z: -0.65 });
  p.por_(m.escuro, new BoxGeometry(0.5, 0.09, 0.5), { x: 0.95, y: 3.42, z: -0.65 });
  return { grupo: p.grupo(), vidro, altura: 3.5 };
}

export function bangalo(m, telhado = m.telhado) {
  const p = new Pecas(); const vidro = vidroNovo();
  for (const x of [-1.6, 0, 1.6]) for (const z of [-1.2, 0.3, 1.8]) p.por_(m.tronco, new CylinderGeometry(0.09, 0.11, 0.5, 8), { x, y: 0.25, z });
  p.por_(m.deck, placa(4.2, 4.1, 0.18, 0.12), { y: 0.46, z: 0.35 });
  p.por_(m.parede, bloco(3.1, 1.5, 2.6), { y: 0.62, z: -0.2 });
  // Telhado de quatro águas, com lanternim
  const t = new ConeGeometry(3.05, 1.35, 4, 1); t.rotateY(Math.PI / 4); t.scale(1, 1, 0.9);
  p.por_(telhado, t, { y: 2.78, z: -0.05 });
  p.por_(m.escuro, new BoxGeometry(0.42, 0.14, 0.38), { y: 3.36, z: -0.05 });
  janela(p, m, vidro, { x: 0.55, y: 1.32, z: 1.11, w: 1.6, h: 1.02, folhas: 3 });
  p.por_(vidro, new BoxGeometry(0.6, 1.1, 0.05), { x: -0.95, y: 1.2, z: 1.12 });
  p.por_(m.escuro, new BoxGeometry(0.06, 1.1, 0.08), { x: -0.95, y: 1.2, z: 1.13 });
  janela(p, m, vidro, { x: 1.56, y: 1.36, z: -0.2, w: 1.2, h: 0.8, ry: Math.PI / 2 });
  janela(p, m, vidro, { x: -1.56, y: 1.36, z: -0.2, w: 1.2, h: 0.8, ry: -Math.PI / 2 });
  for (const x of [-2, -1, 1, 2]) p.por_(m.madeira, new BoxGeometry(0.06, 0.5, 0.06), { x, y: 0.88, z: 2.3 });
  for (const x of [-1.5, 1.5]) p.por_(m.madeira, new BoxGeometry(1.06, 0.06, 0.06), { x, y: 1.12, z: 2.3 });
  p.por_(m.madeira, new BoxGeometry(1.3, 0.14, 0.36), { y: 0.36, z: 2.6 });
  p.por_(m.madeira, new BoxGeometry(1.3, 0.14, 0.36), { y: 0.14, z: 2.95 });
  return { grupo: p.grupo(), vidro, altura: 3.7 };
}

export function recepcao(m) {
  const p = new Pecas(); const vidro = vidroNovo();
  p.por_(m.deck, placa(7, 4.8, 0.2, 0.14), { z: 0.5 });
  // Corpo alto
  p.por_(m.parede, bloco(3.7, 3.1, 3), { x: -1.1, y: 0.2, z: -0.2 });
  p.por_(m.parede, prisma(3.7, 1.35, 2.94), { x: -1.1, y: 3.29, z: -0.2 });
  duasAguas(p, m.telhado, { w: 3.7, h: 1.4, d: 3, x: -1.1, y: 3.3, z: -0.2, beiral: 0.34, frente: 0.34 });
  p.por_(m.telhado2, new BoxGeometry(0.26, 0.12, 3.7), { x: -1.1, y: 4.83, z: -0.2 });
  // Ala baixa, de laje, com varanda
  p.por_(m.parede, bloco(2.7, 1.9, 2.6), { x: 2, y: 0.2, z: -0.3 });
  p.por_(m.telhado2, placa(3.2, 3.9, 0.2, 0.08), { x: 2.05, y: 2.1, z: 0.25 });
  for (const x of [0.95, 3.4]) p.por_(m.madeira, new BoxGeometry(0.11, 1.9, 0.11), { x, y: 1.15, z: 1.95 });
  janela(p, m, vidro, { x: 2.05, y: 1.18, z: 1.01, w: 2.0, h: 1.2, folhas: 4 });
  janela(p, m, vidro, { x: 3.36, y: 1.2, z: -0.3, w: 1.4, h: 0.9, ry: Math.PI / 2, folhas: 3 });
  // Porta dupla com marquise
  p.por_(vidro, new BoxGeometry(1.15, 1.5, 0.05), { x: -1.1, y: 0.96, z: 1.32 });
  for (const x of [-1.7, -1.1, -0.5]) p.por_(m.escuro, new BoxGeometry(0.06, 1.54, 0.09), { x, y: 0.96, z: 1.33 });
  p.por_(m.telhado2, placa(2.2, 1.1, 0.12, 0.06), { x: -1.1, y: 1.84, z: 1.75 });
  // Andar de cima
  for (const x of [-2.1, -1.1, -0.1]) janela(p, m, vidro, { x, y: 2.65, z: 1.31, w: 0.62, h: 0.8 });
  p.por_(vidro, new CylinderGeometry(0.27, 0.27, 0.05, 24), { x: -1.1, y: 3.95, z: 1.29, rx: Math.PI / 2 });
  janela(p, m, vidro, { x: -2.96, y: 2.6, z: -0.2, w: 1.4, h: 0.8, ry: -Math.PI / 2, folhas: 3 });
  janela(p, m, vidro, { x: -2.96, y: 1.15, z: -0.2, w: 1.4, h: 0.9, ry: -Math.PI / 2, folhas: 3 });
  p.por_(m.madeira, new BoxGeometry(1.8, 0.1, 0.4), { x: -1.1, y: 0.05, z: 3.05 });
  return { grupo: p.grupo(), vidro, altura: 5.1 };
}

/* ── Árvores ── */

export function arvore(p, m, { x, z, y = 0, s = 1, tipo = 0, giro = 0 }) {
  p.por_(m.tronco, new CylinderGeometry(0.07 * s, 0.1 * s, 0.7 * s, 6), { x, y: y + 0.35 * s, z });
  if (tipo === 0) {
    p.por_(m.copa2, new ConeGeometry(0.86 * s, 1.35 * s, 7), { x, y: y + 1.2 * s, z, ry: giro });
    p.por_(m.copa, new ConeGeometry(0.66 * s, 1.2 * s, 7), { x, y: y + 1.95 * s, z, ry: giro + 0.4 });
    p.por_(m.copa, new ConeGeometry(0.44 * s, 0.95 * s, 7), { x, y: y + 2.65 * s, z, ry: giro + 0.9 });
  } else {
    p.por_(m.copa, new IcosahedronGeometry(0.72 * s, 1), { x, y: y + 1.2 * s, z, ry: giro });
    p.por_(m.copa2, new IcosahedronGeometry(0.48 * s, 1), { x: x + 0.45 * s, y: y + 0.95 * s, z: z + 0.2 * s, ry: giro });
  }
}

