// La casa de Aiko (sin paredes): dormitorio, cocina y salón con muebles
// modelados en código (geometría de three.js, sin descargas).
//
// Cada mueble interactivo tiene un "punto" donde se coloca Aiko y la
// orientación (heading) a la que mira, para que las rutinas sepan adónde ir.
//
// Para usar modelos descargados (p. ej. Kenney Furniture Kit, CC0) basta con
// cargar el .glb y sustituir el grupo correspondiente manteniendo su posición.

import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

function woodTexture(base, dark, size = 256) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d');
  g.fillStyle = base; g.fillRect(0, 0, size, size);
  for (let i = 0; i < 70; i++) {
    g.strokeStyle = dark; g.globalAlpha = 0.05 + Math.random() * 0.12; g.lineWidth = 1 + Math.random() * 2.5;
    const y = Math.random() * size;
    g.beginPath(); g.moveTo(0, y);
    for (let x = 0; x <= size; x += 16) g.lineTo(x, y + Math.sin(x * 0.03 + i) * 3);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function fabricTexture(base, size = 128) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d'); g.fillStyle = base; g.fillRect(0, 0, size, size);
  const img = g.getImageData(0, 0, size, size);
  for (let i = 0; i < img.data.length; i += 4) { const n = (Math.random() - 0.5) * 18 + ((i / 4) % 2 ? 4 : -4); img.data[i] += n; img.data[i + 1] += n; img.data[i + 2] += n; }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 4); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const M = {
  wood: new THREE.MeshStandardMaterial({ map: woodTexture('#b98a5e', '#5a3a20'), roughness: 0.6 }),
  woodDark: new THREE.MeshStandardMaterial({ map: woodTexture('#6b4a33', '#2e1d12'), roughness: 0.55 }),
  white: new THREE.MeshStandardMaterial({ color: 0xf2efe9, roughness: 0.35, metalness: 0.05 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xc9ccd1, roughness: 0.25, metalness: 0.85 }),
  black: new THREE.MeshStandardMaterial({ color: 0x15161a, roughness: 0.4 }),
  sheet: new THREE.MeshStandardMaterial({ map: fabricTexture('#f4eef0'), roughness: 0.9 }),
  duvet: new THREE.MeshStandardMaterial({ map: fabricTexture('#c9a7d8'), roughness: 0.85 }),
  pillow: new THREE.MeshStandardMaterial({ map: fabricTexture('#ffffff'), roughness: 0.9 }),
  sofa: new THREE.MeshStandardMaterial({ map: fabricTexture('#5b7ea3'), roughness: 0.85 }),
  cushion: new THREE.MeshStandardMaterial({ map: fabricTexture('#f2b5c4'), roughness: 0.85 }),
  counter: new THREE.MeshStandardMaterial({ color: 0x2d2f36, roughness: 0.3, metalness: 0.2 }),
  cabinet: new THREE.MeshStandardMaterial({ color: 0x9fc9b8, roughness: 0.5 }),
  pot: new THREE.MeshStandardMaterial({ color: 0xd9825b, roughness: 0.7 }),
  leaf: new THREE.MeshStandardMaterial({ color: 0x3f8f4f, roughness: 0.6, side: THREE.DoubleSide }),
  rugBed: new THREE.MeshStandardMaterial({ color: 0x8c6fa8, roughness: 1 }),
  rugLiving: new THREE.MeshStandardMaterial({ color: 0x4f6a8c, roughness: 1 }),
  tileKitchen: new THREE.MeshStandardMaterial({ color: 0xd8d2c8, roughness: 0.7 }),
  lampShade: new THREE.MeshStandardMaterial({ color: 0xfff1d6, roughness: 0.8, emissive: 0xffd9a0, emissiveIntensity: 0.0, side: THREE.DoubleSide })
};

const box = (w, h, d, mat, r = 0.02) => {
  const m = new THREE.Mesh(r > 0 ? new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2, h / 2, d / 2)) : new THREE.BoxGeometry(w, h, d), mat);
  m.castShadow = true; m.receiveShadow = true; return m;
};
const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };

export function crearCasa(scene) {
  const casa = new THREE.Group(); casa.name = 'casa';
  const objetos = {};
  const obstaculos = [];   // muebles que no se pueden atravesar

  // ---------- suelos de cada zona ----------
  const rug = (w, d, mat, x, z, round = false) => {
    const g = round ? new THREE.CircleGeometry(w / 2, 48) : new THREE.PlaneGeometry(w, d);
    const m = new THREE.Mesh(g, mat); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.008, z); m.receiveShadow = true; casa.add(m); return m;
  };
  rug(3.2, 2.6, M.rugBed, -3.3, -1.6);
  rug(3.0, 0, M.rugLiving, 0, -3.1, true);
  rug(3.0, 3.0, M.tileKitchen, 3.3, -1.7);

  // ---------- DORMITORIO: cama (cabecero hacia -X) ----------
  const cama = new THREE.Group();
  cama.add(at(box(2.1, 0.28, 1.5, M.woodDark), 0, 0.2, 0));                 // somier
  cama.add(at(box(2.0, 0.2, 1.42, M.sheet, 0.06), 0, 0.44, 0));             // colchón
  cama.add(at(box(1.25, 0.08, 1.48, M.duvet, 0.04), 0.4, 0.57, 0));         // edredón (hacia los pies)
  cama.add(at(box(0.08, 0.95, 1.5, M.woodDark), -1.05, 0.5, 0));            // cabecero
  for (const z of [-0.35, 0.35]) cama.add(at(box(0.32, 0.12, 0.55, M.pillow, 0.06), -0.78, 0.6, z));
  for (const [x, z] of [[-1, -0.7], [-1, 0.7], [1, -0.7], [1, 0.7]]) cama.add(at(box(0.08, 0.12, 0.08, M.woodDark, 0.01), x, 0.06, z));
  cama.position.set(-3.4, 0, -1.6);
  casa.add(cama); obstaculos.push(cama);
  objetos.cama = { grupo: cama, alto: 0.54, punto: new THREE.Vector3(-2.15, 0, -1.6), mira: Math.PI / 2 };  // a los pies, de espaldas a la cama

  // mesita + lámpara
  const mesita = at(box(0.45, 0.5, 0.42, M.wood), -4.2, 0.25, -0.55); casa.add(mesita); obstaculos.push(mesita);
  const lampara = new THREE.Group();
  lampara.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.08, 0.32, 16), M.steel), 0, 0.16, 0));
  const shade = at(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.16, 0.2, 24, 1, true), M.lampShade), 0, 0.38, 0);
  lampara.add(shade);
  const luz = new THREE.PointLight(0xffc98a, 0, 4, 1.6); luz.position.set(0, 0.4, 0); lampara.add(luz);
  lampara.position.set(-4.2, 0.5, -0.55); casa.add(lampara);
  objetos.lampara = { grupo: lampara, luz, shade, on: false, punto: new THREE.Vector3(-3.7, 0, -0.2), mira: -Math.PI / 2 - 0.5 };

  // ---------- COCINA ----------
  // encimera con armarios a lo largo de z = -3.0
  const cocina = new THREE.Group();
  cocina.add(at(box(2.0, 0.86, 0.6, M.cabinet), 0, 0.43, 0));
  cocina.add(at(box(2.06, 0.05, 0.64, M.counter, 0.01), 0, 0.885, 0));
  for (let i = 0; i < 4; i++) cocina.add(at(box(0.12, 0.02, 0.02, M.steel, 0.005), -0.75 + i * 0.5, 0.75, 0.31));
  cocina.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.28, 12), M.steel), 0.3, 1.04, -0.18));  // grifo
  cocina.add(at(box(0.5, 0.02, 0.38, M.steel, 0.01), 0.3, 0.9, 0.02));                                        // fregadero
  cocina.position.set(3.0, 0, -3.0);
  casa.add(cocina); obstaculos.push(cocina);
  objetos.encimera = { grupo: cocina, punto: new THREE.Vector3(3.3, 0, -2.25), mira: Math.PI };

  // frigorífico con puerta que se abre (bisagra en su lado izquierdo)
  const nevera = new THREE.Group();
  nevera.add(at(box(0.72, 1.85, 0.7, M.white, 0.04), 0, 0.925, 0));
  const inside = at(box(0.62, 1.7, 0.02, new THREE.MeshStandardMaterial({ color: 0xe9f3ff, emissive: 0xcfe6ff, emissiveIntensity: 0.0 }), 0), 0, 0.93, 0.34);
  nevera.add(inside);
  const puertaPivot = new THREE.Group(); puertaPivot.position.set(-0.36, 0, 0.36);
  const puerta = at(box(0.72, 1.83, 0.06, M.white, 0.03), 0.36, 0.925, 0.03);
  const asa = at(box(0.03, 0.5, 0.04, M.steel, 0.01), 0.66, 1.15, 0.08);
  puertaPivot.add(puerta, asa);
  nevera.add(puertaPivot);
  for (const [y, c] of [[0.5, 0x8fd18f], [0.9, 0xf2c14e], [1.3, 0xe86a6a]]) nevera.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 8), new THREE.MeshStandardMaterial({ color: c })), (Math.random() - 0.5) * 0.3, y, 0.15));
  nevera.position.set(4.45, 0, -3.0);
  casa.add(nevera); obstaculos.push(nevera);
  objetos.nevera = { grupo: nevera, puerta: puertaPivot, inside, abierta: 0, objetivo: 0, punto: new THREE.Vector3(4.35, 0, -2.05), mira: Math.PI };

  // mesa con dos sillas
  const mesa = new THREE.Group();
  mesa.add(at(box(1.1, 0.05, 0.75, M.wood, 0.015), 0, 0.74, 0));
  for (const [x, z] of [[-0.48, -0.32], [-0.48, 0.32], [0.48, -0.32], [0.48, 0.32]]) mesa.add(at(box(0.05, 0.72, 0.05, M.wood, 0.01), x, 0.36, z));
  mesa.position.set(2.9, 0, -0.6);
  casa.add(mesa); obstaculos.push(mesa);
  const silla = (x, z, rotY) => {
    const s = new THREE.Group();
    s.add(at(box(0.44, 0.05, 0.44, M.wood, 0.015), 0, 0.46, 0));
    s.add(at(box(0.44, 0.5, 0.04, M.wood, 0.015), 0, 0.72, -0.2));
    for (const [a, b] of [[-0.19, -0.19], [-0.19, 0.19], [0.19, -0.19], [0.19, 0.19]]) s.add(at(box(0.04, 0.45, 0.04, M.wood, 0.01), a, 0.225, b));
    s.position.set(x, 0, z); s.rotation.y = rotY; casa.add(s); obstaculos.push(s); return s;
  };
  silla(2.9, 0.05, Math.PI);           // mira hacia la mesa (-Z)
  silla(2.9, -1.25, 0);
  // punto = donde se coloca de pie (delante); asientoPos = donde queda la cadera al sentarse
  objetos.silla = { punto: new THREE.Vector3(2.9, 0, -0.38), asientoPos: new THREE.Vector3(2.9, 0, 0.04), mira: Math.PI };

  // ---------- SALÓN: sofá mirando a la tele (de lado para la cámara) ----------
  const sofa = new THREE.Group();
  sofa.add(at(box(0.9, 0.42, 2.0, M.sofa, 0.08), 0, 0.21, 0));               // base
  sofa.add(at(box(0.25, 0.85, 2.0, M.sofa, 0.1), -0.33, 0.43, 0));           // respaldo
  for (const z of [-0.95, 0.95]) sofa.add(at(box(0.9, 0.6, 0.18, M.sofa, 0.08), 0, 0.3, z));   // brazos
  for (const z of [-0.45, 0.45]) sofa.add(at(box(0.62, 0.14, 0.86, M.sofa, 0.06), 0.08, 0.47, z)); // cojines asiento
  sofa.add(at(box(0.14, 0.38, 0.38, M.cushion, 0.07), -0.12, 0.66, 0.55));
  sofa.position.set(-1.25, 0, -3.1);
  casa.add(sofa); obstaculos.push(sofa);
  objetos.sofa = { grupo: sofa, punto: new THREE.Vector3(-0.66, 0, -3.1), asientoPos: new THREE.Vector3(-1.1, 0, -3.1), mira: Math.PI / 2 };

  // mueble de la tele + tele
  const tv = new THREE.Group();
  tv.add(at(box(0.45, 0.45, 1.6, M.woodDark), 0, 0.225, 0));
  tv.add(at(box(0.06, 0.62, 1.1, M.black, 0.02), 0, 0.82, 0));
  const tvCanvas = document.createElement('canvas'); tvCanvas.width = 64; tvCanvas.height = 36;
  const tvTex = new THREE.CanvasTexture(tvCanvas); tvTex.colorSpace = THREE.SRGBColorSpace;
  const pantalla = new THREE.Mesh(new THREE.PlaneGeometry(1.02, 0.56), new THREE.MeshBasicMaterial({ color: 0x050608, map: null }));
  pantalla.rotation.y = -Math.PI / 2; pantalla.position.set(-0.035, 0.82, 0);
  tv.add(pantalla);
  const tvLuz = new THREE.PointLight(0x88aaff, 0, 3.5, 1.5); tvLuz.position.set(-0.5, 0.85, 0); tv.add(tvLuz);
  tv.position.set(1.35, 0, -3.1);
  casa.add(tv); obstaculos.push(tv);
  objetos.tele = { grupo: tv, pantalla, tvCanvas, tvTex, tvLuz, on: false, punto: new THREE.Vector3(0.75, 0, -3.1), mira: Math.PI / 2 };

  // ---------- plantas ----------
  const planta = (x, z, s = 1) => {
    const p = new THREE.Group();
    p.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.16 * s, 0.12 * s, 0.3 * s, 20), M.pot), 0, 0.15 * s, 0));
    for (let i = 0; i < 9; i++) {
      const l = new THREE.Mesh(new THREE.SphereGeometry(0.16 * s, 10, 6), M.leaf);
      l.scale.set(0.35, 1.0, 0.12);
      const a = i / 9 * Math.PI * 2;
      l.position.set(Math.cos(a) * 0.08 * s, 0.42 * s + Math.random() * 0.12 * s, Math.sin(a) * 0.08 * s);
      l.rotation.set(Math.sin(a) * 0.6, a, Math.cos(a) * 0.6);
      l.castShadow = true; p.add(l);
    }
    p.position.set(x, 0, z); casa.add(p); obstaculos.push(p); return p;
  };
  const planta1 = planta(-2.35, -3.9, 1.4);
  planta(1.85, -1.95, 1.0);
  planta(-4.5, -2.9, 1.1);
  objetos.planta = { grupo: planta1, punto: new THREE.Vector3(-2.35, 0, -3.25), mira: Math.PI };

  objetos.alfombra = { punto: new THREE.Vector3(0.05, 0, -2.2), mira: 0 };
  objetos.mesita = { punto: new THREE.Vector3(-3.7, 0, -0.2), mira: -Math.PI / 2 - 0.5 };
  scene.add(casa);

  // ---------- animación de los objetos ----------
  let tvT = 0;
  function update(dt, time) {
    const n = objetos.nevera;
    n.abierta += (n.objetivo - n.abierta) * (1 - Math.exp(-dt * 5));
    n.puerta.rotation.y = -n.abierta * 1.7;
    n.inside.material.emissiveIntensity = n.abierta * 0.8;
    const t = objetos.tele;
    if (t.on) {
      tvT += dt;
      if (tvT > 0.12) {
        tvT = 0;
        const g = t.tvCanvas.getContext('2d');
        const h = (time * 40) % 360;
        const grad = g.createLinearGradient(0, 0, 64, 36);
        grad.addColorStop(0, `hsl(${h},70%,${45 + Math.random() * 15}%)`);
        grad.addColorStop(1, `hsl(${(h + 120) % 360},70%,${30 + Math.random() * 15}%)`);
        g.fillStyle = grad; g.fillRect(0, 0, 64, 36);
        g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.arc(20 + Math.sin(time * 2) * 12, 18, 6, 0, 7); g.fill();
        t.tvTex.needsUpdate = true;
        t.tvLuz.color.setHSL(h / 360, 0.6, 0.6);
        t.tvLuz.intensity = 1.2 + Math.random() * 0.6;
      }
    }
  }
  function tele(on) {
    const t = objetos.tele; t.on = on;
    t.pantalla.material.map = on ? t.tvTex : null;
    t.pantalla.material.color.set(on ? 0xffffff : 0x050608);
    t.pantalla.material.needsUpdate = true;
    if (!on) t.tvLuz.intensity = 0;
  }
  function lamparaOn(on) {
    const l = objetos.lampara; l.on = on;
    l.luz.intensity = on ? 2.2 : 0; l.shade.material.emissiveIntensity = on ? 0.9 : 0;
  }
  function abrirNevera(abrir) { objetos.nevera.objetivo = abrir ? 1 : 0; }

  // zonas libres para pasear (sin muebles)
  function puntoLibre() {
    for (let i = 0; i < 20; i++) {
      const p = new THREE.Vector3(-1.8 + Math.random() * 3.6, 0, -1.6 + Math.random() * 3.6);
      if (Math.hypot(p.x - 2.9, p.z + 0.6) > 1.0) return p;
    }
    return new THREE.Vector3(0, 0, 0.5);
  }
  return { casa, objetos, obstaculos, update, tele, lamparaOn, nevera: abrirNevera, puntoLibre };
}

// ---------- objetos que puede llevar en la mano ----------
export function crearProps(scene) {
  const props = {};
  const botella = new THREE.Group();
  const cuerpo = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.2, 20),
    new THREE.MeshPhysicalMaterial({ color: 0x9fd8ff, roughness: 0.05, transmission: 0.7, thickness: 0.02, transparent: true, opacity: 0.85 }));
  const tapon = at(new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.03, 12), new THREE.MeshStandardMaterial({ color: 0x2a7fd4 })), 0, 0.115, 0);
  botella.add(cuerpo, tapon);
  props.botella = botella;

  const manzana = new THREE.Group();
  manzana.add(new THREE.Mesh(new THREE.SphereGeometry(0.042, 20, 14), new THREE.MeshStandardMaterial({ color: 0xc8202a, roughness: 0.35 })));
  manzana.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.025, 6), new THREE.MeshStandardMaterial({ color: 0x5a3a1a })), 0, 0.045, 0));
  props.manzana = manzana;

  const regadera = new THREE.Group();
  regadera.add(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.14, 20), new THREE.MeshStandardMaterial({ color: 0x45b36b, roughness: 0.4, metalness: 0.3 })));
  const pico = at(new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.014, 0.18, 10), new THREE.MeshStandardMaterial({ color: 0x45b36b })), 0.09, 0.04, 0);
  pico.rotation.z = -1.0; regadera.add(pico);
  props.regadera = regadera;

  const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.5, ...o });
  const movil = new THREE.Group();
  movil.add(new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.15, 0.009), mat(0x1b1d24, { roughness: 0.25, metalness: 0.4 })));
  movil.add(at(new THREE.Mesh(new THREE.PlaneGeometry(0.066, 0.138), new THREE.MeshBasicMaterial({ color: 0x8fb8ff })), 0, 0, 0.0047));
  props.movil = movil;
  const libro = new THREE.Group();
  libro.add(new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.22, 0.03), mat(0xb8425a)));
  libro.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.21, 0.032), mat(0xf6f0e2)), 0.006, 0, 0));
  props.libro = libro;
  const espatula = new THREE.Group();
  espatula.add(new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.22, 8), mat(0x6b4a33)));
  espatula.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.07, 0.006), mat(0x2b2b2b)), 0, -0.14, 0));
  props.espatula = espatula;
  const escoba = new THREE.Group();
  escoba.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.25, 10), mat(0xc9a36b)), 0, -0.35, 0));
  escoba.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.12, 0.05), mat(0xe0b33c, { roughness: 0.9 })), 0, -1.0, 0));
  props.escoba = escoba;
  const taza = new THREE.Group();
  taza.add(new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.03, 0.08, 20), mat(0xffffff, { roughness: 0.3 })));
  const asaT = at(new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.006, 8, 16), mat(0xffffff)), 0.04, 0, 0); taza.add(asaT);
  props.taza = taza;
  const mando = new THREE.Group();
  mando.add(new THREE.Mesh(new RoundedBoxGeometry(0.15, 0.035, 0.07, 2, 0.015), mat(0x2b2f3a)));
  props.mando = mando;

  for (const k in props) { props[k].visible = false; props[k].traverse(o => { if (o.isMesh) o.castShadow = true; }); scene.add(props[k]); }
  return props;
}
