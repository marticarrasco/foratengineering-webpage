import type { Metadata } from 'next';
import Image from 'next/image';
import ContentPage from '../../../components/content-page';

export const metadata: Metadata = {
  title: 'CubeSat LUCID · Spaceport America Cup 2024 · Forat Engineering',
  description:
    'El CubeSat de 3U que Forat Engineering va desenvolupar amb Cosmic Research per al coet LUCID i la Spaceport America Cup 2024.',
};

export default function CubeSat() {
  return (
    <ContentPage
      active="/projectes"
      label="CubeSat · Spaceport America Cup 2024"
      title="Una càrrega útil de 3U dins del coet LUCID"
      intro="Cosmic Research ens va convidar a portar l’experiència de les missions CanSat a una escala nova: dissenyar un CubeSat de 3U per integrar-lo a la càrrega útil del coet LUCID i volar a la Spaceport America Cup, a Nou Mèxic."
      contents={[
        ['collaboracio', 'El repte'],
        ['cubesat', 'Què vam construir'],
        ['integracio', 'Treballar dins d’un coet'],
        ['vol', 'El vol de LUCID'],
        ['aprenentatges', 'Què ens va aportar'],
        ['fonts', 'Per saber-ne més'],
      ]}
    >
      <section id="collaboracio">
        <p className="eyebrow">COSMIC RESEARCH · 2024</p>
        <h2>De la mida d’una llauna a un CubeSat de 3U</h2>
        <p>
          Les missions CanSat ens havien ensenyat a integrar sensors,
          electrònica i una pregunta científica en molt poc espai. Per a LUCID,
          el repte era traslladar aquesta experiència a un volum de 30 × 10 × 10
          centímetres i complir els requisits d’una càrrega útil integrada en un
          coet universitari.
        </p>
        <p>
          El projecte es va fer al costat de Cosmic Research, l’equip de
          l’ESEIAAT de la UPC que va dissenyar i construir el coet LUCID per
          competir a la Spaceport America Cup.
        </p>
      </section>

      <section id="cubesat">
        <h2>Un experiment de lectura de gasos</h2>
        <p>
          Dins del format 3U vam preparar l’estructura i l’electrònica de
          l’experiment de Forat Engineering. La càrrega útil reprenia el treball
          de lectura de gasos iniciat a les missions MIDAS i el portava a un vol
          de més altitud.
        </p>
        <p>
          El CubeSat havia de protegir els components, mantenir-los fixats
          durant l’acceleració i encaixar dins l’espai reservat al coet. Cada
          decisió de disseny depenia, per tant, tant de l’experiment com de la
          integració amb LUCID.
        </p>
        <figure className="editorial-photo board-photo">
          <Image
            src="/photos/engineering/estructura-caja.jpg"
            alt="Carcassa de Forat Engineering i Cosmic Research"
            width="1200"
            height="900"
            loading="lazy"
          />
          <figcaption>
            Una de les estructures desenvolupades en la trajectòria compartida
            amb Cosmic Research.
          </figcaption>
        </figure>
      </section>

      <section id="integracio">
        <h2>Dissenyar com una peça d’un sistema més gran</h2>
        <p>
          En un CanSat controlem gairebé tot el dispositiu. En aquesta missió,
          en canvi, la nostra càrrega útil formava part d’un vehicle més gran.
          Calia coordinar dimensions, fixacions, connexions i operacions amb
          l’equip responsable del coet.
        </p>
        <div className="compact-grid">
          <div>
            <h3>Volum definit</h3>
            <p>
              Tota l’estructura i l’electrònica havien de cabre en el format 3U.
            </p>
          </div>
          <div>
            <h3>Integració compartida</h3>
            <p>
              El disseny s’havia d’adaptar als requisits i al calendari de
              proves del coet LUCID.
            </p>
          </div>
        </div>
      </section>

      <section id="vol">
        <p className="eyebrow">SPACEPORT AMERICA CUP · NOU MÈXIC</p>
        <h2>Un vol fins a uns 9 km d’altura</h2>
        <p>
          LUCID va participar a la Spaceport America Cup i va arribar a uns 9 km
          d’altura. El CubeSat viatjava integrat a la càrrega útil: no es va
          alliberar durant el vol i es va recuperar a terra amb el coet.
        </p>
        <p>
          La missió ens va permetre veure el nostre treball dins d’una operació
          de llançament internacional i comprovar què implica preparar una
          càrrega útil per a un vehicle desenvolupat per un altre equip.
        </p>
      </section>

      <section id="aprenentatges">
        <h2>Enginyeria també vol dir coordinar-se</h2>
        <p>
          El CubeSat ens va fer treballar amb interfícies, requisits i decisions
          compartides. No n’hi havia prou que l’experiment funcionés de manera
          aïllada: havia de formar part del coet, superar les proves conjuntes i
          arribar preparat al dia del llançament.
        </p>
        <p>
          Aquesta experiència va ampliar la trajectòria de MIDAS i ens va
          apropar a la manera de treballar d’un projecte aeroespacial amb equips
          diferents i responsabilitats connectades.
        </p>
      </section>

      <section id="fonts">
        <h2>La missió LUCID</h2>
        <p>
          L’ESEIAAT de la UPC explica la participació de Cosmic Research a la
          Spaceport America Cup i el desenvolupament del coet.
        </p>
        <a
          className="button"
          href="https://eseiaat.upc.edu/ca/noticies/cosmic-research-de-eseiaat-de-la-upc-el-primer-equip-espanyol-admes-a-spaceport-america-cup-amb-el-coet-lucid"
          target="_blank"
          rel="noreferrer"
        >
          Llegeix la notícia de la UPC ↗
        </a>
      </section>
    </ContentPage>
  );
}
