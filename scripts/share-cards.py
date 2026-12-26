#!/usr/bin/env python3
"""Cartes de partage (Open Graph, 1200 × 630) des 42 dossiers et des 7 laboratoires.

Compose atlas/share/<clé>.png à partir de atlas/art/qNN.png et de atlas/lab-art/<labo>.png.
À relancer sur macOS (polices Georgia et Menlo, Pillow) quand un titre ou une illustration change :

    python3 scripts/share-cards.py          # toutes les cartes
    python3 scripts/share-cards.py q07 temps

Les PNG sont commités : ni le build ni Vercel n'ont besoin de Python.
"""
import json, re, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'atlas/share'
COBALT, PAPER, LIME, ICE = (30, 61, 154), (243, 242, 237), (196, 245, 139), (191, 210, 255)
W, H, MARGIN = 1200, 630, 56
FONTS = Path('/System/Library/Fonts')
serif = lambda size: ImageFont.truetype(str(FONTS / 'Supplemental/Georgia.ttf'), size)
mono = lambda size: ImageFont.truetype(str(FONTS / 'Menlo.ttc'), size)


def cells(path, size):
    """Ramène l'illustration à un pixel par cellule, sans flou ni liseré d'export."""
    im = Image.open(path).convert('RGB')
    return im.resize((im.width // size, im.height // size), Image.NEAREST)


def wrap(draw, text, font, width):
    text = re.sub(r' (?=[?!:;»])|(?<=«) ', '\u00a0', text)  # jamais de « ? » seul sur sa ligne
    lines, line = [], ''
    for word in text.split(' '):
        trial = f'{line} {word}'.strip()
        if line and draw.textlength(trial, font=font) > width:
            lines.append(line)
            line = word
        else:
            line = trial
    return lines + [line]


def fit(draw, text, width, height, start):
    for size in range(start, 27, -2):
        font = serif(size)
        lines = wrap(draw, text, font, width)
        if max(draw.textlength(l, font=font) for l in lines) <= width and len(lines) * size * 1.18 <= height:
            return font, lines, size
    raise SystemExit(f'Titre trop long pour la carte : {text}')


def card(art, scale, panel, eyebrow, title, subtitle=''):
    background = max(art.getcolors(1 << 16))[1]
    image = Image.new('RGB', (W, H), background)
    big = art.resize((art.width * scale, art.height * scale), Image.NEAREST)
    # Les affiches laissent leur moitié basse au texte : on descend un peu le dessin pour le centrer.
    image.paste(big, (panel, 32 if big.height > 700 else (H - big.height) // 2))
    draw = ImageDraw.Draw(image)
    draw.rectangle((0, 0, panel - 1, H), fill=COBALT)
    draw.rectangle((panel - 6, 0, panel - 1, H), fill=LIME)
    width = panel - MARGIN - 40
    draw.text((MARGIN, 58), eyebrow, font=mono(20), fill=ICE)
    font, lines, size = fit(draw, title, width, 330 if subtitle else 400, 58)
    y = 112
    for line in lines:
        draw.text((MARGIN, y), line, font=font, fill=PAPER)
        y += round(size * 1.18)
    if subtitle:
        y += 16
        for line in wrap(draw, subtitle, serif(25), width):
            draw.text((MARGIN, y), line, font=serif(25), fill=ICE)
            y += 34
    draw.text((MARGIN, H - 86), 'The42laws', font=serif(32), fill=PAPER)
    return image


def main():
    atlas = json.loads((ROOT / 'content/atlas.json').read_text('utf8'))
    wanted = set(sys.argv[1:])
    OUT.mkdir(exist_ok=True)
    jobs = {}
    for number in range(1, 43):
        text = (ROOT / f'questions/{number:02d}.md').read_text('utf8')
        title = re.search(r'^# \d+\. (.+)$', text, re.M)[1]
        jobs[f'q{number:02d}'] = lambda n=number, t=title: card(cells(ROOT / f'atlas/art/q{n:02d}.png', 5), 4, 560, f'QUESTION {n:02d}', t)
    for lab in atlas['labs']:
        jobs[lab['id']] = lambda l=lab: card(cells(ROOT / f'atlas/lab-art/{l["id"]}.png', 10), 5, 400, f'LABORATOIRE {l["number"]}', l['title'], l['subtitle'])
    for key, job in jobs.items():
        if wanted and key not in wanted:
            continue
        job().quantize(colors=48, dither=Image.Dither.NONE).save(OUT / f'{key}.png', optimize=True)
    print(f'{len(wanted) or len(jobs)} cartes dans {OUT.relative_to(ROOT)}')


main()
