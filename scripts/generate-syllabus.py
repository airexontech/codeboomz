"""Makes the syllabus PDFs in public/syllabus/ from src/data/landing.js.

Run after changing a syllabus:  python scripts/generate-syllabus.py
Needs reportlab (pip install reportlab).
"""
import json, subprocess
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import KeepTogether, Paragraph, SimpleDocTemplate, Spacer

ROOT = Path(__file__).resolve().parent.parent
js = """
import { LANDING, syllabusPdf } from './src/data/landing.js';
import { readFileSync } from 'node:fs';
const t = readFileSync('./src/lib/leads.js', 'utf8');
const g = (n) => t.match(new RegExp(n + " = '([^']+)'"))[1];
console.log(JSON.stringify({ courses: LANDING.map((c) => ({ ...c, pdf: syllabusPdf(c) })),
  address: g('ADDRESS'), phone: g('PHONE_DISPLAY'), email: g('EMAIL') }));
"""
data = json.loads(subprocess.run(['node', '--input-type=module', '-'], input=js, cwd=ROOT, capture_output=True,
                                 text=True, encoding='utf-8', check=True).stdout)
INK, BLUE, TEXT = HexColor('#0b1736'), HexColor('#1650e6'), HexColor('#334155')


def style(name, size, color, bold=False, **k):
    return ParagraphStyle(name, fontName='Helvetica-Bold' if bold else 'Helvetica', fontSize=size, leading=size * 1.4, textColor=color, **k)


H1, H2 = style('h1', 21, INK, True, spaceAfter=8), style('h2', 14, BLUE, True, spaceBefore=14, spaceAfter=6)
H3, P = style('h3', 11, INK, True, spaceAfter=2), style('p', 10, TEXT, spaceAfter=7)
B = style('b', 10, TEXT, leftIndent=12, bulletIndent=0, spaceAfter=3)


def para(text, s=P, **k):
    return Paragraph(escape(text), s, **k)


def bullets(items):
    return [para(t, B, bulletText='•') for t in items]


def frame(canvas, doc):
    canvas.setFont('Helvetica-Bold', 11)
    canvas.setFillColor(BLUE)
    canvas.drawString(50, A4[1] - 36, 'CodeBoomz')
    canvas.setFont('Helvetica', 7.5)
    canvas.setFillColor(TEXT)
    canvas.drawString(50, 38, data['address'])
    canvas.drawString(50, 27, f"{data['phone']}  |  {data['email']}  |  codeboomz.com")
    canvas.drawRightString(A4[0] - 50, 27, f'Page {doc.page}')


for c in data['courses']:
    out = ROOT / 'public' / c['pdf'].lstrip('/')
    out.parent.mkdir(parents=True, exist_ok=True)
    story = [para(f"{c['name']}: Course Syllabus", H1), para(c['sub']), para('Modules', H2)]
    for i, (title, topics) in enumerate(c['modules'], 1):
        story.append(KeepTogether([para(f'{i}. {title}', H3), para('  •  '.join(topics))]))
    story += [para('Projects', H2)] + bullets([f'{n}: {t}' for n, t, _ in c['projects']])
    story += [para('Tools', H2), para(', '.join(c['tools']))]
    story += [para('Who this is for', H2)] + bullets(c['audience'])
    story += [para('Before you join', H2)] + bullets(c['prerequisites'])
    story += [Spacer(1, 10), para('Outcomes depend on your skills, projects and employer needs. CodeBoomz does not promise a job.')]
    SimpleDocTemplate(str(out), pagesize=A4, leftMargin=50, rightMargin=50, topMargin=58, bottomMargin=62,
                      title=f"{c['name']} Syllabus", author='CodeBoomz').build(story, onFirstPage=frame, onLaterPages=frame)
    print(out.name)
