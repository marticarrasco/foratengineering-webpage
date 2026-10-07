import type { Metadata } from 'next';
import ContentPage from '../../../components/content-page';

export const metadata: Metadata = {
  title: 'MIDAS MKI, MKII i MK3 · Forat Engineering',
  description:
    'Les missions MIDAS de 2023 a 2025: mesures atmosfèriques, detecció de gasos, mostreig de bioaerosols i aprenentatges de cada vol.',
};

export default function Midas() {
  return (
    <ContentPage
      active="/projectes"
      label="MIDAS · 2023–2025"
      title="Tres missions, tres preguntes diferents"
      intro="Entre 2023 i 2025 vam desenvolupar tres etapes del projecte MIDAS amb Cosmic Research. Vam començar mesurant l’atmosfera i explorant la detecció de gasos; el 2024 vam recollir bioaerosols; i el 2025 vam estudiar què es pot observar del terreny des de l’aire."
      contents={[
        ['midas2023', '2023 · MIDAS MKI'],
        ['midas2024', '2024 · MIDAS MKII'],
        ['resultats2024', 'Dades i aprenentatges'],
        ['midas2025', '2025 · MIDAS MK3'],
        ['modular', 'El precedent de la nova placa'],
        ['continuitat', 'El pas cap a SPIRA.'],
      ]}
    >
      <section id="midas2023">
        <p className="eyebrow">MIDAS MKI · 2023</p>
        <h2>Mesurar l’atmosfera i explorar la detecció de gasos</h2>
        <p>
          El primer MIDAS va néixer com un CanSat per recollir dades durant el
          descens. La missió principal era mesurar la temperatura, la pressió i
          la humitat amb un sensor BME280 i enviar les lectures a l’estació de
          terra amb un mòdul LoRa.
        </p>
        <p>
          La missió secundària explorava la detecció de gasos relacionats amb la
          contaminació ambiental, com l’amoníac i els òxids de nitrogen. El
          disseny plantejava combinar aquestes mesures amb informació sobre el
          vent per estudiar-ne la dispersió. L’informe presenta aquesta
          representació com una línia d’investigació i documenta sobretot les
          proves de disseny i les mesures atmosfèriques.
        </p>
        <p>
          Per integrar l’electrònica, els sensors i el sistema de recuperació,
          vam dissenyar una estructura impresa en 3D, amb paracaigudes, un
          mecanisme d’obertura, GPS i una targeta SD per conservar les dades.
          Les proves ens van portar a revisar el sistema d’expulsió i el
          paracaigudes, i a millorar la manera de transmetre i guardar les
          lectures.
        </p>
      </section>

      <section id="midas2024">
        <p className="eyebrow">MIDAS MKII · 2024</p>
        <h2>Recollir bioaerosols durant el descens</h2>
        <p>
          El 2024 vam canviar la pregunta científica: volíem recollir partícules
          biològiques presents a l’aire i observar-les després al laboratori.
          MIDAS MKII mantenia les mesures de temperatura, pressió i humitat, i
          incorporava una placa de Petri que s’exposava a l’aire durant el vol.
        </p>
        <p>
          Un cop recuperada, la mostra s’incubava perquè s’hi poguessin
          desenvolupar colònies. L’experiment ens permetia practicar el procés
          complet: preparar el mostrejador, protegir la mostra, recuperar-la i
          documentar-ne l’anàlisi i interpretar què ens podia dir una mostra
          concreta recollida durant el vol.
        </p>
        <p>
          També vam revisar l’estructura, el paracaigudes i l’electrònica. Quan
          la transmissió per ràdio no arribava de manera estable a terra,
          l’emmagatzematge local ens permetia conservar dades per analitzar-les
          després.
        </p>
        <figure className="editorial-photo">
          <img
            src="/photos/fieldwork.webp"
            alt="L’equip preparant una prova de camp per a una missió CanSat"
            width="1800"
            height="1199"
            loading="lazy"
          />
          <figcaption>Preparant i comprovant el dispositiu abans del vol.</figcaption>
        </figure>
      </section>

      <section id="resultats2024">
        <h2>Què vam recuperar després del vol</h2>
        <p>
          El 20 d’abril de 2024, MIDAS MKII es va enlairar amb un coet de Cosmic
          Research. L’estructura i el paracaigudes van funcionar durant el
          descens. Després d’incubar la placa de Petri, hi vam comptar 97
          colònies. L’informe també presenta una estimació orientativa a partir
          d’aquesta mostra, que contextualitzem amb les condicions d’aquell
          vol.
        </p>
        <p>
          Alguns paquets de ràdio no es van rebre correctament, però les dades
          guardades a la targeta SD es van poder recuperar. El vol ens va
          ensenyar a preveure vies alternatives per conservar la informació i
          a tractar els resultats biològics com a primers indicis que cal
          contextualitzar.
        </p>
        <a
          className="text-link"
          href="/reports/design-report-2024.pdf#page=11"
          target="_blank"
          rel="noreferrer"
        >
          Consulta els resultats a l’informe de 2024 ↗
        </a>
      </section>

      <section id="midas2025">
        <p className="eyebrow">MIDAS MK3 · 2025</p>
        <h2>Analitzar riscos ambientals del terreny</h2>
        <p>
          El 2025 vam voler explorar què ens podien explicar les imatges aèries
          sobre l’estat del terreny. La idea era fotografiar-lo durant el
          descens i detectar indicis de riscos ambientals, com ara incendis
          forestals i aridesa.
        </p>
        <p>
          Vam desenvolupar una eina pròpia per analitzar les imatges i estudiar
          l’estat del terreny. Per provar el procés d’anàlisi, també vam fer
          servir imatges de Google Earth i vam comprovar com identificar indicis
          de sequera i aridesa.
        </p>
        <a
          className="text-link"
          href="/reports/informe-final-2025.pdf#page=4"
          target="_blank"
          rel="noreferrer"
        >
          El treball d’anàlisi a l’informe de 2025 ↗
        </a>
      </section>

      <section id="modular">
        <h2>Una experiència per al projecte que volem fer ara</h2>
        <p>
          Amb MIDAS MK3 vam explorar una estructura que separava la part de
          funcionament de la que contenia l’experiment. Aquella experiència ens
          ha ajudat a plantejar el repte actual: desenvolupar una placa que
          integri l’electrònica comuna del CanSat i es pugui reutilitzar entre
          missions.
        </p>
        <p>
          La col·laboració amb HP ens va permetre fabricar fins a quatre unitats
          de l’estructura. Poder revisar i provar els prototips ens va ajudar a
          passar del disseny a un conjunt preparat per al llançament.
        </p>
      </section>

      <section id="continuitat">
        <h2>Una experiència que continua</h2>
        <p>
          SPIRA. reprèn el 2026 la pregunta sobre els microorganismes de l’aire
          amb un sistema per recollir mostres a diferents altures. Hi arribem
          amb el que hem après de MIDAS: com preparar l’experiment, com
          conservar les dades i com reaccionar quan el vol no surt com
          esperàvem.
        </p>
        <a className="text-link" href="/projectes/spira">
          Coneix SPIRA. →
        </a>
        <a className="text-link" href="/documentacio">
          Consulta els informes originals →
        </a>
      </section>
    </ContentPage>
  );
}
