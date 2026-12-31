// Homio Stay: a maquete da pousada, com a luz, a câmera e os estados do dia
//
// Cada estado (ESTADOS) é uma lista de números: onde o sol está, quanto as janelas
// acendem, para onde a câmera olha. Trocar de estado muda o alvo, e tudo vai até ele
// aos poucos, a partir de onde estiver: dá para voltar no meio do caminho.
import {
  ACESFilmicToneMapping, AdditiveBlending, CanvasTexture, BoxGeometry, BufferAttribute, CircleGeometry, Color, CylinderGeometry, DirectionalLight, ExtrudeGeometry, Group,
  HemisphereLight, Mesh, MeshBasicMaterial, MeshLambertMaterial, MeshStandardMaterial, PCFShadowMap, PerspectiveCamera, PlaneGeometry, PointLight,
  Scene, SphereGeometry, Sprite, SpriteMaterial, SRGBColorSpace, Vector3, WebGLRenderer,
} from 'three';
import { CORES, Pecas, arvore, bangalo, cabana, capim, carro, ceuForca, chale, espreguicadeira, fogueira, gramado, guardaSol, lavanda, materiais, placa, poltrona, recepcao, retangulo, vento } from './modelo.js';
import { sorteio } from './texturas.js';

/* ── Os estados ──
   olho e alvo: a câmera. sol: de onde vem a luz. luz: cor e força dela. ceu: a luz de
   volta. roxa: a luz roxa de contorno. janelas: quanto acendem. largura e altura: o
   pedaço da maquete que tem de caber na tela, em qualquer formato de janela. estreita:
   a largura em janela quase quadrada (o topo no celular, "Um dia" no computador), em que
   as pontas da maquete saem da tela para as casas não ficarem miúdas */
export const ESTADOS = {
  topo:        { olho: [0, 7.4, 27], alvo: [0, 1.95, 0], sol: [-14, 8, 11], cor: '#ffbf9c', luz: 2.6, ceu: 1.1, roxa: 2.6, janelas: 1.25, largura: 26.8, estreita: 18, altura: 9.6, vivo: 1 },
  canais:      { olho: [-7, 13, 24], alvo: [0, 2.4, 0], sol: [-12, 11, 12], cor: '#ffe3cf', luz: 3.4, ceu: 2.0, roxa: 1.2, janelas: 0.25, largura: 26.5, estreita: 23, altura: 11.6, vivo: 0.5 },
  mensagens:   { olho: [-14.4, 6.6, 15], alvo: [-7.7, 1.7, 0.8], sol: [-6, 13, 13], cor: '#fff1e4', luz: 3.2, ceu: 1.9, roxa: 1.2, janelas: 0.7, largura: 11, estreita: 9.6, altura: 7, vivo: 0.5 },
  limpeza:     { olho: [4.6, 19, 21], alvo: [0.6, 0.6, 0.2], sol: [2, 16, 11], cor: '#ffffff', luz: 3.6, ceu: 2.1, roxa: 1.0, janelas: 0, largura: 26.5, estreita: 25, altura: 11.6, vivo: 0.5 },
  tarifas:     { olho: [9.7, 11, 24], alvo: [0.9, 2.2, 0], sol: [15, 7, 11], cor: '#ffb78a', luz: 3.2, ceu: 1.4, roxa: 1.6, janelas: 0.6, largura: 26.5, estreita: 24.5, altura: 11, vivo: 0.5 },
  financeiro:  { olho: [-2.4, 9.5, 28], alvo: [0.6, 3.6, 0], sol: [8, 10, 14], cor: '#c4b0ff', luz: 2.2, ceu: 1.3, roxa: 2.8, janelas: 1.4, largura: 26.5, estreita: 25.4, altura: 12.4, vivo: 0.5 },
  agendar:     { olho: [0, 7.4, 27], alvo: [0, 1.95, 0], sol: [9, 14, 9], cor: '#a9a2ff', luz: 1.1, ceu: 0.8, roxa: 2.8, janelas: 1.7, largura: 26.8, estreita: 18, altura: 9.6, vivo: 1 },
  apagada:     { olho: [-6, 11.5, 25], alvo: [0, 1.4, 0], sol: [9, 14, 9], cor: '#a4a8c8', luz: 0.6, ceu: 0.45, roxa: 0.3, janelas: 0, largura: 28, estreita: 18.5, altura: 10, vivo: 0 },
  acesa:       { olho: [-6, 11.5, 25], alvo: [0, 1.4, 0], sol: [9, 14, 9], cor: '#b8a8ff', luz: 1.5, ceu: 1.0, roxa: 3.0, janelas: 1.7, largura: 28, estreita: 18.5, altura: 10, vivo: 0 },
};

const prender = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mira = (de, ate, dt, ritmo) => ate + (de - ate) * Math.exp(-ritmo * dt);

function manchaDeLuz() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d'); const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,.38)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  return new CanvasTexture(c);
}

function plaquinha(texto) {
  const c = document.createElement('canvas'); c.width = 288; c.height = 128;
  const x = c.getContext('2d');
  x.fillStyle = '#ffffff'; x.beginPath(); x.roundRect(6, 6, 276, 92, 30); x.fill();
  x.beginPath(); x.moveTo(126, 96); x.lineTo(144, 120); x.lineTo(162, 96); x.fill();
  x.fillStyle = '#5417b2'; x.font = '800 54px Montserrat, system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(texto, 144, 55);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4;
  return t;
}

// Os três selos da limpeza: a limpar, em limpeza e pronto
function selo(fase) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 148; const x = c.getContext('2d'); const cor = ['#ffffff', CORES.azul, CORES.ok][fase];
  x.fillStyle = cor; x.beginPath(); x.moveTo(44, 108); x.lineTo(64, 142); x.lineTo(84, 108); x.fill(); x.beginPath(); x.arc(64, 62, 56, 0, 7); x.fill();
  x.lineCap = x.lineJoin = 'round'; x.lineWidth = 11; x.strokeStyle = fase ? '#ffffff' : '#6b6780'; x.beginPath();
  if (fase === 2) { x.moveTo(40, 64); x.lineTo(57, 81); x.lineTo(89, 45); x.stroke(); } else if (fase === 1) { x.arc(64, 62, 26, -1.2, 3.6); x.stroke(); } else { x.arc(64, 62, 24, 0, 7); x.stroke(); }
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return t;
}

export function criar(canvas, { sombra = 2048, dpr = 1.5, transparente = true, folga = 1 } = {}) {
  const gl = new WebGLRenderer({ canvas, antialias: true, alpha: transparente, powerPreference: 'high-performance' });
  gl.toneMapping = ACESFilmicToneMapping; gl.toneMappingExposure = 1.05;
  gl.shadowMap.enabled = true; gl.shadowMap.type = PCFShadowMap; gl.shadowMap.autoUpdate = false;
  gl.setPixelRatio(dpr);
  const cena = new Scene(); const camera = new PerspectiveCamera(32, 2, 1, 120);
  const m = materiais(); const mancha = manchaDeLuz();
  const mundo = new Group(); cena.add(mundo);

  /* ── Luz ── */
  const ceu = new HemisphereLight('#d9d2f2', '#2a2338', 1); cena.add(ceu);
  const sol = new DirectionalLight('#fff', 2); sol.castShadow = true;
  sol.shadow.mapSize.set(sombra, sombra); sol.shadow.radius = 5; sol.shadow.bias = -0.0006; sol.shadow.normalBias = sombra < 2048 ? 0.07 : 0.035;
  Object.assign(sol.shadow.camera, { left: -17, right: 17, top: 13, bottom: -11, near: 1, far: 60 });
  cena.add(sol, sol.target);
  const roxa = new DirectionalLight('#a06bff', 3); roxa.position.set(12, 7, -14); cena.add(roxa);
  const quente = new PointLight(CORES.luz, 0, 9, 1.6); quente.position.set(-1.1, 1.6, 3.4); mundo.add(quente);

  /* ── O terreno ── */
  const relva = gramado(m, 46, 36); relva.position.z = 2.5; mundo.add(relva);
  const chao = new Pecas();
  // Os caminhos de pedra: da entrada à recepção e dela a cada unidade
  // Cada uma um fio acima da outra: na mesma altura, as pedras riscavam nos cruzamentos
  let andar = 0;
  const trilha = (x1, z1, x2, z2, w = 0.78) => {
    const c = Math.hypot(x2 - x1, z2 - z1);
    chao.por_(m.caminho, placa(c + w, w, 0.06, 0.12, 0.015), { x: (x1 + x2) / 2, y: 0.007 * andar++, z: (z1 + z2) / 2, ry: -Math.atan2(z2 - z1, x2 - x1) });
  };
  // As que levam às casas começam no degrau de cada uma, que está um pouco virado
  trilha(-10.2, 4.35, 9.8, 4.35); trilha(-1.1, 2.1, -1.1, 15, 1.15); trilha(-8.17, 3.42, -8.17, 4.3); trilha(-4.7, 1.36, -4.7, 4.3); trilha(5.02, 1.2, 5.02, 4.3); trilha(9.04, 3.5, 9.04, 4.3);
  // A piscina, com a borda de pedra, e o que há em volta
  chao.por_(m.deck, placa(4.1, 2.05, 0.1, 0.05, 0.02), { x: 2.55, z: 2.82 });
  for (const [x, z, w, d] of [[1.8, 1.99, 2.5, 0.18], [1.8, 3.65, 2.5, 0.18], [0.64, 2.82, 0.18, 1.5], [2.96, 2.82, 0.18, 1.5]]) chao.por_(m.pedra, placa(w, d, 0.16, 0.04, 0.02), { x, z });
  for (const z of [2.6, 2.86]) chao.por_(m.metal, new CylinderGeometry(0.018, 0.018, 0.42, 8), { x: 0.7, y: 0.3, z }).por_(m.metal, new CylinderGeometry(0.018, 0.018, 0.24, 8), { x: 0.8, y: 0.5, z, rz: Math.PI / 2 });
  espreguicadeira(chao, m, { x: 3.86, y: 0.1, z: 2.25, ry: Math.PI }); espreguicadeira(chao, m, { x: 3.86, y: 0.1, z: 3.4, ry: Math.PI }); guardaSol(chao, m, { x: 4.12, y: 0.1, z: 2.82 });
  // A fogueira, com as cadeiras em volta
  const FOGO = [-3.05, 2.75]; fogueira(chao, m, { x: FOGO[0], z: FOGO[1] });
  chao.por_(m.caminho, new CylinderGeometry(1.25, 1.25, 0.05, 28), { x: FOGO[0], y: 0.01, z: FOGO[1] });
  for (const a of [2.5, 3.5, 4.6]) poltrona(chao, m, { x: FOGO[0] + Math.sin(a) * 0.95, z: FOGO[1] + Math.cos(a) * 0.82, ry: a + Math.PI, s: 0.95 });
  // O carro de quem já chegou
  chao.por_(m.pedra, placa(1.5, 2.9, 0.04, 0.2, 0.01), { x: 6.75, z: 2.45 });
  const veiculo = carro(m); veiculo.position.set(6.75, 0.03, 2.45); veiculo.rotation.y = -Math.PI / 2 + 0.05; veiculo.scale.setScalar(0.9); mundo.add(veiculo);

  const arvores = [[-12.6, -3.4, 1.2, 0], [-10.9, -4.9, 1.05, 0], [-9, -5.9, 1.3, 0], [-7, -4.7, 1.2, 0], [-5.2, -6.4, 1.35, 0], [-2.9, -5.2, 1.2, 0], [-0.6, -6.6, 1.45, 0], [2.6, -4.9, 1.25, 0], [4.4, -6, 1.3, 0], [6.6, -5.4, 1.1, 0], [8.2, -4.7, 1.3, 0], [10.4, -4.6, 1.05, 0], [12.4, -3.2, 1.2, 0], [14.2, -4.6, 1.3, 0], [-14.6, -4.8, 1.35, 0], [-14.4, -0.6, 1, 0], [14.6, -0.4, 0.95, 0],
    [-12.3, 1.2, 0.8, 1], [-11.9, 3.7, 0.9, 1], [-6.75, 2.6, 0.6, 1], [12.3, 3.5, 0.95, 1], [12.6, 0.6, 0.8, 1], [-6.4, 5.4, 0.5, 1], [3.4, 5.4, 0.5, 1], [7.4, 5.35, 0.55, 1], [-3.2, 5.45, 0.45, 1], [-2.45, 1.62, 0.4, 1], [3.9, 1.3, 0.4, 1], [7.35, -0.4, 0.5, 1], [-6.9, -1.6, 0.6, 1]];
  arvores.forEach(([x, z, s, tipo], i) => arvore(chao, m, { x, z, s, tipo, giro: i * 1.7 }));
  // Lavanda ao longo dos caminhos, e capim solto onde não há nada
  for (const [x1, z1, x2, z2, n] of [[-1.95, 4.95, -2.7, 4.95, 3], [-0.25, 4.95, 2.6, 4.95, 9], [-9.6, 4.98, -7.2, 4.98, 7], [4.4, 4.98, 6.6, 4.98, 6], [8.6, 4.98, 10.8, 4.98, 6], [-2, 5.3, -2, 6.6, 4], [-0.2, 5.5, -0.2, 6.6, 4], [-0.15, 2.95, -0.15, 3.65, 3], [-5.55, 1.3, -5.55, 3.6, 6]]) for (let i = 0; i < n; i++) lavanda(chao, m, { x: x1 + ((x2 - x1) * i) / (n - 1), z: z1 + ((z2 - z1) * i) / (n - 1), s: 0.72 + (i % 3) * 0.1, giro: i * 2.1 });
  const livre = (x, z) => !(Math.abs(z - 4.35) < 0.55 || (Math.abs(x + 1.1) < 0.75 && z > 2) || (Math.abs(x + 4.7) < 0.55 && z > 0) || (Math.abs(x - 5) < 0.55 && z > 0) || ((Math.abs(x - 9.04) < 0.6 || Math.abs(x + 8.17) < 0.6) && z > 2.6 && z < 4.6) || (x > 0.3 && x < 4.8 && z > 1.6 && z < 4) || (Math.abs(x - 6.75) < 0.85 && z > 0.9 && z < 4) || Math.hypot(x - FOGO[0], z - FOGO[1]) < 1.35 || (z < 3.4 && z > -4 && x > -11 && x < 12 && !(z > 1.6 && x > -4 && x < 7)));
  const solto = sorteio(77); const pontos = []; for (let i = 0; i < 1500; i++) { const x = (solto() - 0.5) * 31; const z = -5 + solto() * 13.5; const s = 0.7 + solto() * 0.8; if (livre(x, z)) pontos.push([x, z, s]); }
  const relvado = new Pecas(); capim(relvado, m, pontos); mundo.add(relvado.grupo(false)); // o capim não faz sombra: custava caro e mal se via
  mundo.add(chao.grupo());
  const agua = new Mesh(new PlaneGeometry(2.2, 1.55), m.agua); agua.rotation.x = -Math.PI / 2; agua.position.set(1.8, 0.115, 2.82); agua.receiveShadow = true; mundo.add(agua);
  const reflexo = m.agua.emissiveMap = m.agua.bumpMap.clone(); m.agua.bumpMap.repeat.set(1.6, 1.2); reflexo.repeat.set(1.3, 0.95);

  /* ── O varal de luzes, da varanda da recepção até a piscina ── */
  const varal = new Pecas(); const fios = [[3.4, 2.0, 0.42], [3.12, 1.75, 3.78], [0.52, 1.75, 3.78], [0.95, 2.0, 0.42]]; // das colunas da varanda (a recepção está recuada 1,6)
  for (const i of [1, 2]) varal.por_(m.madeira, new CylinderGeometry(0.03, 0.035, 1.8, 7), { x: fios[i][0], y: 0.9, z: fios[i][2] });
  for (let i = 0; i < 3; i++) for (let k = 0; k <= 9; k++) {
    const em = (q) => fios[i].map((a, j) => a + (fios[i + 1][j] - a) * q - (j === 1 ? Math.sin(q * Math.PI) * 0.3 : 0)); const a = em(k / 9);
    if (k < 9) { const b = em((k + 1) / 9); const d = new Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const c = d.length(); varal.por_(m.escuro, new CylinderGeometry(0.008, 0.008, c, 3).rotateZ(-Math.PI / 2).translate(c / 2, 0, 0), { x: a[0], y: a[1], z: a[2], ry: -Math.atan2(d.z, d.x), rz: Math.asin(d.y / c) }); }
    if (k && k < 9) varal.por_(m.lampada, new SphereGeometry(0.045, 8, 6), { x: a[0], y: a[1] - 0.06, z: a[2] });
  }
  const luzinhas = varal.grupo(false); mundo.add(luzinhas);

  /* ── As unidades ── */
  const feitas = [
    { casa: chale(m), x: -8.7, z: -0.4, ry: 0.16, pilar: 1.0, fx: -9, fundo: 5.7, meio: 0.8 },
    { casa: chale(m, m.telhado2), x: -4.9, z: -2.5, ry: 0.06, pilar: 2.0, fx: -5.4, fundo: 5.7, meio: 0.8 },
    { casa: recepcao(m), x: 0, z: -1.6, ry: 0, pilar: 3.0, fx: -0.3, fundo: 5.4, meio: 0.68, larga: 1 },
    { casa: cabana(m), x: 5.3, z: -1.9, ry: -0.08, pilar: 4.0, fx: 4.7, fundo: 4.7, meio: 0.52 },
    { casa: bangalo(m), x: 9.6, z: 0, ry: -0.18, pilar: 5.0, fx: 8.9, fundo: 5.3, meio: 0.72 },
  ];
  const MENOR = 0.76; // no financeiro as casas encolhem um pouco, para cada coluna ficar separada da outra
  const degrade = (g, de, ate) => { const P = g.attributes.position; const a = new Color(de); const b = new Color(ate); const c = new Float32Array(P.count * 3); for (let i = 0; i < P.count; i++) new Color().lerpColors(a, b, P.getY(i)).toArray(c, i * 3); g.setAttribute('color', new BufferAttribute(c, 3)); return g; };
  const selos = [0, 1, 2].map(selo);
  const luzBase = new MeshBasicMaterial({ map: mancha, color: CORES.luz, transparent: true, blending: AdditiveBlending, depthWrite: false });
  const unidades = feitas.map((f, i) => {
    const g = f.casa.grupo; g.position.set(f.x, 0, f.z); g.rotation.y = f.ry; mundo.add(g);
    // A luz das janelas no chão
    const poca = new Mesh(new PlaneGeometry(f.larga ? 9 : 6.2, 5), luzBase.clone()); poca.rotation.x = -Math.PI / 2; poca.position.set(0, 0.27, f.larga ? 3 : 2.9); poca.renderOrder = 2; g.add(poca);
    // A coluna do financeiro: escura no pé, viva no alto, com uma tampa clara
    const larg = (f.larga ? 7.15 : i < 2 ? 4 : 4.35) * MENOR; const fundo = f.fundo * MENOR; const pilar = new Group();
    const corpo = new Mesh(degrade(new BoxGeometry(larg, 1, fundo).translate(0, 0.5, 0), '#4a2470', '#a45ce6'), new MeshLambertMaterial({ vertexColors: true, emissive: '#5a1f8f', emissiveIntensity: 0.18 })); corpo.castShadow = corpo.receiveShadow = true;
    const tampa = new Mesh(new BoxGeometry(larg + 0.1, 0.09, fundo + 0.1), new MeshLambertMaterial({ color: '#b79af0', emissive: CORES.roxoVivo, emissiveIntensity: 0.35 })); tampa.receiveShadow = true;
    pilar.add(corpo, tampa); pilar.visible = false; mundo.add(pilar);
    // O selo da limpeza, em cima da casa
    const anel = new Sprite(new SpriteMaterial({ map: selos[0], transparent: true, opacity: 0, depthTest: false })); anel.center.set(0.5, 0); anel.renderOrder = 5; anel.visible = false; mundo.add(anel);
    return { ...f, i, g, poca, barra: pilar, corpo, tampa, alto: f.pilar, anel, subiu: 0, limpo: 0, pulo: 0, acesa: 0, ordem: [1, 3, 0, 4, 2][i] };
  });

  /* ── As lâmpadas do caminho ── */
  const lampadas = []; const poste = new Pecas();
  const luzes = [[-1.9, 5.5], [-0.3, 5.5], [-1.9, 3.75], [-4.1, 4.88], [-5.6, 3.72], [-7, 4.88], [-7.55, 3.72], [1.2, 4.88], [3.4, 4.88], [5.7, 3.72], [8.6, 4.88]];
  for (const [x, z] of luzes) {
    poste.por_(m.escuro, new CylinderGeometry(0.035, 0.04, 0.55, 8), { x, y: 0.29, z }).por_(m.escuro, new CylinderGeometry(0.07, 0.08, 0.13, 10), { x, y: 0.07, z });
    const mat = new MeshStandardMaterial({ color: CORES.claro, emissive: CORES.luz, emissiveIntensity: 0 });
    const b = new Mesh(new SphereGeometry(0.075, 12, 8), mat); b.position.set(x, 0.6, z);
    const l = new Mesh(new PlaneGeometry(2.6, 2.6), luzBase.clone()); l.rotation.x = -Math.PI / 2; l.position.set(x, 0.1, z); l.renderOrder = 2;
    mundo.add(b, l); lampadas.push({ b, l, v: 0, x });
  }
  mundo.add(poste.grupo());

  /* ── As pequenas animações: fumaça, fogo e vaga-lumes ──
     Andam pelo relógio, em roda: não têm começo, e a imagem de espera já as mostra */
  const sopro = (cor, aditivo) => { const s = new Sprite(new SpriteMaterial({ map: mancha, color: cor, transparent: true, depthWrite: false, ...(aditivo ? { blending: AdditiveBlending } : {}) })); s.renderOrder = 4; mundo.add(s); return s; };
  const fumaca = [0, 1, 2, 3, 4, 5, 6].map(() => sopro('#b9afcf'));
  const chamas = [0, 1, 2, 3, 4, 5].map((i) => sopro(i % 2 ? '#ff7a2c' : '#ffc061', true));
  const clarao = new Mesh(new PlaneGeometry(4.6, 4.6), new MeshBasicMaterial({ map: mancha, color: '#ff8a3c', transparent: true, blending: AdditiveBlending, depthWrite: false })); clarao.rotation.x = -Math.PI / 2; clarao.position.set(FOGO[0], 0.12, FOGO[1]); clarao.renderOrder = 2; mundo.add(clarao);
  const vagalumes = Array.from({ length: 12 }, (_, i) => { const s = sopro('#ffe08a', true); s.casa = [-10.5 + i * 1.95, 0.7 + (i % 4) * 0.35, 4.9 + (i % 3) * 0.7]; return s; });
  function animar(noite) {
    vento.value = relogio;
    m.agua.bumpMap.offset.set(relogio * 0.018, relogio * 0.012); reflexo.offset.set(-relogio * 0.012, relogio * 0.02);
    fumaca.forEach((s, i) => {
      const q = (relogio * 0.11 + i / fumaca.length) % 1; const u = unidades[3];
      s.position.set(u.g.position.x + 0.95 * u.g.scale.x + q * q * 1.5 + Math.sin(relogio * 0.7 + i) * 0.08 * q, 3.75 * u.g.scale.x + q * 2.1 + u.subiu * u.alto, u.g.position.z - 0.65 * u.g.scale.x); s.scale.setScalar(0.35 + q * 1.5); s.material.opacity = 0.26 * Math.sin(Math.min(1, q * 1.15) * Math.PI) * atual.vivo;
    });
    const fogo = prender(noite * 1.4); clarao.material.opacity = fogo * (0.42 + 0.06 * Math.sin(relogio * 9) + 0.04 * Math.sin(relogio * 14.3)); clarao.visible = fogo > 0.01;
    chamas.forEach((s, i) => { const q = (relogio * 1.15 + i / chamas.length) % 1; s.position.set(FOGO[0] + Math.sin(relogio * 5 + i * 2.1) * 0.05 * (1 + q), 0.2 + q * 0.62, FOGO[1] + Math.cos(relogio * 4.2 + i * 1.7) * 0.05); s.scale.set(0.46 * (1 - q * 0.75), 0.62 * (1 - q * 0.5), 1); s.material.opacity = fogo * (1 - q) * 0.95; s.visible = fogo > 0.01; });
    vagalumes.forEach((s, i) => { s.position.set(s.casa[0] + Math.sin(relogio * 0.35 + i * 2.4) * 0.7, s.casa[1] + Math.sin(relogio * 0.6 + i * 1.3) * 0.28, s.casa[2] + Math.cos(relogio * 0.3 + i) * 0.4); s.scale.setScalar(0.13); s.material.opacity = prender(atual.vivo * 2 - 1) * Math.max(0, Math.sin(relogio * 0.9 + i * 1.9)) ** 2; s.visible = s.material.opacity > 0.01; });
  }
  // A ordem em que elas acendem no passo das mensagens: da entrada até o chalé
  const fila = [1, 0, 2, 3, 4, 5, 6];

  /* ── Reservas que chegam dos canais: cartões ── */
  const cartao = new ExtrudeGeometry(retangulo(1.5, 0.86, 0.16), { depth: 0.1, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2, curveSegments: 6 });
  const risco = new PlaneGeometry(0.8, 0.09); const risco2 = new PlaneGeometry(0.5, 0.09); const bolinha = new CircleGeometry(0.12, 20);
  const branco = new MeshBasicMaterial({ color: '#ffffff' });
  const cartoes = [[1, 0, CORES.roxo], [3, 1, CORES.azul], [0, 2, CORES.claro], [4, 0, CORES.roxo], [2, 1, CORES.azul]].map(([u, origem, cor], i) => {
    const g = new Group(); const corpo = new Mesh(cartao, new MeshStandardMaterial({ color: cor, roughness: 0.45, emissive: cor, emissiveIntensity: 0.28 })); corpo.castShadow = true;
    const tinta = cor === CORES.claro ? new MeshBasicMaterial({ color: CORES.roxo }) : branco;
    const a = new Mesh(risco, tinta); a.position.set(0.14, 0.13, 0.14); const b = new Mesh(risco2, tinta); b.position.set(-0.01, -0.12, 0.14); const c = new Mesh(bolinha, tinta); c.position.set(-0.48, 0.02, 0.14);
    g.add(corpo, a, b, c); g.visible = false; mundo.add(g);
    const un = unidades[u];
    return { g, v: 0, atraso: 0.35 + i * 0.42, de: new Vector3([-15, 0, 15][origem], 12 + origem, 4), para: new Vector3(un.x + (un.larga ? -1.1 : 0), un.casa.altura + 1.25, un.z + 0.6), fase: i };
  });

  /* ── O balão da mensagem, ao lado do chalé ── */
  const balao = new Group();
  {
    const s = retangulo(2, 1.15, 0.4);
    const corpo = new Mesh(new ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2, curveSegments: 10 }), new MeshStandardMaterial({ color: CORES.roxo, emissive: CORES.roxo, emissiveIntensity: 0.4, roughness: 0.45 }));
    const rabo = new Mesh(new ExtrudeGeometry(retangulo(0.42, 0.42, 0.04), { depth: 0.12, bevelEnabled: false }), corpo.material); rabo.rotation.z = Math.PI / 4; rabo.position.set(-0.5, -0.52, 0.0);
    corpo.castShadow = true; balao.add(corpo, rabo);
    balao.pontos = [-0.45, 0, 0.45].map((x) => { const p = new Mesh(new SphereGeometry(0.13, 16, 10), branco); p.position.set(x, 0, 0.18); balao.add(p); return p; });
    balao.position.set(-5.9, 4.1, 1.8); balao.rotation.y = -0.45; balao.visible = false; balao.v = 0; mundo.add(balao);
  }

  /* ── As diárias sobre as unidades (os valores do desenho das tarifas) ── */
  const placas = { 360: plaquinha('R$ 360'), 400: plaquinha('R$ 400'), 480: plaquinha('R$ 480') };
  const diarias = unidades.map((u, i) => {
    const s = new Sprite(new SpriteMaterial({ map: placas[400], transparent: true, opacity: 0, depthTest: false })); s.center.set(0.5, 0); s.renderOrder = 5; s.visible = false; mundo.add(s);
    return { s, u, v: 0, fim: [480, 360, 480, 400, 480][i], atraso: 0.2 + i * 0.12 };
  });

  /* ── Andamento ── */
  let nome = 'topo'; let t = 0; let relogio = 0; let formato = 2; let mexeSombra = 2; let devendo = false; let vez = false;
  const atual = { olho: new Vector3(), alvo: new Vector3(), sol: new Vector3(), cor: new Color(), luz: 0, ceu: 0, roxa: 0, janelas: 0, largura: 0, altura: 0, vivo: 0 };
  const _v = new Vector3(); const _c = new Color(); 

  function aproximar(dt, ja) {
    const e = ESTADOS[nome]; const k = (de, ate, r) => (ja ? ate : mira(de, ate, dt, r));
    for (const q of ['olho', 'alvo', 'sol']) { _v.fromArray(e[q]); atual[q].lerp(_v, ja ? 1 : 1 - Math.exp(-2.4 * dt)); }
    atual.cor.lerp(_c.set(e.cor), ja ? 1 : 1 - Math.exp(-2.6 * dt));
    atual.largura = k(atual.largura, (formato < 1.6 && e.estreita) || e.largura, 2.4);
    for (const q of ['luz', 'ceu', 'roxa', 'altura', 'vivo']) atual[q] = k(atual[q], e[q], 2.4);
    atual.janelas = k(atual.janelas, e.janelas, 2.2);
  }

  function quadro(dt, ja = false) {
    dt = Math.min(dt, 0.064); t += dt; relogio += dt;
    aproximar(dt, ja);
    const f = (v, alvo, r = 5) => (ja ? alvo : mira(v, alvo, dt, r));

    // Câmera: a distância que faz o pedaço pedido caber na janela
    const meia = Math.tan((camera.fov * Math.PI) / 360);
    const dist = Math.max(atual.altura / (2 * meia), atual.largura / (2 * meia * formato)) * folga;
    _v.copy(atual.olho).sub(atual.alvo).normalize();
    camera.position.copy(atual.alvo).addScaledVector(_v, dist); camera.lookAt(atual.alvo);
    // Um balanço lento, sozinho: a maquete não segue o mouse
    mundo.rotation.y = Math.sin(relogio * 0.32) * 0.045 * atual.vivo;

    // Luz
    sol.position.copy(atual.sol).multiplyScalar(1.6); sol.color.copy(atual.cor); sol.intensity = atual.luz;
    ceu.intensity = atual.ceu * 1.55; roxa.intensity = atual.roxa;

    const fin = nome === 'financeiro'; const limpa = nome === 'limpeza'; let mexeu = mexeSombra > 0;
    for (const u of unidades) {
      // Só na chamada final as janelas acendem uma a uma: no topo a cena já entra acesa,
      // como a imagem que ela substitui
      const acende = nome === 'agendar' ? (ja || t > 0.35 + u.ordem * 0.28 ? 1 : 0) : 1;
      u.acesa = f(u.acesa, acende, 4);
      const j = atual.janelas * u.acesa;
      u.casa.vidro.emissiveIntensity = j * 1.15; u.poca.material.opacity = prender(j * 0.2, 0, 0.42) * (1 - u.subiu); u.poca.visible = u.poca.material.opacity > 0.004;
      const antes = u.subiu; u.subiu = f(u.subiu, fin && (ja || t > 0.25 + u.i * 0.16) ? 1 : 0, 3.4);
      if (Math.abs(antes - u.subiu) > 0.0004) mexeu = true;
      const s = u.subiu; const tam = 1 - (1 - MENOR) * s; const topo = s * u.alto; const giro = u.ry * (1 - 0.75 * s);
      u.g.position.set(u.x + (u.fx - u.x) * s, topo, u.z + (-1.55 - u.z) * s); u.g.scale.setScalar(tam); u.g.rotation.y = giro;
      u.barra.visible = s > 0.004; u.barra.rotation.y = giro; u.barra.position.set(u.g.position.x + Math.sin(giro) * u.meio * tam, 0, u.g.position.z + Math.cos(giro) * u.meio * tam);
      u.corpo.scale.y = Math.max(0.001, topo); u.tampa.position.y = topo - 0.03;
      // Limpeza: branco (a limpar), azul (em limpeza), verde (pronto), uma unidade por vez. O
      // selo fica em cima da casa: em volta dela, o anel de antes sumia atrás de tudo
      const fase = limpa ? (ja ? [2, 1, 2, 0, 0][u.i] : prender((t - 0.6 - u.ordem * 0.75) / 0.8, 0, 2)) : 0;
      u.limpo = f(u.limpo, limpa ? 1 : 0, 5); u.anel.visible = u.limpo > 0.01;
      const mapa = selos[Math.round(fase)]; if (u.anel.material.map !== mapa) { u.anel.material.map = mapa; u.pulo = ja ? 0 : 1; } u.pulo = f(u.pulo, 0, 5);
      const e = 1.15 * (0.6 + 0.4 * u.limpo) * (1 + 0.2 * u.pulo); u.anel.scale.set(e, e * 1.156, 1); u.anel.material.opacity = u.limpo; u.anel.position.set(u.x + (u.larga ? -1.1 : 0), u.casa.altura + 0.1, u.z + 0.7);
    }
    const acesas = prender(atual.janelas / 1.25) * unidades[2].acesa; m.agua.emissiveIntensity = 0.12 + 0.75 * acesas; m.lampada.emissiveIntensity = acesas * 2.6; luzinhas.visible = unidades[2].subiu < 0.6; luzinhas.scale.y = 1 - Math.min(1, unidades[2].subiu / 0.6); ceuForca.value = 0.25 + atual.ceu * 0.7;
    animar(acesas);
    quente.intensity = atual.janelas * 9 * unidades[2].acesa * (1 - unidades[2].subiu);

    lampadas.forEach((l, i) => {
      const noite = prender(atual.janelas / 1.5); const lugar = fila.indexOf(i);
      const alvo = nome === 'mensagens' ? (lugar >= 0 && (ja || t > 0.4 + lugar * 0.2) ? 1.3 : 0) : noite * (nome === 'apagada' ? 0 : 1);
      l.v = f(l.v, alvo, 6); l.b.material.emissiveIntensity = l.v * 2.4; l.l.material.opacity = l.v * 0.5; l.l.visible = l.v > 0.01;
    });

    // Porta e balão
    const porta = unidades[0].casa.porta; const antesP = porta.rotation.y;
    porta.rotation.y = f(porta.rotation.y, nome === 'mensagens' && (ja || t > 1.9) ? -1.75 : 0, 4); if (Math.abs(antesP - porta.rotation.y) > 0.001) mexeu = true;
    const antesB = balao.v; balao.v = f(balao.v, nome === 'mensagens' && (ja || t > 0.5) ? 1 : 0, 6); balao.visible = balao.v > 0.01;
    if (balao.visible) { balao.scale.setScalar(balao.v); balao.position.y = 4.1 + Math.sin(relogio * 1.5) * 0.08; balao.pontos.forEach((p, i) => p.scale.setScalar(1 + 0.28 * Math.max(0, Math.sin(relogio * 4 - i * 0.7)))); }
    if (Math.abs(antesB - balao.v) > 0.001) mexeu = true;

    for (const c of cartoes) {
      const antesC = c.v; c.v = nome === 'canais' ? (ja ? 1 : prender((t - c.atraso) / 1.15)) : f(c.v, 0, 7); c.g.visible = c.v > 0.01; if (Math.abs(antesC - c.v) > 0.0005) mexeu = true;
      if (!c.g.visible) continue;
      const p = nome === 'canais' ? 1 - (1 - c.v) ** 3 : 1;
      c.g.position.lerpVectors(c.de, c.para, p); c.g.position.y += Math.sin(p * Math.PI) * 1.4 + Math.sin(relogio * 1.3 + c.fase) * 0.07 * p;
      c.g.rotation.set(-0.12, -0.3 + (1 - p) * 2.6, (1 - p) * 0.5); c.g.scale.setScalar(nome === 'canais' ? Math.min(1, c.v * 4) : c.v);
    }

    for (const d of diarias) {
      d.v = f(d.v, nome === 'tarifas' && (ja || t > d.atraso) ? 1 : 0, 7); d.s.visible = d.v > 0.01;
      if (!d.s.visible) continue;
      const troca = ja || t > 1.5 + d.atraso * 2; const mapa = placas[troca ? d.fim : 400];
      if (d.s.material.map !== mapa) { d.s.material.map = mapa; d.pulo = 1; }
      d.pulo = f(d.pulo || 0, 0, 5);
      const e = 2.5 * (0.6 + 0.4 * d.v) * (1 + 0.16 * d.pulo); d.s.scale.set(e, e * 0.444, 1); d.s.material.opacity = d.v;
      d.s.position.set(d.u.x + (d.u.larga ? -1.1 : 0), d.u.casa.altura + 0.35, d.u.z);
    }

    // A sombra só é refeita quando algo que faz sombra se mexe de verdade: o balanço do
    // cartão já pousado e do balão não conta. E, no caminho, quadro sim, quadro não
    const e = ESTADOS[nome]; if (Math.abs(atual.sol.x - e.sol[0]) + Math.abs(atual.sol.y - e.sol[1]) > 0.02) mexeu = true;
    if (mexeu) devendo = true; vez = !vez;
    if (ja || (devendo && vez)) { gl.shadowMap.needsUpdate = true; devendo = false; } if (mexeSombra > 0) mexeSombra--;
    gl.render(cena, camera);
  }

  function tamanho(w, h, novoDpr) {
    if (novoDpr) gl.setPixelRatio(novoDpr);
    const antes = formato; formato = w / Math.max(1, h); if ((antes < 1.6) !== (formato < 1.6)) aproximar(0, true); camera.aspect = formato; camera.updateProjectionMatrix(); gl.setSize(w, h, false); mexeSombra = 2;
  }

  aproximar(0, true);
  return {
    ir(novo, ja) { if (!ESTADOS[novo] || (novo === nome && !ja)) return; nome = novo; t = 0; mexeSombra = 2; if (ja) quadro(0, true); },
    recomecar() { t = 0; for (const u of unidades) u.acesa = 0; },
    // Deixa a placa de vídeo aprontar os materiais por conta dela e manda as texturas uma
    // por vez, com um respiro entre elas, sem travar a página
    async preparar() {
      const respiro = () => new Promise((ok) => setTimeout(ok, 0));
      const pronto = gl.compileAsync(cena, camera);
      for (const x of [...Object.values(m.texturas), mancha]) { await respiro(); gl.initTexture(x); }
      await pronto;
    },
    quadro, tamanho, estado: () => nome, medidas: () => ({ chamadas: gl.info.render.calls, triangulos: gl.info.render.triangles, acesas: Math.min(...unidades.map((u) => u.acesa)) }),
    destruir() { cena.traverse((o) => { o.geometry?.dispose(); if (o.material) { o.material.map?.dispose(); o.material.dispose(); } }); sol.shadow.map?.dispose(); gl.dispose(); },
  };
}
