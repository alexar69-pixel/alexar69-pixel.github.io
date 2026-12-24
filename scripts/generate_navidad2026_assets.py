from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

repo = Path(__file__).resolve().parent.parent
blog_assets = repo / "blog" / "assets"
li_dir = repo / "editorial" / "linkedin" / "NAVIDAD-2026"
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

def draw_fallback_christmas(img):
    w, h = img.size
    draw = ImageDraw.Draw(img, "RGBA")
    draw_gradient(draw, w, h, (8, 13, 30), (16, 18, 36))
    # Warm golden holiday bokeh & city lights on right
    bokeh = [
        (0.72, 0.25, 38, (251, 191, 36, 45)),
        (0.84, 0.36, 52, (245, 158, 11, 38)),
        (0.64, 0.48, 28, (56, 189, 248, 50)),
        (0.78, 0.62, 44, (251, 191, 36, 40)),
        (0.90, 0.22, 24, (56, 189, 248, 45)),
    ]
    for rx, ry, rad, col in bokeh:
        cx, cy = int(w * rx), int(h * ry)
        draw.ellipse([cx - rad, cy - rad, cx + rad, cy + rad], fill=col)
    # Protective constellation arcs
    draw.arc([int(w * 0.45), int(h * 0.15), int(w * 1.05), int(h * 0.95)], start=150, end=290, fill=(56, 189, 248, 140), width=3)
    draw.arc([int(w * 0.52), int(h * 0.25), int(w * 0.98), int(h * 0.85)], start=140, end=310, fill=(251, 191, 36, 140), width=2)
    # City silhouette at bottom right
    base_y = int(h * 0.86)
    for idx, (bx, bw, bh) in enumerate([(0.54, 0.06, 0.18), (0.61, 0.07, 0.26), (0.69, 0.05, 0.15), (0.75, 0.08, 0.30), (0.84, 0.06, 0.20), (0.91, 0.06, 0.24)]):
        x0, y0 = int(w * bx), base_y - int(h * bh)
        draw.rectangle([x0, y0, x0 + int(w * bw), base_y], fill=(12, 18, 36, 235), outline=(56, 189, 248, 90))
        for wy in range(y0 + 16, base_y - 16, 24):
            draw.rectangle([x0 + 12, wy, x0 + int(w * bw) - 12, wy + 5], fill=(251, 191, 36, 175))
    # Left dark readability vignette
    for x in range(int(w * 0.62)):
        alpha = int(225 * (1 - x / (w * 0.62)))
        draw.line([(x, 0), (x, h)], fill=(7, 10, 22, alpha))

def compose_cover(w, h, base_path=None, vertical=False):
    if base_path and Path(base_path).exists():
        base = Image.open(base_path).convert("RGBA")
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
                odraw.line([(0, y), (w, y)], fill=(7, 10, 22, alpha))
            for y in range(int(h * 0.78), h):
                alpha = int(225 * ((y - h * 0.78) / (h * 0.22)))
                odraw.line([(0, y), (w, y)], fill=(7, 10, 22, alpha))
        else:
            for x in range(int(w * 0.62)):
                alpha = int(225 * (1 - x / (w * 0.62)))
                odraw.line([(x, 0), (x, h)], fill=(7, 10, 22, alpha))
        img = Image.alpha_composite(img, overlay)
    else:
        img = Image.new("RGBA", (w, h))
        draw_fallback_christmas(img)

    draw = ImageDraw.Draw(img, "RGBA")
    pad_x = int(w * 0.065)
    top_y = int(h * (0.09 if vertical else 0.13))

    f_badge = font(FONT_MONO, max(16, int(w * (0.021 if vertical else 0.0145))))
    badge_text = "EDICIÓN ESPECIAL NAVIDAD  ·  2026"
    bx0, by0 = pad_x, top_y
    bw = int(draw.textlength(badge_text, font=f_badge)) + 36
    bh = int(f_badge.size * 2.1)
    draw.rounded_rectangle([bx0, by0, bx0 + bw, by0 + bh], radius=8, fill=(245, 158, 11, 35), outline=(251, 191, 36, 225), width=2)
    draw.text((bx0 + 18, by0 + int(bh * 0.25)), badge_text, font=f_badge, fill=(252, 211, 77, 255))

    f_title = font(FONT_BOLD, max(32, int(w * (0.062 if vertical else 0.044))))
    title_y = by0 + bh + int(h * 0.045)
    lines = ["DE 2026 A 2027:", "LO QUE NOS ENSEÑÓ", "EL AÑO DIGITAL"] if vertical else ["2026 BAJO LA LUPA", "Y LO QUE NOS ESPERA", "EN 2027"]
    for i, ln in enumerate(lines):
        draw.text((pad_x, title_y + i * int(f_title.size * 1.15)), ln, font=f_title, fill=(255, 255, 255, 255))

    sub_y = title_y + len(lines) * int(f_title.size * 1.15) + int(h * 0.03)
    f_sub = font(FONT_REG, max(18, int(w * (0.029 if vertical else 0.0195))))
    sub_lines = ["Nada funciona por arte de magia"]
    for i, sl in enumerate(sub_lines):
        draw.text((pad_x, sub_y + i * int(f_sub.size * 1.35)), sl, font=f_sub, fill=(186, 230, 253, 245))

    f_auth = font(FONT_BOLD, max(18, int(w * (0.025 if vertical else 0.016))))
    f_url = font(FONT_MONO, max(14, int(w * (0.019 if vertical else 0.012))))
    foot_y = h - int(h * 0.12)
    draw.line([(pad_x, foot_y - 16), (pad_x + 140, foot_y - 16)], fill=(251, 191, 36, 225), width=3)
    draw.text((pad_x, foot_y), "Alexander Armentia", font=f_auth, fill=(255, 255, 255, 255))
    draw.text((pad_x, foot_y + int(f_auth.size * 1.35)), "alexanderarmentia.com/blog/", font=f_url, fill=(148, 163, 184, 230))

    return img.convert("RGB")

if __name__ == "__main__":
    import sys
    bp = sys.argv[1] if len(sys.argv) > 1 else None
    c1600 = compose_cover(1600, 900, base_path=bp, vertical=False)
    c1600.save(blog_assets / "navidad-2026-balance-y-retos-2027.png", format="PNG")
    c1600.save(blog_assets / "navidad-2026-balance-y-retos-2027.webp", format="WEBP", quality=92)
    compose_cover(1200, 630, base_path=bp, vertical=False).save(blog_assets / "navidad-2026-balance-y-retos-2027-og.png", format="PNG")
    compose_cover(1200, 627, base_path=bp, vertical=False).save(li_dir / "portada-horizontal.webp", format="WEBP", quality=92)
    compose_cover(1080, 1350, base_path=bp, vertical=True).save(li_dir / "portada-vertical.webp", format="WEBP", quality=92)
    print("Christmas 2026 covers generated successfully.")
