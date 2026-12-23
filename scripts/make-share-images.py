"""Builds the link-preview images (1200x630) shown when a Picklo link is shared in a chat.

  python3 scripts/make-share-images.py        (needs Pillow; run on macOS for the emoji font)

Writes public/og/<page>.jpg (English) and public/og/sv/<page>.jpg (Swedish) from the titles
and taglines in src/games/catalog.ts. Re-run after adding a game or changing a tagline.
"""
import os
import re

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONTS = os.path.join(ROOT, "node_modules", "@expo-google-fonts", "roboto-slab")
BLACK = os.path.join(FONTS, "900Black", "RobotoSlab_900Black.ttf")
MEDIUM = os.path.join(FONTS, "500Medium", "RobotoSlab_500Medium.ttf")
EMOJI = "/System/Library/Fonts/Apple Color Emoji.ttc"
W, H = 1200, 630
BG = (7, 11, 20)


def hex_rgb(value):
    value = value.lstrip("#")
    return tuple(int(value[i : i + 2], 16) for i in (0, 2, 4))


def read_catalog():
    theme = open(os.path.join(ROOT, "src", "ui", "theme.ts"), encoding="utf8").read()
    accents = dict(re.findall(r"^\s+(\w+): \"(#[0-9A-Fa-f]{6})\",$", theme.split("gameAccents")[1].split("}")[0], re.M))
    text = open(os.path.join(ROOT, "src", "games", "catalog.ts"), encoding="utf8").read()
    games = []
    for block in re.split(r"\n  (?=\w+: \{\n    id: \")", text)[1:]:
        get = lambda pattern: re.search(pattern, block, re.S)
        tagline = get(r"tagline: \{\s*en: \"((?:[^\"\\]|\\.)*)\",\s*sv: \"((?:[^\"\\]|\\.)*)\"")
        icon = get(r"icon: \{ emoji: \"(.+?)\", from: \"(#\w+)\", to: \"(#\w+)\" \}")
        art = get(r"icon: require\(\"\.\./\.\./assets/(.+?)\"\)")
        games.append(
            {
                "slug": get(r"href: \"/(.+?)\"").group(1),
                "title": get(r"title: \"(.+?)\"").group(1),
                "accent": accents[get(r"accent: gameAccents\.(\w+)").group(1)],
                "en": tagline.group(1).replace('\\"', '"'),
                "sv": tagline.group(2).replace('\\"', '"'),
                "emoji": icon.groups() if icon else None,
                "art": art.group(1) if art else None,
            }
        )
    return games


def background(accent):
    image = Image.new("RGB", (W, H), BG)
    glow = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(glow)
    r, g, b = hex_rgb(accent)
    draw.ellipse((-260, -320, 640, 520), fill=(r // 3, g // 3, b // 3))
    draw.ellipse((820, 330, 1500, 930), fill=(r // 5, g // 5, b // 5))
    return Image.blend(image, glow.filter(ImageFilter.GaussianBlur(150)), 0.9)


def rounded(image, radius):
    mask = Image.new("L", image.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, *image.size), radius, fill=255)
    out = Image.new("RGBA", image.size)
    out.paste(image, (0, 0), mask)
    return out


def tile(game, size):
    """The game's tile: its artwork, or the emoji on the game's gradient."""
    if game["art"]:
        art = Image.open(os.path.join(ROOT, "assets", game["art"])).convert("RGB")
        side = min(art.size)
        art = art.crop(((art.width - side) // 2, (art.height - side) // 2, (art.width + side) // 2, (art.height + side) // 2))
        return rounded(art.resize((size, size), Image.LANCZOS), size // 4)
    emoji, start, end = game["emoji"]
    a, b = hex_rgb(start), hex_rgb(end)
    gradient = Image.new("RGB", (size, size))
    pixels = gradient.load()
    for y in range(size):
        for x in range(size):
            t = (x + y) / (2 * size)
            pixels[x, y] = tuple(round(a[i] + (b[i] - a[i]) * t) for i in range(3))
    font = ImageFont.truetype(EMOJI, 160)
    glyph = Image.new("RGBA", (200, 200), (0, 0, 0, 0))
    ImageDraw.Draw(glyph).text((100, 100), emoji, font=font, embedded_color=True, anchor="mm")
    glyph = glyph.resize((round(size * 0.62),) * 2, Image.LANCZOS).rotate(8, resample=Image.BICUBIC, expand=True)
    gradient = gradient.convert("RGBA")
    gradient.alpha_composite(glyph, ((size - glyph.width) // 2, (size - glyph.height) // 2))
    return rounded(gradient, size // 4)


def wrap(draw, text, font, width):
    lines, line = [], ""
    for word in text.split():
        trial = f"{line} {word}".strip()
        if draw.textlength(trial, font=font) <= width or not line:
            line = trial
        else:
            lines.append(line)
            line = word
    return lines + [line]


def footer(image, draw, language):
    logo = Image.open(os.path.join(ROOT, "assets", "logo.webp")).convert("RGB").resize((56, 56), Image.LANCZOS)
    image.paste(rounded(logo, 14), (72, H - 110), rounded(logo, 14))
    draw.text((144, H - 82), "picklo.app", font=ImageFont.truetype(BLACK, 34), fill=(248, 250, 252), anchor="lm")
    note = "Gratis partyspel i mobilen · inget konto" if language == "sv" else "Free party games on your phone · no account"
    draw.text((W - 72, H - 82), note, font=ImageFont.truetype(MEDIUM, 26), fill=(148, 163, 184), anchor="rm")


def save(image, language, name):
    folder = os.path.join(ROOT, "public", "og", "sv" if language == "sv" else "")
    os.makedirs(folder, exist_ok=True)
    image.convert("RGB").save(os.path.join(folder, f"{name}.jpg"), quality=86, optimize=True, progressive=True)


def game_image(game, language):
    image = background(game["accent"]).convert("RGBA")
    draw = ImageDraw.Draw(image)
    art = tile(game, 300)
    image.alpha_composite(art, (72, 110))
    x, width = 424, W - 424 - 72
    size = 92
    while draw.textlength(game["title"], font=ImageFont.truetype(BLACK, size)) > width:
        size -= 4
    draw.text((x, 118), game["title"], font=ImageFont.truetype(BLACK, size), fill=(248, 250, 252))
    body = ImageFont.truetype(MEDIUM, 40)
    y = 118 + size + 36
    for line in wrap(draw, game[language], body, width)[:4]:
        draw.text((x, y), line, font=body, fill=(203, 213, 225))
        y += 54
    footer(image, draw, language)
    save(image, language, game["slug"])


def home_image(games, language):
    image = background("#38BDF8").convert("RGBA")
    draw = ImageDraw.Draw(image)
    draw.text((72, 70), "Picklo", font=ImageFont.truetype(BLACK, 110), fill=(248, 250, 252))
    line = "Partyspel för gänget. Öppna, dela koden, spela." if language == "sv" else "Party games for your group. Open, share the code, play."
    draw.text((76, 212), line, font=ImageFont.truetype(MEDIUM, 40), fill=(203, 213, 225))
    size, gap = 136, 22
    shown = games[:7]
    x = (W - (len(shown) * size + (len(shown) - 1) * gap)) // 2
    for game in shown:
        image.alpha_composite(tile(game, size), (x, 312))
        x += size + gap
    footer(image, draw, language)
    save(image, language, "home")


if __name__ == "__main__":
    catalog = read_catalog()
    for lang in ("en", "sv"):
        home_image(catalog, lang)
        for entry in catalog:
            game_image(entry, lang)
    print(f"wrote {2 * (len(catalog) + 1)} images to public/og")
