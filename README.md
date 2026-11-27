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
- `assets/og-en.png` es la imagen para redes en inglés; `assets/og.png`, la de español.

HTML y CSS estáticos, sin build. `CNAME` fija el dominio y `.nojekyll` evita el procesamiento con Jekyll.

Cuando la app esté en la App Store: cambiar los botones "Coming soon to the App Store" / "Próximamente en el App Store" por la insignia oficial de Apple con el enlace, agregar `downloadUrl` al JSON-LD de las dos home y descomentar la meta `apple-itunes-app` en cada página.
