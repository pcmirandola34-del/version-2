// Homio Stay: as três maquetes da seção "Para quem": uma casa, várias casas e uma rede
//
// Só serve para o imagens.cjs fotografar. Não vai para a página: lá entram as fotos.
import { ACESFilmicToneMapping, DirectionalLight, Group, HemisphereLight, PCFShadowMap, PerspectiveCamera, Scene, WebGLRenderer } from 'three';
import { Pecas, arvore, bangalo, cabana, chale, materiais, placa, recepcao } from './modelo.js';

export { criar } from './cena.js';

export function perfil(canvas, qual, w, h, dpr) {
  const gl = new WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true }); gl.toneMapping = ACESFilmicToneMapping; gl.toneMappingExposure = 1.12;
  gl.shadowMap.enabled = true; gl.shadowMap.type = PCFShadowMap; gl.setPixelRatio(dpr); gl.setSize(w, h, false);
  const cena = new Scene(); const m = materiais();
  cena.add(new HemisphereLight('#e8e2fb', '#4a4260', 2.1));
  const sol = new DirectionalLight('#fff1e2', 3.4); sol.position.set(-12, 20, 16); sol.castShadow = true; sol.shadow.mapSize.set(4096, 4096); sol.shadow.radius = 5; sol.shadow.normalBias = 0.03;
  Object.assign(sol.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15, near: 1, far: 70 }); cena.add(sol);
  const roxa = new DirectionalLight('#a06bff', 1.4); roxa.position.set(12, 7, -14); cena.add(roxa);
  const ilha = (x, z, larg, fundo, casas, arvores, s = 1) => {
    const g = new Group(); const p = new Pecas();
    p.por_(m.borda, placa(larg + 0.5, fundo + 0.5, 0.5, 1.6, 0.1), { y: -0.62 }); p.por_(m.chao, placa(larg, fundo, 0.3, 1.45, 0.08), { y: -0.3 });
    arvores.forEach(([ax, az, as, t], i) => arvore(p, m, { x: ax, z: az, s: as, tipo: t, giro: i * 1.9 })); g.add(p.grupo());
    for (const [casa, cx, cz, ry] of casas) { casa.vidro.emissiveIntensity = 0.75; casa.grupo.position.set(cx, 0, cz); casa.grupo.rotation.y = ry; g.add(casa.grupo); }
    g.position.set(x, 0, z); g.scale.setScalar(s); cena.add(g);
  };
  let largura; let alvoY = 1.3;
  if (qual === 'uma') { ilha(0, 0, 8, 7.4, [[chale(m), 0, -0.4, 0.12]], [[-3, -2.4, 0.95, 0], [2.9, -2.6, 1.15, 0], [3.1, 1.7, 0.7, 1], [-3, 2, 0.6, 1]]); largura = 13.4; alvoY = 0.8; }
  if (qual === 'varias') { ilha(0, 0, 14.6, 8.2, [[chale(m), -4.7, 0, 0.14], [cabana(m), 0.2, -1, 0], [bangalo(m), 4.9, 0.1, -0.16]], [[-6.2, -3, 0.9, 0], [-2.4, -3.2, 1.1, 0], [2.7, -3.3, 1, 0], [6.2, -3, 0.9, 0], [-2.2, 2.7, 0.55, 1], [2.4, 2.8, 0.6, 1]]); largura = 17.5; }
  if (qual === 'rede') {
    ilha(0, -4.6, 10.4, 7.2, [[recepcao(m), 0, -0.4, 0]], [[-4.3, -2.3, 1, 0], [4.4, -2.4, 1.1, 0], [-4.2, 2.2, 0.6, 1]]);
    ilha(-6.5, 4.4, 9.6, 6.8, [[chale(m, m.telhado2), -2.2, -0.3, 0.12], [chale(m), 2, -0.5, 0]], [[-4.1, -2.2, 0.8, 0], [0, -2.6, 0.9, 0], [4, 1.9, 0.55, 1]]);
    ilha(6.5, 4.4, 9.6, 6.8, [[bangalo(m), -2, -0.4, 0.05], [cabana(m), 2.6, -0.6, -0.1]], [[4.2, -2.5, 0.8, 0], [0.2, -2.7, 0.9, 0], [-4.1, 2, 0.55, 1]]);
    largura = 28.5; alvoY = 0.6;
  }
  const c = new PerspectiveCamera(24, w / h, 1, 200); const meia = Math.tan((12 * Math.PI) / 180);
  const d = largura / (2 * meia * (w / h)); const n = Math.hypot(-0.32, 0.62, 1); c.position.set((-0.32 / n) * d, alvoY + (0.62 / n) * d, d / n); c.lookAt(0, alvoY, 0);
  gl.render(cena, c); const url = canvas.toDataURL('image/webp', 0.86); gl.dispose(); return url;
}
