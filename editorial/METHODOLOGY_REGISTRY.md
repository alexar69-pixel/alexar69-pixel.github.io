# Registro de Metodologías Experimentales

Todas las metodologías propuestas en esta plataforma se publican como **marcos experimentales de priorización operativa** mientras no exista calibración empírica longitudinal publicada. Ninguna debe presentarse como estándar reconocido, predicción determinista de incidentes ni probabilidad estadística de fallo.

## 1. RDI — Resilience Debt Index (`v1.0-exp`)
- **Estado:** EXPERIMENTAL / DOCUMENTADO (Publicado en BR-001).
- **Propósito:** Cuantificar y priorizar la acumulación de deuda de resiliencia operativa en una organización o servicio crítico en una escala normalizada de `0` (deuda mínima observable) a `100` (deuda crítica acumulada).
- **Antecedentes verificados:** Evoluciona sobre la metáfora de *Technical Debt* (Ward Cunningham, 1992), los *Error Budgets* de Google SRE, las exigencias de pruebas y gestión de riesgo TIC de **DORA (Reglamento UE 2022/2554)** y las técnicas de ciberresiliencia de **NIST SP 800-160 Vol. 2 Rev. 1**. Existen referencias previas en la industria a términos como *Architecture Debt Index (ADI)*, *Technical Debt Ratio (TDR)* y al concepto general de *Resilience Debt*; por ello RDI se presenta explícitamente como una propuesta de síntesis operativa abierta y versionada, sin reclamar exclusividad terminológica.
- **Dimensiones y Ponderación (`v1.0-exp`):**
  1. **Deuda de Recuperación (`w = 0.22`):** RTO/RPO no validados, backups sin pruebas de restauración recientes, ausencia de playbooks de rollback.
  2. **Deuda de Observabilidad (`w = 0.16`):** Falta de SLOs, trazabilidad distribuida incompleta, alertas reactivas sin detección de síntomas de negocio.
  3. **Deuda de Pruebas y Caos (`w = 0.18`):** Ausencia de GameDays, pruebas de failover bajo carga real o Chaos Engineering continuo.
  4. **Deuda de Dependencias y Terceros (`w = 0.16`):** Puntos únicos de fallo (SPOF) externos, ausencia de *circuit breakers*, *bulkheads* o estrategias de salida.
  5. **Deuda de Conocimiento y Factor Humano (`w = 0.14`):** Dependencia de héroes (*Bus Factor* bajo), runbooks obsoletos o ausentes.
  6. **Deuda de Gobernanza y Acciones Correctivas (`w = 0.14`):** Acciones de post-mortem abiertas sin cierre, riesgos aceptados caducados, falta de control de Error Budget.
- **Fórmula:**
  $$\text{RDI} = \sum_{i=1}^{6} w_i \cdot d_i \quad \text{donde } \sum w_i = 1, \; d_i \in [0, 100]$$
- **Tratamiento de datos desconocidos:** Si una dimensión se marca como desconocida (`unknown`), se aplica un principio conservador transparente: se asigna un valor de penalización por incertidumbre (`75/100` por defecto, ajustable/documentado) y se reporta un **Índice de Incertidumbre (%)** proporcional al peso de las dimensiones no medidas.
- **Limitaciones:** Escala ordinal/compuesta para priorización de backlog; sensible a la subjetividad de la autoevaluación; no predice cuándo ocurrirá el próximo incidente.

## 2. Metodologías Futuras en Investigación (Estado: `RESEARCHING` / `PLANNED`)
- **ORI — Operational Resilience Index:** Evaluación de madurez operativa continua.
- **HRI — Human Reliance Index:** Medición de concentración de conocimiento y dependencia de personas clave (*Bus Factor* operativo).
- **ARI — Agent Reliability Index:** Evaluación de fiabilidad, tasa de alucinación y seguridad de ejecución de agentes autónomos en operaciones.
- **SRI — Systemic Risk Index:** Evaluación de exposición a riesgos sistémicos y concentración de proveedores cloud/TIC.
- **PEI — Postmortem Effectiveness Index:** Medición de eficacia real de los post-mortem (tasa de cierre de acciones preventivas y no recurrencia).
