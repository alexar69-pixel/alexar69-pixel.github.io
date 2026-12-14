---
trigger: always_on
---

# Reglas Editoriales — Alexander Armentia Editorial Platform

1. **Identidad de la Publicación:**
   - Nombre conceptual: **Reliability, Resilience & Artificial Intelligence**
   - Lema: *Beyond technology. Engineering resilience.*
   - Autor: **Alexander Armentia** (perspectiva profesional independiente; nunca atribuir opiniones al empleador, nunca usar `Alexar69`, nunca inventar experiencias, clientes ni datos confidenciales).
2. **Series Editoriales Permanentes:**
   - `BR` — **Beyond Reliability** (Azul eléctrico `#38bdf8`)
   - `AF` — **Anatomy of Failure** (Rojo `#ef4444`)
   - `AO` — **Autonomous Operations** (Violeta `#a855f7`)
   - `HF` — **The Human Factor** (Ámbar `#f59e0b`)
   - `DSR` — **Digital Systemic Risk** (Turquesa `#14b8a6`)
   - `RL` — **Reliability Lab** (Verde `#22c55e`)
3. **Control Editorial y Seguridad:**
   - El registro maestro está en `editorial/registry.json`. Solo los artículos con `status: "PUBLISHED"` deben aparecer en `blog/data/posts.json`, `sitemap.xml`, `feed.xml` y `blog/rss.xml`.
   - Mantener intactas todas las URLs históricas existentes en `blog/posts/`.
   - La carpeta `editorial/` es interna (excluida en `robots.txt` y `sitemap.xml`) y contiene investigación, estrategia y paquetes de LinkedIn.
   - Nunca publicar automáticamente en LinkedIn ni solicitar credenciales; entregar siempre los materiales listos en `editorial/linkedin/<EPISODE_ID>/`.
   - Toda metodología propia (RDI, ORI, HRI, ARI, SRI, PEI) debe presentarse como **propuesta experimental** con limitaciones explícitas mientras no exista validación empírica.
4. **Claridad y Accesibilidad Editorial (Público Mixto):**
   - Escribir siempre para que un **directivo, profesional de negocio o lector curioso no especialista** comprenda el artículo sin esfuerzo, manteniendo el rigor técnico para expertos.
   - Usar **analogías cotidianas claras** para explicar conceptos complejos.
   - Traducir o explicar en español llano cualquier sigla o término en inglés (`MTTR`, `RTO`, `RPO`, `SLO`, `SPOF`, `Circuit Breaker`, `Error Budget`) la primera vez que aparezca.
   - Colocar los detalles matemáticos o fórmulas densas en bloques colapsables (`<details>`) o explicados primero de forma intuitiva.
5. **Compilación:**
   - Tras cualquier cambio en artículos, series o `posts.json`, ejecutar `pwsh scripts/build-blog.ps1` y verificar la salida sin errores.
