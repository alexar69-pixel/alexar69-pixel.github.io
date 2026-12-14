# Protocolos Editoriales, de Investigación, QA y Despliegue

## 1. Protocolo de Investigación, Claridad y Fact-Checking
- Toda afirmación fáctica, fecha, cifra o marco normativo debe respaldarse con fuentes primarias verificadas (EUR-Lex, Google SRE, NIST, ENISA, CISA, IEEE, ACM, informes oficiales).
- Distinguir explícitamente en el texto: **Hecho verificado**, **Interpretación / Opinión profesional**, **Hipótesis** y **Simulación / Ejemplo ilustrativo**.
- Prohibido inventar estadísticas, citas, incidentes, clientes o experiencias personales.
- **Regla de Accesibilidad para No Expertos:** Todo artículo debe poder leerse con fluidez por personas ajenas a la ingeniería (directivos, negocio, público general). Evitar muros de siglas sin explicar; usar analogías claras, ejemplos cotidianos y explicaciones en español llano antes de introducir tecnicismos.

## 2. Protocolo Visual y de Gráficos
- **Gráficos de datos y diagramas técnicos:** Construir siempre con **SVG, CSS o JavaScript** determinista. Nunca usar generación de imágenes por IA para gráficos con valores numéricos exactos.
- **Portadas editoriales:** Generar imagen base sin texto con paleta de la serie y componer tipografía (Serie, Episodio, Título, Subtítulo, Firma `Alexander Armentia`) mediante Python/Pillow respetando zonas seguras.
- **Formatos por artículo:** Web (`1600x900` PNG/WebP), Open Graph (`1200x630`), Miniatura (`640x360` WebP), LinkedIn Horizontal (`1200x627`), LinkedIn Vertical (`1080x1350`).

## 3. Protocolo SEO y Discoverability
- URL semántica estable, `<link rel="canonical">`, Open Graph, Twitter Cards, JSON-LD (`BlogPosting`, `BreadcrumbList`, `FAQPage` cuando proceda), `sitemap.xml`, `feed.xml`, `blog/rss.xml`, `llms.txt` y `llms-full.txt`.
- Excluir `editorial/` y `boda/` en `robots.txt` y `sitemap.xml`.

## 4. Protocolo LinkedIn
- Carpeta privada de difusión: `editorial/linkedin/<EPISODE_ID>/` con variantes A (Técnica), B (Estratégica), C (Breve), seguimiento, comentario complementario, hashtags, estrategia/calendario, `metricas.json` (sin datos inventados) y URLs con parámetros UTM (`utm_source=linkedin&utm_medium=organic_social&utm_campaign=<serie>&utm_content=<id>`).
- **Política estricta:** Nunca publicar automáticamente en LinkedIn. Entrega lista para revisión y publicación manual por Alexander Armentia.

## 5. Protocolo QA, Publicación y Rollback
- Antes de publicar: comprobar `git status`, ejecutar `pwsh scripts/build-blog.ps1`, validar enlaces internos, HTML, accesibilidad, responsive y ausencia de secretos o datos internos expuestos.
- Despliegue: `git commit` descriptivo + `git push origin main` (dispara `.github/workflows/pages.yml`). Nunca usar `force push`.
- Rollback: `git revert <commit_hash> --no-edit && git push origin main` (o restauración de `posts.json` + recompilación con `build-blog.ps1`).
