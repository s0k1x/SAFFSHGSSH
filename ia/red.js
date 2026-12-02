// Red neuronal pequeña (perceptrón multicapa) escrita desde cero, sin librerías.
// Entrada dispersa (índices de rasgos activos) → capa oculta ReLU → softmax.
// Se entrena en el navegador en menos de un segundo con descenso de gradiente.

function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class RedNeuronal {
  constructor(nEntradas, nOcultas, nSalidas, semilla = 7) {
    this.nI = nEntradas; this.nH = nOcultas; this.nO = nSalidas;
    const rnd = mulberry32(semilla);
    const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(2 * Math.PI * rnd());
    this.W1 = new Float32Array(nEntradas * nOcultas).map(() => gauss() * Math.sqrt(2 / 24));
    this.b1 = new Float32Array(nOcultas);
    this.W2 = new Float32Array(nOcultas * nSalidas).map(() => gauss() * Math.sqrt(2 / nOcultas));
    this.b2 = new Float32Array(nSalidas);
    this.h = new Float32Array(nOcultas);
    this.p = new Float32Array(nSalidas);
    this.rnd = rnd;
  }

  // x: array de índices de rasgos activos (valor 1/sqrt(n) cada uno)
  adelante(x) {
    const { nH, nO, W1, b1, W2, b2, h, p } = this;
    const v = 1 / Math.sqrt(Math.max(1, x.length));
    for (let j = 0; j < nH; j++) h[j] = b1[j];
    for (const i of x) { const o = i * nH; for (let j = 0; j < nH; j++) h[j] += W1[o + j] * v; }
    for (let j = 0; j < nH; j++) if (h[j] < 0) h[j] = 0;
    let max = -Infinity;
    for (let c = 0; c < nO; c++) {
      let s = b2[c];
      for (let j = 0; j < nH; j++) s += h[j] * W2[j * nO + c];
      p[c] = s; if (s > max) max = s;
    }
    let sum = 0;
    for (let c = 0; c < nO; c++) { p[c] = Math.exp(p[c] - max); sum += p[c]; }
    for (let c = 0; c < nO; c++) p[c] /= sum;
    return p;
  }

  // un paso de descenso de gradiente con entropía cruzada
  paso(x, y, lr) {
    const { nH, nO, W1, b1, W2, b2, h, p } = this;
    this.adelante(x);
    const v = 1 / Math.sqrt(Math.max(1, x.length));
    const dh = new Float32Array(nH);
    for (let c = 0; c < nO; c++) {
      const g = p[c] - (c === y ? 1 : 0);
      b2[c] -= lr * g;
      for (let j = 0; j < nH; j++) { dh[j] += g * W2[j * nO + c]; W2[j * nO + c] -= lr * g * h[j]; }
    }
    for (let j = 0; j < nH; j++) {
      if (h[j] <= 0) continue;
      b1[j] -= lr * dh[j];
      const gj = lr * dh[j] * v;
      for (const i of x) W1[i * nH + j] -= gj;
    }
    return -Math.log(p[y] + 1e-9);
  }

  // entrena por lotes cediendo el control al navegador entre épocas
  async entrenar(datos, { epocas = 60, lr = 0.25, alProgreso } = {}) {
    const orden = datos.map((_, i) => i);
    for (let e = 0; e < epocas; e++) {
      for (let i = orden.length - 1; i > 0; i--) { const j = (this.rnd() * (i + 1)) | 0; [orden[i], orden[j]] = [orden[j], orden[i]]; }
      let perdida = 0;
      const tasa = lr * (1 - e / epocas * 0.7);
      for (const i of orden) perdida += this.paso(datos[i].x, datos[i].y, tasa);
      alProgreso && alProgreso(e + 1, perdida / datos.length);
      if (e % 6 === 5) await new Promise(r => setTimeout(r, 0));
    }
  }
}
