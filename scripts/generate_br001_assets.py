from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

repo = Path(__file__).resolve().parent.parent
blog_assets = repo / "blog" / "assets"
li_dir = repo / "editorial" / "linkedin" / "BR-001"
blog_assets.mkdir(parents=True, exist_ok=True)
li_dir.mkdir(parents=True, exist_ok=True)

FONT_BOLD = "C:/Windows/Fonts/segoeuib.ttf"
FONT_REG = "C:/Windows/Fonts/segoeui.ttf"
FONT_MONO = "C:/Windows/Fonts/consolab.ttf"

def font(path, size):
    return ImageFont.truetype(path, size)

def draw_gradient(draw, w, h, top_rgb, bot_rgb):
    for y in range(h):
        t = y / max(1, h - 1)
        r = int(top_rgb[0] * (1 - t) + bot_rgb[0] * t)
        g = int(top_rgb[1] * (1 - t) + bot_rgb[1] * t)
        b = int(top_rgb[2] * (1 - t) + bot_rgb[2] * t)
        draw.line([(0, y), (w, y)], fill=(r, g, b))

def draw_architectural_cutaway(img, split_y_ratio=0.52):
    w, h = img.size
    draw = ImageDraw.Draw(img, "RGBA")
    draw_gradient(draw, w, h, (7, 11, 24), (3, 5, 12))

    split_y = int(h * split_y_ratio)
    # Subtle grid above surface
    step = max(32, w // 36)
    for x in range(0, w, step):
        draw.line([(x, 0), (x, split_y)], fill=(56, 189, 248, 14), width=1)
    for y in range(0, split_y, step):
        draw.line([(0, y), (w, y)], fill=(56, 189, 248, 14), width=1)

    # Gleaming surface infrastructure blocks (right-aligned visual weight)
    sx0 = int(w * 0.50)
    towers = [
        (sx0 + int(w * 0.04), int(split_y - h * 0.28), int(w * 0.09), int(h * 0.28)),
        (sx0 + int(w * 0.15), int(split_y - h * 0.36), int(w * 0.11), int(h * 0.36)),
        (sx0 + int(w * 0.28), int(split_y - h * 0.24), int(w * 0.08), int(h * 0.24)),
        (sx0 + int(w * 0.38), int(split_y - h * 0.31), int(w * 0.08), int(h * 0.31)),
    ]
    for tx, ty, tw, th in towers:
        draw.rectangle([tx, ty, tx + tw, split_y], fill=(15, 28, 56, 220), outline=(56, 189, 248, 140), width=2)
        # Status LEDs all green/blue on surface
        for ly in range(ty + 18, split_y - 14, 22):
            draw.rectangle([tx + 10, ly, tx + tw - 10, ly + 4], fill=(56, 189, 248, 160))
            draw.ellipse([tx + tw - 18, ly - 2, tx + tw - 10, ly + 6], fill=(34, 197, 94, 230))

    # Surface waterline / horizon
    draw.line([(0, split_y), (w, split_y)], fill=(56, 189, 248, 220), width=3)
    draw.rectangle([0, split_y, w, h], fill=(5, 7, 15, 175))

    # Subsurface: strained pillars, structural micro-cracks & fragile dependencies
    for idx, (tx, ty, tw, th) in enumerate(towers):
        px = tx + tw // 2
        # Strained foundation pillar
        draw.line([(px, split_y), (px, int(h * 0.90))], fill=(56, 189, 248, 65), width=4)
        # Structural cracks & amber/red stress nodes underneath
        crack_pts = [
            (px, split_y + 10),
            (px - 28 + idx * 7, split_y + int(h * 0.10)),
            (px + 22 - idx * 5, split_y + int(h * 0.20)),
            (px - 18, split_y + int(h * 0.31)),
            (px + 12, int(h * 0.90)),
        ]
        draw.line(crack_pts, fill=(249, 115, 22, 195), width=3)
        for cx, cy in crack_pts[1:-1]:
            draw.ellipse([cx - 6, cy - 6, cx + 6, cy + 6], fill=(239, 68, 68, 220), outline=(251, 191, 36, 240), width=2)

    # Cross-dependency tangled lines underground
    for i in range(len(towers) - 1):
        x1 = towers[i][0] + towers[i][2] // 2
        x2 = towers[i + 1][0] + towers[i + 1][2] // 2
        y1 = split_y + int(h * (0.14 + 0.05 * i))
        y2 = split_y + int(h * (0.26 - 0.03 * i))
        draw.line([(x1, y1), (x2, y2)], fill=(245, 158, 11, 130), width=2)

    # Left dark readability vignette
    for x in range(int(w * 0.58)):
        alpha = int(215 * (1 - x / (w * 0.58)))
        draw.line([(x, 0), (x, h)], fill=(6, 9, 20, alpha))

BASE_IMG_PATH = Path(r"C:\Users\ALEX\.gemini\antigravity\brain\6a131a1e-9b4a-4355-a626-a964eeff5c54\deuda_resiliencia_cover_1797239884516.jpg")

def compose_cover(w, h, vertical=False):
    if BASE_IMG_PATH.exists():
        base = Image.open(BASE_IMG_PATH).convert("RGBA")
        # Crop/resize cover-fit to (w, h)
        bw_src, bh_src = base.size
        target_ratio = w / h
        src_ratio = bw_src / bh_src
        if src_ratio > target_ratio:
            new_w = int(bh_src * target_ratio)
            left = (bw_src - new_w) // 2
            base = base.crop((left, 0, left + new_w, bh_src))
        else:
            new_h = int(bw_src / target_ratio)
            top = (bh_src - new_h) // 2
            base = base.crop((0, top, bw_src, top + new_h))
        img = base.resize((w, h), Image.Resampling.LANCZOS)
        overlay = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        odraw = ImageDraw.Draw(overlay, "RGBA")
        if vertical:
            for y in range(int(h * 0.65)):
                alpha = int(210 * (1 - y / (h * 0.65)))
                odraw.line([(0, y), (w, y)], fill=(5, 9, 20, alpha))
            for y in range(int(h * 0.78), h):
                alpha = int(220 * ((y - h * 0.78) / (h * 0.22)))
                odraw.line([(0, y), (w, y)], fill=(5, 9, 20, alpha))
        else:
            for x in range(int(w * 0.62)):
                alpha = int(225 * (1 - x / (w * 0.62)))
                odraw.line([(x, 0), (x, h)], fill=(5, 9, 20, alpha))
        img = Image.alpha_composite(img, overlay)
    else:
        img = Image.new("RGBA", (w, h))
        draw_architectural_cutaway(img, split_y_ratio=0.56 if vertical else 0.52)
    draw = ImageDraw.Draw(img, "RGBA")

    pad_x = int(w * 0.065)
    top_y = int(h * (0.09 if vertical else 0.13))

    # Series pill
    f_badge = font(FONT_MONO, max(16, int(w * (0.022 if vertical else 0.015))))
    badge_text = "BEYOND RELIABILITY  ·  EPISODE 01"
    bx0, by0 = pad_x, top_y
    bw = int(draw.textlength(badge_text, font=f_badge)) + 36
    bh = int(f_badge.size * 2.1)
    draw.rounded_rectangle([bx0, by0, bx0 + bw, by0 + bh], radius=8, fill=(14, 165, 233, 35), outline=(56, 189, 248, 220), width=2)
    draw.text((bx0 + 18, by0 + int(bh * 0.25)), badge_text, font=f_badge, fill=(56, 189, 248, 255))

    # Main Title
    f_title = font(FONT_BOLD, max(32, int(w * (0.066 if vertical else 0.048))))
    title_y = by0 + bh + int(h * 0.045)
    lines = ["LA DEUDA DE", "RESILIENCIA"]
    for i, ln in enumerate(lines):
        draw.text((pad_x, title_y + i * int(f_title.size * 1.15)), ln, font=f_title, fill=(255, 255, 255, 255))

    # Subtitle
    sub_y = title_y + len(lines) * int(f_title.size * 1.15) + int(h * 0.03)
    f_sub = font(FONT_REG, max(18, int(w * (0.032 if vertical else 0.021))))
    sub_lines = ["El riesgo que nadie contabiliza", "(Propuesta experimental: RDI v1.0-exp)"] if not vertical else ["El riesgo que nadie", "contabiliza · RDI v1.0-exp"]
    for i, sl in enumerate(sub_lines):
        draw.text((pad_x, sub_y + i * int(f_sub.size * 1.35)), sl, font=f_sub, fill=(186, 230, 253, 235))

    # Author footer signature
    f_auth = font(FONT_BOLD, max(18, int(w * (0.025 if vertical else 0.016))))
    f_url = font(FONT_MONO, max(14, int(w * (0.019 if vertical else 0.012))))
    foot_y = h - int(h * 0.12)
    draw.line([(pad_x, foot_y - 16), (pad_x + 140, foot_y - 16)], fill=(56, 189, 248, 220), width=3)
    draw.text((pad_x, foot_y), "Alexander Armentia", font=f_auth, fill=(255, 255, 255, 255))
    draw.text((pad_x, foot_y + int(f_auth.size * 1.35)), "alexanderarmentia.com/blog/", font=f_url, fill=(148, 163, 184, 230))

    return img.convert("RGB")

def build_infographic():
    w, h = 1080, 1920
    img = Image.new("RGB", (w, h))
    draw = ImageDraw.Draw(img, "RGBA")
    draw_gradient(draw, w, h, (7, 11, 24), (10, 16, 36))

    f_tag = font(FONT_MONO, 24)
    f_h1 = font(FONT_BOLD, 56)
    f_h2 = font(FONT_BOLD, 32)
    f_body = font(FONT_REG, 24)
    f_small = font(FONT_MONO, 20)

    draw.text((70, 70), "BEYOND RELIABILITY · BR-001 · INFOGRAFÍA", font=f_tag, fill=(56, 189, 248, 255))
    draw.text((70, 120), "6 SEÑALES DE", font=f_h1, fill=(255, 255, 255, 255))
    draw.text((70, 188), "DEUDA DE RESILIENCIA", font=f_h1, fill=(56, 189, 248, 255))
    draw.text((70, 270), "Guía sencilla para saber dónde está tu mayor riesgo oculto (RDI)", font=f_body, fill=(186, 230, 253, 230))

    dims = [
        ("01. Recuperar copias (22%)", "Nadie ha comprobado hace poco si las copias de seguridad restauran."),
        ("02. Simulacros de fallo (18%)", "Nunca ensayamos qué hacer si algo falla antes de una crisis real."),
        ("03. Avisos a tiempo (16%)", "Nos enteramos por quejas de clientes y no por nuestros propios avisos."),
        ("04. Proveedores externos (16%)", "Si cae un servicio externo clave, se paraliza toda la empresa."),
        ("05. Factor humano (14%)", "Todo depende de una sola persona y no hay guías claras."),
        ("06. Lecciones cerradas (14%)", "Tras un susto, las mejoras prometidas vuelven a quedar aparcadas."),
    ]
    y = 360
    for title, desc in dims:
        draw.rounded_rectangle([70, y, w - 70, y + 195], radius=16, fill=(15, 23, 42, 220), outline=(56, 189, 248, 120), width=2)
        draw.text((100, y + 26), title, font=f_h2, fill=(56, 189, 248, 255))
        draw.text((100, y + 84), desc[:58], font=f_body, fill=(226, 232, 240, 255))
        if len(desc) > 58:
            draw.text((100, y + 120), desc[58:], font=f_body, fill=(226, 232, 240, 255))
        y += 220

    draw.rounded_rectangle([70, 1690, w - 70, 1800], radius=14, fill=(249, 115, 22, 30), outline=(249, 115, 22, 200), width=2)
    draw.text((100, 1715), "Nota: RDI v1.0-exp es una herramienta experimental de priorización,", font=f_small, fill=(253, 186, 116, 255))
    draw.text((100, 1748), "no predice incidentes ni sustituye auditorías DORA / ISO 22301.", font=f_small, fill=(253, 186, 116, 255))

    draw.text((70, 1845), "Alexander Armentia · alexanderarmentia.com/blog/", font=f_small, fill=(148, 163, 184, 255))
    img.save(li_dir / "infografia.webp", format="WEBP", quality=92)

def build_carousel_pdf():
    w, h = 1080, 1350
    slides_content = [
        ("BEYOND RELIABILITY · BR-001", "La Deuda de Resiliencia", ["El riesgo silencioso que nadie contabiliza.", "", "Por Alexander Armentia", "alexanderarmentia.com/blog/"]),
        ("01 / UNA CASA IMPECABLE", "Todo brilla... hasta que falla", ["Imagina una vivienda recién pintada donde", "todo parece ir bien, pero la caldera no se", "revisa hace años y nadie sabe dónde está", "la llave de paso general.", "", "En las empresas ocurre exactamente igual."]),
        ("02 / LA DIFERENCIA", "Prisas de hoy vs Golpe de mañana", ["La deuda técnica ralentiza el trabajo diario.", "", "La deuda de resiliencia NO molesta hoy,", "pero hace que una avería pequeña se convierta", "en horas de parada el día de la crisis."]),
        ("03 / DÓNDE SE ESCONDE", "6 señales de fragilidad oculta", ["1. Copias de seguridad sin probar", "2. Falta de simulacros de emergencia", "3. Enterarnos tarde (cuando avisa el cliente)", "4. Depender sin plan B de un proveedor", "5. Confiar en una sola persona clave", "6. No aplicar mejoras tras un susto"]),
        ("04 / LA TRAMPA DEL NO LO SÉ", "Lo desconocido también cuenta", ["No saber cuándo se comprobó por última vez", "si tu respaldo funciona no es riesgo cero:", "es incertidumbre.", "", "Por eso la normativa europea DORA exige", "pruebas reales y no promesas en papel."]),
        ("05 / BRÚJULA PRÁCTICA", "Resilience Debt Index (RDI)", ["Una propuesta experimental sencilla de 0 a 100", "basada en seis preguntas cotidianas para", "decidir qué tubería oculta revisar primero.", "", "Sin jerga innecesaria."]),
        ("06 / CÓMO EMPEZAR", "Pasos realistas sin parar todo", ["• Elige un servicio importante este trimestre", "• Comprueba si sabes restaurar una copia", "• Verifica qué pasa si cae tu proveedor", "• Asegura guías para que 3 personas actúen"]),
        ("07 / REFLEXIÓN", "¿Qué descubrirías mañana?", ["Prueba el chequeo rápido de 2 minutos", "(sin enviar ningún dato) y lee el artículo", "completo en:", "", "alexanderarmentia.com/blog/"])
    ]
    pages = []
    f_tag = font(FONT_MONO, 24)
    f_t = font(FONT_BOLD, 54)
    f_b = font(FONT_REG, 32)
    f_foot = font(FONT_MONO, 20)

    for idx, (tag, title, body_lines) in enumerate(slides_content):
        im = Image.new("RGB", (w, h))
        dr = ImageDraw.Draw(im, "RGBA")
        draw_gradient(dr, w, h, (7, 11, 24), (11, 18, 40))
        dr.rectangle([60, 60, w - 60, h - 60], outline=(56, 189, 248, 90), width=2)
        dr.text((100, 110), tag, font=f_tag, fill=(56, 189, 248, 255))
        dr.text((100, 180), title, font=f_t, fill=(255, 255, 255, 255))
        dr.line([(100, 270), (320, 270)], fill=(56, 189, 248, 220), width=4)
        cy = 340
        for line in body_lines:
            dr.text((100, cy), line, font=f_b, fill=(226, 232, 240, 255))
            cy += 52
        dr.text((100, h - 110), f"Alexander Armentia · {idx + 1}/{len(slides_content)}", font=f_foot, fill=(148, 163, 184, 255))
        pages.append(im)

    pages[0].save(li_dir / "carrusel.pdf", save_all=True, append_images=pages[1:])

# Generate all cover variants
c1600 = compose_cover(1600, 900, vertical=False)
c1600.save(blog_assets / "la-deuda-de-resiliencia-el-riesgo-que-nadie-contabiliza.png", format="PNG")
c1600.save(blog_assets / "br-001-deuda-de-resiliencia.png", format="PNG")
c1600.save(blog_assets / "br-001-deuda-de-resiliencia.webp", format="WEBP", quality=92)

c1200_og = compose_cover(1200, 630, vertical=False)
c1200_og.save(blog_assets / "br-001-deuda-de-resiliencia-og.png", format="PNG")

c640 = c1600.resize((640, 360), Image.Resampling.LANCZOS)
c640.save(blog_assets / "br-001-deuda-de-resiliencia-thumb.webp", format="WEBP", quality=88)

c_li_h = compose_cover(1200, 627, vertical=False)
c_li_h.save(li_dir / "portada-horizontal.webp", format="WEBP", quality=92)

c_li_v = compose_cover(1080, 1350, vertical=True)
c_li_v.save(li_dir / "portada-vertical.webp", format="WEBP", quality=92)

build_infographic()
build_carousel_pdf()
print("All BR-001 visual assets generated successfully.")
