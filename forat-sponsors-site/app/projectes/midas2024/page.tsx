import type { Metadata } from 'next';
import Link from 'next/link';
import ContentPage from '../../../components/content-page';

export const metadata: Metadata = {
  title: 'MIDAS MKII · CanSat 2024 · Forat Engineering',
  description:
    'MIDAS MKII va recollir bioaerosols durant el descens i va conservar les dades ambientals del vol per analitzar-les després.',
};

export default function Midas2024() {
  return (
    <ContentPage
      active="/projectes"
      label="MIDAS MKII · CanSat 2024"
      title="Recollir bioaerosols durant el descens"
      intro="El 2024 vam convertir el CanSat en un petit sistema de mostreig de l’aire. Volíem recollir partícules biològiques durant el vol, recuperar-les i observar-les després al laboratori."
      contents={[
        ['pregunta', 'La pregunta científica'],
        ['sistema', 'Com ho vam construir'],
        ['vol', 'El vol de 2024'],
        ['resultats', 'Què vam observar'],
        ['equip', 'Qui formava l’equip'],
        ['aprenentatges', 'Què vam aprendre'],
        ['informe', 'Informe tècnic'],
      ]}
    >
      <section id="pregunta">
        <p className="eyebrow">LA MISSIÓ DE 2024</p>
        <h2>Què podem trobar a l’aire?</h2>
        <p>
          Els bioaerosols són partícules d’origen biològic que es mantenen en
          suspensió. MIDAS MKII volia recollir-ne una mostra durant el descens i
          observar què hi creixia després d’incubar-la.
        </p>
        <p>
          La missió mantenia també les mesures de temperatura, pressió i humitat
          per descriure les condicions del vol i relacionar la mostra amb el
          context en què s’havia obtingut.
        </p>
      </section>

      <section id="sistema">
        <h2>Una mostra protegida dins del CanSat</h2>
        <p>
          El sistema incorporava una placa de Petri que s’exposava a l’aire
          durant el vol. Un cop recuperada, la mostra s’incubava perquè s’hi
          poguessin desenvolupar colònies i l’equip en pogués documentar el
          resultat.
        </p>
        <p>
          L’estructura impresa en 3D protegia l’electrònica i l’experiment. El
          paracaigudes controlava el descens; els sensors registraven les
          condicions ambientals, i la targeta SD conservava les dades encara que
          la comunicació amb terra no fos estable.
        </p>
      </section>

      <section id="vol">
        <p className="eyebrow">20 D’ABRIL DE 2024</p>
        <h2>Del coet al laboratori</h2>
        <p>
          MIDAS MKII es va enlairar amb un coet de Cosmic Research. L’estructura
          i el paracaigudes van funcionar durant el descens, i el registre local
          va conservar dades del vol durant 87 segons.
        </p>
        <p>
          Alguns paquets de ràdio no van arribar correctament a l’estació de
          terra. La còpia guardada a la targeta SD va permetre recuperar les
          sèries de temperatura, humitat, altitud i pressió després del vol.
        </p>
      </section>

      <section id="resultats">
        <h2>97 colònies en aquella mostra</h2>
        <p>
          Després d’incubar la placa de Petri, l’equip hi va comptar 97
          colònies. És el resultat d’una mostra concreta i d’un únic vol: no és
          una mesura general de la qualitat de l’aire ni permet identificar per
          si sola quins microorganismes hi havia.
        </p>
        <div className="evidence-note">
          <h3>Què sí que ens va permetre comprovar?</h3>
          <p>
            Que podíem completar el procés de preparar el mostrejador,
            exposar-lo durant el descens, recuperar-lo i conservar la informació
            ambiental necessària per interpretar l’experiment.
          </p>
        </div>
      </section>

      <section id="equip">
        <h2>Qui formava l’equip?</h2>
        <p>
          L’equip de MIDAS MKII estava format per Albert Fernández, Lucía
          Giménez, Elin Iandoli, Víctor López, Asier Melero i Josep Rodríguez.
        </p>
      </section>

      <section id="aprenentatges">
        <h2>Dissenyar pensant també en els errors</h2>
        <p>
          El vol va mostrar el valor de tenir més d’una manera de conservar la
          informació. Quan la ràdio va fallar, l’emmagatzematge local va evitar
          perdre les dades.
        </p>
        <p>
          També vam aprendre a presentar amb prudència un resultat biològic: una
          observació inicial serveix per plantejar millores i noves proves, però
          necessita més mostres i controls abans d’extreure conclusions
          generals.
        </p>
        <Link className="text-link" href="/projectes/midas2025">
          Continua amb MIDAS MK3 · 2025 →
        </Link>
      </section>

      <section id="informe">
        <h2>La construcció, les proves i les dades</h2>
        <p>
          L’informe de disseny recull l’evolució de l’estructura, el
          paracaigudes, l’electrònica, el programari i els resultats del vol.
        </p>
        <a
          className="button"
          href="/reports/design-report-2024.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Llegeix l’informe MIDAS MKII · PDF ↗
        </a>
      </section>
    </ContentPage>
  );
}
