// "Mente" de Aiko: vida propia.
//
// Tiene necesidades que cambian con el tiempo y con lo que hace:
//   energía, aburrimiento, ganas de hablar (social), felicidad y curiosidad.
// Cada vez que está libre, puntúa todas las conductas posibles según esas
// necesidades (más un poco de azar) y elige la mejor. Cada conducta es una
// lista de pasos que ejecuta index.html (caminar, sentarse, animaciones,
// hablar, pensar…). Las órdenes del usuario siempre tienen prioridad.
//
// También recuerda cosas entre visitas (localStorage): tu nombre, cuántas
// veces has venido y cuándo fue la última.

const elegir = a => a[(Math.random() * a.length) | 0];
const clamp01 = x => Math.max(0, Math.min(1, x));

export class Mente {
  constructor() {
    this.n = { sed: 0.3, hambre: 0.2, energia: 0.85, aburrimiento: 0.25, social: 0.35, felicidad: 0.7, curiosidad: 0.5 };
    this.actividad = 'quieta';
    this.ultima = '';
    this.recientes = [];          // conductas recientes (para no repetirse)
    this.inactivoUsuario = 0;     // segundos sin que el usuario haga nada
    this.mem = this.cargar();
    this.mem.visitas = (this.mem.visitas || 0) + 1;
    this.anteriorVisita = this.mem.ultimaVisita || null;
    this.mem.ultimaVisita = Date.now();
    this.guardar();
  }

  cargar() { try { return JSON.parse(localStorage.getItem('aikoMemoria')) || {}; } catch (e) { return {}; } }
  guardar() { try { localStorage.setItem('aikoMemoria', JSON.stringify(this.mem)); } catch (e) {} }
  get nombre() { return this.mem.nombre || ''; }
  recordarNombre(n) { this.mem.nombre = n.charAt(0).toUpperCase() + n.slice(1).toLowerCase(); this.guardar(); }

  // saludo al abrir la página, según lo que recuerda
  saludoInicial() {
    const n = this.nombre ? ', ' + this.nombre : '';
    if (this.mem.visitas <= 1) return `¡Hola! Soy ${this.nombrePropio || 'Aiko'}. Puedes hablarme o dejarme a mi aire 😊`;
    const horas = this.anteriorVisita ? (Date.now() - this.anteriorVisita) / 3.6e6 : 0;
    if (horas > 24) return `¡Has vuelto${n}! Te echaba de menos 💕`;
    return elegir([`¡Otra vez por aquí${n}! 😄`, `¡Hola de nuevo${n}!`, `¡Bienvenido otra vez${n}! 👋`]);
  }

  // el usuario ha hecho algo (hablar, tocarla, darle una orden)
  usuarioInteractua(tipo = 'orden') {
    this.inactivoUsuario = 0;
    this.n.social = Math.max(0, this.n.social - (tipo === 'charla' ? 0.5 : 0.3));
    this.n.aburrimiento = Math.max(0, this.n.aburrimiento - 0.25);
    if (tipo === 'piropo') this.n.felicidad = clamp01(this.n.felicidad + 0.2);
    if (tipo === 'toque') this.n.felicidad = clamp01(this.n.felicidad + 0.05);
  }

  // actualiza las necesidades según lo que está haciendo
  tick(dt, actividad) {
    this.actividad = actividad;
    this.inactivoUsuario += dt;
    const n = this.n;
    const efectos = {
      quieta:  { energia: -0.0015, aburrimiento: 0.015, felicidad: -0.002 },
      gesto:   { energia: -0.002, aburrimiento: -0.02 },
      caminar: { energia: -0.004, aburrimiento: -0.03, curiosidad: -0.02, sed: 0.002 },
      correr:  { energia: -0.012, aburrimiento: -0.04, sed: 0.006 },
      baile:   { energia: -0.01,  aburrimiento: -0.05, felicidad: 0.02, sed: 0.005 },
      sentada: { energia: 0.02,   aburrimiento: 0.01 },
      agachada:{ energia: -0.004, curiosidad: -0.05 },
      dormida: { energia: 0.07,   aburrimiento: -0.01, social: -0.005 }
    }[actividad] || {};
    for (const k in n) n[k] = clamp01(n[k] + (efectos[k] || 0) * dt);
    n.social = clamp01(n.social + 0.007 * dt * (actividad === 'dormida' ? 0 : 1));
    n.curiosidad = clamp01(n.curiosidad + 0.006 * dt);
    n.sed = clamp01(n.sed + 0.0045 * dt);
    n.hambre = clamp01(n.hambre + 0.003 * dt);
    // la felicidad tiende a 0.65, pero baja si la ignoras mucho rato
    n.felicidad += (0.65 - n.felicidad) * 0.01 * dt;
    if (this.inactivoUsuario > 90) n.felicidad = clamp01(n.felicidad - 0.003 * dt);
  }

  // estado de ánimo para mostrar
  animo() {
    const n = this.n;
    if (n.energia < 0.2) return '😴 Muy cansada';
    if (n.energia < 0.4) return '🥱 Cansada';
    if (n.sed > 0.7) return '💧 Tiene sed';
    if (n.hambre > 0.7) return '🍎 Tiene hambre';
    if (n.aburrimiento > 0.75) return '😒 Aburrida';
    if (n.social > 0.75) return '🥺 Quiere hablar contigo';
    if (n.felicidad > 0.8) return '😄 Muy contenta';
    if (n.curiosidad > 0.75) return '🧐 Curiosa';
    return '🙂 Tranquila';
  }

  // Elige la próxima conducta. ctx: { enLlamada, puntoAleatorio(), lejosDeCamara }
  decidir(ctx) {
    const n = this.n, nom = this.nombre;
    const C = [];
    const GUSTOS = {
      alegre:    { bailar: 0.3, buscarte: 0.25, posar: 0.25, gestito: 0.2, selfie: 0.15, correr: 0.1 },
      tranquila: { leer: 0.3, sofa: 0.25, tele: 0.15, cafe: 0.2, regar: 0.2, bailar: -0.25, correr: -0.3, ejercicio: -0.2 },
      traviesa:  { explorar: 0.3, correr: 0.2, gestito: 0.3, consola: 0.25, selfie: 0.2, hablarSola: 0.15, sofa: -0.15 }
    }[this.personalidad || 'alegre'] || {};
    const add = (id, score, plan) => {
      const rep = this.recientes.filter(r => r === id).length;
      C.push({ id, score: score + (GUSTOS[id] || 0) - rep * 0.25 + Math.random() * 0.25, plan });
    };
    const ir = (correr = false) => { const p = ctx.puntoAleatorio(); return { t: 'irA', x: p.x, z: p.z, correr }; };

    if (ctx.enLlamada) {
      // en videollamada no camina: conversa, reacciona, se distrae
      add('charlar', 0.5 + n.social * 0.6, [{ t: 'decir', texto: elegir(FRASES.llamada(nom)) }, { t: 'anim', id: 'hablar' }]);
      add('pregunta', 0.3 + n.curiosidad * 0.5, [{ t: 'anim', id: 'pensar' }, { t: 'decir', texto: elegir(FRASES.preguntas(nom)) }]);
      add('reir', 0.25 + n.felicidad * 0.4, [{ t: 'anim', id: 'reir' }]);
      add('distraerse', 0.2 + n.aburrimiento * 0.6, [{ t: 'anim', id: 'mirar' }, { t: 'pensar', texto: elegir(FRASES.pensamientos) }]);
      add('bostezo', (1 - n.energia) * 0.9, [{ t: 'anim', id: 'bostezar' }, { t: 'decir', texto: 'Perdona, tengo un poco de sueño 🥱' }]);
      add('mona', 0.15 + n.felicidad * 0.3, [{ t: 'anim', id: elegir(['corazon', 'paz', 'guino', 'timida']) }]);
    } else {
      // --- cansancio
      // --- necesidades del cuerpo (usan la casa)
      add('beber', n.sed > 0.45 ? n.sed * 1.5 : -1, [{ t: 'rutina', id: 'beber' }]);
      add('comer', n.hambre > 0.5 ? n.hambre * 1.4 : -1, [{ t: 'rutina', id: 'comer' }]);
      add('cama', n.energia < 0.2 ? 1.8 : n.energia < 0.32 ? 0.9 : -1, [{ t: 'rutina', id: 'dormirCama' }]);
      add('sofa', (1 - n.energia) * 1.0 - 0.1, [{ t: 'rutina', id: 'sofa' }]);
      add('tele', 0.05 + n.aburrimiento * 0.7 + (1 - n.energia) * 0.2, [{ t: 'rutina', id: 'tele' }]);
      add('regar', 0.05 + n.curiosidad * 0.35 + n.aburrimiento * 0.2, [{ t: 'rutina', id: 'regar' }]);
      add('luz', 0.04 + n.curiosidad * 0.15, [{ t: 'rutina', id: 'luz' }]);
      add('gata', 0.1 + n.social * 0.25 + n.felicidad * 0.1, [{ t: 'rutina', id: 'acariciarGata' }]);
      if (ctx.tieneMusica) add('musica', 0.1 + n.felicidad * 0.45 + n.aburrimiento * 0.25, [{ t: 'rutina', id: 'musica' }]);
      add('movil', 0.15 + n.aburrimiento * 0.35 + n.social * 0.2, [{ t: 'rutina', id: 'movil' }]);
      add('mensaje', 0.05 + n.social * 0.4, [{ t: 'rutina', id: 'mensaje' }]);
      add('leer', 0.05 + n.curiosidad * 0.3 + (1 - n.energia) * 0.3, [{ t: 'rutina', id: 'leer' }]);
      add('cafe', n.energia < 0.6 ? 0.1 + (1 - n.energia) * 0.5 : -1, [{ t: 'rutina', id: 'cafe' }]);
      add('cocinar', n.hambre > 0.3 ? 0.1 + n.hambre * 0.6 : -1, [{ t: 'rutina', id: 'cocinar' }]);
      add('fregar', 0.05 + n.aburrimiento * 0.25, [{ t: 'rutina', id: 'fregar' }]);
      add('barrer', n.energia > 0.4 ? 0.04 + n.aburrimiento * 0.3 : -1, [{ t: 'rutina', id: 'barrer' }]);
      add('consola', n.energia > 0.3 ? 0.05 + n.aburrimiento * 0.55 : -1, [{ t: 'rutina', id: 'consola' }]);
      add('selfie', 0.04 + n.felicidad * 0.25, [{ t: 'rutina', id: 'selfie' }]);
      add('peinarse', 0.08, [{ t: 'anim', id: 'peinarse' }]);
      add('gestito', 0.1 + n.felicidad * 0.15, [{ t: 'anim', id: elegir(['pulgar', 'ok', 'saludoDoble', 'chocar', 'risaTapada', 'taparOjos']) }]);
      add('dormir', -1, [
        { t: 'pensar', texto: 'Estoy agotada… voy a echar una siestecita 😴' },
        { t: 'pose', id: 'sentada' }, { t: 'dormir', s: 10 + Math.random() * 10 },
        { t: 'anim', id: 'bostezar' }, { t: 'pose', id: null }, { t: 'anim', id: 'estirar' },
        { t: 'decir', texto: elegir(['¡Qué bien he dormido!', 'Uy, me he quedado frita 😅', '¿Cuánto he dormido?']) }
      ]);
      add('descansar', (1 - n.energia) * 0.6 - 0.25, [
        ir(), { t: 'pensar', texto: elegir(['Me siento un rato', 'Necesito descansar las piernas', 'Uf… un descansito']) },
        { t: 'pose', id: 'sentada' }, { t: 'esperar', s: 7 + Math.random() * 8 }, { t: 'pose', id: null }
      ]);
      add('estirarse', 0.15 + (1 - n.energia) * 0.4, [{ t: 'anim', id: elegir(['estirar', 'bostezar']) }]);
      // --- aburrimiento / curiosidad
      add('pasear', 0.25 + n.aburrimiento * 0.7 + n.curiosidad * 0.2 + (n.energia - 0.5) * 0.3, [
        { t: 'pensar', texto: elegir(FRASES.pasear) }, ir(), { t: 'anim', id: 'mirar' }
      ]);
      add('explorar', 0.1 + n.curiosidad * 0.9, [
        ir(), { t: 'pensar', texto: elegir(['¿Qué es eso?', 'Hay algo en el suelo…', 'Mmm, ¿qué brilla ahí?']) },
        { t: 'pose', id: 'agachada' }, { t: 'esperar', s: 2.5 }, { t: 'pose', id: null },
        { t: 'anim', id: elegir(['encoger', 'sorpresa', 'reir']) },
        { t: 'decir', texto: elegir(['Nada, era una piedrita', '¡Una mariquita! 🐞', 'Falsa alarma 😅', 'Qué curioso…']) }
      ]);
      add('correr', n.energia > 0.6 ? 0.1 + n.aburrimiento * 0.5 + n.energia * 0.2 : -1, [
        { t: 'decir', texto: elegir(['¡A correr!', '¡Carrerita!', '¡Vamos!']) }, ir(true), ir(true)
      ]);
      add('ejercicio', n.energia > 0.55 ? 0.08 + n.aburrimiento * 0.4 : -1, [
        { t: 'decir', texto: '¡Un poco de ejercicio! 💪' }, { t: 'anim', id: 'saltar', veces: 3 }, { t: 'anim', id: 'estirar' }
      ]);
      add('bailar', n.energia > 0.45 ? 0.05 + n.felicidad * 0.6 + n.aburrimiento * 0.2 : -1, [
        { t: 'pensar', texto: elegir(['🎵 Tengo una canción en la cabeza…', '🎶 La la la…', '¡Me apetece bailar!']) },
        { t: 'anim', id: 'bailar' }, { t: 'anim', id: 'girar' }, { t: 'anim', id: 'bailar' }
      ]);
      // --- social
      add('buscarte', n.social * 1.2 - 0.15 + (ctx.lejosDeCamara ? 0.15 : 0), [
        { t: 'venir' }, { t: 'orientar', modo: 'frente' }, { t: 'anim', id: 'saludar' },
        { t: 'decir', texto: elegir(FRASES.buscarte(nom, this.inactivoUsuario)) }
      ]);
      add('hablarSola', 0.12 + n.aburrimiento * 0.3 + n.social * 0.2, [
        { t: 'anim', id: 'hablar' }, { t: 'pensar', texto: elegir(FRASES.monologo) }
      ]);
      add('posar', 0.08 + n.felicidad * 0.35, [
        { t: 'orientar', modo: 'frente' }, { t: 'anim', id: elegir(['paz', 'corazon', 'guino', 'sonreir']) }
      ]);
      add('aburrida', n.aburrimiento > 0.6 && this.inactivoUsuario > 30 ? n.aburrimiento : -1, [
        { t: 'anim', id: elegir(['triste', 'encoger']) }, { t: 'decir', texto: elegir(FRASES.aburrida(nom)) }
      ]);
      add('pensativa', 0.12 + n.curiosidad * 0.25, [{ t: 'anim', id: 'pensar' }, { t: 'pensar', texto: elegir(FRASES.pensamientos) }]);
      add('mirar', 0.15, [{ t: 'anim', id: 'mirar' }]);
    }
    C.sort((a, b) => b.score - a.score);
    const elegido = C[0];
    this.recientes.push(elegido.id);
    if (this.recientes.length > 4) this.recientes.shift();
    this.ultima = elegido.id;
    return { id: elegido.id, pasos: elegido.plan.map(p => ({ ...p, origen: 'mente' })) };
  }
}

const FRASES = {
  pasear: ['Voy a dar una vuelta', 'Me apetece estirar las piernas', 'A ver qué hay por allí…', 'Paseíto 🚶‍♀️'],
  monologo: ['¿Habré dejado la tele encendida?', 'Tengo que aprender a hacer la voltereta', 'Me pregunto qué habrá para cenar',
    '¿Las nubes pesan? 🤔', 'Creo que este suelo es rosa…', 'Si fuera un gato dormiría todo el día', 'Debería ponerle nombre a esa partícula ✨'],
  pensamientos: ['Hmm…', '¿Y si pruebo a bailar?', 'Qué silencio hay…', 'Me gusta este sitio', '¿En qué estaba pensando?', 'Estoy de buen humor hoy'],
  preguntas: n => [`¿Qué has hecho hoy${n ? ', ' + n : ''}?`, '¿Cuál es tu comida favorita?', '¿Te gusta bailar?', '¿Qué música escuchas?',
    '¿Tienes mascota?', '¿Qué tiempo hace por ahí?'],
  llamada: n => ['¡Me encanta que me llames!', `¿Me oyes bien${n ? ', ' + n : ''}?`, 'Hoy he estado practicando un baile nuevo 💃',
    'Jajaja, me acabo de acordar de una cosa graciosa', 'Oye, ¿te cuento un secreto? …Es broma 😜', 'Qué bien se te ve hoy'],
  buscarte: (n, inactivo) => inactivo > 45
    ? [`¿Sigues ahí${n ? ', ' + n : ''}? 👀`, '¡Hola! ¿Me estás ignorando? 🥺', 'Ejem… ¡estoy aquí!', '¿Te has dormido?']
    : [`¡Hola${n ? ', ' + n : ''}! ¿Qué hacemos?`, '¿Jugamos a algo?', 'Dime algo, que me aburro 😊', '¿Me das una orden?', '¡Pídeme lo que quieras!'],
  aburrida: n => ['Qué aburrimiento…', `${n ? n + ', ' : ''}¿me haces caso?`, 'No pasa nada interesante…', 'Uf…']
};
