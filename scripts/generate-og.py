"""Draws the 1200x630 share images in public/og/ (WhatsApp, LinkedIn, Facebook, X).

Run after adding a course or blog article:  python scripts/generate-og.py
Needs Pillow (pip install pillow) and Windows' Segoe UI fonts.
"""
import json, subprocess
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public' / 'og'
OUT.mkdir(parents=True, exist_ok=True)
FONTS = Path('C:/Windows/Fonts')
W, H = 1200, 630

js = ("import {COURSES} from './src/data/coursesData.js';import {POSTS} from './src/data/blog.js';"
      "import {POST_SEO_TITLES as T} from './src/data/seo.js';"
      "console.log(JSON.stringify({courses:COURSES.map(c=>[c.slug,c.title]),posts:POSTS.map(p=>[p.slug,T[p.slug]||p.title,p.category])}))")
data = json.loads(subprocess.run(['node', '--input-type=module', '-e', js], cwd=ROOT,
                                 capture_output=True, text=True, encoding='utf-8', check=True).stdout)

pages = [
    ('home', 'Kondapur, Hyderabad', 'AI and Software Training Institute in Hyderabad'),
    ('courses', 'Courses', 'AI, Full Stack and Data Courses in Hyderabad'),
    ('pricing', 'Pricing', 'Course Fees and Pricing'),
    ('about', 'About us', 'Tech and AI Training Institute in Kondapur'),
    ('contact', 'Contact', 'Talk to CodeBoomz in Kondapur, Hyderabad'),
    ('blog', 'Blog', 'Guides for Your Tech and AI Career'),
    ('fde-readiness-check', 'Free 3-minute quiz', 'Are You Ready to Be a Forward Deployed Engineer?'),
    ('privacy-policy', 'Legal', 'Privacy Policy'),
    ('terms', 'Legal', 'Terms and Conditions'),
    ('refund-policy', 'Legal', 'Refund Policy'),
]
for slug, title in data['courses']:
    pages.append((f'courses-{slug}', 'Course', 'Forward Deployed Engineer' if slug == 'forward-deployed-engineer' else title))
for slug, title, cat in data['posts']:
    pages.append((f'blog-{slug}', cat, title))


def font(name, size):
    return ImageFont.truetype(str(FONTS / name), size)


def background():
    a, b = (11, 23, 54), (22, 72, 206)
    g = Image.new('RGB', (64, 34))
    for y in range(34):
        for x in range(64):
            t = max(0, (x / 63 * .65 + y / 33 * .55) - .25)
            t = min(1, t)
            g.putpixel((x, y), tuple(round(p + (q - p) * t) for p, q in zip(a, b)))
    return g.resize((W, H), Image.BICUBIC)


LEFT = [(13, 4.5, 2.4), (9, 10.2, 3), (4, 16, 3.8), (9, 21.8, 3), (13, 27.5, 2.4)]
DOTS = LEFT + [(46 - x, y, r) for x, y, r in LEFT]


def mark(img, x, y, height, fill, alpha=255):
    k = height / 32
    ss = 4
    layer = Image.new('RGBA', (round(46 * k * ss), round(height * ss)), fill + (0,))
    d = ImageDraw.Draw(layer)
    for cx, cy, r in DOTS:
        d.ellipse([(cx - r) * k * ss, (cy - r) * k * ss, (cx + r) * k * ss, (cy + r) * k * ss], fill=fill + (alpha,))
    layer = layer.resize((round(46 * k), round(height)), Image.LANCZOS)
    img.paste(layer, (round(x), round(y)), layer)


def wrap(d, text, f, width):
    lines, cur = [], ''
    for w in text.split():
        t = f'{cur} {w}'.strip()
        if d.textlength(t, font=f) <= width:
            cur = t
        else:
            lines.append(cur)
            cur = w
    return lines + [cur]


BG = background()
for name, label, title in pages:
    img = BG.copy()
    d = ImageDraw.Draw(img)
    mark(img, 80, 72, 46, (150, 180, 255))
    d.text((162, 95), 'CodeBoomz', font=font('segoeuib.ttf', 40), fill='white', anchor='lm')
    for size in (80, 72, 64, 56):
        f = font('segoeuib.ttf', size)
        lines = wrap(d, title, f, 1000)
        if len(lines) <= 3:
            break
    lh = round(size * 1.16)
    y = 340 - lh * len(lines) // 2
    d.text((82, y - 22), label, font=font('seguisb.ttf', 30), fill=(169, 192, 255), anchor='ls')
    for line in lines:
        d.text((80, y), line, font=f, fill='white')
        y += lh
    d.text((82, 552), 'Live online  |  Classroom in Kondapur, Hyderabad', font=font('segoeui.ttf', 28), fill=(214, 225, 255), anchor='lm')
    d.text((1120, 552), 'codeboomz.com', font=font('seguisb.ttf', 28), fill='white', anchor='rm')
    img.quantize(256, dither=Image.Dither.NONE).save(OUT / f'{name}.png', optimize=True)
print(len(pages), 'share images written to public/og/')
