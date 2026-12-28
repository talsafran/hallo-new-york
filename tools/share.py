"""Draws the link preview picture, img/share.jpg (1200x630). Needs pillow and a Mac (Helvetica Neue).

Everything important stays in the middle 630 pixels, because some apps crop to a square.
"""
import os
from PIL import Image, ImageDraw, ImageFont
img = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "img")
W, H, TOP, K = 1200, 630, 326, 3  # K: draw larger, then shrink for smooth edges
bold = lambda s: ImageFont.truetype("/System/Library/Fonts/HelveticaNeue.ttc", s * K, index=1)
card = Image.new("RGB", (W * K, H * K), "#111")
s = .7
photo = Image.open(os.path.join(img, "liberty.jpg")).convert("RGB").crop((0, 112, round(W / s), 112 + round(TOP / s)))
card.paste(photo.resize((W * K, TOP * K), Image.LANCZOS), (0, 0))
d = ImageDraw.Draw(card)
d.rectangle((0, (TOP + 10) * K, W * K, (TOP + 14) * K), fill="white")
text = lambda y, t, size, color="white": d.text((W / 2 * K, y * K), t, font=bold(size), fill=color, anchor="mm")
text(388, "Die Daudes", 76)
text(464, "in New York!", 76)
text(526, "7.–20. September 2027", 32, "#fccc0a")
riders = [("W", "#0039a6"), ("A", "#0039a6"), ("A", "#8f2b87"), ("B", "#8f2b87"), ("V", "#1f7a3a"), ("C", "#d9291c"), ("T", "#d9291c")]
for i, (l, c) in enumerate(riders):
    x, y, r = W / 2 + (i - 3) * 56, 584, 22
    d.ellipse(((x - r) * K, (y - r) * K, (x + r) * K, (y + r) * K), fill=c)
    d.text((x * K, y * K), l, font=bold(26), fill="white", anchor="mm")
card.resize((W, H), Image.LANCZOS).save(os.path.join(img, "share.jpg"), quality=86, optimize=True, progressive=False)
