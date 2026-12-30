// Homio Stay: a maquete da pousada, com a luz, a câmera e os estados do dia
//
// Cada estado (ESTADOS) é uma lista de números: onde o sol está, quanto as janelas
// acendem, para onde a câmera olha. Trocar de estado muda o alvo, e tudo vai até ele
// aos poucos, a partir de onde estiver: dá para voltar no meio do caminho.
import {
  ACESFilmicToneMapping, AdditiveBlending, CanvasTexture, CircleGeometry, Color, CylinderGeometry, DirectionalLight, ExtrudeGeometry, Group,
  HemisphereLight, Mesh, MeshBasicMaterial, MeshStandardMaterial, PCFShadowMap, PerspectiveCamera, PlaneGeometry, PointLight, RingGeometry,
  Scene, SphereGeometry, Sprite, SpriteMaterial, SRGBColorSpace, Vector3, WebGLRenderer,
} from 'three';
import { CORES, Pecas, arvore, bangalo, bloco, cabana, chale, materiais, placa, recepcao, retangulo } from './modelo.js';

/* ── Os estados ──
   olho e alvo: a câmera. sol: de onde vem a luz. luz: cor e força dela. ceu: a luz de
   volta. roxa: a luz roxa de contorno. janelas: quanto acendem. largura e altura: o
   pedaço da maquete que tem de caber na tela, em qualquer formato de janela. estreita:
   a largura em janela quase quadrada (o topo no celular, "Um dia" no computador), em que
   as pontas da maquete saem da tela para as casas não ficarem miúdas */
export const ESTADOS = {
  topo:        { olho: [0, 11.5, 27], alvo: [0, 1.4, 0], sol: [-14, 8, 11], cor: '#ffbf9c', luz: 2.6, ceu: 1.1, roxa: 2.6, janelas: 1.25, largura: 29, estreita: 18.5, altura: 10, vivo: 1 },
  canais:      { olho: [-7, 13, 24], alvo: [0, 2.4, 0], sol: [-12, 11, 12], cor: '#ffe3cf', luz: 3.4, ceu: 2.0, roxa: 1.2, janelas: 0.25, largura: 26.5, estreita: 23, altura: 11.6, vivo: 0.5 },
  mensagens:   { olho: [-14.4, 6.6, 15], alvo: [-7.7, 1.7, 0.8], sol: [-6, 13, 13], cor: '#fff1e4', luz: 3.2, ceu: 1.9, roxa: 1.2, janelas: 0.7, largura: 11, estreita: 9.6, altura: 7, vivo: 0.5 },
  limpeza:     { olho: [4.6, 19, 21], alvo: [0.6, 0.6, 0.2], sol: [2, 16, 11], cor: '#ffffff', luz: 3.6, ceu: 2.1, roxa: 1.0, janelas: 0, largura: 26.5, estreita: 25, altura: 11.6, vivo: 0.5 },
  tarifas:     { olho: [9.7, 11, 24], alvo: [0.9, 2.2, 0], sol: [15, 7, 11], cor: '#ffb78a', luz: 3.2, ceu: 1.4, roxa: 1.6, janelas: 0.6, largura: 26.5, estreita: 24.5, altura: 11, vivo: 0.5 },
  financeiro:  { olho: [-2.4, 9.5, 28], alvo: [0.6, 3.6, 0], sol: [8, 10, 14], cor: '#c4b0ff', luz: 2.2, ceu: 1.3, roxa: 2.8, janelas: 1.4, largura: 26.5, estreita: 25.4, altura: 12.4, vivo: 0.5 },
  agendar:     { olho: [0, 11.5, 27], alvo: [0, 1.4, 0], sol: [9, 14, 9], cor: '#a9a2ff', luz: 1.1, ceu: 0.8, roxa: 2.8, janelas: 1.7, largura: 29, estreita: 18.5, altura: 10, vivo: 1 },
  apagada:     { olho: [-6, 11.5, 25], alvo: [0, 1.4, 0], sol: [9, 14, 9], cor: '#a4a8c8', luz: 0.6, ceu: 0.45, roxa: 0.3, janelas: 0, largura: 28, estreita: 18.5, altura: 10, vivo: 0 },
  acesa:       { olho: [-6, 11.5, 25], alvo: [0, 1.4, 0], sol: [9, 14, 9], cor: '#b8a8ff', luz: 1.5, ceu: 1.0, roxa: 3.0, janelas: 1.7, largura: 28, estreita: 18.5, altura: 10, vivo: 0 },
};

const suave = (p) => p * p * (3 - 2 * p);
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

export function criar(canvas, { sombra = 2048, dpr = 1.5, transparente = true, folga = 1 } = {}) {
  const gl = new WebGLRenderer({ canvas, antialias: true, alpha: transparente, powerPreference: 'high-performance' });
  gl.toneMapping = ACESFilmicToneMapping; gl.toneMappingExposure = 1.05;
  gl.shadowMap.enabled = true; gl.shadowMap.type = PCFShadowMap; gl.shadowMap.autoUpdate = false;
  gl.setPixelRatio(dpr);
  const cena = new Scene(); const camera = new PerspectiveCamera(26, 2, 1, 120);
  const m = materiais(); const mancha = manchaDeLuz();
  const mundo = new Group(); cena.add(mundo);

  /* ── Luz ── */
  const ceu = new HemisphereLight('#d9d2f2', '#2a2338', 1); cena.add(ceu);
  const sol = new DirectionalLight('#fff', 2); sol.castShadow = true;
  sol.shadow.mapSize.set(sombra, sombra); sol.shadow.radius = 5; sol.shadow.bias = -0.0006; sol.shadow.normalBias = 0.03;
  Object.assign(sol.shadow.camera, { left: -17, right: 17, top: 13, bottom: -11, near: 1, far: 60 });
  cena.add(sol, sol.target);
  const roxa = new DirectionalLight('#a06bff', 3); roxa.position.set(12, 7, -14); cena.add(roxa);
  const quente = new PointLight(CORES.luz, 0, 9, 1.6); quente.position.set(-1.1, 1.6, 3.4); mundo.add(quente);

  /* ── O terreno ── */
  const chao = new Pecas();
  chao.por_(m.borda, placa(27.4, 13.2, 0.5, 2.6, 0.1), { y: -0.62 });
  chao.por_(m.chao, placa(26.8, 12.6, 0.3, 2.4, 0.08), { y: -0.3 });
  // Os caminhos: da entrada à recepção e dela a cada unidade
  const trilha = (x1, z1, x2, z2, w = 0.72) => {
    const c = Math.hypot(x2 - x1, z2 - z1);
    chao.por_(m.caminho, placa(c + w, w, 0.06, w / 2, 0.02), { x: (x1 + x2) / 2, z: (z1 + z2) / 2, ry: -Math.atan2(z2 - z1, x2 - x1) });
  };
  trilha(-1.1, 2.4, -1.1, 5.7, 1.1); trilha(-10.2, 4.3, 9.6, 4.3); trilha(-8.7, 3.6, -8.7, 4.3); trilha(-4.9, 0.9, -4.9, 4.3); trilha(5.3, 1.1, 5.3, 4.3); trilha(9.6, 3.6, 9.6, 4.3);
  // A piscina
  chao.por_(m.deck, placa(3.3, 2, 0.12, 0.5, 0.03), { x: 2.3, z: 3 - 0.35 });
  const arvores = [[-12.2, -3.6, 1.15, 0], [-10.6, -4.8, 0.95, 0], [-7, -4.9, 1.2, 0], [-2.9, -5, 1.05, 0], [2.6, -4.9, 1.2, 0], [4.2, -5.2, 0.9, 0], [8, -4.7, 1.25, 0], [10.4, -4.2, 0.95, 0], [12.2, -2.8, 1.1, 0],
    [-12.3, 1.2, 0.8, 1], [-11.9, 4.4, 0.9, 1], [-6.6, 2.9, 0.62, 1], [-3.2, 3.2, 0.55, 1], [7.4, 2.9, 0.6, 1], [12.3, 3.9, 0.95, 1], [12.4, 0.8, 0.75, 1], [-6.7, 5.4, 0.55, 1], [4, 5.5, 0.55, 1], [7.4, 5.3, 0.6, 1], [-3, 5.5, 0.5, 1]];
  arvores.forEach(([x, z, s, tipo], i) => arvore(chao, m, { x, z, s, tipo, giro: i * 1.7 }));
  mundo.add(chao.grupo());
  const agua = new Mesh(placa(2.7, 1.45, 0.05, 0.38, 0.01), m.agua); agua.position.set(2.3, 0.11, 2.65); mundo.add(agua);

  /* ── As unidades ── */
  const feitas = [
    { casa: chale(m), x: -8.7, z: -0.4, ry: 0.16, pilar: 1.1 },
    { casa: chale(m, m.telhado2), x: -4.9, z: -2.5, ry: 0.06, pilar: 2.1 },
    { casa: recepcao(m), x: 0, z: -1.6, ry: 0, pilar: 3.0, larga: 1 },
    { casa: cabana(m), x: 5.3, z: -1.9, ry: -0.08, pilar: 4.1 },
    { casa: bangalo(m), x: 9.6, z: 0, ry: -0.18, pilar: 5.3 },
  ];
  const luzBase = new MeshBasicMaterial({ map: mancha, color: CORES.luz, transparent: true, blending: AdditiveBlending, depthWrite: false });
  const unidades = feitas.map((f, i) => {
    const g = f.casa.grupo; g.position.set(f.x, 0, f.z); g.rotation.y = f.ry; mundo.add(g);
    // A luz das janelas no chão
    const poca = new Mesh(new PlaneGeometry(f.larga ? 9 : 6.2, 5), luzBase.clone()); poca.rotation.x = -Math.PI / 2; poca.position.set(0, 0.27, f.larga ? 3 : 2.9); poca.renderOrder = 2; g.add(poca);
    // O pilar do financeiro
    const larg = f.larga ? 7 : 4.2;
    const pilar = new Mesh(bloco(larg, 1, f.larga ? 4.8 : 4.4, 0.05), new MeshStandardMaterial({ color: CORES.roxo, roughness: 0.5, emissive: CORES.roxoVivo, emissiveIntensity: 0.12 }));
    pilar.castShadow = pilar.receiveShadow = true; pilar.visible = false; pilar.position.set(f.x, 0, f.z); pilar.rotation.y = f.ry; mundo.add(pilar);
    // O anel da limpeza
    const anel = new Mesh(new RingGeometry(f.larga ? 3.95 : 2.75, f.larga ? 4.25 : 3.05, 64), new MeshBasicMaterial({ color: CORES.claro, transparent: true, opacity: 0, depthWrite: false })); anel.rotation.x = -Math.PI / 2; anel.position.set(f.x, 0.09, f.z + 0.3); if (f.larga) anel.scale.y = 0.78; mundo.add(anel);
    return { ...f, i, g, poca, barra: pilar, alto: f.pilar, anel, subiu: 0, limpo: 0, acesa: 0, ordem: [1, 3, 0, 4, 2][i] };
  });

  /* ── As lâmpadas do caminho ── */
  const lampadas = []; const poste = new Pecas();
  const luzes = [[-1.9, 5.5], [-0.3, 5.5], [-2.7, 3.72], [-4.2, 4.88], [-5.6, 3.72], [-7.2, 4.88], [-8, 3.72], [1.2, 4.88], [3.4, 4.88], [6.2, 3.72], [8.6, 4.88]];
  for (const [x, z] of luzes) {
    poste.por_(m.escuro, new CylinderGeometry(0.035, 0.045, 0.55, 6), { x, y: 0.27, z });
    const mat = new MeshStandardMaterial({ color: CORES.claro, emissive: CORES.luz, emissiveIntensity: 0 });
    const b = new Mesh(new SphereGeometry(0.1, 12, 8), mat); b.position.set(x, 0.6, z);
    const l = new Mesh(new PlaneGeometry(2.6, 2.6), luzBase.clone()); l.rotation.x = -Math.PI / 2; l.position.set(x, 0.1, z); l.renderOrder = 2;
    mundo.add(b, l); lampadas.push({ b, l, v: 0, x });
  }
  mundo.add(poste.grupo());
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
  let nome = 'topo'; let t = 0; let relogio = 0; let formato = 2; let mexeSombra = 2;
  const atual = { olho: new Vector3(), alvo: new Vector3(), sol: new Vector3(), cor: new Color(), luz: 0, ceu: 0, roxa: 0, janelas: 0, largura: 0, altura: 0, vivo: 0 };
  const rato = { x: 0, y: 0, vx: 0, vy: 0 };
  const _v = new Vector3(); const _c = new Color(); const corLimpar = new Color('#ffffff'); const corLimpando = new Color(CORES.azul); const corPronto = new Color(CORES.ok);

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
    rato.vx = f(rato.vx, rato.x, 3.5); rato.vy = f(rato.vy, rato.y, 3.5);

    // Câmera: a distância que faz o pedaço pedido caber na janela
    const meia = Math.tan((camera.fov * Math.PI) / 360);
    const dist = Math.max(atual.altura / (2 * meia), atual.largura / (2 * meia * formato)) * folga;
    _v.copy(atual.olho).sub(atual.alvo).normalize();
    camera.position.copy(atual.alvo).addScaledVector(_v, dist); camera.lookAt(atual.alvo);
    mundo.rotation.y = rato.vx * 0.13 + Math.sin(relogio * 0.32) * 0.045 * atual.vivo;
    mundo.rotation.x = rato.vy * 0.035;

    // Luz
    sol.position.copy(atual.sol).multiplyScalar(1.6); sol.color.copy(atual.cor); sol.intensity = atual.luz;
    ceu.intensity = atual.ceu; roxa.intensity = atual.roxa;

    const fin = nome === 'financeiro'; const limpa = nome === 'limpeza'; let mexeu = mexeSombra > 0;
    for (const u of unidades) {
      const acende = nome === 'topo' || nome === 'agendar' ? (ja || t > 0.35 + u.ordem * 0.28 ? 1 : 0) : 1;
      u.acesa = f(u.acesa, acende, 4);
      const j = atual.janelas * u.acesa;
      u.casa.vidro.emissiveIntensity = j; u.poca.material.opacity = prender(j * 0.2, 0, 0.42) * (1 - u.subiu); u.poca.visible = u.poca.material.opacity > 0.004;
      const antes = u.subiu; u.subiu = f(u.subiu, fin && (ja || t > 0.25 + u.i * 0.16) ? 1 : 0, 3.4);
      if (Math.abs(antes - u.subiu) > 0.0004) mexeu = true;
      u.g.position.set(u.x, u.subiu * u.alto, u.z + (0 - u.z) * u.subiu * 0.6);
      u.barra.visible = u.subiu > 0.004; u.barra.scale.y = Math.max(0.001, u.subiu * u.alto); u.barra.position.z = u.g.position.z + 0.45;
      // Limpeza: branco (a limpar), azul (em limpeza), verde (pronto), uma unidade por vez
      const fase = limpa ? (ja ? [2, 1, 2, 0, 0][u.i] : prender((t - 0.6 - u.ordem * 0.75) / 0.8, 0, 2)) : 0;
      _c.copy(corLimpar); if (fase > 0) _c.lerp(corLimpando, suave(prender(fase))); if (fase > 1) _c.lerp(corPronto, suave(prender(fase - 1)));
      u.limpo = f(u.limpo, limpa ? 1 : 0, 5); u.anel.material.color.copy(_c); u.anel.material.opacity = u.limpo; u.anel.visible = u.limpo > 0.01;
    }
    m.agua.emissiveIntensity = 0.04 + 0.4 * prender(atual.janelas + (atual.luz > 2 ? 0.8 : 0));
    quente.intensity = atual.janelas * 9 * unidades[2].acesa * (1 - unidades[2].subiu);

    lampadas.forEach((l, i) => {
      const noite = prender(atual.janelas / 1.5); const lugar = fila.indexOf(i);
      const alvo = nome === 'mensagens' ? (lugar >= 0 && (ja || t > 0.4 + lugar * 0.2) ? 1.3 : 0) : noite * (nome === 'apagada' ? 0 : 1);
      l.v = f(l.v, alvo, 6); l.b.material.emissiveIntensity = l.v * 2.4; l.l.material.opacity = l.v * 0.5; l.l.visible = l.v > 0.01;
    });

    // Porta e balão
    const porta = unidades[0].casa.porta; const antesP = porta.rotation.y;
    porta.rotation.y = f(porta.rotation.y, nome === 'mensagens' && (ja || t > 1.9) ? -1.75 : 0, 4); if (Math.abs(antesP - porta.rotation.y) > 0.001) mexeu = true;
    balao.v = f(balao.v, nome === 'mensagens' && (ja || t > 0.5) ? 1 : 0, 6); balao.visible = balao.v > 0.01;
    if (balao.visible) { balao.scale.setScalar(balao.v); balao.position.y = 4.1 + Math.sin(relogio * 1.5) * 0.08; balao.pontos.forEach((p, i) => p.scale.setScalar(1 + 0.28 * Math.max(0, Math.sin(relogio * 4 - i * 0.7)))); mexeu = true; }

    for (const c of cartoes) {
      c.v = nome === 'canais' ? (ja ? 1 : prender((t - c.atraso) / 1.15)) : f(c.v, 0, 7); c.g.visible = c.v > 0.01;
      if (!c.g.visible) continue;
      const p = nome === 'canais' ? 1 - (1 - c.v) ** 3 : 1;
      c.g.position.lerpVectors(c.de, c.para, p); c.g.position.y += Math.sin(p * Math.PI) * 1.4 + Math.sin(relogio * 1.3 + c.fase) * 0.07 * p;
      c.g.rotation.set(-0.12, -0.3 + (1 - p) * 2.6, (1 - p) * 0.5); c.g.scale.setScalar(nome === 'canais' ? Math.min(1, c.v * 4) : c.v); mexeu = true;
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

    // A sombra só é refeita quando algo que faz sombra se mexe
    const e = ESTADOS[nome]; if (Math.abs(atual.sol.x - e.sol[0]) + Math.abs(atual.sol.y - e.sol[1]) > 0.02) mexeu = true;
    if (mexeu || ja) gl.shadowMap.needsUpdate = true; if (mexeSombra > 0) mexeSombra--;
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
    mouse(x, y) { rato.x = x; rato.y = y; },
    quadro, tamanho, estado: () => nome, medidas: () => ({ chamadas: gl.info.render.calls, triangulos: gl.info.render.triangles }),
    destruir() { cena.traverse((o) => { o.geometry?.dispose(); if (o.material) { o.material.map?.dispose(); o.material.dispose(); } }); sol.shadow.map?.dispose(); gl.dispose(); },
  };
}
