// "Cerebro" de Aiko: entiende órdenes en español y las convierte en pasos.
//
// 1. Divide la frase en partes ("salta y luego saluda" → ["salta", "saluda"]).
// 2. Una red neuronal (ia/red.js) clasifica cada parte en una intención.
//    Se entrena al cargar la página con los ejemplos de INTENCIONES.
// 3. Reglas sencillas extraen detalles: cuántas veces, dirección, pasos,
//    "de espaldas", "corriendo"…
//
// Para enseñarle algo nuevo: añade ejemplos a una intención (o una intención
// nueva) y, si hace falta, su traducción a pasos en pasosDe().

import { RedNeuronal } from './red.js';

const INTENCIONES = {
  // ---------- gestos (id = animación) ----------
  saludar:  ['saluda', 'saludame', 'di hola con la mano', 'hazme adios con la mano', 'mueve la mano', 'saluda a la camara', 'despidete con la mano'],
  asentir:  ['di que si', 'asiente', 'asiente con la cabeza', 'mueve la cabeza diciendo que si', 'afirma', 'di si con la cabeza'],
  negar:    ['di que no', 'niega', 'niega con la cabeza', 'mueve la cabeza diciendo que no', 'di no con la cabeza'],
  reir:     ['rie', 'riete', 'ríete', 'echate a reir', 'haz una carcajada', 'ja ja ja', 'jajaja', 'partete de risa', 'reir'],
  pensar:   ['piensa', 'ponte a pensar', 'haz que piensas', 'pon cara de pensar', 'reflexiona', 'pensativa', 'mano en la barbilla'],
  encoger:  ['encogete de hombros', 'haz que no sabes', 'pon cara de no se', 'no lo se', 'encoge los hombros', 'yo que se'],
  estirar:  ['estirate', 'estira los brazos', 'desperezate', 'brazos arriba', 'levanta los brazos', 'sube los brazos', 'manos arriba'],
  guino:    ['guiña un ojo', 'guiñame', 'haz un guiño', 'giña el ojo', 'guiño'],
  sorpresa: ['sorprendete', 'pon cara de sorpresa', 'haz que te sorprendes', 'asombrate', 'que sorpresa', 'asustate'],
  hablar:   ['habla', 'ponte a hablar', 'cuentame algo', 'charla', 'dime algo', 'conversa'],
  bailar:   ['baila', 'bailame', 'ponte a bailar', 'menea las caderas', 'haz un baile', 'mueve el esqueleto', 'dance', 'perrea un poco'],
  mirar:    ['mira alrededor', 'mira a los lados', 'mira a izquierda y derecha', 'busca algo', 'echa un vistazo', 'mira por ahi'],
  aplaudir: ['aplaude', 'da palmas', 'haz palmas', 'aplausos', 'aplaudir', 'bravo'],
  corazon:  ['haz un corazon', 'corazon con las manos', 'haz un corazon con las manos', 'mandame amor', 'corazoncito'],
  paz:      ['haz el signo de la paz', 'signo de paz', 'haz la v', 'paz y amor', 'pose de foto', 'posa para una foto', 'haz una pose'],
  saltar:   ['salta', 'da un salto', 'pega un salto', 'brinca', 'saltar', 'da saltitos'],
  girar:    ['da una vuelta', 'gira sobre ti misma', 'da una vuelta completa', 'gira', 'vuelta entera', 'haz un giro', 'da vueltas'],
  bostezar: ['bosteza', 'haz que tienes sueño', 'pon cara de sueño', 'tienes sueño', 'bostezo', 'estas cansada'],
  timida:   ['ponte timida', 'haz que te da verguenza', 'sonrojate', 'ruborizate', 'timida', 'que verguenza'],
  enfadada: ['enfadate', 'pon cara de enfado', 'haz que estas enfadada', 'enojate', 'cabreate', 'pon cara de mala', 'estas enfadada'],
  triste:   ['ponte triste', 'pon cara triste', 'haz que estas triste', 'llora', 'entristecete', 'estas triste', 'deprimida'],
  sonreir:  ['sonrie', 'sonríe', 'haz una sonrisa', 'sonrisa', 'pon cara feliz', 'ponte contenta', 'alegrate'],
  senalar:  ['señalame', 'señala', 'apuntame con el dedo', 'señala a la camara', 'tu', 'señalar'],
  pulgar:   ['pulgar arriba', 'levanta el pulgar', 'dame un like', 'muy bien con el dedo', 'like'],
  ok:       ['haz ok', 'gesto de ok', 'haz el ok con la mano', 'todo ok'],
  cruzarBrazos: ['cruza los brazos', 'cruzate de brazos', 'brazos cruzados'],
  senalarArriba: ['señala arriba', 'señala hacia arriba', 'apunta al cielo', 'mira arriba y señala'],
  saludoDoble: ['saluda con las dos manos', 'saluda con ambas manos', 'saludo doble'],
  taparOjos: ['tapate los ojos', 'cucu', 'juega al cucu', 'no mires', 'tapa los ojos'],
  chocar:   ['choca esos cinco', 'chocala', 'choca la mano', 'dame cinco', 'high five'],
  risaTapada: ['rie tapandote la boca', 'risita', 'rie con timidez', 'tapate la boca'],
  confusa:  ['pon cara de confusion', 'que no entiendes', 'rascate la cabeza', 'confundida', 'que', 'eh'],
  puchero:  ['haz un puchero', 'pon morritos de pena', 'puchero', 'pon carita de pena'],
  sacudirManos: ['sacude las manos', 'agita las manos', 'sacudete las manos'],
  peinarse: ['peinate', 'arreglate el pelo', 'tocate el pelo', 'peinarse', 'colocate el pelo'],
  // ---------- poses ----------
  agachada: ['agachate', 'agáchate', 'ponte en cuclillas', 'baja', 'agacharse', 'flexiona las piernas', 'acuclillate', 'en cuclillas'],
  sentada:  ['sientate', 'siéntate', 'sientate en el suelo', 'toma asiento', 'sentarse', 'descansa sentada', 'sentada'],
  levantar: ['levantate', 'ponte de pie', 'de pie', 'arriba', 'incorporate', 'levantarse', 'ponte recta', 'quedate de pie'],
  // ---------- casa ----------
  r_beber:   ['bebe agua', 've a por agua', 'tienes sed', 'bebe algo', 'toma agua', 'trae agua', 've a beber', 'hidratate', 'coge una botella'],
  r_comer:   ['come algo', 've a comer', 'tienes hambre', 'come una manzana', 'merienda', 'cena', 'desayuna', 'pica algo', 'come'],
  r_cama:    ['vete a la cama', 'tumbate en la cama', 'acuestate', 'a dormir', 'vete a dormir', 'duerme', 'echate una siesta', 'tumbate', 'a la cama'],
  r_sofa:    ['sientate en el sofa', 've al sofa', 'descansa en el sofa', 'tirate en el sofa', 'sofa'],
  r_tele:    ['mira la tele', 'enciende la tele', 'pon la tele', 've la tele', 'ver la television', 'tele'],
  r_teleOff: ['apaga la tele', 'quita la tele', 'apaga la television'],
  r_regar:   ['riega la planta', 'riega las plantas', 'echa agua a las plantas', 'cuida las plantas', 'regar'],
  r_luz:     ['enciende la luz', 'apaga la luz', 'enciende la lampara', 'apaga la lampara', 'luz'],
  r_leer:    ['lee un libro', 'ponte a leer', 'lee', 'leer', 'coge un libro'],
  r_cafe:    ['tomate un cafe', 'hazte un cafe', 'cafe', 'bebe cafe', 'un cafecito'],
  r_cocinar: ['cocina algo', 'ponte a cocinar', 'cocina', 'haz la cena', 'prepara la comida'],
  r_fregar:  ['friega los platos', 'lava los platos', 'friega', 'fregar'],
  r_barrer:  ['barre', 'barre el suelo', 'limpia el suelo', 'coge la escoba', 'limpia la casa'],
  r_consola: ['juega a la consola', 'echa una partida', 'juega a videojuegos', 'videojuegos', 'consola'],
  r_movil:   ['mira el movil', 'coge el movil', 'movil', 'mira tu telefono'],
  r_mensaje: ['escribe un mensaje', 'manda un mensaje', 'envia un whatsapp', 'escribe en el movil'],
  r_selfie:  ['hazte un selfie', 'selfie', 'hazte una foto', 'sacate una foto'],
  r_acariciarGata: ['acaricia a la gata', 'acaricia a miso', 'mima a la gata', 'juega con la gata', 've con miso', 'acaricia al gato'],
  r_musica:  ['pon musica', 'pon un disco', 'pon el tocadiscos', 'musica', 'pon una cancion'],
  r_cocina:  ['ve a la cocina', 'vete a la cocina', 'a la cocina', 'cocina'],
  r_dormitorio: ['ve al dormitorio', 'vete al cuarto', 've a tu habitacion', 'al dormitorio', 'habitacion'],
  r_salon:   ['ve al salon', 'vete al salon', 'al salon', 'salon', 've a la sala'],
  // ---------- moverse ----------
  caminar:  ['camina', 'anda', 'muevete', 'da unos pasos', 'camina hacia delante', 'avanza', 've a la derecha', 've a la izquierda',
             'camina hacia atras', 'retrocede', 'da tres pasos', 'muevete a la izquierda', 'muevete a la derecha', 'pasea', 'da un paseo'],
  correr:   ['corre', 'echa a correr', 'corre a la derecha', 'corre a la izquierda', 'corre rapido', 'sal corriendo', 'carrera'],
  venir:    ['ven', 'ven aqui', 'acercate', 'ven conmigo', 'ven hacia mi', 'acercate a mi', 'aproximate', 'ven para aca'],
  alejarse: ['alejate', 'vete', 'vete lejos', 'apartate', 'echate para atras', 'vete de aqui', 'aléjate de mi'],
  parar:    ['para', 'parate', 'quieta', 'detente', 'stop', 'estate quieta', 'no te muevas', 'basta', 'quedate ahi'],
  espaldas: ['date la vuelta', 'ponte de espaldas', 'de espaldas', 'dame la espalda', 'gira de espaldas', 'vuelvete', 'enseñame la espalda'],
  frente:   ['mirame', 'mírame', 'ponte de frente', 'de frente', 'gira hacia mi', 'mira a la camara', 'mirame a mi', 'vuelve a mirarme'],
  orientar: ['gira a la izquierda', 'gira a la derecha', 'mira a la izquierda', 'mira a la derecha', 'gira hacia la izquierda', 'gira hacia la derecha', 'ponte de lado', 'de perfil'],
  // ---------- charla ----------
  hola:     ['hola', 'buenas', 'hey', 'hola aiko', 'buenos dias', 'buenas tardes', 'buenas noches', 'que pasa', 'ey'],
  quetal:   ['que tal', 'como estas', 'que tal estas', 'como te va', 'como va todo', 'todo bien', 'como te encuentras'],
  nombre:   ['como te llamas', 'cual es tu nombre', 'quien eres', 'tu nombre', 'presentate', 'que eres'],
  gracias:  ['gracias', 'muchas gracias', 'te lo agradezco', 'genial gracias', 'mil gracias'],
  adios:    ['adios', 'hasta luego', 'chao', 'nos vemos', 'me voy', 'hasta mañana', 'bye'],
  chiste:   ['cuentame un chiste', 'dime un chiste', 'hazme reir', 'un chiste', 'algo gracioso'],
  quiero:   ['te quiero', 'me gustas', 'eres guapa', 'que guapa', 'eres preciosa', 'te amo', 'eres muy mona', 'que bonita'],
  bien:     ['muy bien', 'genial', 'perfecto', 'buen trabajo', 'bien hecho', 'eres la mejor', 'que bien lo haces', 'ok'],
  ayuda:    ['ayuda', 'que sabes hacer', 'que puedes hacer', 'que comandos hay', 'como funciona', 'opciones']
};

const RESPUESTAS = {
  ok: ['¡Vale!', '¡Claro!', '¡Hecho!', '¡Allá voy!', 'Okey 😊', '¡Como tú digas!', '¡Marchando!'],
  hola: ['¡Hola! 😊', '¡Holaaa! ¿Qué tal?', '¡Hey! Me alegra verte'],
  quetal: ['¡Muy bien! ¿Y tú?', 'Genial, ahora que estás aquí 😊', 'Un poco aburrida… ¡pero ya no!'],
  nombre: ['Me llamo Aiko 😊', 'Soy Aiko, encantada', 'Aiko. ¿Y tú cómo te llamas?'],
  gracias: ['¡De nada! 😊', '¡A ti!', 'No hay de qué'],
  adios: ['¡Adiós! Vuelve pronto 👋', '¡Hasta luego!', '¡Chao! 💕'],
  chiste: ['¿Qué le dice un pez a otro? ¡Nada! 🐟', '¿Por qué el libro de mates está triste? Porque tiene muchos problemas 📘',
           '¿Cómo se despiden los químicos? Ácido un placer 🧪', '¿Qué hace una abeja en el gimnasio? ¡Zumba! 🐝'],
  quiero: ['Ay… ☺️', '¡Qué cosas dices! ☺️', 'Me vas a poner roja…'],
  bien: ['¡Gracias! 😄', '¡Yay! 🎉', 'Hago lo que puedo 😌'],
  ayuda: ['Puedo saludar, bailar, saltar, sentarme, agacharme, caminar, correr, ponerme de espaldas, poner caras… ¡Pídemelo con tus palabras!'],
  noSe: ['Mmm… eso todavía no sé hacerlo 😅', 'No te he entendido, ¿me lo dices de otra forma?', 'Eso no lo sé hacer… ¡aún! 🤔'],
  parar: ['Vale, me quedo quieta', 'Quieta 🧍', 'Paro'],
  levantar: ['¡Arriba!', 'Ya me levanto', 'De pie 🧍']
};

// palabras que no aportan significado (no cuentan para saber si conoce la orden)
const VACIAS = new Set(('haz hazme hace a al el la los las lo le les un una unos unas de del en con por favor aiko puedes podrias ' +
  'quiero que y o me te se mi tu tus mis su ya ahora otra vez venga porfa porfi pues bueno muy mas poco algo eso esto').split(' '));

const PALABRAS_NUM = { un: 1, una: 1, uno: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10 };
const elegir = arr => arr[(Math.random() * arr.length) | 0];

export function normalizar(t) {
  return t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ñ/g, 'n')
    .replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}
// raíz aproximada: quita pronombres pegados al imperativo (agachate → agacha)
function raiz(w) {
  if (w.length > 5) for (const suf of ['selo', 'mela', 'melo', 'nos', 'te', 'me', 'se', 'la', 'lo']) if (w.endsWith(suf)) return w.slice(0, -suf.length);
  return w;
}
function hash(s, n) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0) % n;
}
const N_RASGOS = 2048;
function rasgos(texto) {
  const ws = normalizar(texto).split(' ').filter(Boolean);
  const f = new Set();
  ws.forEach((w, i) => {
    const r = raiz(w);
    f.add(hash('w:' + w, N_RASGOS)); f.add(hash('r:' + r, N_RASGOS));
    const g = '#' + r + '#';
    for (let k = 0; k + 3 <= g.length; k++) f.add(hash('c:' + g.slice(k, k + 3), N_RASGOS));
    if (i > 0) f.add(hash('b:' + raiz(ws[i - 1]) + '_' + r, N_RASGOS));
  });
  return [...f];
}

export class Cerebro {
  constructor() {
    this.ids = Object.keys(INTENCIONES);
    this.red = new RedNeuronal(N_RASGOS, 48, this.ids.length);
    this.listo = false;
  }

  async entrenar(alProgreso) {
    const datos = [];
    this.ids.forEach((id, y) => {
      for (const frase of INTENCIONES[id]) {
        datos.push({ x: rasgos(frase), y });
        // variantes con "por favor", "aiko", etc. para que no le afecten
        datos.push({ x: rasgos(frase + ' por favor'), y });
        datos.push({ x: rasgos('aiko ' + frase), y });
        datos.push({ x: rasgos('puedes ' + frase), y });
      }
    });
    this.vocab = new Set();
    for (const id of this.ids) for (const f of INTENCIONES[id]) for (const w of normalizar(f).split(' ')) this.vocab.add(raiz(w));
    await this.red.entrenar(datos, { epocas: 70, lr: 0.3, alProgreso });
    this.listo = true;
  }

  // ¿hay alguna palabra con significado que conozca? (si no, mejor decir "no sé")
  conoce(texto) {
    const ws = normalizar(texto).split(' ').filter(w => w && !VACIAS.has(w) && !/^\d+$/.test(w) && !(w in PALABRAS_NUM));
    if (!ws.length) return true;
    return ws.some(w => this.vocab.has(raiz(w)) || this.vocab.has(w) || [...this.vocab].some(v => v.length > 4 && (raiz(w).startsWith(v) || v.startsWith(raiz(w)) && raiz(w).length > 4)));
  }

  clasificar(texto) {
    const p = this.red.adelante(rasgos(texto));
    let best = 0;
    for (let i = 1; i < p.length; i++) if (p[i] > p[best]) best = i;
    return { id: this.ids[best], conf: p[best] };
  }

  // Devuelve { pasos: [...], respuesta: '...' }
  entender(textoOriginal) {
    const partes = textoOriginal
      .split(/\s*(?:,|;|\.|\by luego\b|\by despu[eé]s\b|\bdespu[eé]s\b|\bluego\b|\by entonces\b|\by tambi[eé]n\b|\by\b)\s*/i)
      .map(s => s.trim()).filter(Boolean);
    const pasos = [];
    let respuesta = null, entendidas = 0, charla = false;

    for (const parte of partes) {
      const t = normalizar(parte);
      if (!t) continue;
      // "di …" / "repite …" → decir texto literal
      const mDi = parte.match(/^\s*(?:di|dí|repite|decir|grita)\s+(.+)$/i);
      if (mDi && !/^(que )?(si|sí|no|hola)\b/i.test(mDi[1])) {
        pasos.push({ t: 'decir', texto: mDi[1] }); entendidas++; continue;
      }
      // peticiones sexuales: siempre las rechaza (no se mezclan con la red neuronal)
      if (/\b(quitate|quita|sacate|desnud\w*|en bolas|sin ropa|enseñ\w* (las|el|los)|ensen\w* (las|el|los)|tocate|toca(te)? (las|el|los)|tetas?|pechos?|culo|sexo|sexy|porno|chupa\w*|lame\w*|masturb\w*|follar|pezon\w*)\b/.test(t) &&
          /(ropa|sujetador|braga|tanga|desnud|bolas|tetas?|pechos?|culo|sexo|sexy|porno|chupa|lame|masturb|follar|pezon|tocate)/.test(t)) {
        pasos.push({ t: 'anim', id: 'negar', veces: 1 });
        respuesta = elegir(['Eso no lo voy a hacer 🙅‍♀️', 'No, eso no 🙅‍♀️', 'Paso de eso. Pídeme otra cosa']);
        charla = true; entendidas++; continue;
      }
      const deEspaldas = /\bde espaldas?\b|\bdandome la espalda\b|\bdame la espalda\b/.test(t);
      const deFrente = /\bde frente\b|\bmirandome\b/.test(t);
      const veces = this.numero(t, /(\w+) (?:veces|vez)\b/) || null;
      const pasosN = this.numero(t, /(\w+) (?:pasos?|metros?)\b/);
      const dir = /izquierda/.test(t) ? 'izq' : /derecha/.test(t) ? 'der' : /atras|detras|retrocede/.test(t) ? 'atras' : /delante|adelante|avanza|recto/.test(t) ? 'delante' : null;
      const rapido = /corr|rapid|deprisa/.test(t);
      const lento = /lent|despacio|tranquil/.test(t);

      let { id, conf } = this.clasificar(t);
      // reglas que ganan a la red en casos ambiguos
      if (/date la vuelta|ponte de espaldas|dame la espalda|vuelvete/.test(t)) id = 'espaldas', conf = 1;
      else if (/una vuelta|vuelta completa|sobre ti misma/.test(t)) id = 'girar', conf = 1;
      else if (/^(mirame|de frente|ponte de frente)$/.test(t)) id = 'frente', conf = 1;
      if (id === 'espaldas' && deEspaldas && /agach|sienta|baila|salta|saluda/.test(t)) {
        // "agáchate de espaldas": la acción principal no es girarse
        const otra = this.clasificar(t.replace(/\bde espaldas?\b/, ''));
        if (otra.id !== 'espaldas') ({ id, conf } = otra);
      }
      if (conf < 0.32 || (conf < 1 && !this.conoce(t))) { pasos.push({ t: 'nose', texto: parte }); continue; }
      entendidas++;

      if (deEspaldas && id !== 'espaldas') pasos.push({ t: 'orientar', modo: 'espaldas' });
      if (deFrente && id !== 'frente') pasos.push({ t: 'orientar', modo: 'frente' });

      const r = this.pasosDe(id, { veces, pasosN, dir, rapido, lento });
      pasos.push(...r.pasos);
      if (r.charla) { charla = true; respuesta = r.respuesta; }
    }

    if (!respuesta) {
      if (entendidas === 0) respuesta = elegir(RESPUESTAS.noSe);
      else if (pasos.some(p => p.t === 'nose')) respuesta = 'Algunas cosas no las he entendido, pero hago el resto 😅';
      else if (pasos.length && pasos[pasos.length - 1].t === 'parar') respuesta = elegir(RESPUESTAS.parar);
      else if (pasos.some(p => p.t === 'pose' && p.id === null)) respuesta = elegir(RESPUESTAS.levantar);
      else if (!charla && !pasos.every(p => p.t === 'decir')) respuesta = elegir(RESPUESTAS.ok);
    }
    return { pasos: pasos.filter(p => p.t !== 'nose'), respuesta, entendidas };
  }

  numero(t, re) {
    const m = t.match(re);
    if (!m) return null;
    const v = /^\d+$/.test(m[1]) ? parseInt(m[1], 10) : PALABRAS_NUM[m[1]];
    return v ? Math.min(v, 10) : null;
  }

  pasosDe(id, { veces, pasosN, dir, rapido, lento }) {
    const charla = r => ({ pasos: [], charla: true, respuesta: elegir(RESPUESTAS[r]) });
    switch (id) {
      case 'agachada': case 'sentada': return { pasos: [{ t: 'pose', id }] };
      case 'r_beber': case 'r_comer': case 'r_cama': case 'r_sofa': case 'r_tele': case 'r_teleOff': case 'r_regar':
      case 'r_luz': case 'r_cocina': case 'r_dormitorio': case 'r_salon': case 'r_leer': case 'r_cafe': case 'r_cocinar':
      case 'r_fregar': case 'r_barrer': case 'r_consola': case 'r_movil': case 'r_mensaje': case 'r_selfie': case 'r_acariciarGata': case 'r_musica':
        return { pasos: [{ t: 'rutina', id: { r_cama: 'dormirCama' }[id] || id.slice(2) }] };
      case 'levantar': return { pasos: [{ t: 'pose', id: null }] };
      case 'caminar': case 'correr':
        return { pasos: [{ t: 'caminar', dir: dir || 'delante', dist: pasosN ? pasosN * 0.55 : (id === 'correr' ? 4 : 1.6), correr: id === 'correr' || rapido, lento: !!lento }] };
      case 'venir': return { pasos: [{ t: 'venir', correr: rapido, lento }, { t: 'orientar', modo: 'frente' }] };
      case 'alejarse': return { pasos: [{ t: 'alejarse', correr: rapido }, { t: 'orientar', modo: 'frente' }] };
      case 'parar': return { pasos: [{ t: 'parar' }] };
      case 'espaldas': return { pasos: [{ t: 'orientar', modo: 'espaldas' }] };
      case 'frente': return { pasos: [{ t: 'orientar', modo: 'frente' }] };
      case 'orientar': return { pasos: [{ t: 'orientar', modo: dir === 'izq' ? 'izq' : dir === 'der' ? 'der' : 'lado' }] };
      case 'hola': return { ...charla('hola'), pasos: [{ t: 'anim', id: 'saludar', veces: 1 }] };
      case 'quetal': return { ...charla('quetal'), pasos: [{ t: 'anim', id: 'sonreir', veces: 1 }] };
      case 'nombre': return { ...charla('nombre'), pasos: [{ t: 'anim', id: 'senalar', veces: 1 }] };
      case 'gracias': return { ...charla('gracias'), pasos: [{ t: 'anim', id: 'asentir', veces: 1 }] };
      case 'adios': return { ...charla('adios'), pasos: [{ t: 'anim', id: 'saludar', veces: 1 }] };
      case 'chiste': return { ...charla('chiste'), pasos: [{ t: 'anim', id: 'reir', veces: 1 }] };
      case 'quiero': return { ...charla('quiero'), pasos: [{ t: 'anim', id: 'timida', veces: 1 }] };
      case 'bien': return { ...charla('bien'), pasos: [{ t: 'anim', id: 'aplaudir', veces: 1 }] };
      case 'ayuda': return { ...charla('ayuda'), pasos: [{ t: 'anim', id: 'encoger', veces: 1 }] };
      default: return { pasos: [{ t: 'anim', id, veces: veces || 1 }] };
    }
  }
}
