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
3. **Filosofía Editorial (Divulgación Rigurosa y Cercana):**
   - El lector **no necesita conocimientos previos** de informática, ingeniería, IA, matemáticas ni normativa.
   - Escribir como un profesional experimentado que explica un tema interesante en una conversación: lenguaje natural, cercano, elegante, párrafos cortos y narrativa continua (800–1.400 palabras, 4–7 minutos de lectura).
   - Usar analogías cotidianas (vivienda, coche, hospital, restaurante, viaje) sin infantilizar al lector.
   - Evitar encabezados académicos (*Marco conceptual*, *Análisis metodológico*), acrónimos innecesarios y muros de listas o tablas.
   - **Estructura en 3 Niveles:**
     - **Nivel 1 (Artículo principal):** Narrativa accesible para cualquier persona.
     - **Nivel 2 (Herramientas y ejemplos):** Calculadoras sencillas, infografías y casos comprensibles.
     - **Nivel 3 (Profundización técnica opcional):** Fórmulas, normativa, metodología y bibliografía dentro de bloques `<details>` o anexos colapsables.
   - Realizar siempre una **Prueba simulada del lector no experto** (9 criterios) y medir la legibilidad en español (índice Fernández-Huerta orientativo) antes de publicar; nunca afirmar pruebas con lectores reales si no las hubo.
4. **Control Editorial y Seguridad:**
   - El registro maestro está en `editorial/registry.json`. Solo los artículos con `status: "PUBLISHED"` deben aparecer en `blog/data/posts.json`, `sitemap.xml`, `feed.xml` y `blog/rss.xml`.
   - Mantener intactas todas las URLs históricas existentes en `blog/posts/`.
   - La carpeta `editorial/` es interna (excluida en `robots.txt` y `sitemap.xml`).
   - Nunca publicar automáticamente en LinkedIn ni solicitar credenciales.
   - Toda metodología propia (RDI, ORI, HRI, ARI, SRI, PEI) debe presentarse como **propuesta experimental** con limitaciones explícitas.
5. **Compilación:**
   - Tras cualquier cambio en artículos, series o `posts.json`, ejecutar `pwsh scripts/build-blog.ps1` y verificar la salida sin errores.
