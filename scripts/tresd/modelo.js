// Homio Stay: as peças da pousada (chalé, cabana, bangalô, recepção, árvores e jardim)
//
// Tudo é modelado aqui, em código: não há arquivo de modelo nem de terceiros. As peças são
// juntadas por material (poucas chamadas à placa de vídeo por casa), e as texturas vêm do
// texturas.js. 1 unidade = 1 metro e meio, mais ou menos. A frente é +z.
import {
  BoxGeometry, BufferAttribute, BufferGeometry, CylinderGeometry, DoubleSide, ExtrudeGeometry, Group,
  Matrix4, Mesh, MeshLambertMaterial, MeshStandardMaterial, PlaneGeometry, Quaternion, Shape, ShapeGeometry, SphereGeometry,
  Vector3, Euler,
} from 'three';
import { pintar, sorteio } from './texturas.js';

// As cores da pousada são as dos materiais. O roxo da Homio vem da luz, da lavanda e do que
// o sistema põe na cena (cartões, balão, barras)
export const CORES = { luz: '#ffb469', roxo: '#7a32e0', roxoVivo: '#a551fb', azul: '#0187fe', ok: '#34d399', claro: '#f4f1fb' };

// O vento: um tremor pequeno, maior no alto. O relógio é um só para todas as folhas
export const vento = { value: 0 };

// O céu do entardecer refletido no vidro, na água, no carro e no metal. É uma conta curta no
// lugar do mapa de reflexo do three.js, que levava quase um segundo para ficar pronto
export const ceuForca = { value: 1 };
function reflete(material, quanto) {
  material.customProgramCacheKey = () => 'reflete';
  material.onBeforeCompile = (s) => {
    s.uniforms.ceuForca = ceuForca; s.uniforms.quanto = { value: quanto };
    s.fragmentShader = 'uniform float ceuForca; uniform float quanto;\n' + s.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      { vec3 rC = inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix);
        vec3 cC = mix(vec3(0.9, 0.42, 0.28), vec3(0.16, 0.1, 0.36), smoothstep(0.0, 0.5, rC.y)); cC = mix(vec3(0.03, 0.025, 0.045), cC, smoothstep(-0.08, 0.05, rC.y));
        reflectedLight.indirectSpecular += cC * ceuForca * (quanto + (1.0 - quanto) * pow(1.0 - saturate(dot(normal, geometryViewDir)), 5.0)); }`);
  };
  return material;
}

let comodo = 0; // recomeça em cada cena: a imagem e o 3D mostram os mesmos cômodos
export function materiais() {
  const t = pintar(); const m = { texturas: t }; comodo = 0;
  // Relevo só na telha e na pedra, onde se vê: ele custa a cada quadro, e de longe a madeira
  // e o reboco ficam iguais só com o desenho.
  // Fosco e barato de desenhar: madeira, pedra, telha, grama e folha não brilham
  const novo = (color, map, escala, relevo, extra) => { const x = new MeshLambertMaterial({ color, map, ...(relevo ? { bumpMap: map, bumpScale: relevo } : {}), ...extra }); x.userData.escala = escala; return x; };
  m.parede = novo('#e9e2d8', t.reboco, 1);
  m.tabua = novo('#a98a6c', t.tabuas, 0.62);
  m.tabua2 = novo('#75604f', t.tabuas, 0.62);
  m.deck = novo('#a08b76', t.tabuas, 0.8);
  m.madeira = novo('#7f6550', t.veio, 0.9);
  m.telhado = novo('#6d6a78', t.telhas, 0.55, 2.6);
  m.telhado2 = novo('#565059', t.telhas, 0.55, 2.6);
  m.pedra = novo('#a39a92', t.pedra, 0.6, 3);
  m.caminho = novo('#a59c94', t.piso, 0.62);
  m.tronco = novo('#5b4637', t.veio, 0.9);
  m.escuro = new MeshStandardMaterial({ color: '#1c1b20', roughness: 0.45, metalness: 0.55 });
  m.pneu = new MeshLambertMaterial({ color: '#141318' });
  m.metal = reflete(new MeshStandardMaterial({ color: '#c9ccd4', roughness: 0.35, metalness: 0.5 }), 0.45);
  m.tecido = new MeshLambertMaterial({ color: '#efe9df' });
  m.listra = new MeshLambertMaterial({ color: '#8f7bbd' });
  m.barro = new MeshLambertMaterial({ color: '#a35f42' });
  m.lampada = new MeshStandardMaterial({ color: '#fff3dc', emissive: CORES.luz, emissiveIntensity: 0 });
  m.agua = new MeshStandardMaterial({ color: '#0d3f63', roughness: 0.06, bumpMap: t.agua, bumpScale: 0.3, emissive: '#2f8fe0', emissiveMap: t.agua, emissiveIntensity: 0.5 });
  reflete(m.agua, 0.06);

  m.folha = new MeshLambertMaterial({ map: t.folhas, vertexColors: true, alphaTest: 0.35, alphaToCoverage: true, side: DoubleSide });
  m.folha.userData.folha = true;
  m.folha.onBeforeCompile = (s) => {
    s.uniforms.vento = vento;
    s.vertexShader = 'uniform float vento;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n float aV = sin(vento * 1.3 + position.x * 0.9 + position.z * 0.7) + 0.5 * sin(vento * 3.1 + position.x * 5.0 + position.y * 3.0); transformed.x += aV * 0.016 * max(0.0, position.y); transformed.z += aV * 0.008 * max(0.0, position.y);');
    // A folha é uma carta vista dos dois lados: a luz vem do volume da copa, e não da carta
    s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;');
  };

  // O gramado se apaga na borda: o terreno acaba no escuro da página, sem corte
  m.chao = novo('#ffffff', t.grama, 0.32, 0, { transparent: true, depthWrite: false });
  m.chao.onBeforeCompile = (s) => {
    s.vertexShader = 'attribute vec2 borda; varying vec2 vBorda;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vBorda = borda;');
    s.fragmentShader = 'varying vec2 vBorda;\n' + s.fragmentShader.replace('#include <alphamap_fragment>', 'float aB = length(vBorda); aB += 0.03 * sin(atan(vBorda.y, vBorda.x) * 9.0); diffuseColor.a *= 1.0 - smoothstep(0.7, 1.0, aB);');
  };
  return m;
}

export function gramado(m, w, d) {
  const g = new PlaneGeometry(w, d); g.rotateX(-Math.PI / 2); const p = g.attributes.position; const uv = new Float32Array(p.count * 2); const b = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { const x = p.getX(i); const z = p.getZ(i); uv[i * 2] = x * 0.64; uv[i * 2 + 1] = z * 0.64; b[i * 2] = (x / w) * 2; b[i * 2 + 1] = (z / d) * 2; }
  g.setAttribute('uv', new BufferAttribute(uv, 2)); g.setAttribute('borda', new BufferAttribute(b, 2));
  const malha = new Mesh(g, m.chao); malha.receiveShadow = true; malha.renderOrder = -1; return malha; // antes dos anéis e das luzes, que ficam por cima
}

/* ── Juntar peças ── */

const _m = new Matrix4(); const _q = new Quaternion(); const _p = new Vector3(); const _e = new Vector3(); const _r = new Euler();
export class Pecas {
  constructor() { this.por = new Map(); }

  por_(material, geo, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1, sx = s, sy = s, sz = s } = {}) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    // A textura acompanha a peça: em cada face, é projetada de frente. Quem traz a sua a mantém
    const escala = material.userData.escala;
    if (escala && !geo.userData.uv) {
      const P = g.attributes.position; const N = g.attributes.normal; const uv = new Float32Array(P.count * 2); const de = (this.por.get(material) || []).length * 0.37;
      for (let i = 0; i < P.count; i++) {
        const a = Math.abs(N.getX(i)); const b = Math.abs(N.getY(i)); const c = Math.abs(N.getZ(i)); const X = P.getX(i) * sx; const Y = P.getY(i) * sy; const Z = P.getZ(i) * sz;
        uv[i * 2] = (b >= a && b >= c ? X : a > c ? Z : X) * escala + de; uv[i * 2 + 1] = (b >= a && b >= c ? Z : Y) * escala;
      }
      g.setAttribute('uv', new BufferAttribute(uv, 2));
    }
    g.applyMatrix4(_m.compose(_p.set(x, y, z), _q.setFromEuler(_r.set(rx, ry, rz)), _e.set(sx, sy, sz)));
    if (!this.por.has(material)) this.por.set(material, []);
    this.por.get(material).push(g);
    return this;
  }

  // Uma malha por material, dentro de um grupo
  grupo(sombra = true) {
    const grupo = new Group();
    for (const [material, lista] of this.por) {
      const total = lista.reduce((n, g) => n + g.attributes.position.count, 0); const junta = new BufferGeometry();
      for (const [nome, n] of [['position', 3], ['normal', 3], ['uv', 2], ...(material.vertexColors ? [['color', 3]] : [])]) {
        const tudo = new Float32Array(total * n); let i = 0;
        for (const g of lista) { tudo.set(g.attributes[nome].array, i); i += g.attributes[nome].array.length; }
        junta.setAttribute(nome, new BufferAttribute(tudo, n));
      }
      const malha = new Mesh(junta, material); malha.castShadow = sombra; malha.receiveShadow = true; grupo.add(malha);
    }
    return grupo;
  }
}

/* ── Formas ── */

export const caixa = (w, h, d) => new BoxGeometry(w, h, d);
export function retangulo(w, h, r) {
  const s = new Shape(); const x = -w / 2; const y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  return s;
}

const feitas = new Map(); // peça de mesma medida é calculada uma vez só
const uma = (nome, medidas, fazer) => { const k = nome + medidas.join(); if (!feitas.has(k)) feitas.set(k, fazer()); return feitas.get(k); };

// Placa deitada, de cantos redondos e quina chanfrada: os decks, os caminhos
export const placa = (w, d, h, r, quina = 0.05) => uma('placa', [w, d, h, r, quina], () => {
  const g = new ExtrudeGeometry(retangulo(w - quina * 2, d - quina * 2, Math.max(0.01, r - quina)), { depth: Math.max(0.001, h - quina * 2), bevelEnabled: quina > 0, bevelSize: quina, bevelThickness: quina, bevelSegments: 2, curveSegments: 8 });
  g.rotateX(-Math.PI / 2); g.translate(0, quina, 0);
  return g;
});

// Bloco com quina chanfrada: a luz pega na quina
export const bloco = (w, h, d, quina = 0.03) => uma('bloco', [w, h, d, quina], () => {
  const g = new ExtrudeGeometry(retangulo(w - quina * 2, h - quina * 2, 0.005), { depth: d - quina * 2, bevelEnabled: true, bevelSize: quina, bevelThickness: quina, bevelSegments: 1, curveSegments: 1 });
  g.translate(0, h / 2, -d / 2 + quina);
  return g;
});

const triangulo = (w, h) => { const s = new Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath(); return s; };
const prisma = (w, h, d) => { const g = new ExtrudeGeometry(triangulo(w, h), { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return g; };

// Duas águas: duas placas inclinadas que passam da parede (o beiral), com a cumeeira e a tábua da ponta
function duasAguas(p, m, mat, { w, h, d, y, esp = 0.13, beiral = 0.28, frente = 0.3, x = 0, z = 0 }) {
  const ang = Math.atan2(h, w / 2); const c = Math.hypot(h, w / 2) + beiral;
  for (const lado of [-1, 1]) {
    const de = (g) => { if (lado > 0) g.rotateY(Math.PI); return g; };
    const onde = { x, y: y + h, z, rz: lado < 0 ? ang : -ang };
    p.por_(mat, de(caixa(c, esp, d + frente * 2).translate(-c / 2, esp / 2, 0)), onde);
    for (const f of [-1, 1]) p.por_(m.madeira, de(caixa(c + 0.02, esp + 0.09, 0.06).translate(-c / 2, esp / 2 - 0.03, f * (d / 2 + frente + 0.03))), onde);
    p.por_(m.escuro, de(caixa(0.09, 0.09, d + frente * 2).translate(-c - 0.03, 0.02, 0)), onde); // a calha
  }
  p.por_(m.escuro, new CylinderGeometry(0.075, 0.075, d + frente * 2 + 0.06, 8), { x, y: y + h + esp * 0.9, z, rx: Math.PI / 2 });
}

// Quatro águas, com a fiada de telhas descendo em cada uma
function quatroAguas(w, d, h) {
  const a = w / 2; const b = d / 2; const e = 0.55; const pos = []; const uv = [];
  const agua = (c1, c2, meia, funda) => { const inc = Math.hypot(h, funda) * e; pos.push(...c1, ...c2, 0, h, 0); uv.push(inc, -meia * e, inc, meia * e, 0, 0); };
  agua([-a, 0, b], [a, 0, b], a, b); agua([a, 0, b], [a, 0, -b], b, a); agua([a, 0, -b], [-a, 0, -b], a, b); agua([-a, 0, -b], [-a, 0, b], b, a);
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2)); g.computeVertexNormals(); g.userData.uv = true;
  return g;
}

// O vidro mostra um dos quatro cômodos do desenho

function cobrir(g, c = comodo++ % 4) {
  g.computeBoundingBox(); const { min, max } = g.boundingBox; const P = g.attributes.position; const uv = g.attributes.uv;
  for (let i = 0; i < P.count; i++) uv.setXY(i, ((c % 2) + 0.02 + 0.96 * (P.getX(i) - min.x) / (max.x - min.x)) / 2, 1 - ((c >> 1) + 0.98 - 0.96 * (P.getY(i) - min.y) / (max.y - min.y)) / 2);
  g.userData.uv = true; return g;
}
const vidroNovo = (m) => reflete(new MeshStandardMaterial({ color: '#15151c', roughness: 0.08, metalness: 0.2, emissive: '#ffd2a0', emissiveMap: m.texturas.comodos, emissiveIntensity: 0 }), 0.1);

// Janela com marco, folhas, travessa e peitoril
function janela(p, m, vidro, { x, y, z, w, h, ry = 0, folhas = 2, travessa = true, peitoril = true }) {
  const n = new Vector3(Math.sin(ry), 0, Math.cos(ry)); const t = new Vector3(Math.cos(ry), 0, -Math.sin(ry));
  const em = (a, fora, dy = 0) => ({ x: x + t.x * a + n.x * fora, y: y + dy, z: z + t.z * a + n.z * fora, ry });
  p.por_(vidro, cobrir(new PlaneGeometry(w, h)), em(0, 0.03));
  for (const l of [-1, 1]) { p.por_(m.escuro, caixa(0.07, h + 0.14, 0.13), em(l * (w / 2 + 0.03), 0.03)); p.por_(m.escuro, caixa(w + 0.06, 0.07, 0.13), em(0, 0.03, l * (h / 2 + 0.03))); }
  for (let i = 1; i < folhas; i++) p.por_(m.escuro, caixa(0.04, h, 0.06), em(-w / 2 + (w * i) / folhas, 0.045));
  if (travessa) p.por_(m.escuro, caixa(w, 0.03, 0.05), em(0, 0.045, h * 0.2));
  if (peitoril) p.por_(m.madeira, caixa(w + 0.26, 0.05, 0.2), em(0, 0.07, -h / 2 - 0.09));
}

// A arandela ao lado da porta
const arandela = (p, m, x, y, z) => p.por_(m.escuro, caixa(0.1, 0.2, 0.1), { x, y, z: z + 0.05 }).por_(m.lampada, caixa(0.07, 0.11, 0.07), { x, y: y - 0.02, z: z + 0.1 });

// Guarda-corpo de madeira, com balaústres
function guarda(p, m, x1, z1, x2, z2, y) {
  const c = Math.hypot(x2 - x1, z2 - z1); const ry = -Math.atan2(z2 - z1, x2 - x1); const cx = (x1 + x2) / 2; const cz = (z1 + z2) / 2;
  p.por_(m.madeira, caixa(c + 0.08, 0.055, 0.09), { x: cx, y: y + 0.62, z: cz, ry }).por_(m.madeira, caixa(c, 0.04, 0.05), { x: cx, y: y + 0.12, z: cz, ry });
  const n = Math.max(2, Math.round(c / 0.17));
  for (let i = 0; i <= n; i++) { const ponta = i === 0 || i === n; p.por_(m.madeira, caixa(ponta ? 0.08 : 0.03, ponta ? 0.66 : 0.52, ponta ? 0.08 : 0.03), { x: x1 + ((x2 - x1) * i) / n, y: y + (ponta ? 0.33 : 0.36), z: z1 + ((z2 - z1) * i) / n, ry }); }
}

/* ── Folhagem: cartas com o desenho da folha, dispostas em volume ── */

function cartas(lista) {
  const n = lista.length * 6; const pos = new Float32Array(n * 3); const nor = new Float32Array(n * 3); const uv = new Float32Array(n * 2); const cor = new Float32Array(n * 3); let k = 0;
  for (const { o, l, c, n: N, d, t0, t1 } of lista) for (const [u, v] of [[-1, 0], [1, 0], [1, 1], [-1, 0], [1, 1], [-1, 1]]) {
    const tom = t0 + (t1 - t0) * v;
    for (let i = 0; i < 3; i++) { pos[k * 3 + i] = o[i] + l[i] * u + c[i] * v; nor[k * 3 + i] = N[i]; cor[k * 3 + i] = tom; }
    uv[k * 2] = ((d % 2) + 0.01 + 0.98 * (u + 1) / 2) / 2; uv[k * 2 + 1] = 1 - ((d >> 1) + 0.99 - 0.98 * v) / 2; k++;
  }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(pos, 3)); g.setAttribute('normal', new BufferAttribute(nor, 3)); g.setAttribute('uv', new BufferAttribute(uv, 2)); g.setAttribute('color', new BufferAttribute(cor, 3)); g.userData.uv = true;
  return g;
}

function pinheiro(semente) {
  const r = sorteio(semente); const lista = []; const andares = 18;
  for (let i = 0; i < andares; i++) {
    const t = i / (andares - 1); const raio = (1.02 * (1 - t) ** 0.86 + 0.13) * (0.86 + r() * 0.28); const y = 0.55 + t ** 0.94 * 2.75; const quantas = 8 - Math.round(t * 4); const gira = r() * 7;
    for (let k = 0; k < quantas; k++) {
      const a = gira + (k / quantas) * Math.PI * 2 + (r() - 0.5) * 0.35; const cai = 0.42 - t * 0.75 + (r() - 0.5) * 0.2; const c = Math.cos(a); const s = Math.sin(a); const comp = raio * (0.85 + r() * 0.3); const rola = (r() - 0.5) * 1.1; const larg = comp * 0.47;
      lista.push({ o: [0, y, 0], c: [c * comp * Math.cos(cai), -comp * Math.sin(cai), s * comp * Math.cos(cai)], l: [-s * larg * Math.cos(rola), larg * Math.sin(rola), c * larg * Math.cos(rola)], n: [c * 0.72, 0.6, s * 0.72], d: 0, t0: 0.3, t1: 1.15 + t * 0.25 });
    }
  }
  // A ponta nasce no meio do último andar, para não parecer solta
  for (const a of [0, 1.05, 2.1]) lista.push({ o: [0, 3.0, 0], c: [0, 0.62, 0], l: [Math.cos(a) * 0.2, 0, Math.sin(a) * 0.2], n: [Math.cos(a) * 0.6, 0.35, 0.6], d: 0, t0: 0.7, t1: 1.3 });
  return cartas(lista);
}

// Copa arredondada: arbusto (sem tronco à vista) ou arvoreta
function copa(semente, quantas, achata = 1) {
  const r = sorteio(semente); const lista = [];
  for (let i = 0; i < quantas; i++) {
    const v = 1 - (2 * (i + 0.5)) / quantas; const a = i * 2.39996; const h = Math.sqrt(1 - v * v); const n = [Math.cos(a) * h, v, Math.sin(a) * h]; const R = 0.5 + r() * 0.2; const tam = 0.275 + r() * 0.1; const gira = r() * 7;
    // Dois eixos na superfície da copa
    const ex = [-Math.sin(a), 0, Math.cos(a)]; const ey = [n[1] * ex[2] - n[2] * ex[1], n[2] * ex[0] - n[0] * ex[2], n[0] * ex[1] - n[1] * ex[0]]; const cs = Math.cos(gira); const sn = Math.sin(gira);
    const l = ex.map((e, j) => (e * cs + ey[j] * sn + n[j] * (r() - 0.5) * 0.7) * tam); const c = ex.map((e, j) => (-e * sn + ey[j] * cs) * tam * 2);
    const o = n.map((e, j) => e * R * (j === 1 ? achata : 1) - c[j] / 2); const tom = 0.55 + 0.75 * ((v + 1) / 2); lista.push({ o, l, c, n, d: 1, t0: tom, t1: tom });
  }
  return cartas(lista);
}

function touca(semente, desenho, quantas, raio, alto) {
  const r = sorteio(semente); const lista = [];
  for (let i = 0; i < quantas; i++) { const a = r() * 7; const d = Math.sqrt(r()) * raio; const g = r() * Math.PI; const h = alto * (0.75 + r() * 0.5); lista.push({ o: [Math.cos(a) * d, 0, Math.sin(a) * d], c: [(r() - 0.5) * 0.1, h, 0.04], l: [Math.cos(g) * h * 0.5, 0, Math.sin(g) * h * 0.5], n: [0, 1, 0.25], d: desenho, t0: 0.5, t1: 1.3 }); }
  return cartas(lista);
}

const guardadas = {};
const planta = (nome, fazer) => (guardadas[nome] ||= fazer());

export function arvore(p, m, { x, z, y = 0, s = 1, tipo = 0, giro = 0 }) {
  if (tipo === 0) {
    const v = Math.round(giro * 10) % 3;
    p.por_(m.tronco, new CylinderGeometry(0.012, 0.11, 3.7, 7), { x, y: y + 1.85 * s, z, s });
    p.por_(m.folha, planta('pinheiro' + v, () => pinheiro(40 + v)), { x, y, z, s, sy: s * 1.12, ry: giro });
  } else {
    p.por_(m.folha, planta('copa', () => copa(3, 90, 0.86)), { x, y: y + 0.42 * s, z, s: s * 1.15, ry: giro });
    p.por_(m.folha, planta('copa2', () => copa(8, 46, 0.8)), { x: x + 0.62 * s, y: y + 0.3 * s, z: z + 0.2 * s, s: s * 0.72, ry: giro + 1 });
  }
}
export const lavanda = (p, m, { x, z, y = 0, s = 1, giro = 0 }) => p.por_(m.folha, planta('lavanda', () => touca(6, 3, 9, 0.22, 0.5)), { x, y, z, s, ry: giro });
// O capim todo de uma vez: são mais de mil touceiras, e uma por uma demorava
export function capim(p, m, pontos) {
  const r = sorteio(2); const lista = [];
  for (const [x, z, s] of pontos) for (let i = 0; i < 4; i++) { const g = r() * Math.PI; const h = 0.2 * s * (0.75 + r() * 0.5); lista.push({ o: [x + (r() - 0.5) * 0.3 * s, 0, z + (r() - 0.5) * 0.3 * s], c: [(r() - 0.5) * 0.1, h, 0.04], l: [Math.cos(g) * h * 0.5, 0, Math.sin(g) * h * 0.5], n: [0, 1, 0.25], d: 2, t0: 0.5, t1: 1.3 }); }
  p.por_(m.folha, cartas(lista));
}

function vaso(p, m, { x, y, z, s = 1, flor = false }) {
  p.por_(m.barro, new CylinderGeometry(0.17, 0.12, 0.28, 14), { x, y: y + 0.14 * s, z, s });
  if (flor) lavanda(p, m, { x, y: y + 0.24 * s, z, s: s * 0.8 }); else p.por_(m.folha, planta('copa2', () => copa(8, 46, 0.8)), { x, y: y + 0.46 * s, z, s: s * 0.5 });
}

// Poltrona de varanda
export function poltrona(p, m, { x, y = 0, z, ry = 0, s = 1 }) {
  const c = Math.cos(ry); const n = Math.sin(ry); const em = (a, h, b) => ({ x: x + (a * c + b * n) * s, y: y + h * s, z: z + (-a * n + b * c) * s, ry, s });
  p.por_(m.madeira, caixa(0.5, 0.05, 0.5), em(0, 0.25, 0)).por_(m.tecido, bloco(0.42, 0.09, 0.42), em(0, 0.27, 0.02)).por_(m.madeira, caixa(0.5, 0.5, 0.05), { ...em(0, 0.5, -0.27), rx: 0 }).por_(m.tecido, bloco(0.4, 0.36, 0.08), em(0, 0.34, -0.2));
  for (const a of [-0.26, 0.26]) p.por_(m.madeira, caixa(0.06, 0.04, 0.56), em(a, 0.44, 0)).por_(m.madeira, caixa(0.05, 0.44, 0.05), em(a, 0.22, 0.24)).por_(m.madeira, caixa(0.05, 0.44, 0.05), em(a, 0.22, -0.24));
}

/* ── As casas. Cada uma devolve { grupo, vidro, porta?, altura } ── */

export function chale(m, telhado = m.telhado) {
  const p = new Pecas(); const vidro = vidroNovo(m);
  const W = 2.9; const H = 3.25; const D = 3;
  p.por_(m.pedra, caixa(W + 0.7, 0.16, D + 1.8), { y: 0.06, z: 0.55 }).por_(m.deck, placa(W + 0.9, D + 2, 0.1, 0.03, 0.02), { y: 0.13, z: 0.55 });
  p.por_(m.tabua, prisma(W - 0.12, H - 0.12, D - 0.1), { y: 0.22 });
  duasAguas(p, m, telhado, { w: W, h: H, d: D, y: 0.24, beiral: 0.1, frente: 0.36 });
  // A fachada de vidro: um triângulo com caixilhos
  const zf = D / 2 - 0.02;
  const g = new ShapeGeometry(triangulo(1.62, 1.72)); cobrir(g, 1); g.translate(0, 1.5, 0);
  p.por_(vidro, g, { z: zf + 0.035 });
  p.por_(m.escuro, caixa(1.86, 0.07, 0.1), { y: 1.48, z: zf + 0.04 }).por_(m.escuro, caixa(0.05, 1.7, 0.08), { y: 2.32, z: zf + 0.04 }).por_(m.escuro, caixa(1.0, 0.045, 0.08), { y: 2.12, z: zf + 0.04 });
  const inc = Math.atan2(1.72, 0.81); for (const l of [-1, 1]) p.por_(m.escuro, caixa(1.93, 0.06, 0.1), { x: l * 0.42, y: 2.37, z: zf + 0.04, rz: -l * inc });
  janela(p, m, vidro, { x: 0.58, y: 0.86, z: zf + 0.02, w: 0.72, h: 0.92, peitoril: false });
  // O vão da porta (a luz de dentro) e a porta, solta, para abrir
  p.por_(vidro, cobrir(new PlaneGeometry(0.66, 1.1), 0), { x: -0.45, y: 0.79, z: zf + 0.035 });
  for (const x of [-0.82, -0.08]) p.por_(m.madeira, caixa(0.07, 1.2, 0.1), { x, y: 0.82, z: zf + 0.04 });
  arandela(p, m, 0.06, 1.15, zf + 0.03);
  const f = 3.05; guarda(p, m, -1.78, 1.75, -1.78, f, 0.22); guarda(p, m, 1.78, 1.75, 1.78, f, 0.22); guarda(p, m, -1.78, f, -0.62, f, 0.22); guarda(p, m, 0.62, f, 1.78, f, 0.22);
  p.por_(m.pedra, bloco(1.1, 0.13, 0.4, 0.02), { z: 3.28 });
  poltrona(p, m, { x: 1.2, y: 0.23, z: 2.3, ry: -0.5 }); vaso(p, m, { x: -1.42, y: 0.23, z: 2.0, flor: true }); vaso(p, m, { x: -1.4, y: 0.23, z: 2.7, s: 0.8 });
  const grupo = p.grupo();
  const folha = new Pecas().por_(m.tabua2, bloco(0.7, 1.12, 0.06, 0.012), { x: 0.35 }).por_(m.madeira, caixa(0.5, 0.36, 0.02), { x: 0.35, y: 0.32, z: 0.035 }).por_(m.madeira, caixa(0.5, 0.36, 0.02), { x: 0.35, y: 0.8, z: 0.035 }).por_(m.metal, caixa(0.04, 0.14, 0.05), { x: 0.63, y: 0.56, z: 0.05 }).grupo();
  folha.position.set(-0.8, 0.23, zf + 0.07); grupo.add(folha);
  return { grupo, vidro, porta: folha, altura: 3.7 };
}

export function cabana(m, telhado = m.telhado2) {
  const p = new Pecas(); const vidro = vidroNovo(m);
  p.por_(m.pedra, caixa(4, 0.14, 3.9), { y: 0.05, z: 0.35 }).por_(m.deck, placa(4.2, 4.1, 0.1, 0.03, 0.02), { y: 0.11, z: 0.35 });
  p.por_(m.tabua2, bloco(3.3, 1.65, 2.5, 0.01), { y: 0.2, z: -0.1 }).por_(m.pedra, bloco(3.36, 0.42, 2.56), { y: 0.2, z: -0.1 });
  for (const x of [-1.65, 1.65]) p.por_(m.madeira, caixa(0.12, 1.66, 0.12), { x, y: 1.03, z: 1.15 });
  p.por_(m.tabua, prisma(3.3, 1.15, 2.44), { y: 1.84, z: -0.1 }).por_(m.madeira, caixa(3.4, 0.1, 0.08), { y: 1.86, z: 1.16 });
  duasAguas(p, m, telhado, { w: 3.3, h: 1.18, d: 2.5, y: 1.86, z: 0.18, beiral: 0.34, frente: 0.5 });
  for (const x of [-1.62, 1.62]) { p.por_(m.madeira, caixa(0.13, 1.72, 0.13), { x, y: 1.0, z: 1.95 }); p.por_(m.madeira, caixa(0.5, 0.07, 0.07), { x: x * 0.88, y: 1.66, z: 1.95, rz: x > 0 ? -0.75 : 0.75 }); }
  p.por_(m.madeira, caixa(3.5, 0.12, 0.12), { y: 1.88, z: 1.95 });
  janela(p, m, vidro, { x: 0.72, y: 1.18, z: 1.16, w: 1.15, h: 0.8, folhas: 3 });
  p.por_(vidro, cobrir(new PlaneGeometry(0.62, 1.12), 2), { x: -0.8, y: 0.8, z: 1.2 });
  for (const x of [-1.14, -0.8, -0.46]) p.por_(m.escuro, caixa(x === -0.8 ? 0.05 : 0.07, 1.18, 0.1), { x, y: 0.8, z: 1.2 }); p.por_(m.escuro, caixa(0.75, 0.07, 0.1), { x: -0.8, y: 1.4, z: 1.2 });
  arandela(p, m, -0.22, 1.25, 1.15);
  janela(p, m, vidro, { x: 1.66, y: 1.2, z: -0.15, w: 1.0, h: 0.7, ry: Math.PI / 2 }); janela(p, m, vidro, { x: -1.66, y: 1.2, z: -0.15, w: 1.0, h: 0.7, ry: -Math.PI / 2 });
  // A chaminé de pedra. Dela sai a fumaça (cena.js)
  p.por_(m.pedra, bloco(0.5, 1.6, 0.5), { x: 0.95, y: 1.9, z: -0.65 }).por_(m.escuro, caixa(0.6, 0.08, 0.6), { x: 0.95, y: 3.53, z: -0.65 }).por_(m.barro, new CylinderGeometry(0.11, 0.13, 0.2, 10), { x: 0.95, y: 3.66, z: -0.65 });
  p.por_(m.pedra, bloco(1.1, 0.12, 0.4, 0.02), { x: -0.35, z: 2.58 });
  guarda(p, m, 0.3, 2.3, 1.98, 2.3, 0.2); guarda(p, m, 1.98, 1.25, 1.98, 2.3, 0.2); guarda(p, m, -1.98, 1.25, -1.98, 2.3, 0.2);
  poltrona(p, m, { x: 0.65, y: 0.21, z: 1.68, ry: 0.15 }); poltrona(p, m, { x: 1.4, y: 0.21, z: 1.68, ry: -0.25 }); vaso(p, m, { x: -1.55, y: 0.21, z: 1.5 });
  return { grupo: p.grupo(), vidro, altura: 3.5 };
}

export function bangalo(m, telhado = m.telhado) {
  const p = new Pecas(); const vidro = vidroNovo(m);
  for (const x of [-1.7, 0, 1.7]) for (const z of [-1.3, 0.3, 2.1]) p.por_(m.pedra, caixa(0.26, 0.5, 0.26), { x, y: 0.23, z });
  p.por_(m.deck, placa(4.2, 4.1, 0.16, 0.03, 0.02), { y: 0.48, z: 0.35 });
  p.por_(m.parede, bloco(3.1, 1.5, 2.6, 0.01), { y: 0.62, z: -0.2 }).por_(m.tabua, bloco(3.16, 0.5, 2.66, 0.01), { y: 0.62, z: -0.2 });
  for (const x of [-1.56, 1.56]) p.por_(m.madeira, caixa(0.12, 1.5, 0.12), { x, y: 1.37, z: 1.11 });
  // Telhado de quatro águas, com forro de madeira e lanternim
  p.por_(telhado, quatroAguas(4.5, 4.2, 1.35), { y: 2.12, z: 0.1 }).por_(m.madeira, caixa(4.46, 0.1, 4.16), { y: 2.09, z: 0.1 });
  p.por_(m.escuro, caixa(0.42, 0.18, 0.38), { y: 3.36, z: 0.1 });
  for (const x of [-1.95, 1.95]) p.por_(m.madeira, caixa(0.12, 1.5, 0.12), { x, y: 1.36, z: 1.95 });
  janela(p, m, vidro, { x: 0.55, y: 1.36, z: 1.13, w: 1.6, h: 1.0, folhas: 3 });
  p.por_(vidro, cobrir(new PlaneGeometry(0.6, 1.16), 0), { x: -0.95, y: 1.22, z: 1.16 });
  for (const x of [-1.28, -0.95, -0.62]) p.por_(m.escuro, caixa(x === -0.95 ? 0.05 : 0.07, 1.22, 0.1), { x, y: 1.22, z: 1.16 }); p.por_(m.escuro, caixa(0.74, 0.07, 0.1), { x: -0.95, y: 1.84, z: 1.16 });
  arandela(p, m, -0.44, 1.6, 1.12);
  janela(p, m, vidro, { x: 1.56, y: 1.42, z: -0.2, w: 1.2, h: 0.72, ry: Math.PI / 2 }); janela(p, m, vidro, { x: -1.56, y: 1.42, z: -0.2, w: 1.2, h: 0.72, ry: -Math.PI / 2 });
  guarda(p, m, -2, 2.34, -0.7, 2.34, 0.63); guarda(p, m, 0.7, 2.34, 2, 2.34, 0.63); guarda(p, m, 2, 1.2, 2, 2.34, 0.63); guarda(p, m, -2, 1.2, -2, 2.34, 0.63);
  for (let i = 0; i < 3; i++) p.por_(m.pedra, bloco(1.36, 0.47 - i * 0.155, 0.3, 0.02), { z: 2.52 + i * 0.29 });
  poltrona(p, m, { x: 1.3, y: 0.64, z: 1.72, ry: -0.2 }); vaso(p, m, { x: -1.65, y: 0.64, z: 1.5 });
  return { grupo: p.grupo(), vidro, altura: 3.7 };
}

export function recepcao(m) {
  const p = new Pecas(); const vidro = vidroNovo(m);
  p.por_(m.pedra, caixa(6.8, 0.14, 4.6), { y: 0.05, z: 0.5 }).por_(m.caminho, placa(7, 4.8, 0.1, 0.05, 0.02), { y: 0.11, z: 0.5 });
  // Corpo alto: pedra embaixo, tábua em cima
  p.por_(m.pedra, bloco(3.7, 1.72, 3), { x: -1.1, y: 0.2, z: -0.2 }).por_(m.tabua, bloco(3.62, 1.4, 2.92, 0.01), { x: -1.1, y: 1.9, z: -0.2 }).por_(m.madeira, caixa(3.8, 0.12, 3.1), { x: -1.1, y: 1.95, z: -0.2 });
  p.por_(m.tabua, prisma(3.62, 1.35, 2.92), { x: -1.1, y: 3.29, z: -0.2 }).por_(m.madeira, caixa(3.66, 0.1, 0.06), { x: -1.1, y: 3.3, z: 1.29 });
  duasAguas(p, m, m.telhado, { w: 3.7, h: 1.4, d: 3, x: -1.1, y: 3.3, z: -0.2, beiral: 0.34, frente: 0.34 });
  // Ala baixa, de laje, com varanda
  p.por_(m.parede, bloco(2.7, 1.9, 2.6, 0.01), { x: 2, y: 0.2, z: -0.3 }).por_(m.madeira, placa(3.2, 3.9, 0.14, 0.03, 0.02), { x: 2.05, y: 2.06, z: 0.25 }).por_(m.escuro, placa(3.26, 3.96, 0.1, 0.03, 0.02), { x: 2.05, y: 2.2, z: 0.25 });
  for (const x of [0.95, 3.4]) p.por_(m.madeira, caixa(0.13, 1.9, 0.13), { x, y: 1.15, z: 1.95 });
  janela(p, m, vidro, { x: 2.05, y: 1.1, z: 1.01, w: 2.0, h: 1.5, folhas: 4, travessa: false, peitoril: false });
  janela(p, m, vidro, { x: 3.36, y: 1.2, z: -0.3, w: 1.4, h: 0.9, ry: Math.PI / 2, folhas: 3 });
  // Porta dupla com marquise
  p.por_(vidro, cobrir(new PlaneGeometry(1.15, 1.5), 3), { x: -1.1, y: 0.96, z: 1.34 });
  for (const x of [-1.7, -1.1, -0.5]) p.por_(m.escuro, caixa(0.07, 1.54, 0.1), { x, y: 0.96, z: 1.34 }); p.por_(m.escuro, caixa(1.27, 0.07, 0.1), { x: -1.1, y: 1.72, z: 1.34 });
  for (const x of [-1.2, -1.0]) p.por_(m.metal, caixa(0.03, 0.4, 0.05), { x, y: 0.95, z: 1.4 });
  p.por_(m.madeira, placa(2.3, 1.2, 0.09, 0.03, 0.02), { x: -1.1, y: 1.85, z: 1.8 }).por_(m.escuro, placa(2.36, 1.26, 0.05, 0.03, 0.01), { x: -1.1, y: 1.94, z: 1.8 });
  for (const x of [-2.1, -0.1]) { p.por_(m.madeira, caixa(0.1, 1.66, 0.1), { x, y: 1.03, z: 2.3 }); arandela(p, m, x, 1.35, 1.29); }
  // Andar de cima
  for (const x of [-2.1, -1.1, -0.1]) janela(p, m, vidro, { x, y: 2.68, z: 1.26, w: 0.62, h: 0.8 });
  p.por_(vidro, cobrir(new PlaneGeometry(0.46, 0.46), 1), { x: -1.1, y: 3.92, z: 1.28 }); for (const a of [0, Math.PI / 2]) for (const l of [-0.25, 0.25]) p.por_(m.escuro, caixa(a ? 0.05 : 0.55, a ? 0.55 : 0.05, 0.08), { x: -1.1 + (a ? l : 0), y: 3.92 + (a ? 0 : l), z: 1.29 });
  janela(p, m, vidro, { x: -2.93, y: 2.65, z: -0.2, w: 1.4, h: 0.8, ry: -Math.PI / 2, folhas: 3 }); janela(p, m, vidro, { x: -2.96, y: 1.15, z: -0.2, w: 1.4, h: 0.9, ry: -Math.PI / 2, folhas: 3 });
  p.por_(m.pedra, bloco(1.8, 0.12, 0.4, 0.02), { x: -1.1, z: 3.05 });
  vaso(p, m, { x: -1.98, y: 0.21, z: 1.72, s: 1.25 }); vaso(p, m, { x: -0.22, y: 0.21, z: 1.72, s: 1.25 }); poltrona(p, m, { x: 1.5, y: 0.21, z: 1.75, ry: 0.2 }); poltrona(p, m, { x: 2.7, y: 0.21, z: 1.75, ry: -0.2 }); p.por_(m.madeira, new CylinderGeometry(0.2, 0.2, 0.04, 16), { x: 2.1, y: 0.56, z: 1.8 }).por_(m.escuro, new CylinderGeometry(0.03, 0.08, 0.34, 8), { x: 2.1, y: 0.38, z: 1.8 });
  return { grupo: p.grupo(), vidro, altura: 5.1 };
}

/* ── O que há no jardim ── */

export function espreguicadeira(p, m, { x, y, z, ry = 0 }) {
  const c = Math.cos(ry); const n = Math.sin(ry); const em = (a, h, b, extra) => ({ x: x + a * c + b * n, y: y + h, z: z - a * n + b * c, ry, ...extra });
  p.por_(m.madeira, caixa(1.25, 0.05, 0.5), em(0, 0.2, 0)).por_(m.tecido, bloco(0.82, 0.08, 0.44), em(0.2, 0.22, 0));
  // O encosto levantado
  const e = new BoxGeometry(0.5, 0.08, 0.44).translate(-0.25, 0.04, 0).rotateZ(-0.72); p.por_(m.tecido, e, em(-0.2, 0.23, 0)); p.por_(m.madeira, new BoxGeometry(0.5, 0.04, 0.5).translate(-0.25, -0.02, 0).rotateZ(-0.72), em(-0.2, 0.23, 0));
  for (const a of [-0.52, 0.52]) for (const b of [-0.2, 0.2]) p.por_(m.madeira, caixa(0.05, 0.2, 0.05), em(a, 0.1, b));
}

export function guardaSol(p, m, { x, y, z }) {
  p.por_(m.madeira, new CylinderGeometry(0.025, 0.025, 1.9, 8), { x, y: y + 0.95, z }).por_(m.madeira, new SphereGeometry(0.05, 10, 8), { x, y: y + 1.9, z }).por_(m.pedra, new CylinderGeometry(0.2, 0.22, 0.08, 12), { x, y: y + 0.04, z });
  // Oito gomos de cor alternada, cada um uma face reta, com a franja embaixo
  const R = 0.84; const alto = y + 1.88; const beira = y + 1.5;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.2; const b = a + Math.PI / 4; const A = [Math.sin(a) * R, Math.cos(a) * R]; const B = [Math.sin(b) * R, Math.cos(b) * R]; const h = beira - alto; const f = h - 0.09;
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array([0, 0, 0, A[0], h, A[1], B[0], h, B[1], A[0], h, A[1], A[0], f, A[1], B[0], f, B[1], A[0], h, A[1], B[0], f, B[1], B[0], h, B[1]]), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(18), 2)); g.computeVertexNormals();
    p.por_(i % 2 ? m.tecido : m.listra, g, { x, y: alto, z });
  }
}

export function carro(m) {
  const p = new Pecas(); const tinta = reflete(new MeshStandardMaterial({ color: '#58617c', roughness: 0.32, metalness: 0.3 }), 0.1); const vidro = reflete(new MeshStandardMaterial({ color: '#0c0d13', roughness: 0.05, metalness: 0.3 }), 0.12); const farol = new MeshStandardMaterial({ color: '#f4f6ff', roughness: 0.15, emissive: '#dfe6ff', emissiveIntensity: 0.25 }); const re = new MeshStandardMaterial({ color: '#7a1020', roughness: 0.2, emissive: '#ff2038', emissiveIntensity: 0.25 });
  const perfil = (pontos, larg, q) => { const s = new Shape(); pontos.forEach(([a, b, c, d], i) => (i ? (c === undefined ? s.lineTo(a, b) : s.quadraticCurveTo(a, b, c, d)) : s.moveTo(a, b))); const g = new ExtrudeGeometry(s, { depth: larg - q * 2, bevelEnabled: true, bevelSize: q, bevelThickness: q, bevelSegments: 3, curveSegments: 6 }); g.translate(0, 0, -larg / 2 + q); return g; };
  p.por_(tinta, perfil([[-1.32, 0.24], [1.34, 0.24], [1.42, 0.26, 1.42, 0.4], [1.42, 0.58], [1.4, 0.68, 1.24, 0.7], [0.66, 0.77], [-1.3, 0.79], [-1.43, 0.76, -1.42, 0.55], [-1.42, 0.26, -1.32, 0.24]], 1.24, 0.05));
  // A saia escura, as caixas das rodas, os para-choques e as portas
  p.por_(m.escuro, caixa(2.72, 0.12, 1.2), { y: 0.22 });
  for (const a of [-0.88, 0.88]) p.por_(m.escuro, new CylinderGeometry(0.33, 0.33, 1.262, 24), { x: a, y: 0.29, rx: Math.PI / 2 });
  for (const l of [-1, 1]) { for (const a of [0.42, -0.42]) p.por_(m.escuro, caixa(0.014, 0.42, 0.01), { x: a, y: 0.55, z: l * 0.622 }); for (const a of [0.02, -0.8]) p.por_(m.metal, caixa(0.13, 0.025, 0.02), { x: a, y: 0.66, z: l * 0.63 }); }
  p.por_(vidro, perfil([[-1.2, 0.74], [0.68, 0.74], [0.2, 1.12, 0.06, 1.13], [-0.95, 1.14], [-1.12, 1.1, -1.2, 0.74]], 1.1, 0.05)).por_(tinta, perfil([[-1.02, 1.1], [0.1, 1.1], [0.0, 1.2, -0.12, 1.19], [-0.88, 1.2], [-1.0, 1.19, -1.02, 1.1]], 1.04, 0.04));
  for (const a of [-0.42]) p.por_(tinta, caixa(0.08, 0.42, 1.14), { x: a, y: 0.93 });
  for (const a of [-0.88, 0.88]) for (const b of [-0.565, 0.565]) { p.por_(m.pneu, new CylinderGeometry(0.27, 0.27, 0.2, 24), { x: a, y: 0.27, z: b, rx: Math.PI / 2 }).por_(m.metal, new CylinderGeometry(0.17, 0.17, 0.21, 16), { x: a, y: 0.27, z: b, rx: Math.PI / 2 }).por_(m.escuro, new CylinderGeometry(0.05, 0.05, 0.225, 10), { x: a, y: 0.27, z: b, rx: Math.PI / 2 }); }
  for (const b of [-0.44, 0.44]) p.por_(farol, bloco(0.1, 0.12, 0.3, 0.02), { x: 1.45, y: 0.52, z: b }).por_(re, caixa(0.08, 0.14, 0.22), { x: -1.45, y: 0.6, z: b }).por_(tinta, bloco(0.12, 0.1, 0.12), { x: 0.5, y: 0.78, z: b * 1.6 });
  p.por_(m.escuro, caixa(0.05, 0.12, 0.56), { x: 1.46, y: 0.58 }).por_(m.metal, caixa(0.055, 0.015, 0.56), { x: 1.465, y: 0.58 }).por_(m.escuro, caixa(0.06, 0.1, 0.92), { x: 1.455, y: 0.34 }).por_(m.tecido, caixa(0.02, 0.08, 0.28), { x: 1.48, y: 0.45 }).por_(m.metal, caixa(0.9, 0.03, 0.04), { x: -0.45, y: 1.24, z: 0.42 }).por_(m.metal, caixa(0.9, 0.03, 0.04), { x: -0.45, y: 1.24, z: -0.42 });
  return p.grupo();
}

// A roda de pedras da fogueira. As chamas são da cena.js
export function fogueira(p, m, { x, z }) {
  const r = sorteio(12);
  for (let i = 0; i < 11; i++) { const a = (i / 11) * Math.PI * 2; p.por_(m.pedra, new SphereGeometry(0.13, 7, 5), { x: x + Math.cos(a) * 0.42, y: 0.07, z: z + Math.sin(a) * 0.42, sx: 1 + r() * 0.4, sy: 0.8 + r() * 0.4, sz: 1 + r() * 0.3, ry: r() * 6 }); }
  for (let i = 0; i < 4; i++) p.por_(m.tronco, new CylinderGeometry(0.05, 0.055, 0.55, 7), { x, y: 0.13, z, rx: 1.25, ry: i * 0.8 });
}
