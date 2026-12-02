// Navegación: rejilla de ocupación + A* para que Aiko rodee los muebles.
//
// Cada mueble marca su huella en el suelo (caja envolvente + el radio del
// cuerpo). buscarCamino() devuelve una lista de puntos libres, ya suavizada
// (sólo se queda con los puntos necesarios para ir en línea recta entre ellos).

import * as THREE from 'three';

export function crearNav(obstaculos, { tam = 12, celda = 0.12, radio = 0.24 } = {}) {
  const N = Math.round(tam / celda), half = tam / 2;
  const bloq = new Uint8Array(N * N);
  const idx = (i, j) => j * N + i;
  const aCelda = (x, z) => [Math.floor((x + half) / celda), Math.floor((z + half) / celda)];
  const aMundo = (i, j) => new THREE.Vector3(-half + (i + 0.5) * celda, 0, -half + (j + 0.5) * celda);
  const dentro = (i, j) => i >= 0 && j >= 0 && i < N && j < N;

  const cajas = [];
  for (const o of obstaculos) {
    o.updateWorldMatrix(true, true);
    const b = new THREE.Box3().setFromObject(o);
    cajas.push(b);
    const [i0, j0] = aCelda(b.min.x - radio, b.min.z - radio);
    const [i1, j1] = aCelda(b.max.x + radio, b.max.z + radio);
    for (let j = Math.max(0, j0); j <= Math.min(N - 1, j1); j++)
      for (let i = Math.max(0, i0); i <= Math.min(N - 1, i1); i++) bloq[idx(i, j)] = 1;
  }
  const libre = (x, z) => { const [i, j] = aCelda(x, z); return dentro(i, j) && !bloq[idx(i, j)]; };

  // celda libre más cercana (búsqueda en anillos)
  function libreCercana(x, z) {
    const [ci, cj] = aCelda(x, z);
    if (dentro(ci, cj) && !bloq[idx(ci, cj)]) return [ci, cj];
    for (let r = 1; r < N; r++) {
      let best = null, bd = Infinity;
      for (let j = cj - r; j <= cj + r; j++) for (let i = ci - r; i <= ci + r; i++) {
        if (Math.max(Math.abs(i - ci), Math.abs(j - cj)) !== r || !dentro(i, j) || bloq[idx(i, j)]) continue;
        const d = (i - ci) ** 2 + (j - cj) ** 2;
        if (d < bd) { bd = d; best = [i, j]; }
      }
      if (best) return best;
    }
    return [ci, cj];
  }

  // ¿se puede ir en línea recta de a a b sin pisar celdas bloqueadas?
  function visible(a, b) {
    const d = a.distanceTo(b), pasos = Math.ceil(d / (celda * 0.5));
    for (let k = 1; k < pasos; k++) {
      const t = k / pasos;
      if (!libre(a.x + (b.x - a.x) * t, a.z + (b.z - a.z) * t)) return false;
    }
    return true;
  }

  const g = new Float32Array(N * N), padre = new Int32Array(N * N), cerrado = new Uint8Array(N * N);
  function buscarCamino(desde, hasta) {
    const [si, sj] = libreCercana(desde.x, desde.z);
    const [ti, tj] = libreCercana(hasta.x, hasta.z);
    const fin = aMundo(ti, tj);
    if (visible(desde, fin)) return [fin];
    g.fill(Infinity); padre.fill(-1); cerrado.fill(0);
    // montículo binario sencillo
    const heap = [], push = (f, k) => { heap.push([f, k]); let c = heap.length - 1; while (c > 0) { const p = (c - 1) >> 1; if (heap[p][0] <= heap[c][0]) break; [heap[p], heap[c]] = [heap[c], heap[p]]; c = p; } };
    const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let c = 0; for (;;) { const l = 2 * c + 1, r = l + 1; let m = c; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === c) break; [heap[m], heap[c]] = [heap[c], heap[m]]; c = m; } } return top; };
    const h = (i, j) => { const dx = Math.abs(i - ti), dz = Math.abs(j - tj); return (dx + dz) + (Math.SQRT2 - 2) * Math.min(dx, dz); };
    const s = idx(si, sj), objetivo = idx(ti, tj);
    g[s] = 0; push(h(si, sj), s);
    let encontrado = false, iter = 0;
    while (heap.length && iter++ < 20000) {
      const [, k] = pop();
      if (cerrado[k]) continue;
      cerrado[k] = 1;
      if (k === objetivo) { encontrado = true; break; }
      const i = k % N, j = (k / N) | 0;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        if (!di && !dj) continue;
        const ni = i + di, nj = j + dj;
        if (!dentro(ni, nj)) continue;
        const nk = idx(ni, nj);
        if (bloq[nk] || cerrado[nk]) continue;
        if (di && dj && (bloq[idx(i + di, j)] || bloq[idx(i, j + dj)])) continue;   // no cortar esquinas
        const ng = g[k] + (di && dj ? Math.SQRT2 : 1);
        if (ng < g[nk]) { g[nk] = ng; padre[nk] = k; push(ng + h(ni, nj), nk); }
      }
    }
    if (!encontrado) return [fin];
    const celdas = [];
    for (let k = objetivo; k !== -1 && k !== s; k = padre[k]) celdas.push(aMundo(k % N, (k / N) | 0));
    celdas.reverse();
    // suavizado por línea de visión
    const camino = []; let ancla = desde.clone();
    for (let a = 0; a < celdas.length; a++) {
      if (a === celdas.length - 1 || !visible(ancla, celdas[a + 1])) { camino.push(celdas[a]); ancla = celdas[a]; }
    }
    return camino.length ? camino : [fin];
  }

  return { buscarCamino, libre, libreCercana: (x, z) => aMundo(...libreCercana(x, z)), cajas };
}
