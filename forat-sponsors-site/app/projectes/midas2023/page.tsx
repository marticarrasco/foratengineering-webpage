import type { Metadata } from 'next';
import Link from 'next/link';
import ContentPage from '../../../components/content-page';

export const metadata: Metadata = {
  title: 'MIDAS MKI · CanSat 2023 · Forat Engineering',
  description:
    'MIDAS MKI va combinar mesures de temperatura, pressió i humitat amb una proposta per explorar la detecció de gasos ambientals.',
};

export default function Midas2023() {
  return (
    <ContentPage
      active="/projectes"
      label="MIDAS MKI · CanSat 2023"
      title="Mesurar l’atmosfera i explorar la detecció de gasos"
      intro="El 2023 vam dissenyar el primer CanSat MIDAS per recollir dades durant el descens. La missió combinava mesures atmosfèriques amb una proposta d’estudi de gasos relacionats amb la contaminació."
      contents={[
        ['missio-principal', 'Mesurar l’atmosfera'],
        ['missio-secundaria', 'Explorar la detecció de gasos'],
        ['construccio', 'Disseny i proves'],
        ['equip', 'Qui formava l’equip'],
        ['resultats', 'Què en vam aprendre'],
        ['informe', 'Informe tècnic'],
      ]}
    >
      <section id="missio-principal">
        <p className="eyebrow">MISSIÓ PRINCIPAL</p>
        <h2>Recollir dades durant el descens</h2>
        <p>
          MIDAS MKI mesurava temperatura, pressió i humitat amb un sensor
          BME280. Un mòdul LoRa enviava les lectures a l’estació de terra perquè
          l’equip en pogués seguir l’evolució i representar-la gràficament.
        </p>
        <div className="compact-grid">
          <div>
            <h3>Mesures ambientals</h3>
            <p>
              La temperatura, la pressió i la humitat descrivien les condicions
              de l’atmosfera mentre baixava el dispositiu.
            </p>
          </div>
          <div>
            <h3>Dades a terra i a bord</h3>
            <p>
              La ràdio permetia seguir el vol i la targeta SD conservava una
              còpia de les lectures per recuperar-les després.
            </p>
          </div>
        </div>
      </section>

      <section id="missio-secundaria">
        <p className="eyebrow">MISSIÓ SECUNDÀRIA</p>
        <h2>Investigar gasos relacionats amb la contaminació</h2>
        <p>
          El disseny proposava explorar la detecció de gasos com l’amoníac i els
          òxids de nitrogen, vinculats en l’informe a l’activitat ramadera i als
          seus efectes sobre l’aire i l’aigua. També descrivia l’ús de sensors
          per a altres compostos, com el monòxid de carboni.
        </p>
        <p>
          La proposta era combinar les lectures amb la posició GPS i informació
          sobre el vent per estudiar com es podrien representar i dispersar els
          gasos. L’informe situa aquesta anàlisi com a objectiu d’investigació i
          documenta sobretot el disseny i les proves del CanSat.
        </p>
      </section>

      <section id="construccio">
        <p className="eyebrow">DISSENY I PROVES</p>
        <h2>Un CanSat fet per provar i millorar</h2>
        <p>
          Vam integrar els sensors i l’electrònica en dues plaques i vam
          dissenyar una estructura pròpia, un mecanisme d’expulsió i un
          paracaigudes. La targeta SD guardava les lectures a bord i el GPS
          ajudava a seguir la trajectòria.
        </p>
        <p>
          Les proves amb dron ens van ajudar a revisar l’obertura del
          paracaigudes, el sistema d’expulsió i la transmissió de dades. Quan la
          ràdio no funcionava de manera estable, conservar les dades a la
          targeta SD ens permetia recuperar-les i continuar-ne l’anàlisi.
        </p>
      </section>

      <section id="equip">
        <h2>Qui formava l’equip?</h2>
        <p>
          L’equip de MIDAS MKI estava format per Martí Carrasco, Albert
          Fernández, Àlex Moral, Eloïsa Ripol, Biel Ronchi i Pau Torrellas.
        </p>
      </section>

      <section id="resultats">
        <p className="eyebrow">APRENENTATGES</p>
        <h2>Una primera experiència de disseny i vol</h2>
        <p>
          L’informe de disseny documenta les mesures atmosfèriques, les proves
          mecàniques i els ajustos del sistema de comunicació. Més enllà de cada
          component, MIDAS MKI ens va ensenyar a treballar amb una missió
          completa: definir-ne els objectius, integrar els subsistemes i revisar
          el disseny quan les proves revelaven un problema.
        </p>
        <p>
          Aquesta primera etapa va obrir el camí a MIDAS MKII, que l’any següent
          va plantejar una pregunta científica diferent i va incorporar el
          mostreig de bioaerosols.
        </p>
        <Link className="text-link" href="/projectes/midas2024">
          Continua amb MIDAS MKII · 2024 →
        </Link>
      </section>

      <section id="informe">
        <h2>El disseny original, pas a pas</h2>
        <p>
          L’informe de 2023 recull els objectius, l’electrònica, l’estructura,
          les proves i les decisions preses durant el desenvolupament.
        </p>
        <a
          className="button"
          href="/reports/design-report-2023.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Llegeix l’informe MIDAS MKI · PDF ↗
        </a>
      </section>
    </ContentPage>
  );
}
