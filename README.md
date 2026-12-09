# nomu-web

Sitio público de [nomu.wtf](https://nomu.wtf), servido con GitHub Pages desde la raíz de `main`. El idioma principal es inglés; el español vive en `/es/`.

| Inglés | Español |
|---|---|
| `/` → `index.html` | `/es/` → `es/index.html` |
| `/privacy` → `privacy.html` | `/es/privacidad` → `es/privacidad.html` |
| `/terms` → `terms.html` | `/es/terminos` → `es/terminos.html` |
| `/support` → `support.html` | `/es/soporte` → `es/soporte.html` |

- Cada página enlaza su par con `hreflang` (en, es, x-default = en) y con el selector EN/ES del menú y el footer. El sitemap también lista los pares.
- `privacidad.html`, `terminos.html` y `soporte.html` en la raíz solo redirigen a `/es/...`, para no romper las URLs viejas.
- `404.html` es uno solo, en inglés.
- `og-en.jpg` es la imagen para redes en inglés; `og.jpg`, la de español.

HTML y CSS estáticos, sin build. `CNAME` fija el dominio y `.nojekyll` evita el procesamiento con Jekyll.

## Estética "cielo" (MAT-223)

- Las dos home siguen el diseño `nomu-web-cielo`: un día explorando, de la mañana a la noche, con parallax solo en CSS. Usan `assets/home.css` y las imágenes de `assets/cielo/`; los emoji salen de `assets/emoji/`.
- Las páginas legales, de soporte y la 404 usan `assets/styles.css`, con la paleta de noche del diseño.
- Fuentes propias, sin Google Fonts: Inter Tight (`woff2`) e Instrument Serif itálica (`ttf`, licencia OFL en `assets/fonts/`).
- Las capturas de la app de "How to play" / "Así se juega" están en inglés y muestran la niebla vieja. Para cambiarlas, reemplazar `assets/cielo/6-walk-summary.webp`, `2-lights-up.webp`, `3-places.webp` y `4-city.webp` con el mismo nombre (ancho 640, proporción de iPhone).

## Lista de espera

- Los dos formularios de cada home llaman a la función `join_waitlist` de Supabase (`assets/waitlist.js`) con la clave pública (publishable). Esa clave solo puede anotar emails: la lista no se puede leer desde afuera. La migración vive en el repo de la app (`supabase/migrations/20261209000000_waitlist.sql`).
- El campo oculto `nomu_hp_field` es una trampa para bots: si viene lleno, el formulario dice que salió bien y no manda nada.
- Cerrar la lista el día del lanzamiento: sacar los formularios o cambiarlos por la insignia de la App Store.

Cuando la app esté en la App Store: cambiar los formularios y los textos "Muy pronto en iPhone" / "Coming soon to iPhone" por la insignia oficial de Apple con el enlace, agregar `downloadUrl` al JSON-LD de las dos home y descomentar la meta `apple-itunes-app` en cada página.
