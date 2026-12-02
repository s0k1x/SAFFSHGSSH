// Estado del juego: estrellas, amistad, misiones, logros e inventario.
// Se guarda en localStorage. Otros módulos avisan de lo que pasa con
// juego.evento('nombre', datos) y este módulo reparte premios.

const NIVELES = ['Desconocidas', 'Conocidas', 'Compañeras', 'Amigas', 'Buenas amigas', 'Amigas de verdad',
  'Inseparables', 'Confidentes', 'Casi hermanas', 'Mejores amigas'];
const XP_NIVEL = n => 60 + n * 45;

// Plantillas de misiones: evento que la completa, cuántas veces, premio
const MISIONES = [
  { id: 'comer', txt: 'Que coma algo', ev: 'rutina:comer', n: 1, p: 25 },
  { id: 'beber', txt: 'Que beba agua', ev: 'rutina:beber', n: 1, p: 15 },
  { id: 'regar', txt: 'Pídele que riegue las plantas', ev: 'rutina:regar', n: 1, p: 20 },
  { id: 'tele', txt: 'Ved juntas la tele', ev: 'rutina:tele', n: 1, p: 20 },
  { id: 'leer', txt: 'Que lea un rato', ev: 'rutina:leer', n: 1, p: 20 },
  { id: 'cocinar', txt: 'Que cocine algo', ev: 'rutina:cocinar', n: 1, p: 20 },
  { id: 'barrer', txt: 'Que barra la casa', ev: 'rutina:barrer', n: 1, p: 25 },
  { id: 'bailar', txt: 'Que baile 2 veces', ev: 'anim:bailar', n: 2, p: 20 },
  { id: 'charla', txt: 'Háblale 5 veces', ev: 'charla', n: 5, p: 30 },
  { id: 'ppt', txt: 'Gana a piedra, papel o tijera', ev: 'ppt:gana', n: 1, p: 35 },
  { id: 'simon', txt: 'Llega a la ronda 4 en Simón dice', ev: 'simon:ronda4', n: 1, p: 40 },
  { id: 'ritmo', txt: 'Consigue 15 aciertos en Ritmo', ev: 'ritmo:15', n: 1, p: 40 },
  { id: 'gata', txt: 'Dale de comer a Miso', ev: 'gata:comer', n: 1, p: 20 },
  { id: 'comprar', txt: 'Compra algo en la tienda', ev: 'compra', n: 1, p: 15 },
  { id: 'toques', txt: 'Haz que se ría 3 veces', ev: 'anim:reir', n: 3, p: 20 },
  { id: 'dormir', txt: 'Que duerma en su cama', ev: 'rutina:dormirCama', n: 1, p: 25 },
  { id: 'selfie', txt: 'Que se haga un selfie', ev: 'rutina:selfie', n: 1, p: 15 },
  { id: 'consola', txt: 'Echad una partida a la consola', ev: 'rutina:consola', n: 1, p: 25 }
];

const LOGROS = [
  { id: 'primeraOrden', txt: 'Primera orden', desc: 'Dale una orden', ev: 'orden', n: 1, p: 10 },
  { id: 'diezOrdenes', txt: 'Mandona', desc: 'Dale 25 órdenes', ev: 'orden', n: 25, p: 40 },
  { id: 'charlatana', txt: 'Charlatanas', desc: 'Habla con ella 30 veces', ev: 'charla', n: 30, p: 50 },
  { id: 'jugona', txt: 'Jugona', desc: 'Juega 10 minijuegos', ev: 'minijuego', n: 10, p: 60 },
  { id: 'pptMaestra', txt: 'Imbatible', desc: 'Gana 10 partidas de piedra, papel o tijera', ev: 'ppt:gana', n: 10, p: 80 },
  { id: 'compradora', txt: 'De compras', desc: 'Compra 5 cosas', ev: 'compra', n: 5, p: 50 },
  { id: 'misiones10', txt: 'Cumplidora', desc: 'Completa 10 misiones', ev: 'mision', n: 10, p: 80 },
  { id: 'nivel5', txt: 'Buenas amigas', desc: 'Llega al nivel 5 de amistad', ev: 'nivel5', n: 1, p: 100 },
  { id: 'gatuna', txt: 'Amante de los gatos', desc: 'Dale de comer a Miso 5 veces', ev: 'gata:comer', n: 5, p: 40 },
  { id: 'noche', txt: 'Noctámbulas', desc: 'Llegad juntas a la medianoche', ev: 'medianoche', n: 1, p: 30 }
];

export class Juego {
  constructor() {
    const def = { estrellas: 50, xp: 0, nivel: 0, inv: [], equipado: {}, misiones: [], dia: '', cont: {}, logros: [], hora: 9 };
    try { this.s = { ...def, ...JSON.parse(localStorage.getItem('aikoJuego')) }; } catch (e) { this.s = def; }
    this.oyentes = [];
    this.renovarMisiones();
  }
  guardar() { try { localStorage.setItem('aikoJuego', JSON.stringify(this.s)); } catch (e) {} }
  on(f) { this.oyentes.push(f); }
  emitir(tipo, datos) { for (const f of this.oyentes) f(tipo, datos); }

  get nombreNivel() { return NIVELES[Math.min(this.s.nivel, NIVELES.length - 1)]; }
  get xpNivel() { return XP_NIVEL(this.s.nivel); }

  renovarMisiones(forzar = false) {
    const hoy = new Date().toLocaleDateString('es');
    if (!forzar && this.s.dia === hoy && this.s.misiones.length) return;
    this.s.dia = hoy;
    const pool = [...MISIONES].sort(() => Math.random() - 0.5).slice(0, 3);
    this.s.misiones = pool.map(m => ({ id: m.id, prog: 0, hecha: false }));
    this.guardar();
  }
  misionesActivas() { return this.s.misiones.map(m => ({ ...MISIONES.find(x => x.id === m.id), ...m })); }
  logros() { return LOGROS.map(l => ({ ...l, hecho: this.s.logros.includes(l.id), prog: Math.min(l.n, this.s.cont[l.ev] || 0) })); }

  darEstrellas(n, motivo) { this.s.estrellas += n; this.guardar(); this.emitir('estrellas', { n, motivo }); }
  gastar(n) { if (this.s.estrellas < n) return false; this.s.estrellas -= n; this.guardar(); this.emitir('estrellas', { n: -n }); return true; }
  darXP(n) {
    this.s.xp += n;
    while (this.s.xp >= this.xpNivel && this.s.nivel < NIVELES.length - 1) {
      this.s.xp -= this.xpNivel; this.s.nivel++;
      this.emitir('nivel', { nivel: this.s.nivel, nombre: this.nombreNivel });
      this.darEstrellas(20 + this.s.nivel * 10, 'nivel');
      if (this.s.nivel >= 4) this.evento('nivel5');
    }
    this.guardar(); this.emitir('xp', { n });
  }

  // algo ha pasado en el juego
  evento(ev, xp = 0) {
    this.s.cont[ev] = (this.s.cont[ev] || 0) + 1;
    if (xp) this.darXP(xp);
    for (const m of this.s.misiones) {
      if (m.hecha) continue;
      const def = MISIONES.find(x => x.id === m.id);
      if (def.ev !== ev) continue;
      m.prog++;
      if (m.prog >= def.n) {
        m.hecha = true;
        this.darEstrellas(def.p, 'mision'); this.darXP(25);
        this.emitir('mision', def);
        this.evento('mision');
        if (this.s.misiones.every(x => x.hecha)) setTimeout(() => { this.renovarMisiones(true); this.emitir('misionesNuevas'); }, 4000);
      }
    }
    for (const l of LOGROS) {
      if (l.ev !== ev || this.s.logros.includes(l.id)) continue;
      if ((this.s.cont[ev] || 0) >= l.n) {
        this.s.logros.push(l.id);
        this.darEstrellas(l.p, 'logro');
        this.emitir('logro', l);
      }
    }
    this.guardar();
    this.emitir('cambio');
  }

  tiene(id) { return this.s.inv.includes(id); }
  comprar(item) {
    if (this.tiene(item.id) && !item.consumible) return false;
    if (this.s.nivel < (item.nivel || 0)) return false;
    if (!this.gastar(item.precio)) return false;
    if (!item.consumible) this.s.inv.push(item.id);
    this.guardar(); this.evento('compra', 5);
    return true;
  }
}
