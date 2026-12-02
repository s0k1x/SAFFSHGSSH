// Mundo vivo: gata Miso, día y noche, sucesos (lluvia, mariposa, paquete),
// accesorios para la cabeza y muebles que se compran en la tienda.

import * as THREE from 'three';

const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, ...o });
const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };
const sombra = g => { g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; };

/* ==================== GATA MISO ==================== */
export function crearGata(scene, nav) {
  const pelo = mat(0xe8a25a, { roughness: 0.85 }), blanco = mat(0xfaf3ea, { roughness: 0.85 }), oscuro = mat(0x2a1d16);
  const g = new THREE.Group();
  const cuerpo = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 14), pelo); cuerpo.scale.set(0.85, 0.75, 1.5); at(cuerpo, 0, 0.17, 0);
  const pecho = new THREE.Mesh(new THREE.SphereGeometry(0.08, 14, 10), blanco); at(pecho, 0, 0.16, 0.12);
  const cabeza = new THREE.Group(); at(cabeza, 0, 0.27, 0.19);
  cabeza.add(new THREE.Mesh(new THREE.SphereGeometry(0.085, 18, 14), pelo));
  const hocico = new THREE.Mesh(new THREE.SphereGeometry(0.04, 12, 8), blanco); hocico.scale.set(1.2, 0.8, 0.8); at(hocico, 0, -0.025, 0.065); cabeza.add(hocico);
  for (const s of [-1, 1]) {
    const oreja = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.07, 4), pelo); at(oreja, s * 0.05, 0.075, -0.005); oreja.rotation.z = -s * 0.25; cabeza.add(oreja);
    const ojo = new THREE.Mesh(new THREE.SphereGeometry(0.013, 8, 6), oscuro); at(ojo, s * 0.032, 0.012, 0.075); cabeza.add(ojo);
  }
  const nariz = new THREE.Mesh(new THREE.SphereGeometry(0.009, 8, 6), mat(0xd9727f)); at(nariz, 0, -0.008, 0.1); cabeza.add(nariz);
  const patas = [];
  for (const [x, z] of [[-0.055, 0.11], [0.055, 0.11], [-0.055, -0.11], [0.055, -0.11]]) {
    const p = new THREE.Group(); at(p, x, 0.14, z);
    p.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.02, 0.14, 8), x < 0 && z > 0 ? blanco : pelo), 0, -0.07, 0));
    g.add(p); patas.push(p);
  }
  const cola = [];
  let padre = g, base = new THREE.Vector3(0, 0.2, -0.17);
  for (let i = 0; i < 6; i++) {
    const seg = new THREE.Group(); seg.position.copy(i === 0 ? base : new THREE.Vector3(0, 0.045, 0));
    seg.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.016 - i * 0.001, 0.018 - i * 0.001, 0.05, 8), i === 5 ? blanco : pelo), 0, 0.022, 0));
    padre.add(seg); padre = seg; cola.push(seg);
  }
  cola[0].rotation.x = -0.9;
  g.add(cuerpo, pecho, cabeza);
  sombra(g);
  g.position.set(1.2, 0, 0.8);
  scene.add(g);

  // cuenco de comida
  const cuenco = new THREE.Group();
  cuenco.add(new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.07, 0.05, 20, 1, true), mat(0x6fa8dc, { side: THREE.DoubleSide })));
  const comida = at(new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.02, 16), mat(0x9a5b2e)), 0, 0.005, 0); comida.visible = false; cuenco.add(comida);
  sombra(cuenco); cuenco.position.set(2.05, 0.025, -1.55); scene.add(cuenco);

  const st = { modo: 'sentada', t: 3, dest: null, path: null, vel: 0, fase: 0, heading: 0, hambre: 0.5, comiendo: 0 };
  function irA(p) { st.path = nav().buscarCamino(g.position, p); st.dest = st.path[st.path.length - 1]; st.modo = 'andar'; }
  function update(dt, time, aiko) {
    st.t -= dt; st.hambre = Math.min(1, st.hambre + dt * 0.004);
    const aikoPos = aiko.pos;
    if (st.modo === 'andar' && st.dest) {
      while (st.path.length > 1 && st.path[0].distanceTo(g.position) < 0.12) st.path.shift();
      const wp = st.path[0], d = new THREE.Vector3(wp.x - g.position.x, 0, wp.z - g.position.z);
      const dist = g.position.distanceTo(st.dest);
      if (dist < 0.08) { st.dest = null; st.modo = st.irComer ? 'comer' : (Math.random() < 0.5 ? 'sentada' : 'tumbada'); st.t = st.irComer ? 6 : 4 + Math.random() * 8; st.irComer = false; }
      else {
        const h = Math.atan2(d.x, d.z);
        st.heading += Math.atan2(Math.sin(h - st.heading), Math.cos(h - st.heading)) * (1 - Math.exp(-dt * 8));
        st.vel += (0.55 - st.vel) * (1 - Math.exp(-dt * 4));
        g.position.x += Math.sin(st.heading) * st.vel * dt; g.position.z += Math.cos(st.heading) * st.vel * dt;
      }
    } else st.vel *= Math.exp(-dt * 6);
    if (st.modo === 'comer') { st.comiendo += dt; if (st.t <= 0) { comida.visible = false; st.hambre = 0; st.modo = 'sentada'; st.t = 5; } }
    if (st.t <= 0 && st.modo !== 'andar') {
      const r = Math.random();
      if (comida.visible) { st.irComer = true; irA(cuenco.position.clone().add(new THREE.Vector3(0, 0, 0.22))); }
      else if (r < 0.35) { const p = aikoPos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 1.2, 0, 0.6 + Math.random() * 0.4)); irA(nav().libre(p.x, p.z) ? p : nav().libreCercana(p.x, p.z)); }
      else if (r < 0.8) { const a = Math.random() * 6.28, rr = 0.5 + Math.random() * 2.5; const p = new THREE.Vector3(Math.cos(a) * rr, 0, Math.sin(a) * rr * 0.8); irA(nav().libre(p.x, p.z) ? p : nav().libreCercana(p.x, p.z)); }
      else { st.modo = 'tumbada'; st.t = 8 + Math.random() * 10; }
    }
    g.rotation.y = st.heading;
    // animación
    st.fase += dt * st.vel * 22;
    const andar = Math.min(1, st.vel / 0.3);
    patas.forEach((p, i) => { p.rotation.x = Math.sin(st.fase + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.6 * andar; });
    const sentada = st.modo === 'sentada' ? 1 : 0, tumbada = st.modo === 'tumbada' ? 1 : 0;
    st.pose = (st.pose || 0) + ((sentada ? 1 : tumbada ? 2 : 0) - (st.pose || 0)) * (1 - Math.exp(-dt * 4));
    const ps = Math.min(1, st.pose), pt = Math.max(0, st.pose - 1);
    cuerpo.rotation.x = -0.45 * ps * (1 - pt); cuerpo.position.y = 0.17 - 0.03 * ps - 0.08 * pt;
    patas[2].rotation.x += -1.2 * ps * (1 - pt); patas[3].rotation.x += -1.2 * ps * (1 - pt);
    patas.forEach(p => { p.position.y = 0.14 - 0.1 * pt; p.scale.y = 1 - 0.6 * pt; });
    cabeza.position.y = 0.27 + 0.05 * ps * (1 - pt) - 0.12 * pt;
    cabeza.rotation.x = st.modo === 'comer' ? 0.7 + Math.sin(time * 8) * 0.1 : Math.sin(time * 0.7) * 0.08;
    cabeza.rotation.y = Math.sin(time * 0.4) * 0.3 * (1 - andar);
    cola.forEach((c, i) => { c.rotation.z = Math.sin(time * 2.2 - i * 0.6) * 0.18 * (1 + andar); if (i) c.rotation.x = 0.12 + pt * 0.1; });
  }
  return {
    grupo: g, cuenco, update,
    darComida() { comida.visible = true; st.t = 0.2; if (st.modo === 'andar') st.modo = 'sentada'; },
    get hambre() { return st.hambre; },
    llamar(p) { irA(nav().libre(p.x, p.z) ? p : nav().libreCercana(p.x, p.z)); }
  };
}

/* ==================== DÍA Y NOCHE ==================== */
export function crearCielo({ key, fill, rim, hemi, renderer }) {
  const base = { key: key.intensity, fill: fill.intensity, rim: rim.intensity, hemi: hemi.intensity };
  const cDia = new THREE.Color(0xfff0dc), cTarde = new THREE.Color(0xffa36b), cNoche = new THREE.Color(0x7d8cff);
  return {
    // hora 0-24
    aplicar(h) {
      const sol = Math.max(0, Math.sin((h - 6) / 12 * Math.PI));            // 0 de noche, 1 a mediodía
      const ocaso = Math.max(0, 1 - Math.abs(h - 19) / 2) + Math.max(0, 1 - Math.abs(h - 7) / 1.5);
      key.intensity = base.key * (0.25 + 0.85 * sol);
      key.color.copy(cNoche).lerp(cDia, Math.min(1, sol * 1.6)).lerp(cTarde, Math.min(1, ocaso) * 0.7);
      fill.intensity = base.fill * (0.6 + 0.6 * (1 - sol));
      rim.intensity = base.rim * (0.7 + 0.5 * (1 - sol));
      hemi.intensity = base.hemi * (0.5 + 0.7 * sol);
      renderer.toneMappingExposure = 0.82 + 0.22 * sol;
      document.body.style.setProperty('--noche', (1 - sol).toFixed(2));
      return { sol, noche: sol < 0.15 };
    }
  };
}

/* ==================== SUCESOS ==================== */
export function crearLluvia(scene) {
  const N = 900, geo = new THREE.BufferGeometry(), pos = new Float32Array(N * 6);
  for (let i = 0; i < N; i++) { const x = (Math.random() - 0.5) * 16, y = Math.random() * 7, z = (Math.random() - 0.5) * 12 - 1; pos.set([x, y, z, x - 0.02, y - 0.25, z], i * 6); }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const lluvia = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0xaecbff, transparent: true, opacity: 0.0 }));
  lluvia.frustumCulled = false; scene.add(lluvia);
  let activa = 0;
  return {
    get activa() { return activa > 0; },
    empezar(seg = 40) { activa = seg; },
    update(dt) {
      activa = Math.max(0, activa - dt);
      const op = lluvia.material.opacity, obj = activa > 0 ? 0.45 : 0;
      lluvia.material.opacity = op + (obj - op) * (1 - Math.exp(-dt * 1.5));
      lluvia.visible = lluvia.material.opacity > 0.01;
      if (!lluvia.visible) return;
      const a = geo.attributes.position;
      for (let i = 0; i < N; i++) {
        let y = a.getY(i * 2) - dt * 9;
        if (y < 0) y += 7;
        a.setY(i * 2, y); a.setY(i * 2 + 1, y - 0.25);
      }
      a.needsUpdate = true;
    }
  };
}

export function crearMariposa(scene) {
  const g = new THREE.Group();
  const alaMat = new THREE.MeshStandardMaterial({ color: 0x7fd3ff, emissive: 0x2a6f9a, emissiveIntensity: 0.4, side: THREE.DoubleSide, roughness: 0.4 });
  const alas = [];
  for (const s of [-1, 1]) {
    const a = new THREE.Mesh(new THREE.CircleGeometry(0.045, 12), alaMat); a.scale.set(1, 1.3, 1);
    const piv = new THREE.Group(); a.position.x = s * 0.045; piv.add(a); g.add(piv); alas.push([piv, s]);
  }
  g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.06, 6), mat(0x222222)));
  g.visible = false; scene.add(g);
  let t = 0, vida = 0;
  const centro = new THREE.Vector3();
  return {
    grupo: g, get activa() { return vida > 0; },
    soltar(c) { centro.copy(c); vida = 25; g.visible = true; t = 0; },
    update(dt, aikoPos) {
      if (vida <= 0) { g.visible = false; return; }
      vida -= dt; t += dt;
      centro.lerp(aikoPos.clone().add(new THREE.Vector3(0, 0, 0.4)), dt * 0.25);
      g.position.set(centro.x + Math.sin(t * 0.9) * 1.1, 1.2 + Math.sin(t * 2.3) * 0.35, centro.z + Math.cos(t * 0.7) * 0.9);
      g.rotation.y = t * 0.9 + Math.PI / 2;
      for (const [p, s] of alas) p.rotation.y = s * Math.sin(t * 22) * 1.1;
    }
  };
}

export function crearPaquete(scene) {
  const g = new THREE.Group();
  const caja = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.26, 0.34), mat(0xff8fa3, { roughness: 0.5 }));
  caja.position.y = 0.13;
  const cinta1 = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.27, 0.05), mat(0xffe08a)); cinta1.position.y = 0.13;
  const cinta2 = cinta1.clone(); cinta2.rotation.y = Math.PI / 2;
  const tapa = new THREE.Group(); tapa.position.set(0, 0.26, 0);
  tapa.add(new THREE.Mesh(new THREE.BoxGeometry(0.37, 0.06, 0.37), mat(0xff7a95)));
  const lazo = new THREE.Mesh(new THREE.TorusKnotGeometry(0.04, 0.012, 32, 6), mat(0xffe08a)); lazo.position.y = 0.05; tapa.add(lazo);
  g.add(caja, cinta1, cinta2, tapa); sombra(g); g.visible = false; scene.add(g);
  let abriendo = 0;
  return {
    grupo: g, get visible() { return g.visible; },
    aparecer(p) { g.position.copy(p); g.visible = true; abriendo = 0; tapa.position.y = 0.26; tapa.rotation.set(0, 0, 0); g.scale.setScalar(0.01); },
    abrir() { abriendo = 0.001; },
    update(dt) {
      if (!g.visible) return;
      if (g.scale.x < 1) g.scale.setScalar(Math.min(1, g.scale.x + dt * 3));
      if (abriendo > 0) {
        abriendo += dt;
        tapa.position.y = 0.26 + Math.min(0.5, abriendo * 0.8); tapa.rotation.x = -abriendo * 1.5;
        if (abriendo > 1.6) g.visible = false;
      }
    }
  };
}

/* ==================== ACCESORIOS (cabeza) ==================== */
export function crearAccesorio(id) {
  const g = new THREE.Group();
  if (id === 'gafas') {
    const m = mat(0x1d1d22, { roughness: 0.3, metalness: 0.5 });
    const cristal = new THREE.MeshPhysicalMaterial({ color: 0x3a2a40, roughness: 0.05, transmission: 0.4, transparent: true, opacity: 0.55 });
    for (const s of [-1, 1]) {
      const aro = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.004, 8, 24), m); aro.position.set(s * 0.034, 0, 0); g.add(aro);
      const c = new THREE.Mesh(new THREE.CircleGeometry(0.027, 20), cristal); c.position.set(s * 0.034, 0, 0.001); g.add(c);
      const patilla = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.004, 0.1), m); patilla.position.set(s * 0.062, 0, -0.05); g.add(patilla);
    }
    g.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.004, 0.004), m), 0, 0.006, 0));
  } else if (id === 'lazo') {
    const m = mat(0xff4f7b, { roughness: 0.5 });
    for (const s of [-1, 1]) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.07, 4), m); c.rotation.z = s * Math.PI / 2; c.position.x = s * 0.035; g.add(c); }
    g.add(new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 8), m));
  } else if (id === 'gorro') {
    const m = mat(0x8f7aa8, { roughness: 0.95 });
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.118, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), m); cap.scale.set(1, 0.9, 1.05); g.add(cap);
    g.add(at(new THREE.Mesh(new THREE.TorusGeometry(0.113, 0.016, 8, 32), mat(0x6f5c88, { roughness: 0.95 })), 0, 0.01, 0)).children.at(-1).rotation.x = Math.PI / 2;
    g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 8), mat(0xffffff, { roughness: 1 })), 0, 0.11, 0));
  } else if (id === 'auriculares') {
    const m = mat(0xf2f2f2, { roughness: 0.35 });
    const arco = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.008, 8, 32, Math.PI), m); g.add(arco);
    for (const s of [-1, 1]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.025, 20), mat(0xff8fa3)); c.rotation.z = Math.PI / 2; c.position.set(s * 0.105, -0.01, 0); g.add(c); }
  }
  sombra(g);
  return g;
}
// posición (en metros, ejes del modelo) respecto al hueso de la cabeza
export const POS_ACCESORIO = {
  gafas: new THREE.Vector3(0, 0.085, 0.088),
  lazo: new THREE.Vector3(0.06, 0.2, -0.03),
  gorro: new THREE.Vector3(0, 0.15, -0.005),
  auriculares: new THREE.Vector3(0, 0.1, -0.005)
};

/* ==================== MUEBLES DE LA TIENDA ==================== */
export function crearMueble(id) {
  const g = new THREE.Group();
  if (id === 'lamparaPie') {
    g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.04, 24), mat(0x2b2b2b)), 0, 0.02, 0));
    g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.5, 10), mat(0xc9a36b, { metalness: 0.6, roughness: 0.3 })), 0, 0.77, 0));
    const pant = at(new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.25, 0.3, 24, 1, true), mat(0xfff1d6, { emissive: 0xffd9a0, emissiveIntensity: 0.8, side: THREE.DoubleSide })), 0, 1.55, 0);
    g.add(pant);
    const luz = new THREE.PointLight(0xffc98a, 1.6, 5, 1.6); luz.position.y = 1.5; g.add(luz);
  } else if (id === 'plantaGrande') {
    g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.17, 0.45, 20), mat(0xeae4da)), 0, 0.225, 0));
    for (let i = 0; i < 14; i++) {
      const l = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 6), mat(0x2f7d46, { side: THREE.DoubleSide }));
      const a = i / 14 * Math.PI * 2; l.scale.set(0.35, 1.2, 0.1);
      l.position.set(Math.cos(a) * 0.12, 0.8 + (i % 3) * 0.18, Math.sin(a) * 0.12); l.rotation.set(Math.sin(a) * 0.5, a, Math.cos(a) * 0.5); g.add(l);
    }
  } else if (id === 'peluche') {
    const m = mat(0xb07a4f, { roughness: 1 }), m2 = mat(0xe6c9a8, { roughness: 1 });
    g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), m), 0, 0.17, 0));
    g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), m), 0, 0.4, 0.02));
    g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), m2), 0, 0.38, 0.12));
    for (const s of [-1, 1]) {
      g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), m), s * 0.08, 0.5, 0));
      g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), m), s * 0.15, 0.2, 0.05));
      g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), m), s * 0.09, 0.05, 0.1));
      g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 4), mat(0x111111)), s * 0.035, 0.43, 0.1));
    }
  } else if (id === 'alfombraArcoiris') {
    const colores = [0xff8fa3, 0xf2b84b, 0x8fd18f, 0x7cc4ff, 0xb39cff];
    colores.forEach((c, i) => { const r = new THREE.Mesh(new THREE.RingGeometry(0.2 + i * 0.22, 0.42 + i * 0.22, 48), mat(c, { roughness: 1 })); r.rotation.x = -Math.PI / 2; r.position.y = 0.01 + i * 0.0005; r.receiveShadow = true; g.add(r); });
    g.userData.plano = true;
  } else if (id === 'cuadro') {
    g.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.2, 0.04), mat(0x6b4a33)), -0.25, 0.6, -0.1));
    g.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.2, 0.04), mat(0x6b4a33)), 0.25, 0.6, -0.1));
    const c = document.createElement('canvas'); c.width = 128; c.height = 96; const x = c.getContext('2d');
    const gr = x.createLinearGradient(0, 0, 0, 96); gr.addColorStop(0, '#ffb3c1'); gr.addColorStop(1, '#8f7aa8'); x.fillStyle = gr; x.fillRect(0, 0, 128, 96);
    x.fillStyle = '#ffe08a'; x.beginPath(); x.arc(90, 34, 16, 0, 7); x.fill(); x.fillStyle = '#3a2a40'; x.beginPath(); x.moveTo(0, 96); x.lineTo(40, 50); x.lineTo(70, 80); x.lineTo(100, 55); x.lineTo(128, 96); x.fill();
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    g.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.55, 0.04), mat(0xc9a36b)), 0, 1.0, -0.08));
    g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.47), new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 })), 0, 1.0, -0.055));
  } else if (id === 'tocadiscos') {
    g.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.55, 0.45), mat(0x8a5a3a)), 0, 0.275, 0));
    g.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.38), mat(0x2b2b2b)), 0, 0.58, 0));
    const disco = at(new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.01, 32), mat(0x111111, { roughness: 0.25 })), -0.05, 0.615, 0);
    disco.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.012, 20), mat(0xff8fa3)), 0, 0, 0));
    g.add(disco); g.userData.disco = disco;
  } else if (id === 'camaGato') {
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.08, 10, 24), mat(0x8fb5a8, { roughness: 1 })); r.rotation.x = Math.PI / 2; r.position.y = 0.08; g.add(r);
    g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.05, 24), mat(0xf4efe6, { roughness: 1 })), 0, 0.04, 0));
    g.userData.plano = true;
  }
  sombra(g);
  return g;
}
// dónde va cada mueble (zonas libres de la casa)
export const SITIO_MUEBLE = {
  lamparaPie: [-0.45, -4.15], plantaGrande: [4.6, -0.9], peluche: [-3.0, -2.95],
  alfombraArcoiris: [0.0, 1.0], cuadro: [0.0, -4.3], tocadiscos: [-1.9, 0.9], camaGato: [1.9, 1.2]
};
