import type { Metadata } from 'next';
import ContentPage from '../../components/content-page';

export const metadata: Metadata = {
  title: 'Premsa · Forat Engineering',
  description:
    'Recull de notícies, entrevistes, peces de ràdio, televisió i publicacions institucionals sobre Forat Engineering.',
};

type PressItem = {
  date: string;
  outlet: string;
  type: string;
  title: string;
  summary: string;
  href: string;
};

const appearances: Record<string, PressItem[]> = {
  '2026': [
    {
      date: '18/05/2026',
      outlet: 'La 2 / RTVE',
      type: 'Televisió',
      title: 'Forat Engineering a El Segon Cafè',
      summary: 'Tall del programa El Segon Cafè.',
      href: 'https://www.instagram.com/foratengineering/reel/DYezd8poNp3/',
    },
    {
      date: '15/05/2026',
      outlet: 'Cadena SER · Radio Villena',
      type: 'Ràdio',
      title:
        'El equipo saxun-roboluti_ON del IES Hermanos Amorós de Villena se alza con la victoria en la Final Nacional CANSAT 2026',
      summary:
        'Informació sobre la final estatal que recull el reconeixement de Forat Engineering al millor projecte científic.',
      href: 'https://cadenaser.com/comunitat-valenciana/2026/05/15/el-equipo-saxun-roboluti-on-del-ies-hermanos-amoros-se-alza-con-la-victoria-en-la-final-nacional-cansat-2026-radio-villena/',
    },
    {
      date: '15/05/2026',
      outlet: 'IDEAL En Clase',
      type: 'Premsa educativa',
      title: 'El equipo alicantino Nimbusat se alza ganador de CanSat Spain 2026',
      summary:
        'Crònica de la final estatal que esmenta el premi de Forat Engineering al millor projecte científic.',
      href: 'https://en-clase.ideal.es/el-equipo-alicantino-nimbusat-se-alza-ganador-de-cansat-spain-2026/',
    },
    {
      date: '13/05/2026',
      outlet: 'ESERO Spain',
      type: 'Institucional',
      title: 'El equipo alicantino Nimbusat se alza ganador de CanSat Spain 2026',
      summary:
        'Crònica de la final estatal que identifica Forat Engineering com a guanyador del premi al millor projecte científic.',
      href: 'https://esero.es/cansat/el-equipo-alicantino-nimbusat-se-alza-ganador-de-cansat-spain-2026/',
    },
    {
      date: '12/05/2026',
      outlet: 'RAC1',
      type: 'Ràdio',
      title: 'Entrevista a Forat Engineering a RAC1',
      summary:
        'Entrevista sobre el projecte i la trajectòria de l’equip, documentada en dues publicacions del perfil de Forat Engineering.',
      href: 'https://www.instagram.com/foratengineering/reel/DYz9iaLop1-/',
    },
    {
      date: '11/05/2026',
      outlet: 'TV3 / 3CatInfo',
      type: 'Televisió',
      title: 'Forat Engineering als Informatius de TV3',
      summary: 'Aparició de l’equip als Informatius de TV3.',
      href: 'https://www.instagram.com/foratengineering/reel/DYMGKVZIPuh/',
    },
    {
      date: '05/05/2026',
      outlet: 'Canal Terrassa / Terrassa Digital',
      type: 'Televisió local',
      title: 'Forat Engineering guanya el CanSat Catalunya',
      summary:
        'Peça audiovisual de Canal Terrassa sobre la victòria de l’equip, amb enllaç al vídeo complet de Terrassa Digital.',
      href: 'https://www.instagram.com/canalterrassa/reel/DX6nlrnqk8G/',
    },
    {
      date: '05/05/2026',
      outlet: 'Cerdanyola.info / Cerdanyola Ràdio',
      type: 'Premsa i ràdio',
      title:
        'Forat Engineering, la carrera espacial de l’institut Forat del Vent guanya el CanSat Catalunya',
      summary:
        'Article sobre la victòria i el projecte d’anàlisi de mostres d’aire, amb declaracions de l’equip.',
      href: 'https://www.cerdanyola.info/forat-engineering-la-carrera-espacial-de-l-institut-forat-del-vent-guanya-el-cansat-catalunya',
    },
    {
      date: '05/05/2026',
      outlet: 'MetaData',
      type: 'Premsa',
      title:
        'Un satèl·lit escolar porta Forat Engineering a guanyar el CanSat i mirar cap a Europa',
      summary:
        'Reportatge sobre la victòria catalana, el sistema de telemetria i sensors i el pas a la fase estatal.',
      href: 'https://www.metadata.cat/noticia/6299/satellit-escolar-forat-engineering-guanyar-cansat',
    },
    {
      date: '30/04/2026',
      outlet: 'Diari de Terrassa',
      type: 'Premsa',
      title:
        'L’equip cerdanyolenc Forat Engineering, campió de la final catalana de CanSat a l’Eseiaat',
      summary:
        'Notícia sobre el triomf a la final catalana i l’ajut per representar Catalunya a la final estatal.',
      href: 'https://www.diarideterrassa.com/terrassa/lequip-cerdanyolenc-forat-engineering-campio-de-la-final-catalana-de-cansat-a-leseiaat.html',
    },
    {
      date: '30/04/2026',
      outlet: 'ESEIAAT-UPC',
      type: 'Institucional',
      title:
        'L’equip Forat Engineering guanya la final catalana del concurs de l’ESA CanSat',
      summary:
        'Notícia de l’organitzador sobre la victòria catalana i la classificació de l’equip per a la final estatal.',
      href: 'https://eseiaat.upc.edu/ca/noticies/equip-forat-engineering-linstitut-forat-del-vent-cerdanyola-del-valles-guanya-final-catalana-concurs-esa-cansat-organitza-eseiaat-upc',
    },
    {
      date: '29/04/2026',
      outlet: 'Polítiques Digitals · Generalitat de Catalunya',
      type: 'Institucional',
      title:
        'L’equip Forat Engineering guanya la final catalana del concurs europeu CanSat',
      summary:
        'Comunicat del Govern sobre la victòria global de Forat Engineering al CanSat Catalunya 2026 i el pas a la final estatal.',
      href: 'https://politiquesdigitals.gencat.cat/ca/detalls/Noticia/CanSat',
    },
    {
      date: '24/04/2026',
      outlet: 'IEEC',
      type: 'Institucional',
      title:
        'The Catalan final of the CanSat competition arrives with the participation of more than 150 students',
      summary:
        'Avanç en anglès de la final catalana que inclou Forat Engineering entre els equips finalistes.',
      href: 'https://www.ieec.cat/en/arriba-la-final-catalana-del-concurs-cansat-de-lagencia-espacial-europea-amb-la-participacio-de-mes-de-150-estudiants/',
    },
    {
      date: '22/04/2026',
      outlet: 'ESEIAAT-UPC',
      type: 'Institucional',
      title:
        'Arriba la gran final catalana del concurs CanSat, de l’Agència Espacial Europea',
      summary:
        'Avanç de la final catalana que inclou Forat Engineering entre els 18 equips finalistes.',
      href: 'https://eseiaat.upc.edu/ca/noticies/final-catalana-concurs-cansat-esa-organitzada-a-catalunya-per-eseiaat-upc',
    },
  ],
  '2025': [
    {
      date: '30/05/2025',
      outlet: 'Recerca i Universitats · Generalitat de Catalunya',
      type: 'Institucional',
      title:
        'L’Institut Bernat el Ferrer guanya la final catalana del CanSat 2025 amb un satèl·lit que mesura radiació',
      summary:
        'Recull els resultats de la cinquena edició i el premi a la millor missió científica per a Forat Engineering.',
      href: 'https://recercaiuniversitats.gencat.cat/ca/detalls/noticia/LInstitut-Bernat-el-Ferrer-guanya-la-final-catalana-del-CanSat-2025-amb-un-satellit-que-mesura-radiacio',
    },
    {
      date: '08/04/2025',
      outlet: 'Unió Europea i Acció Exterior · Generalitat de Catalunya',
      type: 'Institucional',
      title:
        'L’equip de NovaSat25 de l’Institut Bernat el Ferrer guanya la final catalana del CanSat 2025',
      summary:
        'Informació institucional que esmenta Forat Engineering com a premiat per la millor missió científica.',
      href: 'https://exteriors.gencat.cat/ca/ambits-dactuacio/afers_exteriors/ue/fons_europeus/detalls/noticia/20250408_novasat25',
    },
    {
      date: '03/04/2025',
      outlet: 'Polítiques Digitals · Generalitat de Catalunya',
      type: 'Institucional',
      title:
        "L'equip NovaSat25 de l'Institut Bernat el Ferrer guanya la final catalana del CanSat 2025",
      summary:
        'Nota de la final catalana que identifica Forat Engineering com a guanyador del premi a la millor missió científica.',
      href: 'https://politiquesdigitals.gencat.cat/ca/detalls/Noticia/Equip-guanyador-final-catalana-CanSat2025',
    },
  ],
  '2024': [
    {
      date: '27/05/2024',
      outlet: 'Tot Cerdanyola',
      type: 'Premsa',
      title:
        "Un experiment de l'INS Forat del Vent, al primer coet de l'Estat en arribar a una competició mundial",
      summary:
        'Reportatge sobre la col·laboració amb Cosmic Research: el CubeSat escolar i un experiment de lectura de gasos per al coet LUCID.',
      href: 'https://www.totcerdanyola.cat/actualitat/experiment-ins-forat-vent-primer-coet-estat-en-arribar-competicio-mundial_2198410102.html',
    },
    {
      date: '21/05/2024',
      outlet: 'ESEIAAT-UPC',
      type: 'Institucional',
      title:
        'Cosmic Research de l’ESEIAAT de la UPC, el primer equip espanyol admès a l’Spaceport Amèrica Cup amb el coet ‘LUCID’',
      summary:
        'Explica que Forat Engineering va dissenyar un experiment de lectura de gasos integrat a la càrrega útil del coet LUCID.',
      href: 'https://eseiaat.upc.edu/ca/noticies/cosmic-research-de-eseiaat-de-la-upc-el-primer-equip-espanyol-admes-a-spaceport-america-cup-amb-el-coet-lucid',
    },
  ],
  '2023': [
    {
      date: 'Maig 2023',
      outlet: 'ValdeSpace / Radio Valdespartera',
      type: 'Podcast',
      title: 'CanSat. Entrevista al equipo ForatEngineering de Cataluña',
      summary:
        'Entrevista en podcast de l’equip ValdeSpace a Forat Engineering.',
      href: 'https://comosuenannuestrastradiciones1.blogspot.com/2023/05/',
    },
    {
      date: '04/04/2023',
      outlet: 'Tot Cerdanyola',
      type: 'Premsa',
      title:
        "Alumnes de l'Institut Forat del Vent participen en un concurs de l'Agència Espacial Europea",
      summary:
        'Presenta Forat Engineering i el seu CanSat, pensat per detectar gasos nocius i mesurar dades de l’aire durant el descens.',
      href: 'https://www.totcerdanyola.cat/actualitat/societat/alumnes-institut-forat-vent-participen-en-concurs-agencia-espacial-europea_2181057102.html',
    },
  ],
};

const appearanceCount = Object.values(appearances).reduce(
  (total, items) => total + items.length,
  0,
);

export default function Press() {
  return (
    <ContentPage
      active="/premsa"
      label="Premsa"
      title="Forat Engineering als mitjans"
      intro="Notícies, entrevistes i peces audiovisuals que documenten la trajectòria de l’equip, des del primer CanSat fins a la victòria catalana i el premi científic estatal de 2026."
      contents={[
        ['recull', `${appearanceCount} aparicions`],
        ['contacte-premsa', 'Contacte de premsa'],
      ]}
    >
      <section id="recull">
        <div className="press-heading">
          <div>
            <span className="eyebrow">RECULL 2023–2026</span>
            <h2>Totes les aparicions localitzades</h2>
          </div>
          <strong className="press-count" aria-label={`${appearanceCount} aparicions`}>
            {appearanceCount}
            <span>aparicions</span>
          </strong>
        </div>
        {Object.entries(appearances)
          .sort(([yearA], [yearB]) => Number(yearB) - Number(yearA))
          .map(([year, items]) => (
          <div className="press-year" key={year}>
            <h3>{year}</h3>
            <div className="press-list">
              {items.map((item) => (
                <article className="press-entry" key={`${item.outlet}-${item.title}`}>
                  <div className="press-meta">
                    <time>{item.date}</time>
                    <span className="press-type">{item.type}</span>
                  </div>
                  <div className="press-copy">
                    <p className="press-outlet">{item.outlet}</p>
                    <h4>
                      <a href={item.href} target="_blank" rel="noreferrer">
                        {item.title} <span aria-hidden="true">↗</span>
                      </a>
                    </h4>
                    <p className="press-summary">{item.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
          ))}
      </section>

      <section id="contacte-premsa">
        <h2>Contacte de premsa</h2>
        <p>
          Per a entrevistes, informació sobre els projectes o material gràfic,
          escriu a l’equip. Indica el mitjà, el tema i la data límit perquè et
          puguem respondre amb el material més adequat.
        </p>
        <a
          className="button sponsor-cta"
          href="mailto:marti.carrasco@foratengineering.com?subject=Consulta%20de%20premsa%20%C2%B7%20Forat%20Engineering"
        >
          Escriu a premsa →
        </a>
      </section>
    </ContentPage>
  );
}
