from pathlib import Path
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK
from docx.enum.section import WD_SECTION_START
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn


ROOT = Path(r"C:\Users\marti\Documents\ChatGPT\forat-engineering")
ASSETS = ROOT / "assets_sponsors"
OUT = ROOT / "Dossier_Patrocini_Forat_Engineering_2026.docx"

BLUE = "087FC1"
NAVY = "0B2545"
INK = "1B1F23"
MUTED = "5B6670"
LIGHT_BLUE = "EAF5FB"
LIGHT_GRAY = "F4F6F8"
WHITE = "FFFFFF"


def rgb(hex_color):
    return RGBColor.from_string(hex_color)


def set_font(run, size=11, color=INK, bold=False, italic=False, name="Calibri"):
    run.font.name = name
    run._element.get_or_add_rPr().rFonts.set(qn("w:ascii"), name)
    run._element.get_or_add_rPr().rFonts.set(qn("w:hAnsi"), name)
    run.font.size = Pt(size)
    run.font.color.rgb = rgb(color)
    run.bold = bold
    run.italic = italic


def set_cell_shading(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = tc_pr.find(qn("w:shd"))
    if shd is None:
        shd = OxmlElement("w:shd")
        tc_pr.append(shd)
    shd.set(qn("w:fill"), fill)


def set_cell_margins(cell, top=90, start=120, bottom=90, end=120):
    tc = cell._tc
    tc_pr = tc.get_or_add_tcPr()
    tc_mar = tc_pr.first_child_found_in("w:tcMar")
    if tc_mar is None:
        tc_mar = OxmlElement("w:tcMar")
        tc_pr.append(tc_mar)
    for m, v in (("top", top), ("start", start), ("bottom", bottom), ("end", end)):
        node = tc_mar.find(qn(f"w:{m}"))
        if node is None:
            node = OxmlElement(f"w:{m}")
            tc_mar.append(node)
        node.set(qn("w:w"), str(v))
        node.set(qn("w:type"), "dxa")


def set_table_geometry(table, widths_dxa, indent=120):
    table.autofit = False
    table.alignment = WD_TABLE_ALIGNMENT.LEFT
    tbl = table._tbl
    tbl_pr = tbl.tblPr
    tbl_w = tbl_pr.first_child_found_in("w:tblW")
    if tbl_w is None:
        tbl_w = OxmlElement("w:tblW")
        tbl_pr.append(tbl_w)
    tbl_w.set(qn("w:w"), str(sum(widths_dxa)))
    tbl_w.set(qn("w:type"), "dxa")
    tbl_ind = tbl_pr.first_child_found_in("w:tblInd")
    if tbl_ind is None:
        tbl_ind = OxmlElement("w:tblInd")
        tbl_pr.append(tbl_ind)
    tbl_ind.set(qn("w:w"), str(indent))
    tbl_ind.set(qn("w:type"), "dxa")
    grid = tbl.tblGrid
    for child in list(grid):
        grid.remove(child)
    for width in widths_dxa:
        col = OxmlElement("w:gridCol")
        col.set(qn("w:w"), str(width))
        grid.append(col)
    for row in table.rows:
        for idx, cell in enumerate(row.cells):
            tc_pr = cell._tc.get_or_add_tcPr()
            tc_w = tc_pr.first_child_found_in("w:tcW")
            if tc_w is None:
                tc_w = OxmlElement("w:tcW")
                tc_pr.append(tc_w)
            tc_w.set(qn("w:w"), str(widths_dxa[idx]))
            tc_w.set(qn("w:type"), "dxa")
            set_cell_margins(cell)


def set_table_borders(table, color="D7E3EA", size="6"):
    tbl_pr = table._tbl.tblPr
    borders = tbl_pr.first_child_found_in("w:tblBorders")
    if borders is None:
        borders = OxmlElement("w:tblBorders")
        tbl_pr.append(borders)
    for edge in ("top", "left", "bottom", "right", "insideH", "insideV"):
        tag = f"w:{edge}"
        node = borders.find(qn(tag))
        if node is None:
            node = OxmlElement(tag)
            borders.append(node)
        node.set(qn("w:val"), "single")
        node.set(qn("w:sz"), size)
        node.set(qn("w:space"), "0")
        node.set(qn("w:color"), color)


def set_cell_text(cell, text, size=10.5, color=INK, bold=False, align=WD_ALIGN_PARAGRAPH.LEFT):
    cell.text = ""
    p = cell.paragraphs[0]
    p.alignment = align
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(0)
    p.paragraph_format.line_spacing = 1.1
    r = p.add_run(text)
    set_font(r, size=size, color=color, bold=bold)
    cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER


def add_hyperlink(paragraph, text, url, color=BLUE):
    part = paragraph.part
    rid = part.relate_to(url, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", is_external=True)
    hyperlink = OxmlElement("w:hyperlink")
    hyperlink.set(qn("r:id"), rid)
    new_run = OxmlElement("w:r")
    rpr = OxmlElement("w:rPr")
    color_el = OxmlElement("w:color")
    color_el.set(qn("w:val"), color)
    rpr.append(color_el)
    underline = OxmlElement("w:u")
    underline.set(qn("w:val"), "single")
    rpr.append(underline)
    fonts = OxmlElement("w:rFonts")
    fonts.set(qn("w:ascii"), "Calibri")
    fonts.set(qn("w:hAnsi"), "Calibri")
    rpr.append(fonts)
    sz = OxmlElement("w:sz")
    sz.set(qn("w:val"), "22")
    rpr.append(sz)
    new_run.append(rpr)
    text_el = OxmlElement("w:t")
    text_el.text = text
    new_run.append(text_el)
    hyperlink.append(new_run)
    paragraph._p.append(hyperlink)
    return hyperlink


def set_picture_alt(run, title, description):
    for doc_pr in run._element.iter(qn("wp:docPr")):
        doc_pr.set("title", title)
        doc_pr.set("descr", description)


def mark_header_row(row):
    tr_pr = row._tr.get_or_add_trPr()
    if tr_pr.find(qn("w:tblHeader")) is None:
        tr_pr.append(OxmlElement("w:tblHeader"))


def add_logo(paragraph, width=1.55):
    run = paragraph.add_run()
    run.add_picture(str(ASSETS / "image26.png"), width=Inches(width))
    set_picture_alt(run, "Logotip de Forat Engineering", "Logotip de Forat Engineering")
    return run


def add_page_break(doc):
    p = doc.add_paragraph()
    p.add_run().add_break(WD_BREAK.PAGE)


def add_body(doc, text, after=8, align=WD_ALIGN_PARAGRAPH.JUSTIFY, color=INK, size=11):
    p = doc.add_paragraph(style="Normal")
    p.alignment = align
    p.paragraph_format.space_after = Pt(after)
    r = p.add_run(text)
    set_font(r, size=size, color=color)
    return p


def add_heading(doc, text, level=1, color=BLUE):
    p = doc.add_paragraph(style=f"Heading {level}")
    r = p.add_run(text)
    set_font(r, size={1: 19, 2: 13.5, 3: 11.5}[level], color=color, bold=True)
    return p


def add_kicker(doc, text):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(7)
    r = p.add_run(text.upper())
    set_font(r, size=9, color=BLUE, bold=True)
    return p


def add_bullet(doc, lead, rest=""):
    p = doc.add_paragraph(style="List Bullet")
    p.paragraph_format.left_indent = Inches(0.375)
    p.paragraph_format.first_line_indent = Inches(-0.194)
    p.paragraph_format.space_after = Pt(4)
    p.paragraph_format.line_spacing = 1.208
    r = p.add_run(lead)
    set_font(r, size=11, color=INK, bold=True)
    if rest:
        r2 = p.add_run(rest)
        set_font(r2, size=11, color=INK)
    return p


def add_caption(doc, text):
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_before = Pt(3)
    p.paragraph_format.space_after = Pt(8)
    r = p.add_run(text)
    set_font(r, size=8.5, color=MUTED, italic=True)
    return p


def add_callout(doc, title, text, fill=LIGHT_BLUE):
    table = doc.add_table(rows=1, cols=1)
    set_table_geometry(table, [9360], indent=120)
    set_table_borders(table, color="B9D9E8", size="8")
    cell = table.cell(0, 0)
    set_cell_shading(cell, fill)
    cell.text = ""
    p = cell.paragraphs[0]
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(3)
    r = p.add_run(title)
    set_font(r, size=11.5, color=NAVY, bold=True)
    p2 = cell.add_paragraph()
    p2.paragraph_format.space_before = Pt(0)
    p2.paragraph_format.space_after = Pt(0)
    p2.paragraph_format.line_spacing = 1.15
    r2 = p2.add_run(text)
    set_font(r2, size=10.5, color=INK)
    doc.add_paragraph().paragraph_format.space_after = Pt(1)
    return table


def setup_document(doc):
    section = doc.sections[0]
    section.page_width = Inches(8.5)
    section.page_height = Inches(11)
    section.top_margin = Inches(0.68)
    section.bottom_margin = Inches(0.62)
    section.left_margin = Inches(0.78)
    section.right_margin = Inches(0.78)
    section.header_distance = Inches(0.28)
    section.footer_distance = Inches(0.3)

    normal = doc.styles["Normal"]
    normal.font.name = "Calibri"
    normal._element.rPr.rFonts.set(qn("w:ascii"), "Calibri")
    normal._element.rPr.rFonts.set(qn("w:hAnsi"), "Calibri")
    normal.font.size = Pt(11)
    normal.font.color.rgb = rgb(INK)
    normal.paragraph_format.space_before = Pt(0)
    normal.paragraph_format.space_after = Pt(8)
    normal.paragraph_format.line_spacing = 1.333

    for level, size, before, after, color in [(1, 19, 18, 10, BLUE), (2, 13.5, 12, 6, BLUE), (3, 11.5, 8, 4, NAVY)]:
        style = doc.styles[f"Heading {level}"]
        style.font.name = "Calibri"
        style._element.rPr.rFonts.set(qn("w:ascii"), "Calibri")
        style._element.rPr.rFonts.set(qn("w:hAnsi"), "Calibri")
        style.font.size = Pt(size)
        style.font.bold = True
        style.font.color.rgb = rgb(color)
        style.paragraph_format.space_before = Pt(before)
        style.paragraph_format.space_after = Pt(after)
        style.paragraph_format.keep_with_next = True

    bullet = doc.styles["List Bullet"]
    bullet.font.name = "Calibri"
    bullet._element.rPr.rFonts.set(qn("w:ascii"), "Calibri")
    bullet._element.rPr.rFonts.set(qn("w:hAnsi"), "Calibri")
    bullet.font.size = Pt(11)
    bullet.paragraph_format.left_indent = Inches(0.375)
    bullet.paragraph_format.first_line_indent = Inches(-0.194)
    bullet.paragraph_format.space_after = Pt(4)
    bullet.paragraph_format.line_spacing = 1.208

    header = section.header
    hp = header.paragraphs[0]
    hp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    hp.paragraph_format.space_after = Pt(0)
    add_logo(hp, width=1.35)

    footer = section.footer
    fp = footer.paragraphs[0]
    fp.alignment = WD_ALIGN_PARAGRAPH.CENTER
    fp.paragraph_format.space_before = Pt(0)
    fp.paragraph_format.space_after = Pt(0)
    r = fp.add_run("FORAT ENGINEERING  ·  DOSSIER DE PATROCINI  ·  2026")
    set_font(r, size=8.5, color=MUTED, bold=True)


def cover(doc):
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_before = Pt(22)
    p.paragraph_format.space_after = Pt(20)
    add_logo(p, width=4.9)

    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_after = Pt(5)
    r = p.add_run("DOSSIER DE PATROCINI")
    set_font(r, size=26, color=NAVY, bold=True)

    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_after = Pt(9)
    r = p.add_run("Temporada 2026")
    set_font(r, size=15, color=BLUE, bold=True)

    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_after = Pt(22)
    r = p.add_run("Projectes STEM que converteixen la curiositat en impacte.")
    set_font(r, size=13, color=MUTED, italic=True)

    pic = doc.add_paragraph()
    pic.alignment = WD_ALIGN_PARAGRAPH.CENTER
    pic.paragraph_format.space_after = Pt(17)
    hero_run = pic.add_run()
    hero_run.add_picture(str(ASSETS / "image3.jpeg"), width=Inches(6.86))
    set_picture_alt(hero_run, "Equip de Forat Engineering en un esdeveniment", "Dos estudiants de Forat Engineering presenten el projecte davant d’un roll-up en una jornada STEM.")
    add_caption(doc, "Forat Engineering en una jornada de divulgació i competició STEM.")

    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_before = Pt(5)
    r = p.add_run("Associació d’estudiants de l’Institut Forat del Vent")
    set_font(r, size=11.5, color=NAVY, bold=True)
    p2 = doc.add_paragraph()
    p2.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p2.paragraph_format.space_after = Pt(0)
    r2 = p2.add_run("Cerdanyola del Vallès · Barcelona")
    set_font(r2, size=10.5, color=MUTED)


def executive_summary(doc):
    add_kicker(doc, "Una proposta per a empreses que volen deixar empremta")
    add_heading(doc, "Impulsar talent jove també és innovar", 1)
    add_body(doc, "Forat Engineering és una associació d’estudiants de l’Institut Forat del Vent que transforma l’aprenentatge STEM en projectes reals. Dissenyem, construïm, provem i expliquem solucions que ens porten de l’aula a competicions nacionals i internacionals.")
    add_callout(doc, "La proposta", "Busquem empreses que vulguin fer possible la temporada 2026 amb suport econòmic, material o tècnic. A canvi, oferim una col·laboració visible, propera i alineada amb el desenvolupament del talent científic i tecnològic.")
    add_heading(doc, "Tres proves del que ja hem aconseguit", 2)
    table = doc.add_table(rows=2, cols=3)
    set_table_geometry(table, [3120, 3120, 3120], indent=120)
    set_table_borders(table, color="C9DDE8", size="7")
    facts = [
        ("2 edicions", "consecutives amb equips premiats a CanSat."),
        ("+9 km", "d’altura assolits amb una càrrega útil a la Spaceport America Cup."),
        ("+500 equips", "superats a la Lliga de Debat de Secundària de la Xarxa Vives."),
    ]
    for i, (big, small) in enumerate(facts):
        cell = table.cell(0, i)
        set_cell_shading(cell, BLUE)
        set_cell_text(cell, big, size=18, color=WHITE, bold=True, align=WD_ALIGN_PARAGRAPH.CENTER)
        cell2 = table.cell(1, i)
        set_cell_shading(cell2, LIGHT_GRAY)
        set_cell_text(cell2, small, size=9.8, color=INK, align=WD_ALIGN_PARAGRAPH.CENTER)
    add_body(doc, "La nostra ambició és continuar desenvolupant projectes exigents, compartir coneixement amb altres estudiants i construir relacions duradores amb empreses que apostin pel futur.", after=0)


def who_we_are(doc):
    add_kicker(doc, "01 · Qui som")
    add_heading(doc, "Aprendre fent. Competir amb propòsit.", 1)
    add_body(doc, "A Forat Engineering, els estudiants portem les idees més enllà de les aules. Treballem en equips multidisciplinaris, prenem decisions tècniques, documentem els resultats i aprenem dels errors. El projecte és el vehicle; el talent que es desenvolupa pel camí és l’impacte.")
    add_heading(doc, "El nostre model", 2)
    add_bullet(doc, "Aprenentatge pràctic. ", "Electrònica, programació, mecànica, comunicacions, anàlisi de dades i presentació de projectes.")
    add_bullet(doc, "Mentoria i comunitat. ", "Exalumnes i persones expertes ens ajuden a superar reptes i a consolidar el coneixement.")
    add_bullet(doc, "Exigència i visibilitat. ", "Competicions, esdeveniments i divulgació ens obliguen a treballar amb objectius reals i terminis reals.")
    add_heading(doc, "On volem generar impacte", 2)
    table = doc.add_table(rows=1, cols=3)
    set_table_geometry(table, [3120, 3120, 3120], indent=120)
    set_table_borders(table, color="C9DDE8", size="7")
    for i, (title, body) in enumerate([
        ("Ciència aplicada", "Missions i prototips que converteixen preguntes en dades."),
        ("Medi ambient", "Projectes que ens ajuden a entendre i protegir l’entorn."),
        ("Prevenció", "Tecnologia orientada a detectar riscos i anticipar problemes."),
    ]):
        cell = table.cell(0, i)
        set_cell_shading(cell, LIGHT_BLUE if i != 1 else LIGHT_GRAY)
        cell.text = ""
        p = cell.paragraphs[0]
        p.paragraph_format.space_after = Pt(4)
        r = p.add_run(title)
        set_font(r, size=11.5, color=NAVY, bold=True)
        p2 = cell.add_paragraph()
        p2.paragraph_format.space_after = Pt(0)
        p2.paragraph_format.line_spacing = 1.1
        r2 = p2.add_run(body)
        set_font(r2, size=10, color=INK)
    pic = doc.add_paragraph()
    pic.alignment = WD_ALIGN_PARAGRAPH.CENTER
    pic.paragraph_format.space_before = Pt(14)
    pic.paragraph_format.space_after = Pt(0)
    team_run = pic.add_run()
    team_run.add_picture(str(ASSETS / "image21.jpeg"), width=Inches(5.05))
    set_picture_alt(team_run, "Equip de Forat Engineering", "Quatre membres de l’equip de Forat Engineering durant una activitat de competició i divulgació.")
    add_caption(doc, "Equip de Forat Engineering durant una activitat de competició i divulgació.")


def current_project(doc):
    add_kicker(doc, "02 · Projecte actual")
    add_heading(doc, "CanSat modular: una mateixa base, moltes missions", 1)
    add_body(doc, "El projecte actual parteix d’una idea senzilla: separar el sistema de navegació del mòdul científic. D’aquesta manera, una mateixa base pot integrar paracaigudes, telemetria, posicionament i control, mentre que cada missió incorpora els sensors i l’experiment que necessita.")
    add_body(doc, "Aquesta arquitectura redueix la necessitat de repetir el desenvolupament del sistema de navegació i obre la porta a prototips més reutilitzables, més accessibles i més fàcils d’adaptar a noves preguntes científiques.")
    pics = doc.add_table(rows=1, cols=2)
    set_table_geometry(pics, [4680, 4680], indent=120)
    set_table_borders(pics, color=WHITE, size="0")
    for i, name in enumerate(["image4.jpeg", "image5.jpeg"]):
        cell = pics.cell(0, i)
        cell.text = ""
        p = cell.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        board_run = p.add_run()
        board_run.add_picture(str(ASSETS / name), width=Inches(3.13))
        set_picture_alt(board_run, "Disseny de la placa PCB", "Vista del disseny de la placa PCB del sistema de navegació i control del CanSat.")
    add_caption(doc, "Disseny de la placa PCB del sistema de navegació i control.")
    add_heading(doc, "Què aporta el disseny", 2)
    add_bullet(doc, "Integració. ", "Telemetria, posicionament, control i comunicació en una arquitectura compacta.")
    add_bullet(doc, "Modularitat. ", "Mòduls científics intercanviables segons la missió i els sensors necessaris.")
    add_bullet(doc, "Reutilització. ", "Una base preparada per a diferents experiments i iteracions de l’equip.")
    add_callout(doc, "Per què és interessant per a un patrocinador", "El projecte dona visibilitat a una col·laboració tècnica real: components, fabricació, instrumentació, programari o mentoria poden tenir una aplicació concreta dins del prototip.", fill=LIGHT_GRAY)


def track_record(doc):
    add_kicker(doc, "03 · Resultats")
    add_heading(doc, "El que ja hem demostrat", 1)
    add_body(doc, "La nostra proposta de futur es construeix sobre resultats que ja podem ensenyar. Hem treballat en projectes espacials, hem competit fora de l’entorn local i hem après a explicar el que fem davant de públic, mitjans i altres equips.")
    items = [
        ("CanSat", "En dues edicions consecutives, els nostres equips han estat premiats per les seves missions científiques i la seva capacitat tècnica.", "https://www.foratengineering.com/blog-entry/que-es-el-cansat"),
        ("Spaceport America Cup", "Amb Cosmic Research, hem participat en una competició internacional i hem llançat una càrrega útil a més de 9 km d’altura.", "https://www.foratengineering.com/blog-entry/colaboracion-forat-engineering-y-cosmic-research-impulsando-el-futuro-espacial"),
        ("Lliga de Debat", "El nostre equip va superar més de 500 equips de diverses comunitats autònomes i es va proclamar campió de la Lliga de Debat de Secundària de la Xarxa Vives.", "https://www.youtube.com/live/8jainxOjVl0?si=CclSQpowBK-_3g8t&t=84"),
    ]
    table = doc.add_table(rows=1, cols=2)
    set_table_geometry(table, [2500, 6860], indent=120)
    set_table_borders(table, color="C9DDE8", size="7")
    mark_header_row(table.rows[0])
    set_cell_shading(table.cell(0, 0), BLUE)
    set_cell_shading(table.cell(0, 1), BLUE)
    set_cell_text(table.cell(0, 0), "Àmbit", size=10.5, color=WHITE, bold=True)
    set_cell_text(table.cell(0, 1), "Resultat", size=10.5, color=WHITE, bold=True)
    for idx, (title, body, url) in enumerate(items, start=1):
        row = table.add_row()
        cell0, cell1 = row.cells
        set_cell_shading(cell0, LIGHT_BLUE if idx % 2 else LIGHT_GRAY)
        set_cell_shading(cell1, LIGHT_BLUE if idx % 2 else LIGHT_GRAY)
        set_cell_text(cell0, title, size=11, color=NAVY, bold=True)
        cell1.text = ""
        p = cell1.paragraphs[0]
        p.paragraph_format.space_after = Pt(0)
        r = p.add_run(body + " ")
        set_font(r, size=10.2, color=INK)
        add_hyperlink(p, "Veure el projecte", url)
    set_table_geometry(table, [2500, 6860], indent=120)
    add_heading(doc, "Una cultura que es queda", 2)
    add_body(doc, "Molts estudiants que han passat per Forat Engineering continuen vinculats a l’associació com a mentors. Aquesta continuïtat ens permet conservar el coneixement, multiplicar l’impacte i oferir un entorn de creixement entre iguals.")
    add_callout(doc, "“Forat Engineering em va ajudar a entendre que l’enginyeria no és només teoria: és pràctica, experimentar i aprendre dels errors.”", "Lucía Giménez · mentora i alumna", fill=LIGHT_BLUE)


def partnership(doc):
    add_kicker(doc, "04 · Col·laboració")
    add_heading(doc, "Una col·laboració amb retorn", 1)
    add_body(doc, "Volem que el patrocini sigui una relació útil per a les dues parts. Per això proposem adaptar la col·laboració al perfil de cada empresa: des d’una aportació econòmica fins a components, fabricació, coneixement o activitats amb l’equip.")
    add_heading(doc, "Tres maneres de sumar-s’hi", 2)
    options = [
        ("Suport econòmic", "Per cobrir materials, fabricació, inscripcions, desplaçaments i participació en competicions."),
        ("Suport en espècie", "Components electrònics, PCB, mecanitzat, impressió 3D, eines, logística o material de laboratori."),
        ("Coneixement i talent", "Mentoria, revisions de disseny, xerrades, visites tècniques i connexió amb professionals."),
    ]
    table = doc.add_table(rows=1, cols=3)
    set_table_geometry(table, [3120, 3120, 3120], indent=120)
    set_table_borders(table, color="C9DDE8", size="7")
    for i, (title, body) in enumerate(options):
        cell = table.cell(0, i)
        set_cell_shading(cell, LIGHT_BLUE if i != 2 else LIGHT_GRAY)
        cell.text = ""
        p = cell.paragraphs[0]
        p.paragraph_format.space_after = Pt(4)
        r = p.add_run(title)
        set_font(r, size=11.5, color=NAVY, bold=True)
        p2 = cell.add_paragraph()
        p2.paragraph_format.space_after = Pt(0)
        p2.paragraph_format.line_spacing = 1.1
        r2 = p2.add_run(body)
        set_font(r2, size=10, color=INK)
    add_heading(doc, "Què oferim al patrocinador", 2)
    table2 = doc.add_table(rows=1, cols=2)
    set_table_geometry(table2, [2600, 6760], indent=120)
    set_table_borders(table2, color="C9DDE8", size="7")
    mark_header_row(table2.rows[0])
    for c in table2.rows[0].cells:
        set_cell_shading(c, BLUE)
    set_cell_text(table2.cell(0, 0), "Retorn", size=10.5, color=WHITE, bold=True)
    set_cell_text(table2.cell(0, 1), "Exemples de lliurables", size=10.5, color=WHITE, bold=True)
    returns = [
        ("Visibilitat", "Logotip en material d’equip, roll-ups, web i altres suports acordats."),
        ("Contingut", "Mencions i peces de contingut al voltant de fites, competicions i projectes."),
        ("Activació", "Demostracions, visites o espais perquè l’empresa connecti amb l’equip i la comunitat."),
        ("Seguiment", "Actualitzacions del projecte i resum final de l’activitat i la visibilitat generada."),
    ]
    for idx, (label, detail) in enumerate(returns, start=1):
        row = table2.add_row()
        for cell in row.cells:
            set_cell_shading(cell, LIGHT_BLUE if idx % 2 else LIGHT_GRAY)
        set_cell_text(row.cells[0], label, size=10.5, color=NAVY, bold=True)
        set_cell_text(row.cells[1], detail, size=10.2, color=INK)
    set_table_geometry(table2, [2600, 6760], indent=120)


def next_steps(doc):
    add_kicker(doc, "05 · La proposta")
    add_heading(doc, "Construïm la col·laboració a mida", 1)
    add_body(doc, "Cada empresa té objectius diferents. En una primera conversa podem concretar l’abast del suport, els actius que activarem i el calendari de la temporada. La proposta final pot combinar aportació econòmica, material i participació de l’equip de l’empresa.")
    add_heading(doc, "Què concretarem junts", 2)
    for lead, rest in [
        ("Objectiu de la col·laboració. ", "Quin projecte o activitat volem fer possible i quin impacte volem aconseguir."),
        ("Actius i visibilitat. ", "On apareixerà la marca, quin contingut produirem i quines activacions tenen sentit."),
        ("Calendari i seguiment. ", "Quines fites compartirem i com informarem del progrés i dels resultats."),
        ("Continuïtat. ", "Com podem convertir una aportació puntual en una relació de llarg termini amb Forat Engineering."),
    ]:
        add_bullet(doc, lead, rest)
    add_callout(doc, "No busquem només un logotip.", "Busquem aliats que ens ajudin a construir, provar i compartir tecnologia amb una nova generació d’estudiants.", fill=LIGHT_BLUE)
    pic = doc.add_paragraph()
    pic.alignment = WD_ALIGN_PARAGRAPH.CENTER
    pic.paragraph_format.space_before = Pt(12)
    pic.paragraph_format.space_after = Pt(0)
    event_run = pic.add_run()
    event_run.add_picture(str(ASSETS / "image16.jpeg"), width=Inches(5.05))
    set_picture_alt(event_run, "Activitat de divulgació de Forat Engineering", "Membres de Forat Engineering mostren els seus projectes en una activitat oberta al públic.")
    add_caption(doc, "La visibilitat és més valuosa quan va acompanyada d’una experiència compartida.")


def contact(doc):
    add_kicker(doc, "06 · Contacte")
    add_heading(doc, "Parlem?", 1)
    add_body(doc, "Si la vostra empresa vol impulsar el talent STEM, donar suport a un projecte tècnic o explorar una col·laboració a mida, ens encantaria presentar-vos Forat Engineering i explicar-vos què estem construint aquesta temporada.")
    table = doc.add_table(rows=4, cols=2)
    set_table_geometry(table, [2200, 7160], indent=120)
    set_table_borders(table, color="C9DDE8", size="7")
    contacts = [
        ("Persona de contacte", "Martí Carrasco · Fundador i president"),
        ("Correu", "marti.carrasco@foratengineering.com"),
        ("Telèfon", "+34 621 21 69 08"),
        ("Web i xarxes", "foratengineering.com · @foratengineering"),
    ]
    for i, (label, value) in enumerate(contacts):
        for cell in table.rows[i].cells:
            set_cell_shading(cell, LIGHT_BLUE if i % 2 == 0 else LIGHT_GRAY)
        set_cell_text(table.cell(i, 0), label, size=10.5, color=NAVY, bold=True)
        table.cell(i, 1).text = ""
        p = table.cell(i, 1).paragraphs[0]
        p.paragraph_format.space_after = Pt(0)
        if label == "Correu":
            add_hyperlink(p, value, "mailto:marti.carrasco@foratengineering.com")
        elif label == "Web i xarxes":
            add_hyperlink(p, "foratengineering.com", "https://www.foratengineering.com")
            p.add_run(" · ")
            add_hyperlink(p, "@foratengineering", "https://www.instagram.com/foratengineering/")
        else:
            r = p.add_run(value)
            set_font(r, size=10.5, color=INK)
    add_heading(doc, "Gràcies per impulsar el futur", 2)
    add_body(doc, "Forat Engineering · Associació d’estudiants de l’Institut Forat del Vent · Cerdanyola del Vallès, Barcelona", after=0, align=WD_ALIGN_PARAGRAPH.LEFT, color=MUTED, size=10)


def build():
    doc = Document()
    setup_document(doc)
    cover(doc)
    add_page_break(doc)
    executive_summary(doc)
    add_page_break(doc)
    who_we_are(doc)
    add_page_break(doc)
    current_project(doc)
    add_page_break(doc)
    track_record(doc)
    add_page_break(doc)
    partnership(doc)
    add_page_break(doc)
    next_steps(doc)
    add_page_break(doc)
    contact(doc)
    doc.core_properties.title = "Dossier de patrocini · Forat Engineering · Temporada 2026"
    doc.core_properties.subject = "Proposta de col·laboració per a empreses"
    doc.core_properties.author = "Forat Engineering"
    doc.save(str(OUT))
    print(OUT)


if __name__ == "__main__":
    build()
