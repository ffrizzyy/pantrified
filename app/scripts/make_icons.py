"""Regenerate the PNG app icons from the same bowl mark as `public/icon.svg`.

Run from `app/`: python scripts/make_icons.py

Outputs:
  public/icon-192.png          any
  public/icon-512.png          any
  public/apple-touch-icon.png  180x180 for iOS home screens
  public/icon-maskable-512.png maskable, art enlarged into the safe circle
"""

from PIL import Image, ImageDraw

S = 1024
GREEN = "#1e5c4f"
CREAM = "#fbf7ee"
PALE = "#9fc4b4"
TOMATO = "#d2502f"


def art(size: int = S) -> Image.Image:
    """The 1024-unit bowl mark, drawn at `size` and filled with the brand green."""
    img = Image.new("RGB", (size, size), GREEN)
    d = ImageDraw.Draw(img)
    k = size / S

    def box(*xy: int) -> list[float]:
        return [v * k for v in xy]

    # bowl
    d.pieslice(box(260, 470, 764, 810), 0, 180, fill=CREAM)
    # rim
    d.rounded_rectangle(box(232, 444, 792, 512), radius=34 * k, fill=CREAM)
    # steam
    for cx, cy, r in [(372, 360, 26), (512, 320, 30), (652, 360, 26)]:
        d.ellipse(box(cx - r, cy - r, cx + r, cy + r), fill=PALE)
    # garnish
    d.ellipse(box(636, 556, 716, 636), fill=TOMATO)
    return img


full = art(S)

# Android masks the icon to a circle covering about 80% of the canvas, so the
# maskable build grows the art and keeps the green field bleeding to the edges.
scale = 0.8
inner = full.resize((int(S * scale), int(S * scale)), Image.LANCZOS)
maskable = Image.new("RGB", (S, S), GREEN)
offset = (S - inner.width) // 2
maskable.paste(inner, (offset, offset))

full.resize((512, 512), Image.LANCZOS).save("public/icon-512.png", optimize=True)
full.resize((192, 192), Image.LANCZOS).save("public/icon-192.png", optimize=True)
full.resize((180, 180), Image.LANCZOS).save("public/apple-touch-icon.png", optimize=True)
maskable.resize((512, 512), Image.LANCZOS).save("public/icon-maskable-512.png", optimize=True)

print("icons written")
