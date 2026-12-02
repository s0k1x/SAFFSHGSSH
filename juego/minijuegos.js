// Minijuegos: piedra-papel-tijera, Simón dice y Ritmo.
// Cada uno abre una capa propia y usa la API que le pasa index.html para
// que la chica participe (mano de PPT, gestos, baile, frases).

const $ = id => document.getElementById(id);
const espera = ms => new Promise(r => setTimeout(r, ms));

export function crearMinijuegos(api) {
  const capa = $('mini'), cuerpo = $('miniBody'), titulo = $('miniTitle'), marcador = $('miniScore');
  let activo = null;
  $('miniClose').onclick = () => cerrar();

  function abrir(nombre, tit) {
    activo = nombre; capa.hidden = false; titulo.textContent = tit; marcador.textContent = '';
    cuerpo.innerHTML = ''; api.empezar();
  }
  function cerrar(premio = 0) {
    if (!activo) return;
    const fue = activo; activo = null; capa.hidden = true; api.manoPPT(null); api.bailando(false); api.terminar();
    api.juego.evento('minijuego', 10);
    if (premio > 0) api.juego.darEstrellas(premio, fue);
  }

  /* ---------- Piedra, papel o tijera ---------- */
  async function ppt() {
    abrir('ppt', 'Piedra, papel o tijera');
    const ops = [['piedra', '✊', 'Piedra'], ['papel', '✋', 'Papel'], ['tijera', '✌️', 'Tijera']];
    let yo = 0, ella = 0, ronda = 0, ocupado = false;
    cuerpo.innerHTML = `<p class="miniMsg" id="pptMsg">Al mejor de cinco. ¡Elige!</p><div class="miniBtns" id="pptBtns"></div>`;
    const pinta = () => { marcador.textContent = `Tú ${yo} · ${api.nombre()} ${ella}`; };
    pinta();
    for (const [v, e, n] of ops) {
      const b = document.createElement('button'); b.className = 'big'; b.innerHTML = `<span>${e}</span>${n}`;
      b.onclick = async () => {
        if (ocupado || activo !== 'ppt') return; ocupado = true;
        $('pptMsg').textContent = '¡Piedra… papel… tijera!';
        api.manoPPT('contar'); await espera(1500);
        if (activo !== 'ppt') return;
        const suya = ops[(Math.random() * 3) | 0][0];
        api.manoPPT(suya);
        const gana = { piedra: 'tijera', papel: 'piedra', tijera: 'papel' };
        let txt;
        if (suya === v) { txt = `Empate: las dos ${n.toLowerCase()}`; api.decir('¡Empate! Otra vez'); }
        else if (gana[v] === suya) { yo++; txt = `¡Ganas! ${n} gana a ${suya}`; api.decir(['¡Noo! 😫', '¡Has tenido suerte!', 'Vale, esta es tuya']['012'[(Math.random() * 3) | 0]]); }
        else { ella++; txt = `Gana ${api.nombre()}: ${suya} gana a ${n.toLowerCase()}`; api.decir(['¡Te gané! 😝', '¡Toma ya!', 'Jejeje']['012'[(Math.random() * 3) | 0]]); }
        ronda++; $('pptMsg').textContent = txt; pinta();
        await espera(1700); api.manoPPT(null);
        if (yo === 3 || ella === 3) {
          const ganaste = yo === 3;
          $('pptMsg').textContent = ganaste ? '¡Has ganado la partida! +25 ⭐' : `${api.nombre()} gana la partida. +5 ⭐ por jugar`;
          api.play(ganaste ? 'aplaudir' : 'saludoDoble');
          if (ganaste) api.juego.evento('ppt:gana', 15);
          await espera(2200); cerrar(ganaste ? 25 : 5); return;
        }
        $('pptMsg').textContent += ' · ¡Elige!'; ocupado = false;
      };
      $('pptBtns').appendChild(b);
    }
  }

  /* ---------- Simón dice ---------- */
  async function simon() {
    abrir('simon', 'Simón dice');
    const G = [['saludar', '👋', 'Saludar'], ['aplaudir', '👏', 'Aplaudir'], ['pulgar', '👍', 'Pulgar'],
      ['corazon', '🫶', 'Corazón'], ['paz', '✌️', 'Paz'], ['taparOjos', '🙈', 'Ojos']];
    const seq = []; let pos = 0, esperando = false, ronda = 0;
    cuerpo.innerHTML = `<p class="miniMsg" id="smMsg">Mira lo que hago y repítelo en el mismo orden</p><div class="miniBtns six" id="smBtns"></div>`;
    const btns = G.map(([id, e, n]) => {
      const b = document.createElement('button'); b.className = 'big'; b.innerHTML = `<span>${e}</span>${n}`; b.disabled = true;
      b.onclick = () => pulsa(id, b); $('smBtns').appendChild(b); return b;
    });
    async function turno() {
      ronda++; marcador.textContent = `Ronda ${ronda}`;
      seq.push(G[(Math.random() * G.length) | 0][0]);
      btns.forEach(b => b.disabled = true); $('smMsg').textContent = 'Mira bien…';
      await espera(700);
      for (const id of seq) {
        if (activo !== 'simon') return;
        api.play(id); const i = G.findIndex(g => g[0] === id); btns[i].classList.add('flash');
        await espera(1300); btns[i].classList.remove('flash'); await espera(200);
      }
      $('smMsg').textContent = '¡Tu turno!'; pos = 0; esperando = true; btns.forEach(b => b.disabled = false);
    }
    async function pulsa(id, b) {
      if (!esperando) return;
      b.classList.add('flash'); setTimeout(() => b.classList.remove('flash'), 220);
      if (id !== seq[pos]) {
        esperando = false; api.play('negar'); api.decir('¡Uy! Ese no era 😅');
        const premio = Math.max(3, (ronda - 1) * 8);
        $('smMsg').textContent = `Fin. Has llegado a la ronda ${ronda}. +${premio} ⭐`;
        await espera(2200); cerrar(premio); return;
      }
      pos++;
      if (pos === seq.length) {
        esperando = false; api.play('pulgar');
        if (ronda === 4) api.juego.evento('simon:ronda4', 10);
        $('smMsg').textContent = '¡Bien! Siguiente ronda…'; await espera(1200); turno();
      }
    }
    turno();
  }

  /* ---------- Ritmo ---------- */
  function ritmo() {
    abrir('ritmo', 'Ritmo');
    cuerpo.innerHTML = `<canvas id="rtCanvas"></canvas><div class="miniBtns four" id="rtBtns"></div><p class="miniMsg" id="rtMsg">Pulsa cuando la flecha llegue a la línea (o usa las flechas del teclado)</p>`;
    const cv = $('rtCanvas'), cx = cv.getContext('2d');
    const DPR = Math.min(2, devicePixelRatio);
    const W = cv.clientWidth, H = cv.clientHeight; cv.width = W * DPR; cv.height = H * DPR; cx.scale(DPR, DPR);
    const flechas = ['←', '↓', '↑', '→'], colores = ['#ff8fa3', '#7cc4ff', '#8fd18f', '#f2b84b'];
    const bpm = 104, beat = 60 / bpm, dur = 32, vel = H * 0.55;      // px por segundo
    const notas = []; for (let t = 2; t < dur; t += beat * (Math.random() < 0.25 ? 0.5 : 1)) notas.push({ t, l: (Math.random() * 4) | 0, ok: false, fallo: false });
    let t0 = performance.now(), aciertos = 0, combo = 0, maxCombo = 0, fallos = 0, fin = false;
    const lineaY = H - 36;
    api.bailando(true);
    const golpe = l => {
      const t = (performance.now() - t0) / 1000;
      const n = notas.find(n => !n.ok && !n.fallo && n.l === l && Math.abs(n.t - t) < 0.17);
      if (n) { n.ok = true; aciertos++; combo++; maxCombo = Math.max(maxCombo, combo); if (combo % 8 === 0) api.play('girar'); }
      else { combo = 0; }
      marcador.textContent = `${aciertos} aciertos · combo ${combo}`;
    };
    flechas.forEach((f, i) => { const b = document.createElement('button'); b.className = 'big'; b.innerHTML = `<span>${f}</span>`; b.style.color = colores[i]; b.onpointerdown = e => { e.preventDefault(); golpe(i); }; $('rtBtns').appendChild(b); });
    const teclas = e => { const i = ['ArrowLeft', 'ArrowDown', 'ArrowUp', 'ArrowRight'].indexOf(e.key); if (i >= 0 && activo === 'ritmo') { e.preventDefault(); golpe(i); } };
    addEventListener('keydown', teclas);
    function frame() {
      if (activo !== 'ritmo') { removeEventListener('keydown', teclas); return; }
      const t = (performance.now() - t0) / 1000;
      cx.clearRect(0, 0, W, H);
      const lw = W / 4;
      for (let i = 0; i < 4; i++) { cx.fillStyle = 'rgba(255,255,255,0.04)'; cx.fillRect(i * lw + 4, 0, lw - 8, H); }
      cx.fillStyle = 'rgba(255,255,255,0.5)'; cx.fillRect(0, lineaY, W, 2);
      cx.font = `600 ${Math.min(34, lw * 0.5)}px Fredoka, system-ui`; cx.textAlign = 'center'; cx.textBaseline = 'middle';
      for (const n of notas) {
        if (n.ok) continue;
        const y = lineaY - (n.t - t) * vel;
        if (!n.fallo && t - n.t > 0.2) { n.fallo = true; combo = 0; fallos++; if (fallos % 4 === 0) api.play('confusa'); }
        if (y < -40 || y > H + 40) continue;
        cx.globalAlpha = n.fallo ? 0.25 : 1; cx.fillStyle = colores[n.l]; cx.fillText(flechas[n.l], n.l * lw + lw / 2, y); cx.globalAlpha = 1;
      }
      if (t > dur + 1 && !fin) {
        fin = true; api.bailando(false);
        const premio = Math.round(aciertos * 1.2 + maxCombo);
        $('rtMsg').textContent = `¡Fin! ${aciertos} aciertos, combo máximo ${maxCombo}. +${premio} ⭐`;
        if (aciertos >= 15) api.juego.evento('ritmo:15', 10);
        api.play(aciertos >= 15 ? 'aplaudir' : 'encoger');
        setTimeout(() => cerrar(premio), 2400); return;
      }
      requestAnimationFrame(frame);
    }
    frame();
  }

  return { ppt, simon, ritmo, get activo() { return activo; }, cerrar };
}
