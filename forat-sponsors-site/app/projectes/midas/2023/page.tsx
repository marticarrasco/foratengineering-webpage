import type { Metadata } from 'next';
import ContentPage from '../../../../components/content-page';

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
        ['resultats', 'Què en vam aprendre'],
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
      </section>

      <section id="missio-secundaria">
        <p className="eyebrow">MISSIÓ SECUNDÀRIA</p>
        <h2>Investigar gasos relacionats amb la contaminació</h2>
        <p>
          El disseny proposava explorar la detecció de gasos com l’amoníac i
          els òxids de nitrogen, vinculats en l’informe a l’activitat ramadera i
          als seus efectes sobre l’aire i l’aigua. També descrivia l’ús de
          sensors per a altres compostos, com el monòxid de carboni.
        </p>
        <p>
          La proposta era combinar les lectures amb la posició GPS i
          informació sobre el vent per estudiar com es podrien representar i
          dispersar els gasos. L’informe situa aquesta anàlisi com a objectiu
          d’investigació i documenta sobretot el disseny i les proves del
          CanSat.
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
          paracaigudes, el sistema d’expulsió i la transmissió de dades. Quan
          la ràdio no funcionava de manera estable, conservar les dades a la
          targeta SD ens permetia recuperar-les i continuar-ne l’anàlisi.
        </p>
      </section>

      <section id="resultats">
        <p className="eyebrow">APRENENTATGES</p>
        <h2>Una primera experiència de disseny i vol</h2>
        <p>
          L’informe de disseny documenta les mesures atmosfèriques, les proves
          mecàniques i els ajustos del sistema de comunicació. Més enllà de
          cada component, MIDAS MKI ens va ensenyar a treballar amb una missió
          completa: definir-ne els objectius, integrar els subsistemes i
          revisar el disseny quan les proves revelaven un problema.
        </p>
        <p>
          Aquesta primera etapa va obrir el camí a MIDAS MKII, que l’any següent
          va plantejar una pregunta científica diferent i va incorporar el
          mostreig de bioaerosols.
        </p>
        <a className="text-link" href="/projectes/midas#midas2024">
          Continua amb MIDAS MKII · 2024 →
        </a>
      </section>
    </ContentPage>
  );
}
