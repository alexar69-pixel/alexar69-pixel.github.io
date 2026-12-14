---
name: editorial-cycle
description: >-
  Ejecuta el ciclo editorial completo de Alexander Armentia Editorial Platform para órdenes como
  "Publica el siguiente artículo", "Desarrolla AO-001", "Investiga este incidente",
  "Actualiza el artículo BR-001", "Prepara LinkedIn", "Revisa el estado editorial" o "Busca temas de actualidad".
---

# Workflow Editorial — Alexander Armentia

## Órdenes Soportadas
1. **«Publica el siguiente artículo»**: Consulta `editorial/EDITORIAL_CALENDAR.md` y `editorial/registry.json`, selecciona el siguiente episodio `PLANNED` según el orden del calendario y ejecuta las 20 fases del ciclo editorial.
2. **«Desarrolla <ID>»** (ej. `AO-001`): Localiza el episodio en `editorial/registry.json` y ejecuta investigación, redacción, revisión, gráficos, portada, SEO y paquete de LinkedIn.
3. **«Investiga este incidente»**: Realiza investigación documental con fuentes primarias (`search_web`), distingue hechos confirmados de hipótesis, evalúa su encaje en `AF` (*Anatomy of Failure*) y prepara el episodio (publicando solo si se autoriza).
4. **«Actualiza el artículo <ID>»**: Revisa fuentes, datos, metodología y herramientas; documenta el cambio en `editorial/registry.json` (`changelog`) y recompila con `pwsh scripts/build-blog.ps1`.
5. **«Prepara LinkedIn»**: Genera o actualiza `editorial/linkedin/<ID>/` con variantes A (Técnica), B (Estratégica), C (Breve), seguimiento, comentario, hashtags, imágenes (1080x1350 y 1200x627), infografía/carrusel si aplica y enlaces con UTM.
6. **«Revisa el estado editorial»**: Resume el estado de `editorial/registry.json` (publicados, planificados, bloqueos y siguiente episodio).
7. **«Busca temas de actualidad»**: Investiga noticias recientes en SRE, resiliencia, ciberseguridad e IA operativa y propone nuevos episodios verificables.

## Fases Obligatorias (Ciclo de 20 Fases)
1. Planificación (`editorial/registry.json`)
2. Investigación documental con fuentes primarias (`search_web`)
3. Validación de fuentes y fact-checking
4. Enfoque editorial y diferenciación hechos/hipótesis
5. Redacción en `blog/posts-src/<slug>.html`
6. Revisión técnica (SRE/Resilience/IA)
7. Revisión científica (si hay métricas o modelos)
8. Fact-checking independiente
9. Portada base (sin texto) + composición tipográfica (1600x900, OG 1200x630, 640x360, LinkedIn 1080x1350 y 1200x627)
10. Gráficos SVG/JS exactos (nunca IA para datos numéricos exactos)
11. Herramientas/calculadoras locales si aplica
12. Integración en `blog/data/posts.json` y página de serie
13. SEO, Schema.org JSON-LD, `sitemap.xml`, `feed.xml`, `llms.txt`, `llms-full.txt`
14. Paquete LinkedIn en `editorial/linkedin/<ID>/`
15. QA funcional, responsive y accesibilidad
16. Validación de seguridad (sin secretos ni datos confidenciales)
17. Compilación (`pwsh scripts/build-blog.ps1`)
18. Commit y push a `origin/main` (GitHub Pages)
19. Verificación en producción (URL, OG, RSS, sitemap)
20. Registro editorial en `editorial/registry.json` y entrega de informe final.
