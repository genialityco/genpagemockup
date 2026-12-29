# Geniality · sitio web

Sitio de [geniality.com.co](https://geniality.com.co), construido con Astro 5. Netlify publica lo que llega a `main`.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # genera dist/
```

## La base común

Estas piezas se reutilizan en los demás sitios de la familia:

| Archivo | Qué es |
|---|---|
| `src/styles/base.css` | Colores, letra, escala de títulos, botones y movimiento |
| `src/scripts/arte-vivo.js` | El arte vivo. No depende de nada: se copia el archivo y la imagen de la escena |
| `src/data/escenas.ts` y `src/assets/arte/` | La escena, las figuras y la entrada de cada producto |
| `src/components/Distintivo.astro` | El distintivo pequeño de cada producto |
| `src/scripts/portada.js` | Lo que se mueve al bajar: avance de cada sección, frases que se encienden, el ruido que se asienta y el cielo con una luz por asistencia |
| `src/components/Rocio.astro` | Luz de aerosol, distinta en cada visita |
| `src/components/Escena.astro`, `src/data/trazos.json` y `src/scripts/escenas.js` | Las escenas dibujadas con código: figuras por piezas que se mueven, hilos y maraña vivos |
| `src/components/Borde.astro` | Borde de pintura entre dos secciones |
| `.muro` y `.grano` en `base.css` | Texturas de muro y de grano |
| `src/components/RuidoOrden.astro` | El separador «del ruido al mensaje» |

Para revisar la portada: `?hora=noche` o `?hora=dia` fija el fondo y `?semilla=5` repite siempre la misma entrada.

Todo tiene una versión quieta para quien pidió menos movimiento, y la página se lee completa sin JavaScript.

## Cómo hablamos

De usted, con cercanía: primero lo que la persona vive o siente, después lo que hacemos. Sin eslóganes ni frases de formulario. Las cifras van siempre con su fuente y su fecha.

## Las páginas

| Archivo | Qué es |
|---|---|
| `src/layouts/Producto.astro` | Página de un producto: abre con su escena, sigue con sus tramos, responde preguntas e invita a conversar |
| `src/components/pagina/` | `Tramo` (texto y escena lado a lado), `Charla` (conversación de ejemplo) y `Quienes` (para quién es) |
| `src/components/Cien.astro` y `Regreso.astro` | Cien puntos para mostrar un porcentaje, y los que volvieron a un curso |
| `src/scripts/paginas.js` | La cuenta regresiva, el punto por persona, el caso para practicar y el selector de Gen.Lab |
| `src/data/sitio.ts` | Nombres, enlaces y textos cortos de cada producto. La cabecera, el pie y las listas salen de aquí |

El formulario de Contacto prepara un correo en el equipo de quien escribe: el sitio no recibe ni guarda datos.

## Al crear una página de producto

1. Usar `<Producto id="…" viva="…" piel="…">` y poner adentro los tramos.
2. Agregar su `href` en `src/data/sitio.ts`.
3. Revisarla en celular, sin movimiento y sin JavaScript.
