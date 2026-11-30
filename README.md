# Riera Propiedades — demo de inmobiliaria

Demo de [Soporte Cyclops](https://www.soportecyclops.com.ar). Negocio ficticio. Vite + three.js + GSAP (ScrollTrigger, SplitText, DrawSVG) + Lenis.

- **Barrio 3D de noche**: ciudad low-poly con ventanas que se encienden, una torre protagonista, el anillo de las diez cuadras de la tasación y pines de operaciones cerradas, todo ligado al scroll.
- **Tasá tu propiedad**: barrio + tipo + estado + metros → rango orientativo de venta y alquiler y tasación formal con el tasador asignado.
- **Reserva en cinco pasos** con elección de martillero, visitas y disponibilidad de ejemplo.
- Mapa de Google, cursor propio, degradación sin JS / sin WebGL / con movimiento reducido.

## Uso

```
npm install
npm run dev
npm run build    # dist/ con rutas relativas
```

Los valores del estimador y la disponibilidad son de ejemplo: en una web real se conectan a datos de operaciones y a la agenda.
