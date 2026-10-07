import fs from 'node:fs';
const base = 'C:/Users/marti/Documents/ChatGPT/forat-engineering/forat-sponsors-site/';
function edit(file, pairs) { let s=fs.readFileSync(base+file,'utf8'); for(const [a,b] of pairs) { if(!s.includes(a)) throw new Error('Missing '+a); s=s.replace(a,b); } fs.writeFileSync(base+file,s); }
edit('app/page.tsx',[
['Som estudiants.<br/><span>Fem enginyeria.</span>','Construïm per entendre<br/><span>el que ens envolta.</span>'],
['A l’Institut Forat del Vent dissenyem i provem CanSats, electrònica i experiments. Som un equip d’estudiants de Cerdanyola del Vallès.','Som Forat Engineering, un equip d’estudiants de l’Institut Forat del Vent. Construïm petits satèl·lits experimentals per investigar l’aire que respirem i el medi que ens envolta.'],
['<figure className="hero-photo">','<div className="home-achievements" aria-label="Què hem aconseguit"><div><strong>Campions de CanSat Catalunya</strong><span>2026 · Amb SPIRA.</span></div><div><strong>Millor projecte científic</strong><span>Final estatal de CanSat · 2026</span></div><div><strong>Vols a més de 9 km</strong><span>Amb Cosmic Research</span></div></div><figure className="hero-photo">'],
['SPIRA.: mostres d’aire durant el descens','Aquest any, investiguem què viatja a l’aire'],
['El nostre CanSat de 2026 recull mostres a diferents altures. Va guanyar la final catalana i el premi al millor projecte científic a la final estatal.','Amb SPIRA. hem construït un sistema que recull mostres d’aire a diferents altures per estudiar-ne els bacteris i els fongs. La missió connecta el que fem al taller amb una pregunta de recerca sobre el medi ambient i la salut.'],
['Com funciona SPIRA. →','Coneix SPIRA. →'],
['Un equip de l’institut, amb projectes propis','Ens trobem al Forat. Les idees ens porten més lluny.'],
['Forat Engineering va néixer a l’Institut Forat del Vent. Cada curs, els estudiants prenem el relleu: triem què volem investigar, muntem els prototips i els posem a prova.','Som estudiants amb interessos diferents i ganes de fer un projecte junts. Uns ens acostem a la biologia, altres a la programació o al disseny. A Forat Engineering posem el que sabem en comú per construir alguna cosa que cap de nosaltres faria tot sol.'],
['<h3>Dissenyem</h3><p>Escollim components i fem que treballin junts.</p>','<h3>De la idea a les mans</h3><p>Donem forma a una pregunta i construïm el que necessitem per investigar-la.</p>'],
['<h3>Fem proves</h3><p>Al taller i al camp comprovem què funciona i què cal canviar.</p>','<h3>Aprendre amb un repte real</h3><p>El dia del llançament, tot el que hem preparat al taller es posa a prova.</p>'],
['<h3>Deixem constància</h3><p>Documentem les decisions perquè el següent equip no hagi de començar de zero.</p>','<h3>Passar el relleu</h3><p>Els exalumnes ens acompanyen i cada equip deixa experiència als que vindran després.</p>'],
['Els projectes de l’equip','Cada projecte ens porta al següent'],
['CanSats, electrònica i col·laboracions fora de l’institut.','Preguntes noves, amb l’experiència de les missions anteriors.'],
['ELECTRÒNICA · PROGRAMACIÓ · DISSENY','LA FEINA QUE CONTINUA'],
['<h3>CanSat modular</h3>','<h3>Una base per a noves idees</h3>'],
['Hem dissenyat una base electrònica per al CanSat que permet canviar els sensors i l’experiment sense refer tot el sistema a cada edició.','Hem après que canviar de missió no ha de voler dir començar de zero. La nostra base reutilitzable permet preparar un experiment nou aprofitant la feina dels equips anteriors.'],
['Com està feta la base?','Què ens permet aprofitar?'],
['Una base electrònica que connecta els components del CanSat i facilita canviar la missió sense redissenyar tot el sistema. El procés combina disseny de circuits, muntatge, programació i proves.','Conservem la part que fa funcionar el dispositiu i hi adaptem l’experiment. Així podem dedicar més temps a la pregunta que volem investigar i a les proves.'],
['Veure el disseny del CanSat →','Com donem continuïtat als projectes →'],
['<a href="/projectes/spira"><span className="row-category">CanSat</span><div><h3>SPIRA. i MIDAS</h3><p>Les missions CanSat de 2024, 2025 i 2026.</p>','<a href="/projectes/midas"><span className="row-category">MIDAS · 2024–2025</span><div><h3>De l’aire a la vegetació</h3><p>Les primeres missions i el que vam aprendre posant-les a prova.</p>'],
['<h3>Un vol amb Cosmic Research</h3>','<h3>Els nostres experiments, a més de 9 km</h3>'],
['Una càrrega útil a més de 9 km d’altura, amb Cosmic Research.','La col·laboració que ens ha portat a la Spaceport America Cup.'],
['Com ens podeu ajudar','Ajudeu-nos a fer possible la pròxima missió'],
['Busquem suport per a materials, proves, desplaçaments i assessorament tècnic.','El vostre suport es converteix en materials, proves i temps per aprendre amb professionals.'],
['Expliquem què necessitem, quines col·laboracions ja hem fet i què podem acordar amb cada entitat.','Una peça fabricada, una prova de laboratori o unes hores d’assessorament poden fer avançar el projecte. Parlem de com hi podeu participar.']
]);
edit('app/layout.tsx', [['CanSats, electrònica i experiments fets per estudiants de l’Institut Forat del Vent, a Cerdanyola del Vallès.','Construïm petits satèl·lits per investigar el nostre entorn. Coneix l’equip del Forat del Vent, les missions i els reconeixements de 2026.']]);
edit('app/collabora/page.tsx',[
['title="Col·laborar amb Forat Engineering"','title="Ajudeu-nos a fer possible la pròxima missió"'],
['Els projectes necessiten components, fabricació, proves i desplaçaments. Si la vostra empresa o entitat pot ajudar-nos, parlem de què ens cal i de quina aportació té sentit.','Darrere de cada llançament hi ha materials, moltes proves i persones que ens donen un cop de mà. Col·laborar amb Forat Engineering és ajudar estudiants d’un institut públic a convertir una pregunta en un experiment que puguin construir i posar a prova.'],
['Algunes col·laboracions de 2026','El suport que ja ha fet avançar SPIRA.'],
['L’informe de SPIRA. recull empreses i entitats que ens van ajudar amb fabricació, components, proves o assessorament. Aquests en són alguns exemples.','SPIRA. ha estat possible també gràcies a empreses i entitats que ens han ajudat a fabricar el dispositiu, preparar l’experiment i comprovar que resistiria el vol.'],
['<dt>Instrumentació</dt>','<dt>Recollir mostres</dt>'],
['Sartorius: filtres per a la missió científica. Bettair: sensor de partícules.','Sartorius i Bettair: material per recollir mostres d’aire i estudiar-ne les partícules.'],
['Suport en espècie','Material i serveis'],
['Components electrònics, PCB, mecanitzat, impressió 3D, eines, logística o material de laboratori.','Components, fabricació de peces, impressió 3D, eines, transport o material de laboratori.'],
['Coneixement i talent','Experiència professional'],
['<th scope="col">Retorn</th>','<th scope="col">Què podem compartir</th>'],
['<th scope="row">Activació</th>','<th scope="row">Trobades</th>'],
['Mencions i peces de contingut al voltant de fites, competicions i projectes.','Publicacions on expliquem com la vostra aportació ha ajudat el projecte.'],
['Demostracions, visites o espais perquè l’empresa connecti amb l’equip i la comunitat.','Visites i demostracions per conèixer l’equip i veure el que hem construït.'],
['La proposta es construeix a mida. L’aportació, la visibilitat, les activitats i el calendari es concreten amb cada empresa.','No tenim un únic paquet. Parlem del que necessita el projecte i del que podeu aportar, i ho acordem amb vosaltres.']
]);
edit('app/documentacio/page.tsx',[
['Aquí pots llegir els informes de 2024, 2025 i 2026 i consultar les fonts dels premis que esmentem al web.','Als informes expliquem com hem construït cada missió, què va passar a les proves i què vam obtenir. Hi trobaràs els detalls per aprofundir en els projectes, juntament amb les notícies dels reconeixements.'],
['Missió de bioaerosols, disseny, electrònica, telemetria, proves i observacions preliminars. L’informe explicita les limitacions del temps disponible per analitzar els cultius.','Com vam preparar la recollida de mostres d’aire a diferents altures, les proves del dispositiu i les primeres observacions al laboratori.'],
['Disseny, proves i resultats del vol: estructura, paracaigudes, plaques electròniques, programari, comunicacions i mostreig de bioaerosols.','La construcció del dispositiu, el vol i els resultats de les primeres mostres d’aire. Inclou els problemes que vam trobar i com els vam afrontar.']
]);
fs.appendFileSync(base+'app/globals.css','\n.home-achievements{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:25px;padding:22px 0 28px;border-top:1px solid var(--line)}.home-achievements strong{display:block;font-size:16px;font-weight:500;line-height:1.5}.home-achievements span{display:block;font-size:14px;color:var(--muted);margin-top:5px}.principles p,.section-top p{font-size:16px}.section-top p{max-width:460px}@media(max-width:640px){.home-achievements{grid-template-columns:1fr;gap:16px;padding-block:20px}.home-achievements span{margin-top:2px}}\n');
