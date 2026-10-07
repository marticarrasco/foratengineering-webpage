from docx import Document
from docx.oxml.ns import qn
from pathlib import Path
path=Path(r'C:\Users\marti\Documents\ChatGPT\forat-engineering\outputs\01a0d976-cac4-7a93-b771-8776c2e4073f\Aparicions de premsa de Forat Engineering.docx')
doc=Document(path)
style=doc.styles['Title']
pPr=style._element.get_or_add_pPr()
for item in list(pPr):
    if item.tag == qn('w:pBdr'):
        pPr.remove(item)
for p in doc.paragraphs:
    if p.style.name == 'Title':
        pPr=p._p.get_or_add_pPr()
        for item in list(pPr):
            if item.tag == qn('w:pBdr'):
                pPr.remove(item)
doc.save(path)
