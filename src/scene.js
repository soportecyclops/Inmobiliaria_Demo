/* Riera Propiedades: el barrio de noche, manzana por manzana.
   Ciudad low-poly con ventanas encendidas (InstancedMesh + textura emisiva), una torre protagonista,
   el anillo de las diez cuadras de la tasación y los pines de operaciones cerradas. */
import { EscenaBase, THREE, brillo, particulas, rnd } from './motor/base3d.js';

const COBRE = new THREE.Color(0.9, 0.55, 0.28);

function texVentanas(prob, tono) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 256;
  const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 128, 256);
  for (let y = 0; y < 16; y++) for (let x = 0; x < 6; x++) {
    if (rnd() > prob) continue;
    const l = 0.55 + rnd() * 0.45;
    g.fillStyle = `rgba(${tono[0] * l | 0},${tono[1] * l | 0},${tono[2] * l | 0},1)`;
    g.fillRect(8 + x * 19, 8 + y * 15, 12, 9);
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t;
}
function caja(w, h, d) {
  const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * Math.max(1, Math.round(w * 1.2)), uv.getY(i) * Math.max(1, Math.round(h * 0.9)));
  g.translate(0, h / 2, 0); return g;
}

export class Escena extends EscenaBase {
  constructor(canvas, o = {}) {
    super(canvas, { ...o, fondo: 0x0b0d10, bloomBase: 0.7, exposicion: 1.0, fov: 32, extraS: { luz: 0.3, ring: 0, pins: 0, glow: 0.5, warm: 0, torre: 1 } });
  }
  construir(scene, grupo) {
    scene.fog = new THREE.FogExp2(0x0b0d10, 0.024);
    // calle y manzanas
    const suelo = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.MeshStandardMaterial({ color: 0x101316, roughness: 0.9, metalness: 0.1 }));
    suelo.rotation.x = -Math.PI / 2; suelo.position.y = -0.01; grupo.add(suelo);
    const rejilla = new THREE.GridHelper(120, 40, 0x2a2118, 0x1a1d21); rejilla.position.y = 0.01; rejilla.material.transparent = true; rejilla.material.opacity = 0.6; grupo.add(rejilla);
    this.mats = [];
    const clases = [[1.5, 2.2, 1.5], [1.7, 3.6, 1.6], [1.6, 5.4, 1.6]];
    const lotes = clases.map(() => []);
    const N = 13, paso = 3.1;
    for (let i = -N; i <= N; i++) for (let j = -N; j <= N; j++) {
      if (Math.abs(i) < 1 && Math.abs(j) < 1) continue;
      if (rnd() < 0.12) continue;
      const lejos = Math.hypot(i, j), r = rnd();
      const k = r < 0.62 ? 0 : r < 0.92 ? 1 : 2;
      lotes[k].push([i * paso + (rnd() - 0.5) * 0.4, j * paso + (rnd() - 0.5) * 0.4, 0.8 + rnd() * 0.5 + (k === 0 ? 0 : 0)]);
    }
    const m4 = new THREE.Matrix4();
    clases.forEach((c, k) => {
      const mat = new THREE.MeshStandardMaterial({ color: 0x1b2025, roughness: 0.8, metalness: 0.2, emissive: 0xffffff, emissiveMap: texVentanas(0.34, [255, 190, 110]), emissiveIntensity: 0.3 });
      this.mats.push(mat);
      const im = new THREE.InstancedMesh(caja(...c), mat, lotes[k].length);
      lotes[k].forEach(([x, z, e], n) => { m4.makeScale(e, 0.8 + rnd() * 0.6, e); m4.setPosition(x, 0, z); im.setMatrixAt(n, m4); });
      grupo.add(im);
    });
    // torre protagonista
    const torre = (this.torre = new THREE.Group()); grupo.add(torre);
    const matT = new THREE.MeshStandardMaterial({ color: 0x23282c, roughness: 0.55, metalness: 0.4, emissive: 0xffffff, emissiveMap: texVentanas(0.62, [255, 205, 140]), emissiveIntensity: 1, envMapIntensity: 0.8 });
    this.matTorre = matT;
    const cuerpo = new THREE.Mesh(caja(2.6, 11, 2.6), matT); torre.add(cuerpo); this.cuerpo = cuerpo;
    const borde = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.6, 11, 2.6)), new THREE.LineBasicMaterial({ color: new THREE.Color(0, 0, 0) }));
    borde.position.y = 5.5; torre.add(borde); this.borde = borde;
    const tanque = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.8, 24), new THREE.MeshStandardMaterial({ color: 0x3a3f45, roughness: 0.6, metalness: 0.5 })); tanque.position.y = 11.5; torre.add(tanque);
    this.cartel = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(0, 0, 0) })); this.cartel.position.y = 12.4; torre.add(this.cartel);
    // anillo de las diez cuadras
    this.anillo = new THREE.Mesh(new THREE.TorusGeometry(1, 0.012, 8, 256), new THREE.MeshBasicMaterial({ color: new THREE.Color(0, 0, 0), transparent: true }));
    this.anillo.rotation.x = Math.PI / 2; this.anillo.position.y = 0.06; grupo.add(this.anillo);
    // pines (operaciones cerradas)
    this.pines = [];
    [[7, 3], [-6, 5], [4, -8], [-9, -4], [11, -2], [-2, 10]].forEach(([x, z], n) => {
      const g = new THREE.Group(); g.position.set(x, 0, z);
      const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(0, 0, 0) });
      const l = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 4, 6), m); l.position.y = 2; g.add(l);
      const s = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12), m); s.position.y = 4.1; g.add(s);
      g.userData = { n, m }; g.scale.y = 0.001; grupo.add(g); this.pines.push(g);
    });
    // luz
    scene.add(new THREE.AmbientLight(0x6e7b8c, 0.35));
    this.sol = new THREE.DirectionalLight(0xffc48a, 0, 0); this.sol.position.set(-14, 9, 8); scene.add(this.sol);
    this.fria = new THREE.DirectionalLight(0x6b8cff, 0.6); this.fria.position.set(10, 14, -6); scene.add(this.fria);
    this.halo = brillo(scene, '226,154,99', 0, 6, -10, 26, 0);
    this.polvo = particulas({ n: this.movil ? 80 : 220, caja: [40, 16, 40], color: [1, 0.78, 0.5], alfa: 0.4, sube: 0, tam: [1.4, 3], px: this.renderer.getPixelRatio() });
    this.polvo.position.y = 6; scene.add(this.polvo);
  }
  puntosPx() { return [this.polvo]; }
  actualizar(u, dt, S) {
    const ig = S.ignite;
    for (const m of this.mats) m.emissiveIntensity = S.luz * ig;
    this.matTorre.emissiveIntensity = (0.5 + S.luz * 1.4) * ig;
    this.borde.material.color.setRGB(0.95 * 2.2 * ig, 0.55 * 2.2 * ig, 0.26 * 2.2 * ig);
    this.cartel.material.color.setRGB(2.6 * ig, 1.5 * ig, 0.6 * ig);
    this.sol.intensity = 2.2 * S.warm * ig; this.halo.opacity = (0.12 + S.warm * 0.3) * ig * S.glow * 2;
    const r = 3 + S.ring * 24; this.anillo.scale.set(r, r, r); this.anillo.material.opacity = Math.min(1, S.ring * 3) * (1 - Math.max(0, S.ring - 0.85) * 5);
    this.anillo.material.color.setRGB(0.95 * 2 * ig, 0.55 * 2 * ig, 0.26 * 2 * ig);
    this.torre.scale.y = 0.55 + S.torre * 0.45;
    for (const p of this.pines) {
      const t = Math.min(1, Math.max(0, S.pins * 1.6 - p.userData.n * 0.12)), e = 1 - Math.pow(1 - t, 3);
      p.scale.y = Math.max(0.001, e); p.visible = t > 0.01;
      p.userData.m.color.setRGB(0.95 * 2.4 * ig, 0.55 * 2.4 * ig, 0.26 * 2.4 * ig);
    }
    this.polvo.material.uniforms.uT.value = u;
    this.grupo.rotation.y = u * 0.012;
  }
}
