from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

repo = Path(__file__).resolve().parent.parent
blog_assets = repo / "blog" / "assets"
li_dir = repo / "editorial" / "linkedin" / "DSR-001"
blog_assets.mkdir(parents=True, exist_ok=True)
li_dir.mkdir(parents=True, exist_ok=True)

BASE_IMG = Path(r"C:\Users\ALEX\.gemini\antigravity\brain\6a131a1e-9b4a-4355-a626-a964eeff5c54\cuando_el_futbol_apaga_internet_cover_1797248446153.jpg")
FONT_BOLD = "C:/Windows/Fonts/segoeuib.ttf"
FONT_REG = "C:/Windows/Fonts/segoeui.ttf"
FONT_MONO = "C:/Windows/Fonts/consolab.ttf"

def font(path, size):
    return ImageFont.truetype(path, size)

def compose_cover(w, h, vertical=False):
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
            odraw.line([(0, y), (w, y)], fill=(5, 10, 18, alpha))
        for y in range(int(h * 0.78), h):
            alpha = int(225 * ((y - h * 0.78) / (h * 0.22)))
            odraw.line([(0, y), (w, y)], fill=(5, 10, 18, alpha))
    else:
        for x in range(int(w * 0.62)):
            alpha = int(230 * (1 - x / (w * 0.62)))
            odraw.line([(x, 0), (x, h)], fill=(5, 10, 18, alpha))
    img = Image.alpha_composite(img, overlay)
    draw = ImageDraw.Draw(img, "RGBA")

    pad_x = int(w * 0.065)
    top_y = int(h * (0.09 if vertical else 0.13))

    f_badge = font(FONT_MONO, max(16, int(w * (0.022 if vertical else 0.0145))))
    badge_text = "DIGITAL SYSTEMIC RISK  ·  EPISODE 01"
    bx0, by0 = pad_x, top_y
    bw = int(draw.textlength(badge_text, font=f_badge)) + 36
    bh = int(f_badge.size * 2.1)
    draw.rounded_rectangle([bx0, by0, bx0 + bw, by0 + bh], radius=8, fill=(20, 184, 166, 35), outline=(45, 212, 191, 225), width=2)
    draw.text((bx0 + 18, by0 + int(bh * 0.25)), badge_text, font=f_badge, fill=(45, 212, 191, 255))

    f_title = font(FONT_BOLD, max(32, int(w * (0.062 if vertical else 0.045))))
    title_y = by0 + bh + int(h * 0.045)
    lines = ["CUANDO EL FÚTBOL", "APAGA INTERNET"]
    for i, ln in enumerate(lines):
        draw.text((pad_x, title_y + i * int(f_title.size * 1.15)), ln, font=f_title, fill=(255, 255, 255, 255))

    sub_y = title_y + len(lines) * int(f_title.size * 1.15) + int(h * 0.03)
    f_sub = font(FONT_REG, max(18, int(w * (0.029 if vertical else 0.0195))))
    sub_lines = ["Los bloqueos de LaLiga y el riesgo invisible", "para los servicios digitales en España"]
    for i, sl in enumerate(sub_lines):
        draw.text((pad_x, sub_y + i * int(f_sub.size * 1.35)), sl, font=f_sub, fill=(153, 246, 228, 245))

    f_auth = font(FONT_BOLD, max(18, int(w * (0.025 if vertical else 0.016))))
    f_url = font(FONT_MONO, max(14, int(w * (0.019 if vertical else 0.012))))
    foot_y = h - int(h * 0.12)
    draw.line([(pad_x, foot_y - 16), (pad_x + 140, foot_y - 16)], fill=(20, 184, 166, 225), width=3)
    draw.text((pad_x, foot_y), "Alexander Armentia", font=f_auth, fill=(255, 255, 255, 255))
    draw.text((pad_x, foot_y + int(f_auth.size * 1.35)), "alexanderarmentia.com/blog/", font=f_url, fill=(148, 163, 184, 230))

    return img.convert("RGB")

c1600 = compose_cover(1600, 900, vertical=False)
c1600.save(blog_assets / "cuando-el-futbol-apaga-internet.png", format="PNG")
c1600.save(blog_assets / "dsr-001-cuando-el-futbol-apaga-internet.webp", format="WEBP", quality=92)
compose_cover(1200, 630, vertical=False).save(blog_assets / "dsr-001-cuando-el-futbol-apaga-internet-og.png", format="PNG")
c1600.resize((640, 360), Image.Resampling.LANCZOS).save(blog_assets / "dsr-001-cuando-el-futbol-apaga-internet-thumb.webp", format="WEBP", quality=88)
compose_cover(1200, 627, vertical=False).save(li_dir / "portada-horizontal.webp", format="WEBP", quality=92)
compose_cover(1080, 1350, vertical=True).save(li_dir / "portada-vertical.webp", format="WEBP", quality=92)
print("DSR-001 covers generated successfully.")
