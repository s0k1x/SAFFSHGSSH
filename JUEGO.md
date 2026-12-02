# Diseño del juego

Un juego tranquilo de vida diaria: cuidas a tu compañera, juegas con ella y
mejoras su casa. Nunca hay que esperar: siempre hay una misión, un minijuego,
algo que comprar o un suceso inesperado.

## Bucle principal

```
cuidarla / jugar / hablar ──► ⭐ estrellas + 💗 amistad
            ▲                          │
            │                          ▼
   misiones del día ◄── tienda (muebles, accesorios, comida, juguetes)
            ▲                          │
            └──── niveles de amistad desbloquean más cosas
```

## Sistemas

| Sistema | Qué hace |
|---|---|
| Estrellas ⭐ | Moneda. Se ganan con misiones, minijuegos, cuidarla bien y logros. |
| Amistad 💗 | Nivel 1-10 (Desconocidos → Mejores amigas). Sube al interactuar. Cada nivel da estrellas y desbloquea objetos. |
| Misiones | 3 al día, renovables. «Que coma algo», «Gana a piedra, papel o tijera», «Pídele que riegue»… |
| Logros | Hitos permanentes con premio (primer minijuego, 10 órdenes, nivel 5…). |
| Día y noche | Un día dura 12 minutos. La luz cambia, de noche enciende la lámpara y le entra sueño. |
| Gata Miso | Mascota que pasea por la casa. Puedes darle de comer; Aiko la acaricia. |
| Sucesos | Llega un paquete, empieza a llover, entra una mariposa… con reacción de Aiko. |
| Tienda | Muebles (planta grande, lámpara de pie, peluche, alfombra, cuadro, tocadiscos), accesorios (gafas, lazo, gorro), comida y juguetes. |

## Minijuegos

1. **Piedra, papel o tijera**: ella juega con la mano de verdad (dedos animados), al mejor de cinco.
2. **Simón dice**: ella hace una secuencia de gestos y tú la repites. Cada ronda, uno más.
3. **Ritmo**: caen flechas al compás; si aciertas, baila mejor. Combos y puntuación.

## Principios

- Ninguna pantalla vacía: al abrir hay misión activa, reloj, estrellas y nivel.
- Recompensa inmediata y visible (+⭐ flotante, confeti, frase de ella).
- Todo se guarda en el navegador.
- Sin contenido sexual.
