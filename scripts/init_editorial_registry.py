import json
from pathlib import Path

repo = Path(__file__).resolve().parent.parent
series_data = json.loads((repo / "blog" / "data" / "series.json").read_text(encoding="utf-8"))
posts_data = json.loads((repo / "blog" / "data" / "posts.json").read_text(encoding="utf-8"))

planned_episodes = [
    # SERIE 01 — BEYOND RELIABILITY (BR)
    ("BR-001", "BR", 1, "La deuda de resiliencia: el riesgo que nadie contabiliza",
     "Todas las organizaciones conocen la deuda técnica, pero ¿cuántas conocen su deuda de resiliencia?",
     "la-deuda-de-resiliencia-el-riesgo-que-nadie-contabiliza", "PUBLISHED", "HIGH", "2026-12-14", 12),
    ("BR-002", "BR", 2, "La alta disponibilidad es una ilusión", "", "la-alta-disponibilidad-es-una-ilusion", "PLANNED", "HIGH", "2027-01-25", 9),
    ("BR-003", "BR", 3, "Cuando todos los semáforos están en verde, pero el negocio está caído", "", "cuando-todos-los-semaforos-estan-en-verde", "PLANNED", "MEDIUM", "2027-02-22", 8),
    ("BR-004", "BR", 4, "El fracaso de los post mortem", "", "el-fracaso-de-los-post-mortem", "PLANNED", "MEDIUM", None, 8),
    ("BR-005", "BR", 5, "La tiranía de los KPI", "", "la-tirania-de-los-kpi", "PLANNED", "MEDIUM", None, 8),
    ("BR-006", "BR", 6, "¿Quién vigila a los sistemas de monitorización?", "", "quien-vigila-a-los-sistemas-de-monitorizacion", "PLANNED", "MEDIUM", None, 8),
    ("BR-007", "BR", 7, "Diseñando organizaciones capaces de fallar", "", "disenando-organizaciones-capaces-de-fallar", "PLANNED", "MEDIUM", None, 9),
    ("BR-008", "BR", 8, "Cómo medir la verdadera resiliencia de una organización", "", "como-medir-la-verdadera-resiliencia-de-una-organizacion", "PLANNED", "MEDIUM", None, 10),

    # SERIE 02 — ANATOMY OF FAILURE (AF)
    ("AF-001", "AF", 1, "Anatomía del incidente de CrowdStrike", "", "anatomia-del-incidente-de-crowdstrike", "PLANNED", "HIGH", "2027-01-18", 11),
    ("AF-002", "AF", 2, "Cuando falla la nube: las dependencias invisibles", "", "cuando-falla-la-nube-las-dependencias-invisibles", "PLANNED", "MEDIUM", None, 9),
    ("AF-003", "AF", 3, "Anatomía de un apagón eléctrico", "", "anatomia-de-un-apagon-electrico", "PLANNED", "MEDIUM", None, 10),
    ("AF-004", "AF", 4, "Cuando una actualización paraliza una organización", "", "cuando-una-actualizacion-paraliza-una-organizacion", "PLANNED", "MEDIUM", None, 8),
    ("AF-005", "AF", 5, "El efecto dominó de los fallos tecnológicos", "", "el-efecto-domino-de-los-fallos-tecnologicos", "PLANNED", "MEDIUM", None, 9),
    ("AF-006", "AF", 6, "Anatomía de una crisis bancaria digital", "", "anatomia-de-una-crisis-bancaria-digital", "PLANNED", "MEDIUM", None, 10),
    ("AF-007", "AF", 7, "Cuando falla el plan de recuperación", "", "cuando-falla-el-plan-de-recuperacion", "PLANNED", "MEDIUM", None, 9),
    ("AF-008", "AF", 8, "Incidentes que cambiaron la historia de la tecnología", "", "incidentes-que-cambiaron-la-historia-de-la-tecnologia", "PLANNED", "LOW", None, 12),

    # SERIE 03 — AUTONOMOUS OPERATIONS (AO)
    ("AO-001", "AO", 1, "Cuando la IA necesita su propio Incident Manager", "", "cuando-la-ia-necesita-su-propio-incident-manager", "PLANNED", "HIGH", "2027-01-04", 9),
    ("AO-002", "AO", 2, "El Incident Manager del futuro", "", "el-incident-manager-del-futuro", "PLANNED", "HIGH", "2027-02-08", 9),
    ("AO-003", "AO", 3, "Construyendo un departamento de operaciones con agentes de IA", "", "construyendo-un-departamento-de-operaciones-con-agentes-de-ia", "PLANNED", "MEDIUM", None, 10),
    ("AO-004", "AO", 4, "Del AIOps al Autonomous Operations", "", "del-aiops-al-autonomous-operations", "PLANNED", "MEDIUM", None, 9),
    ("AO-005", "AO", 5, "¿Puede una IA gestionar una crisis mejor que un humano?", "", "puede-una-ia-gestionar-una-crisis-mejor-que-un-humano", "PLANNED", "MEDIUM", None, 9),
    ("AO-006", "AO", 6, "El peligro de automatizar procesos que no entendemos", "", "el-peligro-de-automatizar-procesos-que-no-entendemos", "PLANNED", "MEDIUM", None, 8),
    ("AO-007", "AO", 7, "Inteligencia artificial y continuidad de negocio", "", "inteligencia-artificial-y-continuidad-de-negocio", "PLANNED", "MEDIUM", None, 9),
    ("AO-008", "AO", 8, "Diseñando un centro de operaciones autónomo", "", "disenando-un-centro-de-operaciones-autonomo", "PLANNED", "MEDIUM", None, 10),
    ("AO-009", "AO", 9, "Cómo supervisar a los agentes de inteligencia artificial", "", "como-supervisar-a-los-agentes-de-inteligencia-artificial", "PLANNED", "MEDIUM", None, 9),
    ("AO-010", "AO", 10, "El protocolo de emergencia de una IA autónoma", "", "el-protocolo-de-emergencia-de-una-ia-autonoma", "PLANNED", "MEDIUM", None, 10),

    # SERIE 04 — THE HUMAN FACTOR (HF)
    ("HF-001", "HF", 1, "El síndrome del héroe en los departamentos de tecnología", "", "el-sindrome-del-heroe-en-los-departamentos-de-tecnologia", "PLANNED", "HIGH", "2026-12-21", 8),
    ("HF-002", "HF", 2, "El Incident Manager no está para solucionar incidencias", "", "el-incident-manager-no-esta-para-solucionar-incidencias", "PLANNED", "HIGH", "2027-02-01", 8),
    ("HF-003", "HF", 3, "El peor enemigo de la resiliencia es el éxito", "", "el-peor-enemigo-de-la-resiliencia-es-el-exito", "PLANNED", "MEDIUM", None, 8),
    ("HF-004", "HF", 4, "¿Quién toma las decisiones cuando todo falla?", "", "quien-toma-las-decisiones-cuando-todo-falla", "PLANNED", "MEDIUM", None, 8),
    ("HF-005", "HF", 5, "La psicología de una crisis tecnológica", "", "la-psicologia-de-una-crisis-tecnologica", "PLANNED", "MEDIUM", None, 9),
    ("HF-006", "HF", 6, "El silencio como riesgo operativo", "", "el-silencio-como-riesgo-operativo", "PLANNED", "MEDIUM", None, 7),
    ("HF-007", "HF", 7, "El peligro de sustituir conocimiento por inteligencia artificial", "", "el-peligro-de-sustituir-conocimiento-por-inteligencia-artificial", "PLANNED", "MEDIUM", None, 9),
    ("HF-008", "HF", 8, "Liderar cuando nadie tiene las respuestas", "", "liderar-cuando-nadie-tiene-las-respuestas", "PLANNED", "MEDIUM", None, 8),

    # SERIE 05 — DIGITAL SYSTEMIC RISK (DSR)
    ("DSR-001", "DSR", 1, "Anatomía de un apagón digital mundial", "", "anatomia-de-un-apagon-digital-mundial", "PLANNED", "HIGH", "2026-12-28", 11),
    ("DSR-002", "DSR", 2, "Too Big to Fail: los gigantes tecnológicos", "", "too-big-to-fail-los-gigantes-tecnologicos", "PLANNED", "HIGH", "2027-02-15", 10),
    ("DSR-003", "DSR", 3, "El mapa de las dependencias digitales del mundo", "", "el-mapa-de-las-dependencias-digitales-del-mundo", "PLANNED", "MEDIUM", None, 10),
    ("DSR-004", "DSR", 4, "¿Es internet realmente resiliente?", "", "es-internet-realmente-resiliente", "PLANNED", "MEDIUM", None, 9),
    ("DSR-005", "DSR", 5, "El verdadero precio de una hora de caída tecnológica", "", "el-verdadero-precio-de-una-hora-de-caida-tecnologica", "PLANNED", "MEDIUM", None, 9),
    ("DSR-006", "DSR", 6, "La resiliencia tecnológica de España", "", "la-resiliencia-tecnologica-de-espana", "PLANNED", "MEDIUM", None, 10),
    ("DSR-007", "DSR", 7, "El riesgo sistémico de la inteligencia artificial", "", "el-riesgo-sistemico-de-la-inteligencia-artificial", "PLANNED", "MEDIUM", None, 10),
    ("DSR-008", "DSR", 8, "La próxima gran crisis tecnológica mundial", "", "la-proxima-gran-crisis-tecnologica-mundial", "PLANNED", "MEDIUM", None, 10),
    ("DSR-009", "DSR", 9, "Soberanía digital: ¿estamos perdiendo el control?", "", "soberania-digital-estamos-perdiendo-el-control", "PLANNED", "MEDIUM", None, 9),
    ("DSR-010", "DSR", 10, "La concentración tecnológica como amenaza global", "", "la-concentracion-tecnologica-como-amenaza-global", "PLANNED", "MEDIUM", None, 10),

    # SERIE 06 — RELIABILITY LAB (RL)
    ("RL-001", "RL", 1, "Creando mi propia infraestructura de inteligencia artificial local", "", "creando-mi-propia-infraestructura-de-inteligencia-artificial-local", "PLANNED", "HIGH", "2027-01-11", 10),
    ("RL-002", "RL", 2, "Diseñando un ecosistema de agentes autónomos", "", "disenando-un-ecosistema-de-agentes-autonomos", "PLANNED", "HIGH", "2027-03-01", 10),
    ("RL-003", "RL", 3, "Automatizando operaciones con Google Workspace", "", "automatizando-operaciones-con-google-workspace", "PLANNED", "MEDIUM", None, 8),
    ("RL-004", "RL", 4, "Cómo construir un sistema de inteligencia operativa", "", "como-construir-un-sistema-de-inteligencia-operativa", "PLANNED", "MEDIUM", None, 9),
    ("RL-005", "RL", 5, "Diseñando un centro de control tecnológico personal", "", "disenando-un-centro-de-control-tecnologico-personal", "PLANNED", "MEDIUM", None, 9),
    ("RL-006", "RL", 6, "Automatización inteligente de informes de incidentes", "", "automatizacion-inteligente-de-informes-de-incidentes", "PLANNED", "MEDIUM", None, 8),
    ("RL-007", "RL", 7, "Creando una plataforma de gestión de vulnerabilidades", "", "creando-una-plataforma-de-gestion-de-vulnerabilidades", "PLANNED", "MEDIUM", None, 9),
    ("RL-008", "RL", 8, "Construyendo un laboratorio de Chaos Engineering", "", "construyendo-un-laboratorio-de-chaos-engineering", "PLANNED", "MEDIUM", None, 10),
    ("RL-009", "RL", 9, "Cómo evaluar la fiabilidad de un agente de IA", "", "como-evaluar-la-fiabilidad-de-un-agente-de-ia", "PLANNED", "MEDIUM", None, 9),
    ("RL-010", "RL", 10, "Construyendo un asistente de operaciones autónomo", "", "construyendo-un-asistente-de-operaciones-autonomo", "PLANNED", "MEDIUM", None, 10),
]

episodes = []
for eid, sid, num, title, subtitle, slug, status, prio, pub_date, rtime in planned_episodes:
    is_br1 = eid == "BR-001"
    episodes.append({
        "id": eid,
        "series": sid,
        "episode": num,
        "title": title,
        "subtitle": subtitle,
        "slug": slug,
        "description": "Investigación sobre el concepto de deuda de resiliencia, su acumulación invisible, diferencias frente a la deuda técnica y propuesta experimental del Resilience Debt Index (RDI v1.0-exp) con calculadora interactiva." if is_br1 else "",
        "author": "Alexander Armentia",
        "status": status,
        "priority": prio,
        "createdAt": "2026-12-14",
        "plannedDate": pub_date,
        "publishedDate": "2026-12-14" if is_br1 else None,
        "updatedAt": "2026-12-14",
        "tags": ["deuda de resiliencia", "rdi", "sre", "dora", "resiliencia operativa", "error budget", "incident management"] if is_br1 else [],
        "keywords": ["resilience debt", "deuda de resiliencia", "RDI", "Resilience Debt Index", "DORA", "SRE", "error budget"] if is_br1 else [],
        "readingTimeMinutes": rtime,
        "coverImage": "/blog/assets/br-001-deuda-de-resiliencia.png" if is_br1 else "",
        "ogImage": "/blog/assets/br-001-deuda-de-resiliencia-og.png" if is_br1 else "",
        "altText": "Ilustración editorial conceptual generada mediante IA: infraestructura tecnológica sólida en la superficie con grietas de deuda de resiliencia estructural en el subsuelo" if is_br1 else "",
        "references": [
            "https://eur-lex.europa.eu/eli/reg/2022/2554/oj",
            "https://sre.google/sre-book/embracing-risk/",
            "https://sre.google/workbook/implementing-slos/",
            "https://csrc.nist.gov/pubs/sp/800/160/v2/r1/final",
            "https://c2.com/doc/oopsla92.html"
        ] if is_br1 else [],
        "relatedArticles": ["resilience-scorecard-plantilla-blameless-post-mortem", "adamuz-urda-kpis-seguridad-ave", "el-poder-del-incident-manager-war-room-liderazgo"] if is_br1 else [],
        "reviews": {
            "technical": "APPROVED" if is_br1 else "PENDING",
            "scientific": "APPROVED" if is_br1 else "PENDING",
            "factCheck": "APPROVED" if is_br1 else "PENDING",
            "editorial": "APPROVED" if is_br1 else "PENDING",
            "visual": "APPROVED" if is_br1 else "PENDING",
            "seo": "APPROVED" if is_br1 else "PENDING",
            "qa": "APPROVED" if is_br1 else "PENDING"
        },
        "publicationStatus": "PUBLISHED" if is_br1 else "NOT_PUBLISHED",
        "linkedinStatus": "READY_FOR_MANUAL_POST" if is_br1 else "PENDING",
        "url": f"https://alexanderarmentia.com/blog/posts/{slug}.html",
        "version": "1.0.0",
        "changelog": [
            {"date": "2026-12-14", "version": "1.0.0", "note": "Publicación inicial de BR-001 y metodología experimental RDI v1.0-exp." if is_br1 else "Episodio registrado en backlog editorial."}
        ]
    })

# Map existing 20 historical articles into editorial archive mapping
legacy_series_map = {
    "el-poder-del-incident-manager-war-room-liderazgo": "HF",
    "nginx-riesgo-apagar-http2": "AF",
    "java4shell-vulnerabilidad-critica-memoria-ia": "AF",
    "caida-microsoft-365-failover-cascada": "AF",
    "gamedays-chaos-engineering-simulacion-caidas-banca": "RL",
    "adamuz-urda-kpis-seguridad-ave": "BR",
    "mttr-bancario-disponibilidad-gestion-incidencias-p1": "BR",
    "anatomia-de-una-war-room-14-horas-incident-management": "HF",
    "la-trampa-de-la-monocultura-del-caso-crowdstrike-a-la-fragilidad-cloud": "DSR",
    "agentes-ia-en-produccion-remediacion-autonoma-sre": "AO",
    "resilience-scorecard-plantilla-blameless-post-mortem": "BR",
    "ia-y-resiliencia-en-sistemas-criticos-sre-2026": "AO",
    "openclaw-desarrollo-agntico-en-el-workspace-local": "RL",
}

legacy_archive = []
for p in posts_data:
    s = p["slug"]
    legacy_archive.append({
        "slug": s,
        "title": p["title"],
        "date": p["date"],
        "assignedSeries": legacy_series_map.get(s, "ARCHIVE"),
        "status": "PUBLISHED",
        "url": f"https://alexanderarmentia.com/blog/posts/{s}.html"
    })

registry = {
    "publication": {
        "name": "Reliability, Resilience & Artificial Intelligence",
        "motto": "Beyond technology. Engineering resilience.",
        "author": "Alexander Armentia",
        "baseUrl": "https://alexanderarmentia.com/blog/",
        "language": "es",
        "i18nReady": ["es", "en"],
        "updatedAt": "2026-12-14"
    },
    "series": series_data,
    "episodes": episodes,
    "legacyArticles": legacy_archive
}

out_path = repo / "editorial" / "registry.json"
out_path.write_text(json.dumps(registry, indent=2, ensure_ascii=False), encoding="utf-8")
print(f"Registry written: {len(episodes)} planned/active episodes, {len(legacy_archive)} legacy articles mapped.")
