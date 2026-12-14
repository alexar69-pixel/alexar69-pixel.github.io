# Protocolos Editoriales, de Legibilidad, QA y Despliegue

## 1. Filosofía Editorial y Modelo en 3 Niveles
1. **Nivel 1 — Artículo principal:** Lectura amena, rigurosa y comprensible para cualquier persona sin conocimientos técnicos previos. Entre 800 y 1.400 palabras (4–7 minutos), párrafos cortos, narrativa continua, analogías cotidianas y títulos atractivos.
2. **Nivel 2 — Herramientas y ejemplos:** Calculadoras con preguntas en lenguaje llano, infografías y visualizaciones conceptuales que ayuden a entender el problema.
3. **Nivel 3 — Profundización técnica (Opcional):** Fórmulas, detalles normativos, metodología completa, análisis de sensibilidad y bibliografía alojados en bloques desplegables (`<details>`).

## 2. Prueba del Lector No Experto y Legibilidad
Antes de aprobar cualquier artículo se verifica mediante una **revisión simulada** (aclarando siempre que no sustituye a pruebas con lectores reales):
1. ¿Entiende el título?
2. ¿Le interesa la introducción?
3. ¿Comprende el problema?
4. ¿Entiende los ejemplos?
5. ¿Puede explicar con sus propias palabras lo que ha aprendido?
6. ¿Existen términos que no comprendería?
7. ¿Puede terminar el artículo sin consultar información externa?
8. ¿Resulta agradable la lectura?
9. ¿Compartiría el artículo con otra persona?

Como apoyo orientativo se calcula el índice de legibilidad **Fernández-Huerta** sobre la narrativa principal de Nivel 1 (objetivo orientativo ≥ 55–60, evitando frases excesivamente largas o farragosas).

## 3. Investigación, Fact-Checking y Seguridad
- Fuentes primarias verificadas (EUR-Lex, Google SRE, NIST, ENISA, informes oficiales).
- Distinguir hechos verificados de interpretaciones, simulaciones y propuestas experimentales.
- Excluir `editorial/` y `boda/` en `robots.txt` y `sitemap.xml`. Nunca publicar automáticamente en LinkedIn.

## 4. Compilación, Despliegue y Rollback
- Ejecutar `pwsh scripts/build-blog.ps1` tras cualquier cambio.
- Verificar enlaces, metadatos, ausencia de secretos y respuesta `200 OK` en producción tras `git push origin main`.
- Rollback mediante `git revert <commit> --no-edit && git push origin main`.
