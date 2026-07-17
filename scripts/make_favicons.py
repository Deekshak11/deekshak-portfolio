"""
Favicons: black rounded square + large CAPS upright "D" in pure white.
  portfolio + business os → D
  Almost full, small margin; centered like a monogram (Forbes-style F).
"""
from pathlib import Path
import subprocess
import sys

try:
    from PIL import Image, ImageDraw, ImageFont, ImageFilter
except ImportError:
    subprocess.check_call([sys.executable, "-m", "pip", "install", "pillow", "-q"])
    from PIL import Image, ImageDraw, ImageFont, ImageFilter

BLACK = (10, 15, 28, 255)     # #0a0f1c
WHITE = (255, 255, 255, 255)

FONT_REG = Path(r"H:\portfolio\site\public\fonts\InstrumentSerif-Regular.ttf")
FONT_ITALIC = Path(r"H:\portfolio\site\public\fonts\InstrumentSerif-Italic.ttf")

# Almost full; small margin
FONT_FRAC = 0.78


def load_font(size: int) -> ImageFont.FreeTypeFont:
    # Upright serif (Forbes-style monogram), not italic
    path = FONT_REG if FONT_REG.exists() else FONT_ITALIC
    return ImageFont.truetype(str(path), size)


def text_mask(
    text: str,
    size: int,
    *,
    font_frac: float = FONT_FRAC,
) -> Image.Image:
    text = text.upper()
    font = load_font(int(size * font_frac))

    mask = Image.new("L", (size, size), 0)
    md = ImageDraw.Draw(mask)

    # Use ink bbox for true visual center (serif stems / D bowl sit evenly)
    bbox = md.textbbox((0, 0), text, font=font)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    x = (size - tw) / 2 - bbox[0]
    y = (size - th) / 2 - bbox[1]
    md.text((x, y), text, font=font, fill=255)

    # Slight thicken so strokes hold at 16–32px tab size
    mask = mask.filter(ImageFilter.MaxFilter(3))
    return mask


def make_icon(text: str, out_dir: Path, size: int = 512) -> None:
    out_dir.mkdir(parents=True, exist_ok=True)
    text = text.upper()

    base = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(base)
    radius = int(size * 0.22)
    draw.rounded_rectangle([0, 0, size - 1, size - 1], radius=radius, fill=BLACK)

    mask = text_mask(text, size, font_frac=FONT_FRAC)
    white = Image.new("RGBA", (size, size), WHITE)
    letters = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    letters.paste(white, (0, 0), mask)

    out = Image.alpha_composite(base, letters)

    out.resize((180, 180), Image.Resampling.LANCZOS).save(
        out_dir / "apple-touch-icon.png", "PNG"
    )
    out.save(out_dir / "favicon.ico", format="ICO", sizes=[(48, 48), (32, 32), (16, 16)])
    out.resize((32, 32), Image.Resampling.LANCZOS).save(out_dir / "favicon-32.png", "PNG")
    print("raster", out_dir, repr(text))


def write_svg(text: str, path: Path) -> None:
    text = text.upper()
    # Upright, optically centered; almost full with small margin
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#0a0f1c"/>
  <text
    x="32"
    y="32"
    text-anchor="middle"
    dominant-baseline="central"
    font-family="Instrument Serif, Georgia, 'Times New Roman', serif"
    font-style="normal"
    font-size="50"
    font-weight="400"
    letter-spacing="0"
    fill="#ffffff"
  >{text}</text>
</svg>
"""
    path.write_text(svg, encoding="utf-8")
    print("svg", path, repr(text))


if __name__ == "__main__":
    portfolio = Path(r"H:\portfolio\site\public")
    bizos = Path(r"H:\business-os\apps\web\public")

    make_icon("D", portfolio)
    write_svg("D", portfolio / "favicon.svg")

    make_icon("D", bizos)
    write_svg("D", bizos / "favicon.svg")
    print("done")
