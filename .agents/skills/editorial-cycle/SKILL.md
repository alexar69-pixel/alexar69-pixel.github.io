---
name: editorial-cycle
description: >-
  Ejecuta el ciclo editorial completo de Alexander Armentia Editorial Platform bajo la filosofía de
  divulgación rigurosa y accesible (3 niveles) para órdenes como "Publica el siguiente artículo",
  "Desarrolla AO-001", "Investiga este incidente", "Actualiza BR-001", "Prepara LinkedIn" o "Revisa el estado editorial".
---

# Workflow Editorial — Alexander Armentia

## Filosofía de Redacción (Obligatoria en las 6 Series)
- **Nivel 1 (Artículo principal):** 800–1.400 palabras (4–7 min), narrativa fluida y humana, párrafos cortos, títulos que despierten curiosidad, analogías cotidianas y cero jerga sin explicar.
- **Nivel 2 (Herramientas y ejemplos):** Calculadoras en lenguaje natural y gráficos conceptuales sencillos.
- **Nivel 3 (Profundización técnica opcional):** Fórmulas, normativa y metodología en bloques desplegables (`<details>`).
- **Prueba del Lector No Experto:** Verificar las 9 preguntas de comprensión y legibilidad en español (índice Fernández-Huerta) antes de publicar (dejando constancia de que es una revisión simulada si no participan lectores reales).

## Órdenes Soportadas
1. **«Publica el siguiente artículo»**: Consulta `editorial/EDITORIAL_CALENDAR.md` y `editorial/registry.json`, toma el siguiente episodio `PLANNED` y ejecuta el ciclo completo.
2. **«Desarrolla <ID>»** / **«Actualiza el artículo <ID>»**: Ejecuta investigación con fuentes primarias (`search_web`), redacción en 3 niveles, revisión del lector no experto, gráficos/portada, SEO, paquete de LinkedIn en lenguaje cercano y despliegue.
3. **«Investiga este incidente»**: Investigación documental con fuentes primarias distinguiendo hechos confirmados de hipótesis para `AF` (*Anatomy of Failure*).
4. **«Prepara LinkedIn»**: Genera materiales en `editorial/linkedin/<ID>/` pensados para cualquier profesional (historias, preguntas, sin tecnicismos innecesarios) con URLs UTM. Nunca publicar automáticamente.
5. **«Revisa el estado editorial»** / **«Busca temas de actualidad»**: Consulta `editorial/registry.json` o busca noticias verificables.

## Compilación y Despliegue
- Ejecutar `pwsh scripts/build-blog.ps1` para generar los HTML estáticos de `blog/posts/`, `blog/series/` y `blog/rss.xml`.
- Actualizar `sitemap.xml`, `feed.xml`, `llms.txt` y `llms-full.txt`.
- Hacer `git commit` y `git push origin main` (nunca `force push`) y verificar respuesta `200 OK` en producción.
