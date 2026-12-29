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
| `src/components/RuidoOrden.astro` | El separador «del ruido al mensaje» |

Para revisar la portada: `?hora=noche` o `?hora=dia` fija el fondo y `?semilla=5` repite siempre la misma entrada.

## Al crear una página de producto

1. Abrir con `<ArteVivo escena="…" />` y `<Base viva>`.
2. Agregar su `href` en `src/data/sitio.ts`.
3. Cambiar su regla temporal en `public/_redirects`.
