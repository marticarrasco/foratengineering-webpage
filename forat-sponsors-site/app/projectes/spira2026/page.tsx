import type { Metadata } from 'next';
import Link from 'next/link';
import ContentPage from '../../../components/content-page';

export const metadata: Metadata = {
  title:
    'SPIRA. 2026 · Què ens diu l’aire sobre la resistència als antibiòtics?',
  description:
    'La resistència als antibiòtics creix. Descobreix per què SPIRA. va recollir bioaerosols a diferents altures i què indiquen les primeres mostres.',
};

export default function Spira2026() {
  return (
    <ContentPage
      active="/projectes"
      label="SPIRA. · 2026"
      title="Què ens diu l’aire sobre la resistència als antibiòtics?"
      intro="Els bacteris resistents fan més difícils de tractar algunes infeccions. Poden viatjar també amb les partícules biològiques que suren a l’aire? Amb SPIRA., el nostre CanSat de 2026, vam construir una manera de recollir mostres a diferents altures per començar a investigar-ho."
      contents={[
        ['missio', 'Per què importa'],
        ['pregunta', 'La pregunta de SPIRA.'],
        ['sistema', 'De la idea al vol'],
        ['resultats', 'Què hem observat'],
        ['premis', 'Els reconeixements'],
        ['equip', 'L’equip'],
        ['informe', 'Per saber-ne més'],
      ]}
    >
      <section id="missio">
        <p className="eyebrow">EL REPTE DE SALUT</p>
        <h2>Quan un antibiòtic deixa de funcionar</h2>
        <p>
          Els antibiòtics serveixen per tractar infeccions bacterianes. Però
          alguns bacteris desenvolupen resistència: sobreviuen a medicaments que
          abans els eliminaven i les infeccions que causen es tornen més
          difícils de tractar.
        </p>
        <div className="evidence-note spira-stat">
          <p className="eyebrow">UNA DADA PER ENTENDRE EL PROBLEMA</p>
          <h3>1 de cada 6</h3>
          <p>
            És la proporció d’infeccions bacterianes confirmades al laboratori
            arreu del món el 2023 que presentaven resistència als antibiòtics,
            segons l’Organització Mundial de la Salut.
          </p>
          <p className="source-note">
            <a
              href="https://www.who.int/es/news/item/13-10-2025-who-warns-of-widespread-resistance-to-common-antibiotics-worldwide"
              target="_blank"
              rel="noreferrer"
            >
              Font: OMS, informe mundial de vigilància de 2025 ↗
            </a>
          </p>
        </div>
        <p>
          La resistència es desenvolupa i circula entre persones, animals i medi
          ambient. Els bioaerosols —partícules d’origen biològic suspeses a
          l’aire— poden contenir bacteris i material genètic. S’hi han detectat
          gens de resistència als antibiòtics, però encara cal entendre millor
          quin paper té l’aire en la seva dispersió i quin risc real comporta
          per a la salut.
        </p>
        <p className="source-note">
          <a
            href="https://pubmed.ncbi.nlm.nih.gov/36587700/"
            target="_blank"
            rel="noreferrer"
          >
            Estudi sobre gens de resistència en mostres atmosfèriques ↗
          </a>{' '}
          ·{' '}
          <a
            href="https://www.gov.uk/government/publications/antimicrobial-resistance-in-bioaerosols-towards-a-national-surveillance-strategy"
            target="_blank"
            rel="noreferrer"
          >
            Revisió de l’Environment Agency sobre les incògnites pendents ↗
          </a>
        </p>
      </section>

      <section id="pregunta">
        <p className="eyebrow">LA MISSIÓ DE 2026</p>
        <h2>La pregunta que va fer néixer SPIRA.</h2>
        <p>
          Podíem recollir microorganismes a diferents altures, comparar-ne la
          presència i observar com responien als antibiòtics? Aquesta és la
          pregunta científica que va donar sentit al vol. També volíem registrar
          les condicions ambientals per contextualitzar cada mostra.
        </p>
        <p>
          En la nostra recerca partim d’estudis que han trobat una associació
          entre temperatures locals més altes i una major resistència en alguns
          bacteris que causen infeccions. Aquesta evidència ens motiva a
          investigar, però un únic vol de SPIRA. no pot demostrar aquesta
          relació.
        </p>
        <p className="source-note">
          <a
            href="https://www.nature.com/articles/s41558-018-0161-6"
            target="_blank"
            rel="noreferrer"
          >
            MacFadden i col·laboradors, Nature Climate Change (2018) ↗
          </a>
        </p>
      </section>

      <section id="sistema">
        <h2>Un petit laboratori durant el descens</h2>
        <p>
          Per respondre la pregunta, primer havíem de resoldre un problema
          d’enginyeria: recollir mostres separades durant el vol i saber d’on
          venia cadascuna. Tot havia de cabre en un CanSat, un dispositiu de la
          mida d’una llauna que puja amb un coet i baixa amb paracaigudes.
        </p>
        <p>
          Vam dissenyar dues bombes que fan passar l’aire per filtres en trams
          diferents de la baixada. També vam recollir mostres a terra per poder
          comparar-les. Els sensors registraven temperatura i pressió; les dades
          del vol ajudaven a situar cada mostra en el seu tram d’altura.
        </p>
        <p>
          Després venia la feina de laboratori: cultivar les mostres i comparar
          les colònies que creixien sense tractament amb les exposades a un
          antibiòtic o a un antifúngic. L’assessorament de la UAB ens va ajudar
          a preparar els procediments de la part biològica.
        </p>
      </section>

      <section id="resultats">
        <h2>Les primeres mostres</h2>
        <p>
          Vam posar a prova el sistema de recollida per altures i vam obtenir
          les primeres observacions al laboratori. Als cultius sense tractament
          hi havia més colònies que als tractats amb antibiòtics o antifúngics.
        </p>
        <p>
          SPIRA. ens ha permès construir i provar una manera d’estudiar una
          pregunta difícil: què transporta l’aire i com podem investigar-ho amb
          mostres de diferents altures.
        </p>
        <a
          className="text-link"
          href="/reports/informe-cansat.pdf#page=4"
          target="_blank"
          rel="noreferrer"
        >
          Les observacions a l’informe d’abril de 2026 ↗
        </a>
      </section>

      <section id="premis">
        <h2>Una missió reconeguda a Catalunya i a la final estatal</h2>
        <div className="milestone">
          <span>ABRIL 2026</span>
          <div>
            <h3>Guanyadors de CanSat Catalunya</h3>
            <p>
              SPIRA. ens va portar a guanyar la final catalana i a representar
              Catalunya a la final estatal.
            </p>
            <a
              className="text-link"
              href="https://politiquesdigitals.gencat.cat/ca/detalls/Noticia/CanSat"
              target="_blank"
              rel="noreferrer"
            >
              La notícia de la Generalitat ↗
            </a>
          </div>
        </div>
        <div className="milestone">
          <span>MAIG 2026</span>
          <div>
            <h3>Premi al millor projecte científic</h3>
            <p>
              A la final estatal, celebrada a Badajoz, vam rebre el premi al
              millor projecte científic.
            </p>
            <a
              className="text-link"
              href="https://esero.es/cansat/el-equipo-alicantino-nimbusat-se-alza-ganador-de-cansat-spain-2026/"
              target="_blank"
              rel="noreferrer"
            >
              Els resultats d’ESERO Spain ↗
            </a>
          </div>
        </div>
      </section>

      <section id="equip">
        <h2>Les persones darrere de SPIRA.</h2>
        <p>
          Sis estudiants de primer de Batxillerat Internacional han fet possible
          la missió: Julen Moras en programació; Alessandra León i Gemma
          Viladrich en electrònica; Júlia Andión en la recerca científica; Isaac
          Cruz en comunicació i finançament, i Éric Agüera en disseny 3D.
        </p>
        <p>
          El projecte recull també l’experiència de les missions anteriors i el
          suport dels qui ens han acompanyat en les proves, la fabricació i la
          recerca. Ara volem aprofitar aquest aprenentatge per desenvolupar una
          placa reutilitzable que faciliti preparar noves missions.
        </p>
        <Link className="text-link" href="/projectes#cansat">
          El projecte que volem fer ara →
        </Link>
      </section>

      <section id="informe">
        <h2>La feina, amb tot el detall</h2>
        <p>
          A l’informe hi trobaràs el disseny, les proves, les dades i les
          primeres observacions del laboratori.
        </p>
        <a
          className="button"
          href="/reports/informe-cansat.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Llegeix l’informe SPIRA. · PDF ↗
        </a>
      </section>
    </ContentPage>
  );
}
