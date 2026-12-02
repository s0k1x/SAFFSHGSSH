# Aiko 3D

Personaje 3D animado en el navegador (three.js) al que puedes darle órdenes
escritas o por voz. Funciona en ordenador y en móvil, sin servidor: es una web
estática publicada con GitHub Pages.

## Estructura

```
index.html            Escena, materiales, sistema de animación, interfaz y chat
model.glb             Modelo 3D (comprimido con Draco)
animaciones/          Una animación por archivo
  index.js            Registro: importa todas las animaciones
  saludar.js …        Gestos, emociones, baile, movimiento
  agachada.js …       Poses que se mantienen ("pose: true")
ia/
  red.js              Red neuronal (perceptrón multicapa) hecha desde cero
  cerebro.js          Entiende órdenes en español y las convierte en pasos
  mente.js            Vida propia: necesidades, decide qué hacer sola, memoria
escena/
  casa.js             Casa sin paredes, muebles y objetos de mano
  nav.js              Navegación A* para rodear los muebles
  render.js           Shader de piel y post-procesado por calidad
  extras.js           Gata Miso, día y noche, sucesos, accesorios, muebles de tienda
juego/
  estado.js           Estrellas, amistad, misiones, logros, inventario
  minijuegos.js       Piedra-papel-tijera, Simón dice, Ritmo
  tienda.js           Catálogo de la tienda
JUEGO.md              Documento de diseño del juego
```

## Hablar con Aiko

Escribe en la barra de abajo o pulsa 🎤 para hablarle (en navegadores con
reconocimiento de voz). Con 🔈 ella te contesta en voz alta.

Ejemplos:

- «agáchate de espaldas» → se da la vuelta y se agacha
- «salta tres veces y luego saluda»
- «ven aquí corriendo», «aléjate», «camina 4 pasos a la izquierda»
- «siéntate», «levántate», «date la vuelta», «mírame»
- «ponte triste», «enfádate», «sonríe y guiña un ojo»
- «hola», «¿cómo te llamas?», «cuéntame un chiste», «di te quiero»

La red neuronal se entrena en tu navegador al cargar la página (menos de dos
segundos) con los ejemplos de `ia/cerebro.js`. No envía nada a internet.
Solo sabe hacer las acciones que existen en `animaciones/`. Si le pides otra
cosa, te dirá que todavía no sabe.

## Vida propia

Aiko no espera a que le digas nada. Tiene necesidades que cambian con el
tiempo y con lo que hace (energía, aburrimiento, ganas de hablar, felicidad y
curiosidad) y, cuando está libre, elige lo que más le apetece:

- pasear, explorar algo del suelo, correr o hacer ejercicio
- sentarse a descansar o echarse una siesta si está cansada
- bailar cuando está contenta, posar, hablar sola, pensar en voz alta (💭)
- venir a buscarte si la ignoras («¿Sigues ahí? 👀»)

Tus órdenes siempre tienen prioridad; al terminar, vuelve a lo suyo. En el
menú ☰ puedes ver su estado de ánimo y sus necesidades en tiempo real, y
desactivar la vida propia.

Recuerda tu nombre («me llamo …») y tus visitas entre sesiones (se guarda solo
en tu navegador).

## Añadir una animación

1. Copia cualquier archivo de `animaciones/` (por ejemplo `saludar.js`) con un
   nombre nuevo y cambia `id`, `e` (emoji), `label`, `cat` y `dur`.
2. En `fn(t, k, A)` mueve huesos con `A.arm`, `A.leg`, `A.rot`, `A.fingers` y
   expresiones con `A.morph('smile', …)`. `t` es el tiempo en segundos y `k` el
   peso de mezcla (0 a 1).
3. Impórtala en `animaciones/index.js` y añádela a `ANIMACIONES`.
4. Para que entienda la orden, añade frases de ejemplo con el mismo `id` en
   `INTENCIONES` dentro de `ia/cerebro.js`.

## Controles

- Toca o haz click en el suelo para que camine (si está lejos, corre). En
  ordenador también WASD / flechas (Shift para correr).
- Toca a Aiko para que reaccione.
- ☰ abre el menú con todas las animaciones (con buscador).
- 📹 abre el modo videollamada.
