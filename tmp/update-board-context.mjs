import fs from 'node:fs';
const path='docs/forat-engineering-context.md';
let text=fs.readFileSync(path,'utf8');
const start=text.indexOf('## Plataforma modular');
const end=text.indexOf('## Comunicació i patrocini',start);
if(start<0 || end<0) throw new Error('Context section missing');
text=text.slice(0,start)+`## Projecte actual: placa reutilitzable per a CanSat

> **Correcció de Martí, 25 de setembre de 2026:** la placa integrada i reutilitzable encara no s’ha desenvolupat. És el projecte que l’equip vol fer aquest any. Aquesta precisió substitueix les formulacions anteriors que la presentaven com una plataforma ja construïda.

L’objectiu és desenvolupar una placa que integri els sistemes comuns d’un CanSat —alimentació, control, comunicació i registre de dades— i que es pugui reutilitzar entre missions, adaptant-hi l’experiment.

La narrativa ha de presentar com a objectius la reducció dels costos i de la feina repetida, i l’accés d’altres estudiants i equips a aquesta tecnologia. No són resultats ja assolits. No s’ha d’afirmar que la placa està fabricada, validada o disponible, ni atribuir-li estalvis concrets o condicions de distribució encara no definides.

Els dissenys i les estructures de missions anteriors són precedents; no acrediten que aquesta nova placa ja existeixi. SPIRA. és la missió CanSat de 2026 ja realitzada, mentre que la placa és el projecte actual per desenvolupar.

La col·laboració que es busca per al projecte inclou assessorament de disseny, components, fabricació de prototips i proves.

`+text.slice(end);
fs.writeFileSync(path,text);
