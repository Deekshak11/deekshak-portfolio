"""Generate n8n-style workflow canvas PNGs for portfolio proof cards."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT = Path(r"H:\portfolio\site\public\projects")
OUT.mkdir(parents=True, exist_ok=True)

BG = (20, 20, 24)
NODE = (40, 42, 52)
NODE_BORDER = (70, 74, 90)
TEXT = (236, 237, 240)
MUTED = (150, 155, 170)
ACCENT = (255, 109, 90)
GREEN = (61, 220, 151)
CYAN = (78, 225, 240)
PURPLE = (177, 108, 255)
LINE = (90, 95, 115)


def font(size: int):
    for p in (
        r"C:\Windows\Fonts\segoeui.ttf",
        r"C:\Windows\Fonts\arial.ttf",
        r"C:\Windows\Fonts\calibri.ttf",
    ):
        if Path(p).exists():
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


F_SM = font(13)
F_MD = font(15)
F_LG = font(18)


def draw_node(draw, x, y, w, h, title, subtitle, color):
    draw.rounded_rectangle(
        (x, y, x + w, y + h), radius=10, fill=NODE, outline=NODE_BORDER, width=1
    )
    draw.rectangle((x, y, x + 5, y + h), fill=color)
    draw.ellipse((x + 14, y + 14, x + 28, y + 28), fill=color)
    draw.text((x + 36, y + 12), title, font=F_MD, fill=TEXT)
    draw.text((x + 36, y + 34), subtitle, font=F_SM, fill=MUTED)


def connect(draw, x1, y1, x2, y2):
    mx = (x1 + x2) // 2
    draw.line([(x1, y1), (mx, y1), (mx, y2), (x2, y2)], fill=LINE, width=2)
    draw.polygon([(x2, y2), (x2 - 8, y2 - 5), (x2 - 8, y2 + 5)], fill=LINE)


def make_canvas(filename, title, badge, nodes, edges):
    W, H = 1400, 820
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)
    d.rectangle((0, 0, W, 56), fill=(28, 29, 35))
    d.text((24, 16), "n8n  ·  " + title, font=F_LG, fill=TEXT)
    bw = 150
    d.rounded_rectangle(
        (W - bw - 20, 12, W - 20, 44), radius=8, fill=(50, 30, 28), outline=ACCENT, width=1
    )
    d.text((W - bw + 4, 18), badge, font=F_SM, fill=ACCENT)

    for gx in range(0, W, 40):
        d.line([(gx, 56), (gx, H)], fill=(28, 29, 34), width=1)
    for gy in range(56, H, 40):
        d.line([(0, gy), (W, gy)], fill=(28, 29, 34), width=1)

    pos = {n["id"]: n for n in nodes}
    for a, b in edges:
        na, nb = pos[a], pos[b]
        connect(
            d,
            na["x"] + na["w"],
            na["y"] + na["h"] // 2,
            nb["x"],
            nb["y"] + nb["h"] // 2,
        )
    for n in nodes:
        draw_node(d, n["x"], n["y"], n["w"], n["h"], n["title"], n["sub"], n["color"])

    d.text(
        (24, H - 28),
        "Community pattern · public n8n template library · orchestration portfolio proof",
        font=F_SM,
        fill=MUTED,
    )
    path = OUT / filename
    img.save(path, "PNG", optimize=True)
    print("wrote", path, path.stat().st_size)


make_canvas(
    "n8n-email-rag-canvas.png",
    "AI Email · Summarize & RAG Respond",
    "High ROI · Ops",
    [
        {"id": "t", "x": 40, "y": 120, "w": 220, "h": 64, "title": "Email Trigger", "sub": "IMAP / Gmail", "color": ACCENT},
        {"id": "p", "x": 320, "y": 120, "w": 220, "h": 64, "title": "Preprocess", "sub": "HTML → text", "color": CYAN},
        {"id": "c", "x": 600, "y": 80, "w": 220, "h": 64, "title": "Classify", "sub": "LLM categories", "color": PURPLE},
        {"id": "r", "x": 600, "y": 200, "w": 220, "h": 64, "title": "RAG Retrieve", "sub": "Company docs", "color": GREEN},
        {"id": "g", "x": 900, "y": 140, "w": 220, "h": 64, "title": "Draft Reply", "sub": "Grounded answer", "color": PURPLE},
        {"id": "h", "x": 1160, "y": 140, "w": 200, "h": 64, "title": "Human Gate", "sub": "Approve / send", "color": ACCENT},
        {"id": "s", "x": 900, "y": 320, "w": 220, "h": 64, "title": "Log & Sheet", "sub": "Audit trail", "color": CYAN},
    ],
    [("t", "p"), ("p", "c"), ("p", "r"), ("c", "g"), ("r", "g"), ("g", "h"), ("h", "s")],
)

make_canvas(
    "n8n-hubspot-enrich-canvas.png",
    "HubSpot Enrich · Personalized Outreach",
    "High ROI · Sales",
    [
        {"id": "hs", "x": 40, "y": 180, "w": 220, "h": 64, "title": "HubSpot Trigger", "sub": "New/updated contact", "color": ACCENT},
        {"id": "sc", "x": 340, "y": 100, "w": 220, "h": 64, "title": "Social Scrape", "sub": "LinkedIn / X", "color": CYAN},
        {"id": "en", "x": 340, "y": 260, "w": 220, "h": 64, "title": "Enrich Profile", "sub": "Firmographics", "color": GREEN},
        {"id": "ai", "x": 660, "y": 180, "w": 240, "h": 64, "title": "AI Personalize", "sub": "GPT outreach draft", "color": PURPLE},
        {"id": "qa", "x": 960, "y": 180, "w": 200, "h": 64, "title": "Quality Check", "sub": "Verify before send", "color": ACCENT},
        {"id": "out", "x": 1200, "y": 180, "w": 160, "h": 64, "title": "CRM + Send", "sub": "HubSpot / Email", "color": GREEN},
    ],
    [("hs", "sc"), ("hs", "en"), ("sc", "ai"), ("en", "ai"), ("ai", "qa"), ("qa", "out")],
)

make_canvas(
    "n8n-lead-research-canvas.png",
    "AI Lead Research · Personalized Email",
    "High ROI · GTM",
    [
        {"id": "sh", "x": 50, "y": 200, "w": 200, "h": 64, "title": "Sheets / Form", "sub": "Raw lead list", "color": ACCENT},
        {"id": "rs", "x": 320, "y": 120, "w": 220, "h": 64, "title": "Web Research", "sub": "Company + role", "color": CYAN},
        {"id": "sc", "x": 320, "y": 280, "w": 220, "h": 64, "title": "Score Fit", "sub": "ICP match LLM", "color": PURPLE},
        {"id": "em", "x": 620, "y": 200, "w": 240, "h": 64, "title": "Write Email", "sub": "Personalized copy", "color": GREEN},
        {"id": "vr", "x": 920, "y": 200, "w": 200, "h": 64, "title": "Verify", "sub": "Email + facts", "color": ACCENT},
        {"id": "dl", "x": 1180, "y": 200, "w": 180, "h": 64, "title": "Deliver", "sub": "Queue / Gmail", "color": GREEN},
    ],
    [("sh", "rs"), ("sh", "sc"), ("rs", "em"), ("sc", "em"), ("em", "vr"), ("vr", "dl")],
)

print("done")
