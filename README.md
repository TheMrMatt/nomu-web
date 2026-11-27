# nomu-web

Sitio público de [nomu.wtf](https://nomu.wtf), servido con GitHub Pages desde la raíz de `main`.

| Ruta | Archivo |
|---|---|
| `/` | `index.html` |
| `/privacidad` | `privacidad.html` |
| `/terminos` | `terminos.html` |
| `/soporte` | `soporte.html` |

HTML y CSS estáticos, sin build. `CNAME` fija el dominio y `.nojekyll` evita el procesamiento con Jekyll.

Cuando la app esté en la App Store: cambiar los botones "Próximamente en el App Store" por la insignia oficial de Apple con el enlace, agregar `downloadUrl` al JSON-LD de `index.html` y descomentar la meta `apple-itunes-app` en cada página.
