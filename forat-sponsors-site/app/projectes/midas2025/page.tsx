import type { Metadata } from 'next';
import Link from 'next/link';
import ContentPage from '../../../components/content-page';

export const metadata: Metadata = {
  title: 'MIDAS MK3 · CanSat 2025 · Forat Engineering',
  description:
    'MIDAS MK3 va explorar l’anàlisi d’imatges del terreny per detectar indicis d’aridesa, sequera i risc d’incendi.',
};

export default function Midas2025() {
  return (
    <ContentPage
      active="/projectes"
      label="MIDAS MK3 · CanSat 2025"
      title="Analitzar riscos ambientals del terreny"
      intro="El 2025 vam preparar una missió per fotografiar el terreny durant el descens i analitzar-ne indicis d’aridesa, sequera i risc d’incendi. El llançament no va sortir com esperàvem, però vam adaptar el projecte per demostrar el procés d’anàlisi."
      contents={[
        ['pregunta', 'La missió'],
        ['analisi', 'Com analitzàvem les imatges'],
        ['sistema', 'El disseny del CanSat'],
        ['llancament', 'Què va passar al vol'],
        ['equip', 'Qui formava l’equip'],
        ['continuitat', 'Què en vam aprofitar'],
        ['informe', 'Informe tècnic'],
      ]}
    >
      <section id="pregunta">
        <p className="eyebrow">LA MISSIÓ DE 2025</p>
        <h2>Observar el terreny des de l’aire</h2>
        <p>
          MIDAS MK3 plantejava captar imatges durant el descens i buscar-hi
          senyals relacionats amb l’estat de la vegetació i del sòl. L’objectiu
          era explorar com una plataforma educativa podia ajudar a identificar
          indicis d’aridesa, sequera o risc d’incendi.
        </p>
        <p>
          La càmera prevista era una RunCam Split 4 V2. Les fotografies havien
          de complementar les dades ambientals i permetre provar un flux complet
          de captura, processament i interpretació.
        </p>
      </section>

      <section id="analisi">
        <h2>Convertir una fotografia en informació</h2>
        <p>
          Vam desenvolupar una eina pròpia amb Python i Google Colab per
          analitzar imatges RGB. El procés estimava la cobertura vegetal i
          calculava l’índex VARI, que compara els canals de color per ressaltar
          diferències en la vegetació visible.
        </p>
        <p>
          Aquestes dades s’incorporaven a una estimació adaptada del risc
          d’incendi juntament amb informació meteorològica. Era una demostració
          experimental del mètode, no un sistema operatiu de predicció.
        </p>
      </section>

      <section id="sistema">
        <p className="eyebrow">DISSENY MODULAR</p>
        <h2>Separar la navegació de l’experiment</h2>
        <p>
          L’estructura es dividia en un mòdul de navegació, una tapa superior i
          un mòdul científic. Les guies laterals i les fixacions permetien
          accedir a l’interior i canviar la part de l’experiment sense
          redissenyar tot el conjunt.
        </p>
        <p>
          La col·laboració amb HP va permetre imprimir fins a quatre unitats amb
          tecnologia Multi Jet Fusion. L’equip també va revisar prototips de
          paracaigudes i va integrar les comunicacions LoRa.
        </p>
      </section>

      <section id="llancament">
        <h2>Quan el CanSat no va sortir del coet</h2>
        <p>
          Durant el llançament, el coet no va alliberar correctament els CanSat.
          Per això no vam obtenir les fotografies aèries que necessitàvem per
          provar l’anàlisi amb imatges del mateix vol.
        </p>
        <p>
          Per continuar el projecte, vam utilitzar imatges de Google Earth com a
          material de referència. Això ens va permetre demostrar el procés de
          processament, però els resultats corresponen a aquestes imatges i no a
          dades captades per MIDAS MK3 durant el llançament.
        </p>
        <div className="evidence-note">
          <h3>Una incidència també forma part del resultat</h3>
          <p>
            Documentar què no va funcionar ens ajuda a separar allò que vam
            poder validar d’allò que encara necessita un nou vol i més proves.
          </p>
        </div>
      </section>

      <section id="equip">
        <h2>Qui formava l’equip?</h2>
        <p>
          L’equip de MIDAS MK3 estava format per Bernat Zamel, Marc Lozano,
          Guillem Armengol, Arnau Muntal, Zayneb Bachrouri, Eric Avilés, Albert
          Brau, Aimar Pajarón, Andreu Gil, Daniel Serrano, Alba Soria, Biel
          Talón, Marc Villamor i Carmen Ripol.
        </p>
      </section>

      <section id="continuitat">
        <h2>Una base per a les missions següents</h2>
        <p>
          MIDAS MK3 va deixar experiència en visió per computador, fabricació,
          comunicacions i disseny modular. Separar els sistemes comuns del mòdul
          científic va reforçar la idea de conservar una base i adaptar-hi
          experiments diferents.
        </p>
        <p>
          Aquest aprenentatge connecta amb el projecte actual de placa
          reutilitzable i amb SPIRA. 2026, que va tornar a centrar la missió en
          l’estudi dels microorganismes de l’aire.
        </p>
        <Link className="text-link" href="/projectes/spira2026">
          Continua amb SPIRA. · 2026 →
        </Link>
      </section>

      <section id="informe">
        <h2>El projecte complet i les seves limitacions</h2>
        <p>
          L’informe de 2025 explica el programa d’anàlisi, l’estructura, la
          fabricació, el paracaigudes i la incidència del llançament.
        </p>
        <a
          className="button"
          href="/reports/informe-final-2025.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Llegeix l’informe MIDAS MK3 · PDF ↗
        </a>
      </section>
    </ContentPage>
  );
}
