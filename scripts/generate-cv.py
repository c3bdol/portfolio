#!/usr/bin/env python3
"""Generate a minimal, honest one-page CV PDF from the real portfolio data.
No fabrication: missing items (certifications, repos, contact addresses) are
stated as pending placeholders. Output: public/cv/ABDOL-CV.pdf
"""
import os

OUT = os.path.join(os.path.dirname(__file__), "..", "public", "cv", "ABDOL-CV.pdf")

# ── real content only (mirrors src/data/destinations.ts + projects.ts) ──
NAME = "ABDOL"
TITLE = "Junior Penetration Tester - Web & API Security"
INTRO = ("I explore web application and API security through hands-on "
         "penetration testing, vulnerability research, and technical "
         "investigations.")

SECTIONS = [
    ("TECHNICAL SKILLS", [
        ("Web Security", "Burp Suite, manual testing, OWASP Top 10, reconnaissance"),
        ("API Security", "authentication testing, authorization testing (BOLA/IDOR), API misconfiguration"),
        ("Mobile Security", "Android security testing, mobile application analysis"),
        ("DFIR", "memory analysis, Volatility, artifact correlation, timeline generation"),
        ("Programming", "Python, Bash, TypeScript"),
    ]),
    ("PROJECTS", [
        ("ForensIQ - DFIR graduation project",
         "A guided investigation workflow: memory analysis, artifact extraction and "
         "correlation, and incident timeline reconstruction. Implementation status is "
         "reported honestly on the project page."),
    ]),
    ("CERTIFICATIONS & EXPERIENCE", [
        ("", "Listed here once earned. Nothing on this CV is fabricated; placeholders "
             "are kept visible until real items exist."),
    ]),
    ("CONTACT", [
        ("", "Email, GitHub and LinkedIn: published on the portfolio contact page "
             "(placeholders until the real addresses go live)."),
    ]),
]

# ── minimal raw-PDF writer ──
def esc(s: str) -> str:
    return s.replace("\\", r"\\").replace("(", r"\(").replace(")", r"\)")

def pdf():
    W, H = 595, 842  # A4 points
    margin = 54
    line = 15
    width = W - 2 * margin
    y = [H - margin]

    ops = []

    def ensure(space):
        if y[0] - space < margin:
            ops.append(f"ET\nBT /F1 8 Tf 1 0 0 1 {margin} 40 Tm (ABDOL - CV - page 1 - generated from the portfolio data) Tj ET")
            # single page: stop early by clamping
            y[0] = H - margin

    def text(x, size, s, font="F1", gray=0):
        ensure(line)
        ops.append(f"BT /{font} {size} Tf {gray} g 1 0 0 1 {x} {y[0]:.0f} Tm ({esc(s)}) Tj ET")
        y[0] -= size * 1.35

    def gap(n=1):
        y[0] -= line * n

    def rule():
        ensure(line)
        ops.append(f"0.55 0.53 0.5 RG 0.8 w {margin} {y[0]:.0f} m {W - margin} {y[0]:.0f} l S")
        y[0] -= 14

    text(margin, 22, NAME, "F2", 0)
    y[0] += 4
    text(margin, 11.5, TITLE, "F1", 0.25)
    gap(1.2)
    # intro, wrapped
    words, cur, lines = INTRO.split(), "", []
    for w in words:
        t = (cur + " " + w).strip()
        if len(t) * 5.0 > width:
            lines.append(cur); cur = w
        else:
            cur = t
    lines.append(cur)
    for l in lines:
        text(margin, 10, l, "F1", 0.15)
    gap(1)
    rule()

    for head, rows in SECTIONS:
        text(margin, 12.5, head, "F2", 0)
        gap(0.4)
        for k, v in rows:
            if k:
                text(margin + 4, 10.5, k, "F2", 0.1)
                gap(0.35)
            vwords, vcur, vlines = v.split(), "", []
            for w in vwords:
                t = (vcur + " " + w).strip()
                if len(t) * 4.7 > width - 14:
                    vlines.append(vcur); vcur = w
                else:
                    vcur = t
            vlines.append(vcur)
            for l in vlines:
                text(margin + 14, 9.5, l, "F1", 0.2)
            gap(0.7)
        gap(0.5)
        rule()

    content = "\n".join(ops)
    stream = f"q\n{content}\nQ"
    objs = []
    objs.append("<< /Type /Catalog /Pages 2 0 R >>")
    objs.append("<< /Type /Pages /Kids [3 0 R] /Count 1 >>")
    objs.append("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R "
                "/Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>")
    objs.append(f"<< /Length {len(stream.encode())} >>\nstream\n{stream}\nendstream")
    objs.append("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>")
    objs.append("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>")

    out = "%PDF-1.4\n"
    offsets = []
    for i, o in enumerate(objs, 1):
        offsets.append(len(out.encode()))
        out += f"{i} 0 obj\n{o}\nendobj\n"
    xref = len(out.encode())
    out += f"xref\n0 {len(objs) + 1}\n0000000000 65535 f \n"
    for off in offsets:
        out += f"{off:010d} 00000 n \n"
    out += f"trailer\n<< /Size {len(objs) + 1} /Root 1 0 R >>\nstartxref\n{xref}\n%%EOF"

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "wb") as f:
        f.write(out.encode())
    print("wrote", os.path.abspath(OUT), len(out), "bytes")

if __name__ == "__main__":
    pdf()
