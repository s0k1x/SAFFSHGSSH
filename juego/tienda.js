// Catálogo de la tienda. tipo: mueble | accesorio | consumible
// nivel = nivel de amistad necesario para comprarlo.
export const CATALOGO = [
  { id: 'peluche', tipo: 'mueble', e: '🧸', n: 'Osito de peluche', d: 'Para el dormitorio', precio: 50, nivel: 0 },
  { id: 'plantaGrande', tipo: 'mueble', e: '🪴', n: 'Planta grande', d: 'Da vida a la cocina', precio: 60, nivel: 0 },
  { id: 'camaGato', tipo: 'mueble', e: '🛏️', n: 'Cama para Miso', d: 'Miso dormirá en ella', precio: 60, nivel: 0 },
  { id: 'alfombraArcoiris', tipo: 'mueble', e: '🌈', n: 'Alfombra arcoíris', d: 'Delante del salón', precio: 70, nivel: 1 },
  { id: 'lamparaPie', tipo: 'mueble', e: '💡', n: 'Lámpara de pie', d: 'Luz cálida para la noche', precio: 80, nivel: 1 },
  { id: 'cuadro', tipo: 'mueble', e: '🖼️', n: 'Cuadro', d: 'Un atardecer en caballete', precio: 90, nivel: 2 },
  { id: 'tocadiscos', tipo: 'mueble', e: '📻', n: 'Tocadiscos', d: 'Pondrá música y bailará', precio: 150, nivel: 3 },
  { id: 'lazo', tipo: 'accesorio', e: '🎀', n: 'Lazo', d: 'Un toque mono', precio: 40, nivel: 0 },
  { id: 'gafas', tipo: 'accesorio', e: '🕶️', n: 'Gafas de sol', d: 'Estilo veraniego', precio: 70, nivel: 1 },
  { id: 'gorro', tipo: 'accesorio', e: '🧶', n: 'Gorro de lana', d: 'Calentito', precio: 60, nivel: 2 },
  { id: 'auriculares', tipo: 'accesorio', e: '🎧', n: 'Auriculares', d: 'Para escuchar música', precio: 110, nivel: 3 },
  { id: 'pastel', tipo: 'consumible', e: '🍰', n: 'Pastel', d: 'Le quita el hambre y la pone contenta', precio: 30, nivel: 0, consumible: true },
  { id: 'helado', tipo: 'consumible', e: '🍦', n: 'Helado', d: 'Más felicidad al instante', precio: 20, nivel: 0, consumible: true },
  { id: 'comidaGato', tipo: 'consumible', e: '🐟', n: 'Comida para Miso', d: 'Llena su cuenco', precio: 10, nivel: 0, consumible: true },
  { id: 'cafeEspecial', tipo: 'consumible', e: '☕', n: 'Café especial', d: 'Recupera energía', precio: 25, nivel: 1, consumible: true }
];
