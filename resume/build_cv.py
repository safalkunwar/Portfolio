from pathlib import Path

from docx import Document
from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import BaseDocTemplate, Frame, FrameBreak, PageTemplate, Paragraph, Spacer


ROOT = Path(__file__).resolve().parents[1]
DOCX_PATH = ROOT / "resume" / "Safal-Kunwar-Resume.docx"
PDF_PATH = ROOT / "client" / "public" / "cv" / "safal-kunwar-cv.pdf"

NAVY = "182633"
TEAL = "69D1C5"
INK = "20313D"
MUTED = "697985"
PAPER = "F7F6F2"

PORTFOLIO = "https://safal9.com.np"
GITHUB = "https://github.com/safalkunwar"
LINKEDIN = "https://www.linkedin.com/in/safalkunwar/"
MANUS_CERT = "https://academy.manus.im/certificate/manus-advanced-certificate-f7479f52-930e-4192-8798-7079f3a2604d"

SIDEBAR = [
    ("BASED IN", ["Nepal"]),
    ("ONLINE", [
        ("Portfolio", PORTFOLIO),
        ("GitHub", GITHUB),
        ("LinkedIn", LINKEDIN),
    ]),
    ("TECHNOLOGIES", [
        "TypeScript · JavaScript",
        "React · Next.js · Vite",
        "Tailwind CSS · Framer Motion",
        "Node.js · Express · Firebase · MySQL",
        "Git · GitHub Actions · Vercel · Leaflet",
    ]),
    ("EDUCATION", [
        "Bachelor of Information Technology (BIT) — Graduate",
        "Civil Engineering / Sub-Engineering background",
    ]),
    ("CERTIFICATES", [
        "IDP IELTS Train the Trainer Workshop",
        ("Manus Advanced Certificate · May 3, 2026 · Verify", MANUS_CERT),
    ]),
]

MAIN = [
    ("PROFILE", [
        "Information Technology graduate with a Civil Engineering background. Builds practical web projects and explores AI, research, and clear ways to solve everyday problems.",
    ]),
    ("EXPERIENCE", [
        ("PTE & English language teaching", "Approximately two years of teaching and PTE preparation, with a focus on practice, clear feedback, and student communication."),
        ("Trustworthy AI in Medical Diagnostics · Xten", "Internship / research work examining the reliability and limitations of AI in medical diagnostics."),
    ]),
    ("SELECTED PROJECTS", [
        ("SATHI", "A Nepal-focused platform for travelers to connect with local companions for cultural outings, tea spots, and hikes.  ·  React, TypeScript, Firebase, Leaflet"),
        ("PTE Practice Platform", "Practice for PTE-style tasks with AI-assisted scoring, feedback, and skill diagnostics.  ·  React, TypeScript, Express, MySQL"),
        ("Lingua Class", "Language-learning app with lessons, flashcards, speech exercises, and classroom features.  ·  Next.js, TypeScript, Tailwind CSS, Framer Motion"),
    ]),
    ("RESEARCH", [
        ("Will You Trust Your Life with AI?", "Independent narrative literature review on trust, reliability, and limitations in AI-assisted medical diagnosis."),
    ]),
    ("ATHLETICS", [
        "Position holder in university-level 400 m and 800 m races.",
    ]),
]


def docx_cell_shading(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shading = OxmlElement("w:shd")
    shading.set(qn("w:fill"), fill)
    tc_pr.append(shading)


def docx_cell_margins(cell, top=100, start=145, bottom=95, end=145):
    tc = cell._tc
    tc_pr = tc.get_or_add_tcPr()
    margins = OxmlElement("w:tcMar")
    for edge, value in (("top", top), ("start", start), ("bottom", bottom), ("end", end)):
        node = OxmlElement(f"w:{edge}")
        node.set(qn("w:w"), str(value))
        node.set(qn("w:type"), "dxa")
        margins.append(node)
    tc_pr.append(margins)


def docx_borderless(table):
    tbl_pr = table._tbl.tblPr
    borders = OxmlElement("w:tblBorders")
    for edge in ("top", "left", "bottom", "right", "insideH", "insideV"):
        element = OxmlElement(f"w:{edge}")
        element.set(qn("w:val"), "nil")
        borders.append(element)
    tbl_pr.append(borders)


def docx_run(paragraph, text, *, size=8, color=INK, bold=False, font="Aptos"):
    run = paragraph.add_run(text)
    run.font.name = font
    run._element.get_or_add_rPr().rFonts.set(qn("w:ascii"), font)
    run._element.get_or_add_rPr().rFonts.set(qn("w:hAnsi"), font)
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.color.rgb = RGBColor.from_string(color)
    return run


def docx_link(paragraph, label, url, *, size=6.8, color="F1F4F6"):
    relationship_id = paragraph.part.relate_to(
        url,
        "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink",
        is_external=True,
    )
    hyperlink = OxmlElement("w:hyperlink")
    hyperlink.set(qn("r:id"), relationship_id)
    run = OxmlElement("w:r")
    props = OxmlElement("w:rPr")
    font = OxmlElement("w:rFonts")
    font.set(qn("w:ascii"), "Aptos")
    font.set(qn("w:hAnsi"), "Aptos")
    props.append(font)
    size_node = OxmlElement("w:sz")
    size_node.set(qn("w:val"), str(int(size * 2)))
    props.append(size_node)
    color_node = OxmlElement("w:color")
    color_node.set(qn("w:val"), color)
    props.append(color_node)
    run.append(props)
    text_node = OxmlElement("w:t")
    text_node.text = label
    run.append(text_node)
    hyperlink.append(run)
    paragraph._p.append(hyperlink)


def docx_para(container, text="", *, size=8, color=INK, bold=False, before=0, after=2, line=1.04, font="Aptos"):
    p = container.add_paragraph()
    p.paragraph_format.space_before = Pt(before)
    p.paragraph_format.space_after = Pt(after)
    p.paragraph_format.line_spacing = line
    docx_run(p, text, size=size, color=color, bold=bold, font=font)
    return p


def build_docx():
    doc = Document()
    section = doc.sections[0]
    section.page_width = Inches(8.27)
    section.page_height = Inches(11.69)
    section.top_margin = Inches(0.35)
    section.bottom_margin = Inches(0.35)
    section.left_margin = Inches(0.38)
    section.right_margin = Inches(0.38)
    section.header_distance = Inches(0.15)
    section.footer_distance = Inches(0.15)
    doc.core_properties.title = "Safal Kunwar — Resume"
    doc.core_properties.subject = "Professional profile and selected work"
    doc.core_properties.author = ""
    doc.core_properties.keywords = "resume, portfolio, software development"

    header = doc.add_table(rows=1, cols=1)
    header.autofit = False
    header.columns[0].width = Inches(7.50)
    docx_borderless(header)
    head = header.cell(0, 0)
    docx_cell_shading(head, NAVY)
    docx_cell_margins(head, top=175, start=235, bottom=155, end=190)
    p = head.paragraphs[0]
    p.paragraph_format.space_after = Pt(2)
    docx_run(p, "SAFAL KUNWAR", size=24, color="FFFFFF", bold=True)
    p = head.add_paragraph()
    p.paragraph_format.space_after = Pt(0)
    docx_run(p, "INFORMATION TECHNOLOGY  ·  SOFTWARE DEVELOPMENT  ·  AI RESEARCH", size=8.1, color=TEAL, bold=True)

    gap = doc.add_paragraph()
    gap.paragraph_format.space_after = Pt(0)
    gap.paragraph_format.line_spacing = 0.65
    docx_run(gap, " ", size=3)

    columns = doc.add_table(rows=1, cols=2)
    columns.autofit = False
    columns.columns[0].width = Inches(2.05)
    columns.columns[1].width = Inches(5.45)
    docx_borderless(columns)
    left, right = columns.rows[0].cells
    left.width = Inches(2.05)
    right.width = Inches(5.45)
    left.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.TOP
    right.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.TOP
    docx_cell_shading(left, NAVY)
    docx_cell_shading(right, PAPER)
    docx_cell_margins(left, top=175, start=190, bottom=140, end=175)
    docx_cell_margins(right, top=160, start=230, bottom=140, end=205)

    # Reuse the first paragraph in each cell to keep the layout compact.
    left.paragraphs[0].paragraph_format.space_after = Pt(0)
    right.paragraphs[0].paragraph_format.space_after = Pt(0)
    first_left = True
    for heading, items in SIDEBAR:
        docx_para(left, heading, size=7, color=TEAL, bold=True, before=9 if not first_left else 0, after=4)
        first_left = False
        for item in items:
            if isinstance(item, tuple):
                label, url = item
                p = left.add_paragraph()
                p.paragraph_format.space_after = Pt(4)
                p.paragraph_format.line_spacing = 1.0
                docx_link(p, label, url, size=6.8)
            else:
                docx_para(left, item, size=7.15, color="F1F4F6", after=4, line=1.02)

    first_right = True
    for heading, entries in MAIN:
        docx_para(right, heading, size=8.8, color="087D75", bold=True, before=8 if not first_right else 0, after=3)
        first_right = False
        for entry in entries:
            if isinstance(entry, tuple):
                title, description = entry
                docx_para(right, title, size=9, color=INK, bold=True, after=1, line=1.0)
                docx_para(right, description, size=8, color="3F505B", after=4, line=1.04)
            else:
                docx_para(right, entry, size=8, color="3F505B", after=3, line=1.04)

    footer = section.footer.paragraphs[0]
    footer.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    footer.paragraph_format.space_before = Pt(0)
    footer.paragraph_format.space_after = Pt(0)
    docx_run(footer, "Safal Kunwar  ·  safal9.com.np", size=7, color=MUTED)
    DOCX_PATH.parent.mkdir(parents=True, exist_ok=True)
    doc.save(DOCX_PATH)


def make_pdf_styles():
    common = getSampleStyleSheet()
    return {
        "side_heading": ParagraphStyle("SideHeading", parent=common["Normal"], fontName="Helvetica-Bold", fontSize=7.8, leading=9.5, textColor=colors.HexColor("#" + TEAL), spaceBefore=10, spaceAfter=4, uppercase=True),
        "side_body": ParagraphStyle("SideBody", parent=common["Normal"], fontName="Helvetica", fontSize=7.9, leading=10.2, textColor=colors.HexColor("#F1F4F6"), spaceAfter=5),
        "side_link": ParagraphStyle("SideLink", parent=common["Normal"], fontName="Helvetica", fontSize=7.5, leading=9.8, textColor=colors.HexColor("#F1F4F6"), spaceAfter=5, wordWrap="CJK"),
        "main_heading": ParagraphStyle("MainHeading", parent=common["Normal"], fontName="Helvetica-Bold", fontSize=9.5, leading=11.8, textColor=colors.HexColor("#087D75"), spaceBefore=12, spaceAfter=4, uppercase=True),
        "main_title": ParagraphStyle("MainTitle", parent=common["Normal"], fontName="Helvetica-Bold", fontSize=10, leading=12.2, textColor=colors.HexColor("#" + INK), spaceAfter=1.5),
        "main_body": ParagraphStyle("MainBody", parent=common["Normal"], fontName="Helvetica", fontSize=9.1, leading=12, textColor=colors.HexColor("#3F505B"), spaceAfter=6),
    }


def draw_page(canvas, doc):
    width, height = A4
    margin = 28
    left_width = 148
    header_height = 87
    body_bottom = 27
    canvas.saveState()
    canvas.setFillColor(colors.HexColor("#" + PAPER))
    canvas.rect(0, 0, width, height, fill=1, stroke=0)
    canvas.setFillColor(colors.HexColor("#" + NAVY))
    canvas.rect(0, height - header_height, width, header_height, fill=1, stroke=0)
    canvas.rect(margin, body_bottom, left_width, height - header_height - body_bottom, fill=1, stroke=0)
    canvas.setFillColor(colors.white)
    canvas.setFont("Helvetica-Bold", 24)
    canvas.drawString(margin + 8, height - 39, "SAFAL KUNWAR")
    canvas.setFillColor(colors.HexColor("#" + TEAL))
    canvas.setFont("Helvetica-Bold", 8)
    canvas.drawString(margin + 9, height - 58, "INFORMATION TECHNOLOGY  ·  SOFTWARE DEVELOPMENT  ·  AI RESEARCH")
    canvas.setFillColor(colors.HexColor("#B9C5CD"))
    canvas.setFont("Helvetica", 7.5)
    canvas.drawRightString(width - margin, height - 75, "NEPAL  /  SAFAL9.COM.NP")
    canvas.restoreState()


def build_pdf():
    PDF_PATH.parent.mkdir(parents=True, exist_ok=True)
    page_width, page_height = A4
    margin = 28
    left_width = 148
    gap = 18
    body_bottom = 27
    body_top = page_height - 87 - 10
    body_height = body_top - body_bottom
    left_frame = Frame(margin + 9, body_bottom + 7, left_width - 18, body_height - 14, leftPadding=0, rightPadding=0, topPadding=4, bottomPadding=0, id="sidebar")
    right_x = margin + left_width + gap
    right_width = page_width - margin - right_x
    right_frame = Frame(right_x, body_bottom + 7, right_width, body_height - 14, leftPadding=0, rightPadding=0, topPadding=4, bottomPadding=0, id="main")
    document = BaseDocTemplate(str(PDF_PATH), pagesize=A4, leftMargin=margin, rightMargin=margin, topMargin=87, bottomMargin=body_bottom, title="Safal Kunwar — Resume", author="", subject="Professional profile and selected work")
    document.addPageTemplates([PageTemplate(id="resume", frames=[left_frame, right_frame], onPage=draw_page)])
    styles = make_pdf_styles()
    story = []
    for heading, items in SIDEBAR:
        story.append(Paragraph(heading, styles["side_heading"]))
        for item in items:
            if isinstance(item, tuple):
                label, url = item
                story.append(Paragraph(f'<link href="{url}" color="#F1F4F6">{label}</link>', styles["side_link"]))
            else:
                story.append(Paragraph(item.replace("&", "&amp;"), styles["side_body"]))
    story.append(FrameBreak())
    for heading, entries in MAIN:
        story.append(Paragraph(heading, styles["main_heading"]))
        for entry in entries:
            if isinstance(entry, tuple):
                title, description = entry
                story.append(Paragraph(title, styles["main_title"]))
                story.append(Paragraph(description.replace("&", "&amp;"), styles["main_body"]))
            else:
                story.append(Paragraph(entry, styles["main_body"]))
    document.build(story)


if __name__ == "__main__":
    build_docx()
    build_pdf()
    print(f"Wrote {DOCX_PATH}")
    print(f"Wrote {PDF_PATH}")
