import fs from 'node:fs/promises';
import { SpreadsheetFile, Workbook } from '@oai/artifact-tool';
const out = 'C:/Users/marti/Documents/ChatGPT/forat-engineering/outputs/01a0d976-cac4-7a93-b771-8776c2e4073f';
const records = [
['2023-04-04','04/04/2023','2023','Tot Cerdanyola','Premsa',"Alumnes de l'Institut Forat del Vent participen en un concurs de l'Agència Espacial Europea",'Presenta Forat Engineering i el seu CanSat, pensat per detectar gasos nocius i mesurar dades de l’aire durant el descens.','https://www.totcerdanyola.cat/actualitat/societat/alumnes-institut-forat-vent-participen-en-concurs-agencia-espacial-europea_2181057102.html','CanSat · participació i missió',''],
[null,'Maig 2023 · dia no indicat','2023','ValdeSpace / Radio Valdespartera','Podcast','CanSat. Entrevista al equipo ForatEngineering de Cataluña','Entrevista en podcast de l’equip ValdeSpace a Forat Engineering. La pàgina consultada és de maig de 2023 i no mostra el dia exacte.','https://comosuenannuestrastradiciones1.blogspot.com/2023/05/','CanSat · entrevista','Data parcial: la font només permet identificar el mes.'],
['2024-05-21','21/05/2024','2024','ESEIAAT-UPC','Institucional',"Cosmic Research de l’ESEIAAT de la UPC, el primer equip espanyol admès a l’Spaceport Amèrica Cup amb el coet ‘LUCID’",'Explica que Forat Engineering va dissenyar un experiment de lectura de gasos integrat a la càrrega útil del coet LUCID.','https://eseiaat.upc.edu/ca/noticies/cosmic-research-de-eseiaat-de-la-upc-el-primer-equip-espanyol-admes-a-spaceport-america-cup-amb-el-coet-lucid','LUCID · experiment de gasos',''],
['2024-05-27','27/05/2024','2024','Tot Cerdanyola','Premsa',"Un experiment de l'INS Forat del Vent, al primer coet de l'Estat en arribar a una competició mundial",'Reportatge sobre la col·laboració de Forat Engineering amb Cosmic Research: el CubeSat escolar i un experiment de lectura de gasos per al vol del coet LUCID.','https://www.totcerdanyola.cat/actualitat/experiment-ins-forat-vent-primer-coet-estat-en-arribar-competicio-mundial_2198410102.html','LUCID · experiment de gasos',''],
['2025-04-03','03/04/2025','2025','Polítiques Digitals · Generalitat de Catalunya','Institucional',"L'equip NovaSat25 de l'Institut Bernat el Ferrer guanya la final catalana del CanSat 2025",'Nota de la final catalana; identifica Forat Engineering com a guanyador del premi a la millor missió científica.','https://politiquesdigitals.gencat.cat/ca/detalls/Noticia/Equip-guanyador-final-catalana-CanSat2025','CanSat 2025 · premi científic',''],
['2025-04-08','08/04/2025','2025',"Unió Europea i Acció Exterior · Generalitat de Catalunya",'Institucional',"L’equip de NovaSat25 de l’Institut Bernat el Ferrer guanya la final catalana del CanSat 2025",'Reedició institucional de la informació del CanSat 2025; esmenta Forat Engineering com a premiat per la millor missió científica.','https://exteriors.gencat.cat/ca/ambits-dactuacio/afers_exteriors/ue/fons_europeus/detalls/noticia/20250408_novasat25','CanSat 2025 · premi científic','Reedició d’una informació institucional similar a la publicada el 03/04/2025.'],
['2025-05-30','30/05/2025','2025','Recerca i Universitats · Generalitat de Catalunya','Institucional',"L’Institut Bernat el Ferrer guanya la final catalana del CanSat 2025 amb un satèl·lit que mesura radiació",'Recull els resultats de la cinquena edició i el premi a la millor missió científica per a Forat Engineering.','https://recercaiuniversitats.gencat.cat/ca/detalls/noticia/LInstitut-Bernat-el-Ferrer-guanya-la-final-catalana-del-CanSat-2025-amb-un-satellit-que-mesura-radiacio','CanSat 2025 · premi científic',''],
['2026-04-22','22/04/2026','2026','ESEIAAT-UPC','Institucional','Arriba la gran final catalana del concurs CanSat, de l’Agència Espacial Europea','Avanç de la final catalana; inclou Forat Engineering entre els 18 equips finalistes.','https://eseiaat.upc.edu/ca/noticies/final-catalana-concurs-cansat-esa-organitzada-a-catalunya-per-eseiaat-upc','CanSat 2026 · finalistes',''],
['2026-04-24','24/04/2026','2026','IEEC','Institucional','The Catalan final of the CanSat competition, organised by the European Space Agency, arrives with the participation of more than 150 students','Avanç en anglès de la final; inclou Forat Engineering a la llista d’equips finalistes.','https://www.ieec.cat/en/arriba-la-final-catalana-del-concurs-cansat-de-lagencia-espacial-europea-amb-la-participacio-de-mes-de-150-estudiants/','CanSat 2026 · finalistes',''],
['2026-04-29','29/04/2026 · 09:36','2026','Polítiques Digitals · Generalitat de Catalunya','Institucional','L’equip Forat Engineering guanya la final catalana del concurs europeu CanSat','Comunicat del Govern sobre la victòria global de Forat Engineering al CanSat Catalunya 2026 i el pas a la final estatal.','https://politiquesdigitals.gencat.cat/ca/detalls/Noticia/CanSat','CanSat 2026 · victòria catalana',''],
['2026-04-30','30/04/2026','2026','ESEIAAT-UPC','Institucional','L’equip Forat Engineering guanya la final catalana del concurs de l’ESA CanSat','Notícia de l’organitzador sobre la victòria catalana i la classificació de l’equip per a la final estatal.','https://eseiaat.upc.edu/ca/noticies/equip-forat-engineering-linstitut-forat-del-vent-cerdanyola-del-valles-guanya-final-catalana-concurs-esa-cansat-organitza-eseiaat-upc','CanSat 2026 · victòria catalana',''],
['2026-04-30','30/04/2026 · 18:53','2026','Diari de Terrassa','Premsa','L’equip cerdanyolenc Forat Engineering, campió de la final catalana de CanSat a l’Eseiaat','Notícia sobre el triomf a la final catalana i l’ajut per representar Catalunya a la final estatal.','https://www.diarideterrassa.com/terrassa/lequip-cerdanyolenc-forat-engineering-campio-de-la-final-catalana-de-cansat-a-leseiaat.html','CanSat 2026 · victòria catalana',''],
['2026-05-05','05/05/2026 · 12:26','2026','Cerdanyola.info / Cerdanyola Ràdio','Premsa i ràdio','Forat Engineering, la carrera espacial de l’institut Forat del Vent guanya el CanSat Catalunya','Article sobre la victòria i el projecte d’anàlisi de mostres d’aire; incorpora declaracions de l’equip i contingut audiovisual relacionat amb Canal Terrassa.','https://www.cerdanyola.info/forat-engineering-la-carrera-espacial-de-l-institut-forat-del-vent-guanya-el-cansat-catalunya','CanSat 2026 · victòria catalana',''],
['2026-05-05','05/05/2026 · 11:25','2026','MetaData','Premsa','Un satèl·lit escolar porta Forat Engineering a guanyar el CanSat i mirar cap a Europa','Reportatge sobre la victòria catalana, el sistema de telemetria i sensors, i el pas de l’equip a la fase estatal.','https://www.metadata.cat/noticia/6299/satellit-escolar-forat-engineering-guanyar-cansat','CanSat 2026 · victòria catalana',''],
[null,'Després del 13/05/2026 · dia no visible','2026','ESERO Spain','Institucional','El equipo alicantino Nimbusat se alza ganador de CanSat Spain 2026','Crònica de la final estatal que identifica Forat Engineering com a guanyador del premi al millor projecte científic. La pàgina consultada no mostra una data de publicació.','https://esero.es/cansat/el-equipo-alicantino-nimbusat-se-alza-ganador-de-cansat-spain-2026/','CanSat Spain 2026 · premi científic','Data de publicació no visible a la pàgina; l’article informa dels actes del 12 i 13 de maig.'],
['2026-05-15','15/05/2026','2026','IDEAL En Clase','Premsa educativa','El equipo alicantino Nimbusat se alza ganador de CanSat Spain 2026','Crònica de la final estatal; esmenta el premi de Forat Engineering al millor projecte científic.','https://en-clase.ideal.es/el-equipo-alicantino-nimbusat-se-alza-ganador-de-cansat-spain-2026/','CanSat Spain 2026 · premi científic',''],
['2026-05-15','15/05/2026 · 08:01','2026','Cadena SER · Radio Villena','Ràdio','El equipo saxun-roboluti_ON del IES Hermanos Amorós de Villena se alza con la victoria en la Final Nacional CANSAT 2026','Informació sobre la final estatal que recull Forat Engineering entre els equips premiats, amb el reconeixement al millor projecte científic.','https://cadenaser.com/comunitat-valenciana/2026/05/15/el-equipo-saxun-roboluti-on-del-ies-hermanos-amoros-se-alza-con-la-victoria-en-la-final-nacional-cansat-2026-radio-villena/','CanSat Spain 2026 · premi científic',''],
['2026-05-05','05/05/2026 · data del post','2026','Canal Terrassa / Terrassa Digital','Televisió local','Forat Engineering guanya el CanSat Catalunya','Peça audiovisual de Canal Terrassa sobre la victòria de l’equip. El post del mitjà enllaça al vídeo complet de Terrassa Digital.','https://www.instagram.com/canalterrassa/reel/DX6nlrnqk8G/','CanSat 2026 · victòria catalana','Data del post d’Instagram; no s’ha identificat la data d’emissió.'],
['2026-05-11','11/05/2026 · data del post','2026','TV3 / 3CatInfo','Televisió','Forat Engineering als Informatius de TV3','El perfil oficial de l’equip va publicar el tall i el va descriure com la seva aparició als Informatius de TV3.','https://www.instagram.com/foratengineering/reel/DYMGKVZIPuh/','CanSat 2026 · cobertura televisiva','Data del post d’Instagram; dia d’emissió no confirmat.'],
['2026-05-18','18/05/2026 · data del post','2026','La 2 / RTVE','Televisió','Forat Engineering a El Segon Cafè','Tall del programa El Segon Cafè publicat pel perfil oficial de l’equip. El text del post diu “TV2”; s’identifica com La 2 de RTVE.','https://www.instagram.com/foratengineering/reel/DYezd8poNp3/','CanSat 2026 · cobertura televisiva','Data del post d’Instagram; dia d’emissió no confirmat.'],
['2026-05-12','12/05/2026 · post; tall publicat el 26/05/2026','2026','RAC1','Ràdio','Entrevista a Forat Engineering a RAC1','L’equip va publicar una fotografia el 12 de maig anunciant l’entrevista feta aquell matí, i el tall de l’entrevista el 26 de maig. Una aparició documentada per dues publicacions.','https://www.instagram.com/foratengineering/reel/DYz9iaLop1-/','CanSat 2026 · entrevista','Foto del 12/05: https://www.instagram.com/foratengineering/p/DYO9jBfIW_Y/ · dates són de publicació a Instagram.'],
];
const wb = Workbook.create();
const sheet = wb.worksheets.add('Aparicions');
sheet.getRange('A1:J1').merge();
sheet.getRange('A1').values = [['Aparicions de premsa de Forat Engineering']];
sheet.getRange('A2:J2').merge();
sheet.getRange('A2').values = [['Recull de 21 publicacions i aparicions públiques localitzades entre 2023 i 2026 · Cerca feta el 25/09/2026 · Per als talls audiovisuals, la data és la del post d’Instagram quan no s’ha confirmat la data d’emissió.']];
sheet.getRange('A4:J4').values = [['Data de publicació/post','Data tal com consta','Any','Mitjà o organisme','Tipus','Titular','Resum','Enllaç a la font','Tema','Nota sobre la font']];
const sortDate = row => {
  if (row[0]) return row[0];
  const after = row[1].match(/Després del (\d{2})\/(\d{2})\/(\d{4})/);
  if (after) return new Date(Number(after[3]), Number(after[2])-1, Number(after[1])+1).toISOString().slice(0,10);
  if (row[1].startsWith('Maig 2023')) return '2023-05-01';
  return `${row[2]}-99-99`;
};
records.sort((a,b) => sortDate(a).localeCompare(sortDate(b)));
const data = records.map(row => [row[0] ? new Date(`${row[0]}T12:00:00`) : null, ...row.slice(1)]);
sheet.getRange(`A5:J${4+data.length}`).values = data;
sheet.getRange('A1:J2').format.font = {name:'Aptos', size:11, color:'#15354C'};
sheet.getRange('A1:J1').format = {fill:'#15354C', font:{name:'Aptos Display',size:18,bold:true,color:'#FFFFFF'}, verticalAlignment:'center'};
sheet.getRange('A1:J1').format.rowHeight = 34;
sheet.getRange('A2:J2').format = {fill:'#EAF2F5',font:{name:'Aptos',size:10,color:'#35576A'},wrapText:true,verticalAlignment:'center'};
sheet.getRange('A2:J2').format.rowHeight = 30;
sheet.getRange('A4:J4').format = {fill:'#176B78',font:{name:'Aptos',size:10,bold:true,color:'#FFFFFF'},wrapText:true,verticalAlignment:'center'};
sheet.getRange('A4:J4').format.rowHeight = 32;
sheet.getRange(`A5:J${4+data.length}`).format = {font:{name:'Aptos',size:10,color:'#23313B'},wrapText:true,verticalAlignment:'top'};
sheet.getRange(`A5:A${4+data.length}`).format.numberFormat = 'dd/mm/yyyy';
sheet.getRange(`A5:J${4+data.length}`).format.rowHeight = 48;
sheet.getRange('A:A').format.columnWidth = 14;
sheet.getRange('B:B').format.columnWidth = 24;
sheet.getRange('C:C').format.columnWidth = 8;
sheet.getRange('D:D').format.columnWidth = 27;
sheet.getRange('E:E').format.columnWidth = 15;
sheet.getRange('F:F').format.columnWidth = 58;
sheet.getRange('G:G').format.columnWidth = 62;
sheet.getRange('H:H').format.columnWidth = 52;
sheet.getRange('I:I').format.columnWidth = 28;
sheet.getRange('J:J').format.columnWidth = 47;
const table = sheet.tables.add(`A4:J${4+data.length}`, true, 'AparicionsForatEngineering');
table.style = 'TableStyleMedium2';
sheet.freezePanes.freezeRows(4);
wb.recalculate();
const preview = await wb.render({sheetName:'Aparicions',range:`A1:J${4+data.length}`,scale:1,format:'png'});
await fs.writeFile(`${out}/excel_preview.png`, new Uint8Array(await preview.arrayBuffer()));
const xlsx = await SpreadsheetFile.exportXlsx(wb);
await xlsx.save(`${out}/Aparicions de premsa de Forat Engineering.xlsx`);
const check = await wb.inspect({kind:'region',sheetId:'Aparicions',range:'A4:J8',maxChars:2500});
console.log(JSON.stringify({count:data.length,check}));
