from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from pathlib import Path
from datetime import datetime

out = Path(r'outputs/01a0d976-cac4-7a93-b771-8776c2e4073f')
out.mkdir(parents=True, exist_ok=True)
items = [
('2023','04/04/2023','Premsa local · Tot Cerdanyola',"Alumnes de l'Institut Forat del Vent participen en un concurs de l'Agència Espacial Europea",'Presenta l’equip Forat Engineering i el seu CanSat, pensat per detectar gasos nocius i mesurar dades de l’aire durant el descens.','https://www.totcerdanyola.cat/actualitat/societat/alumnes-institut-forat-vent-participen-en-concurs-agencia-espacial-europea_2181057102.html','Premsa'),
('2023','Maig 2023 · dia no indicat','Podcast educatiu · ValdeSpace / Radio Valdespartera','CanSat. Entrevista al equipo ForatEngineering de Cataluña','Entrevista en podcast feta per l’equip ValdeSpace a Forat Engineering en el marc del CanSat. La pàgina consultada és de maig de 2023 i no mostra el dia exacte.','https://comosuenannuestrastradiciones1.blogspot.com/2023/05/','Podcast'),
('2024','21/05/2024','Comunicació institucional · ESEIAAT-UPC',"Cosmic Research de l’ESEIAAT de la UPC, el primer equip espanyol admès a l’Spaceport Amèrica Cup amb el coet ‘LUCID’",'Explica que Forat Engineering va dissenyar un experiment de lectura de gasos integrat a la càrrega útil del coet LUCID.','https://eseiaat.upc.edu/ca/noticies/cosmic-research-de-eseiaat-de-la-upc-el-primer-equip-espanyol-admes-a-spaceport-america-cup-amb-el-coet-lucid','Institucional'),
('2024','27/05/2024','Premsa local · Tot Cerdanyola',"Un experiment de l'INS Forat del Vent, al primer coet de l'Estat en arribar a una competició mundial",'Reportatge sobre la col·laboració de Forat Engineering amb Cosmic Research: el CubeSat escolar i un experiment de lectura de gasos per al vol del coet LUCID.','https://www.totcerdanyola.cat/actualitat/experiment-ins-forat-vent-primer-coet-estat-en-arribar-competicio-mundial_2198410102.html','Premsa'),
('2025','03/04/2025','Comunicació institucional · Polítiques Digitals, Generalitat',"L'equip NovaSat25 de l'Institut Bernat el Ferrer guanya la final catalana del CanSat 2025",'La nota anuncia el resultat de la final catalana i identifica Forat Engineering com a guanyador del premi a la millor missió científica.','https://politiquesdigitals.gencat.cat/ca/detalls/Noticia/Equip-guanyador-final-catalana-CanSat2025','Institucional'),
('2025','08/04/2025','Comunicació institucional · Unió Europea i Acció Exterior, Generalitat',"L’equip de NovaSat25 de l’Institut Bernat el Ferrer guanya la final catalana del CanSat 2025",'Reedició institucional de la informació del CanSat 2025; esmenta Forat Engineering com a premiat per la millor missió científica.','https://exteriors.gencat.cat/ca/ambits-dactuacio/afers_exteriors/ue/fons_europeus/detalls/noticia/20250408_novasat25','Institucional'),
('2025','30/05/2025','Comunicació institucional · Recerca i Universitats, Generalitat',"L’Institut Bernat el Ferrer guanya la final catalana del CanSat 2025 amb un satèl·lit que mesura radiació",'Recull els resultats de la cinquena edició i el premi a la millor missió científica per a Forat Engineering.','https://recercaiuniversitats.gencat.cat/ca/detalls/noticia/LInstitut-Bernat-el-Ferrer-guanya-la-final-catalana-del-CanSat-2025-amb-un-satellit-que-mesura-radiacio','Institucional'),
('2026','22/04/2026','Comunicació institucional · ESEIAAT-UPC',"Arriba la gran final catalana del concurs CanSat, de l’Agència Espacial Europea",'Avanç de la final catalana; inclou Forat Engineering entre els 18 equips finalistes.','https://eseiaat.upc.edu/ca/noticies/final-catalana-concurs-cansat-esa-organitzada-a-catalunya-per-eseiaat-upc','Institucional'),
('2026','24/04/2026','Comunicació institucional · IEEC',"The Catalan final of the CanSat competition, organised by the European Space Agency, arrives with the participation of more than 150 students",'Avanç en anglès de la final; inclou Forat Engineering a la llista d’equips finalistes.','https://www.ieec.cat/en/arriba-la-final-catalana-del-concurs-cansat-de-lagencia-espacial-europea-amb-la-participacio-de-mes-de-150-estudiants/','Institucional'),
('2026','29/04/2026','Comunicació institucional · Polítiques Digitals, Generalitat',"L'equip Forat Engineering guanya la final catalana del concurs europeu CanSat",'Comunicat del Govern sobre la victòria global de Forat Engineering al CanSat Catalunya 2026 i el seu pas a la final estatal.','https://politiquesdigitals.gencat.cat/ca/detalls/Noticia/CanSat','Institucional'),
('2026','30/04/2026','Comunicació institucional · ESEIAAT-UPC',"L’equip Forat Engineering guanya la final catalana del concurs de l’ESA CanSat",'Notícia de l’organitzador sobre la victòria catalana i la classificació de l’equip per a la final estatal.','https://eseiaat.upc.edu/ca/noticies/equip-forat-engineering-linstitut-forat-del-vent-cerdanyola-del-valles-guanya-final-catalana-concurs-esa-cansat-organitza-eseiaat-upc','Institucional'),
('2026','30/04/2026','Premsa local · Diari de Terrassa',"L’equip cerdanyolenc Forat Engineering, campió de la final catalana de CanSat a l’Eseiaat",'Notícia sobre el triomf a la final catalana i l’ajut per representar Catalunya a la final estatal.','https://www.diarideterrassa.com/terrassa/lequip-cerdanyolenc-forat-engineering-campio-de-la-final-catalana-de-cansat-a-leseiaat.html','Premsa'),
('2026','05/05/2026','Premsa local · Cerdanyola.info / Cerdanyola Ràdio',"Forat Engineering, la carrera espacial de l’institut Forat del Vent guanya el CanSat Catalunya",'Article sobre la victòria i el projecte d’anàlisi de mostres d’aire; incorpora declaracions de l’equip i un contingut audiovisual relacionat amb Canal Terrassa.','https://www.cerdanyola.info/forat-engineering-la-carrera-espacial-de-l-institut-forat-del-vent-guanya-el-cansat-catalunya','Premsa i ràdio'),
('2026','05/05/2026','Premsa tecnològica · MetaData',"Un satèl·lit escolar porta Forat Engineering a guanyar el CanSat i mirar cap a Europa",'Reportatge sobre la victòria catalana, el sistema de telemetria i sensors, i el pas de l’equip a la fase estatal.','https://www.metadata.cat/noticia/6299/satellit-escolar-forat-engineering-guanyar-cansat','Premsa'),
('2026','Després del 13/05/2026 · dia no visible','Comunicació institucional · ESERO Spain',"El equipo alicantino Nimbusat se alza ganador de CanSat Spain 2026",'Crònica de la final estatal que identifica Forat Engineering com a guanyador del premi al millor projecte científic. La pàgina consultada no mostra una data de publicació; es publica després de la final del 12 i 13 de maig.','https://esero.es/cansat/el-equipo-alicantino-nimbusat-se-alza-ganador-de-cansat-spain-2026/','Institucional'),
('2026','15/05/2026','Premsa educativa · IDEAL En Clase',"El equipo alicantino Nimbusat se alza ganador de CanSat Spain 2026",'Crònica de la final estatal; esmenta el premi de Forat Engineering al millor projecte científic.','https://en-clase.ideal.es/el-equipo-alicantino-nimbusat-se-alza-ganador-de-cansat-spain-2026/','Premsa'),
('2026','15/05/2026','Ràdio · Cadena SER, Radio Villena',"El equipo saxun-roboluti_ON del IES Hermanos Amorós de Villena se alza con la victoria en la Final Nacional CANSAT 2026",'Informació sobre la final estatal que recull Forat Engineering entre els equips premiats, amb el reconeixement al millor projecte científic.','https://cadenaser.com/comunitat-valenciana/2026/05/15/el-equipo-saxun-roboluti-on-del-ies-hermanos-amoros-se-alza-con-la-victoria-en-la-final-nacional-cansat-2026-radio-villena/','Ràdio'),
('2026','05/05/2026 · data del post','Televisió local · Canal Terrassa / Terrassa Digital','Forat Engineering guanya el CanSat Catalunya','Peça audiovisual de Canal Terrassa sobre la victòria de l’equip. El post del mitjà enllaça al vídeo complet de Terrassa Digital; la data indicada és la del post d’Instagram.','https://www.instagram.com/canalterrassa/reel/DX6nlrnqk8G/','Televisió'),
('2026','11/05/2026 · data del post','Televisió · TV3 / 3CatInfo','Forat Engineering als Informatius de TV3','El perfil oficial de l’equip va publicar el tall i el va descriure com la seva aparició als Informatius de TV3. La data indicada és la del post d’Instagram; no s’ha pogut confirmar el dia d’emissió.','https://www.instagram.com/foratengineering/reel/DYMGKVZIPuh/','Televisió'),
('2026','18/05/2026 · data del post','Televisió · La 2 / RTVE','Forat Engineering a El Segon Cafè de TV2','Tall del programa El Segon Cafè publicat pel perfil oficial de l’equip. El text del post diu “TV2”; s’identifica com La 2 de RTVE. Data del post d’Instagram, no confirmada com a data d’emissió.','https://www.instagram.com/foratengineering/reel/DYezd8poNp3/','Televisió'),
('2026','12/05/2026 · post; tall publicat el 26/05/2026','Ràdio · RAC1','Entrevista a Forat Engineering a RAC1','L’equip va publicar una fotografia el 12 de maig anunciant l’entrevista feta aquell matí, i el tall de l’entrevista el 26 de maig. S’hi compta una aparició; les dues publicacions documenten la mateixa entrevista.','https://www.instagram.com/foratengineering/reel/DYz9iaLop1-/','Ràdio'),
]

def set_cell_shading(cell, fill):
    tcPr = cell._tc.get_or_add_tcPr(); shd = OxmlElement('w:shd'); shd.set(qn('w:fill'), fill); tcPr.append(shd)

def hyperlink(paragraph, text, url):
    part = paragraph.part
    rid = part.relate_to(url, 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink', is_external=True)
    h = OxmlElement('w:hyperlink'); h.set(qn('r:id'), rid)
    r = OxmlElement('w:r'); rPr = OxmlElement('w:rPr')
    color = OxmlElement('w:color'); color.set(qn('w:val'), '126782'); rPr.append(color)
    u = OxmlElement('w:u'); u.set(qn('w:val'), 'single'); rPr.append(u)
    r.append(rPr); t = OxmlElement('w:t'); t.text = text; r.append(t); h.append(r)
    paragraph._p.append(h)

doc = Document()
sec=doc.sections[0]; sec.top_margin=Inches(.72); sec.bottom_margin=Inches(.72); sec.left_margin=Inches(.82); sec.right_margin=Inches(.82)
styles=doc.styles
styles['Normal'].font.name='Aptos'; styles['Normal'].font.size=Pt(10); styles['Normal'].font.color.rgb=RGBColor(45,55,65)
styles['Title'].font.name='Aptos Display'; styles['Title'].font.size=Pt(27); styles['Title'].font.bold=True; styles['Title'].font.color.rgb=RGBColor(20,53,76)
styles['Heading 1'].font.name='Aptos Display'; styles['Heading 1'].font.size=Pt(17); styles['Heading 1'].font.bold=True; styles['Heading 1'].font.color.rgb=RGBColor(20,94,116)
styles['Heading 2'].font.name='Aptos'; styles['Heading 2'].font.size=Pt(11); styles['Heading 2'].font.bold=True; styles['Heading 2'].font.color.rgb=RGBColor(20,53,76)

title=doc.add_paragraph(style='Title'); title.add_run('Aparicions de premsa de Forat Engineering')
p=doc.add_paragraph(); p.paragraph_format.space_after=Pt(5); p.add_run('Recull cronològic de notícies, entrevistes i comunicacions públiques').italic=True
p=doc.add_paragraph(); p.paragraph_format.space_after=Pt(12)
p.add_run('Aquest recull identifica 21 publicacions o aparicions consultables en línia, del 2023 al 2026, en què Forat Engineering és esmentat de manera explícita. Inclou premsa, ràdio i televisió, podcast i comunicacions institucionals vinculades a CanSat o al projecte LUCID. La cerca es va fer el 25 de setembre de 2026. Les dates s’han transcrit de les fonts; en els talls de televisió i ràdio, la data indicada és la publicació a Instagram quan no s’ha pogut confirmar el dia d’emissió.')
# Keep records in calendar order; when a source gives only a month or no exact day, place it near that period.
def sort_key(item):
    year, date = item[0], item[1]
    try:
        dt = datetime.strptime(date[:10], '%d/%m/%Y')
    except ValueError:
        dt = datetime.strptime('01/05/'+year, '%d/%m/%Y') if date.startswith('Maig') else datetime.strptime('14/05/'+year, '%d/%m/%Y') if date.startswith('Després') else datetime.max
    return int(year), dt
items.sort(key=sort_key)
# Summary strip
summary=doc.add_table(rows=1, cols=4); summary.alignment=WD_TABLE_ALIGNMENT.CENTER; summary.autofit=False
labels=['21 aparicions','2023–2026','Premsa + àudio + TV','Fonts enllaçades']
for c,txt in zip(summary.rows[0].cells,labels):
    c.text=txt; set_cell_shading(c,'EAF2F5'); c.vertical_alignment=WD_CELL_VERTICAL_ALIGNMENT.CENTER
    for r in c.paragraphs[0].runs: r.bold=True; r.font.color.rgb=RGBColor(20,94,116); r.font.size=Pt(9)
doc.add_paragraph()
current=None
for year,date,source,titletext,summarytext,url,kind in items:
    if year!=current:
        current=year; doc.add_heading(year, level=1)
    p=doc.add_paragraph(style='Heading 2'); p.paragraph_format.keep_with_next=True; p.paragraph_format.space_before=Pt(7); p.paragraph_format.space_after=Pt(2)
    p.add_run(date+'  ·  '+source)
    p=doc.add_paragraph(); p.paragraph_format.space_after=Pt(2); p.paragraph_format.keep_with_next=True
    hyperlink(p,titletext,url)
    p=doc.add_paragraph(summarytext); p.paragraph_format.space_after=Pt(5); p.paragraph_format.line_spacing=1.05

p=doc.add_paragraph(); p.paragraph_format.space_before=Pt(8)
r=p.add_run('Abast de la cerca. '); r.bold=True
p.add_run('Recull de fonts públiques localitzades mitjançant cerques web i verificades a les pàgines d’origen. Per als talls audiovisuals s’enllaça el post públic del perfil oficial de Forat Engineering o del mitjà; la data correspon al post quan no hi ha una data d’emissió o publicació periodística confirmada. Pot no incloure peces en arxius impresos, continguts no indexats o publicacions que no esmentin el nom de l’equip.')

path=out/'Aparicions de premsa de Forat Engineering.docx'
doc.save(path)
print(path.resolve())
