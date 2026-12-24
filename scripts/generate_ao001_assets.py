from pathlib import Path
import math
from PIL import Image, ImageDraw, ImageFont

repo = Path(__file__).resolve().parent.parent
blog_assets = repo / "blog" / "assets"
li_dir = repo / "editorial" / "linkedin" / "AO-001"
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

def draw_autonomous_loop_artwork(img, vertical=False):
    w, h = img.size
    draw = ImageDraw.Draw(img, "RGBA")
    draw_gradient(draw, w, h, (11, 7, 24), (5, 5, 14))

    # Subtle violet grid
    step = max(36, w // 32)
    for x in range(0, w, step):
        draw.line([(x, 0), (x, h)], fill=(168, 85, 247, 14), width=1)
    for y in range(0, h, step):
        draw.line([(0, y), (w, y)], fill=(168, 85, 247, 14), width=1)

    # Center of autonomous loop artwork (shifted right on landscape, lower on vertical)
    cx = int(w * (0.50 if vertical else 0.72))
    cy = int(h * (0.64 if vertical else 0.50))
    base_r = int(min(w, h) * (0.24 if vertical else 0.30))

    # Concentric autonomous decision rings (violet & amber runaway loop)
    for i, mult in enumerate([1.25, 0.95, 0.68, 0.42]):
        r = int(base_r * mult)
        col = (245, 158, 11, 180) if i == 1 else (168, 85, 247, 130 + i * 25)
        draw.ellipse([cx - r, cy - r, cx + r, cy + r], outline=col, width=3 if i == 1 else 2)

    # Decision nodes around ring
    for deg in range(0, 360, 45):
        rad = math.radians(deg)
        nx = cx + int(base_r * 0.95 * math.cos(rad))
        ny = cy + int(base_r * 0.95 * math.sin(rad))
        is_fault = deg in (45, 90, 135)
        node_col = (239, 68, 68, 235) if is_fault else (192, 132, 252, 235)
        draw.ellipse([nx - 8, ny - 8, nx + 8, ny + 8], fill=node_col, outline=(255, 255, 255, 180), width=2)

    # Circuit breaker / kill-switch isolation bar cutting the runaway arc
    sw_w, sw_h = int(base_r * 0.85), int(base_r * 0.28)
    draw.rounded_rectangle([cx - sw_w // 2, cy - sw_h // 2, cx + sw_w // 2, cy + sw_h // 2], radius=14, fill=(15, 23, 42, 235), outline=(34, 211, 238, 230), width=3)
    draw.ellipse([cx - sw_w // 2 + 16, cy - 12, cx - sw_w // 2 + 40, cy + 12], fill=(34, 211, 238, 240))
    draw.line([(cx - sw_w // 2 + 54, cy), (cx + sw_w // 2 - 20, cy)], fill=(168, 85, 247, 220), width=4)

    # Dark readability vignette on left/top
    if vertical:
        for y in range(int(h * 0.56)):
            alpha = int(205 * (1 - y / (h * 0.56)))
            draw.line([(0, y), (w, y)], fill=(8, 6, 18, alpha))
    else:
        for x in range(int(w * 0.60)):
            alpha = int(225 * (1 - x / (w * 0.60)))
            draw.line([(x, 0), (x, h)], fill=(8, 6, 18, alpha))

BASE_IMG = Path(r"C:\Users\ALEX\.gemini\antigravity\brain\6a131a1e-9b4a-4355-a626-a964eeff5c54\ai_incident_manager_cover_1798110293746.jpg")

def compose_cover(w, h, vertical=False):
    if BASE_IMG.exists():
        base = Image.open(BASE_IMG).convert("RGBA")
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
                alpha = int(215 * (1 - y / (h * 0.65)))
                odraw.line([(0, y), (w, y)], fill=(8, 6, 18, alpha))
            for y in range(int(h * 0.78), h):
                alpha = int(225 * ((y - h * 0.78) / (h * 0.22)))
                odraw.line([(0, y), (w, y)], fill=(8, 6, 18, alpha))
        else:
            for x in range(int(w * 0.62)):
                alpha = int(225 * (1 - x / (w * 0.62)))
                odraw.line([(x, 0), (x, h)], fill=(8, 6, 18, alpha))
        img = Image.alpha_composite(img, overlay)
    else:
        img = Image.new("RGBA", (w, h))
        draw_autonomous_loop_artwork(img, vertical=vertical)
    draw = ImageDraw.Draw(img, "RGBA")

    pad_x = int(w * 0.065)
    top_y = int(h * (0.08 if vertical else 0.13))

    f_badge = font(FONT_MONO, max(16, int(w * (0.021 if vertical else 0.0145))))
    badge_text = "AUTONOMOUS OPERATIONS  ·  EPISODE 01"
    bx0, by0 = pad_x, top_y
    bw = int(draw.textlength(badge_text, font=f_badge)) + 36
    bh = int(f_badge.size * 2.1)
    draw.rounded_rectangle([bx0, by0, bx0 + bw, by0 + bh], radius=8, fill=(168, 85, 247, 35), outline=(192, 132, 252, 225), width=2)
    draw.text((bx0 + 18, by0 + int(bh * 0.25)), badge_text, font=f_badge, fill=(216, 180, 254, 255))

    f_title = font(FONT_BOLD, max(30, int(w * (0.056 if vertical else 0.042))))
    title_y = by0 + bh + int(h * 0.045)
    lines = ["CUANDO LA IA NECESITA", "SU PROPIO", "INCIDENT MANAGER"] if vertical else ["CUANDO LA IA NECESITA", "SU PROPIO INCIDENT MANAGER"]
    for i, ln in enumerate(lines):
        draw.text((pad_x, title_y + i * int(f_title.size * 1.15)), ln, font=f_title, fill=(255, 255, 255, 255))

    sub_y = title_y + len(lines) * int(f_title.size * 1.15) + int(h * 0.03)
    f_sub = font(FONT_REG, max(18, int(w * (0.029 if vertical else 0.0195))))
    sub_lines = ["Frenos de emergencia y control humano", "cuando los sistemas autónomos fallan"]
    for i, sl in enumerate(sub_lines):
        draw.text((pad_x, sub_y + i * int(f_sub.size * 1.35)), sl, font=f_sub, fill=(233, 213, 255, 245))

    f_auth = font(FONT_BOLD, max(18, int(w * (0.025 if vertical else 0.016))))
    f_url = font(FONT_MONO, max(14, int(w * (0.019 if vertical else 0.012))))
    foot_y = h - int(h * 0.12)
    draw.line([(pad_x, foot_y - 16), (pad_x + 140, foot_y - 16)], fill=(168, 85, 247, 225), width=3)
    draw.text((pad_x, foot_y), "Alexander Armentia", font=f_auth, fill=(255, 255, 255, 255))
    draw.text((pad_x, foot_y + int(f_auth.size * 1.35)), "alexanderarmentia.com/blog/", font=f_url, fill=(148, 163, 184, 230))

    return img.convert("RGB")

c1600 = compose_cover(1600, 900, vertical=False)
c1600.save(blog_assets / "cuando-la-ia-necesita-su-propio-incident-manager.png", format="PNG")
c1600.save(blog_assets / "ao-001-cuando-la-ia-necesita-su-propio-incident-manager.webp", format="WEBP", quality=92)
compose_cover(1200, 630, vertical=False).save(blog_assets / "ao-001-cuando-la-ia-necesita-su-propio-incident-manager-og.png", format="PNG")
c1600.resize((640, 360), Image.Resampling.LANCZOS).save(blog_assets / "ao-001-cuando-la-ia-necesita-su-propio-incident-manager-thumb.webp", format="WEBP", quality=88)
compose_cover(1200, 627, vertical=False).save(li_dir / "portada-horizontal.webp", format="WEBP", quality=92)
compose_cover(1080, 1350, vertical=True).save(li_dir / "portada-vertical.webp", format="WEBP", quality=92)
print("AO-001 covers generated successfully.")
