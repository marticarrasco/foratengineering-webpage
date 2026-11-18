import type { Metadata } from 'next';
import ContentPage from '../../components/content-page';
export const metadata: Metadata = {
  title: 'Informes i documentació · Forat Engineering',
  description:
    'Informes originals de MIDAS 2024, MIDAS MK3 2025 i SPIRA. 2026, i referències dels reconeixements.',
};
const reports = [
  {
    year: '2026',
    title: 'Informe tècnic SPIRA.',
    file: 'informe-cansat.pdf',
    meta: 'Abril 2026 · Català · 13 pàgines',
    text: 'Com vam preparar la recollida de mostres d’aire a diferents altures, les proves del dispositiu i les primeres observacions al laboratori.',
    href: '/projectes/spira2026',
  },
  {
    year: '2025',
    title: 'MIDAS MK3 · Informe final',
    file: 'informe-final-2025.pdf',
    meta: '30 de març de 2025 · Català · 12 pàgines',
    text: 'Anàlisi ambiental del terreny, estructura modular i fabricació. Documenta la incidència del llançament i l’ús d’imatges de Google Earth per demostrar l’anàlisi.',
    href: '/projectes/midas2025',
  },
  {
    year: '2024',
    title: 'MIDAS’ Design Report',
    file: 'design-report-2024.pdf',
    meta: '24 d’abril de 2024 · Anglès · 14 pàgines',
    text: 'La construcció del dispositiu, el vol i els resultats de les primeres mostres d’aire. Inclou els problemes que vam trobar i com els vam afrontar.',
    href: '/projectes/midas2024',
  },
  {
    year: '2023',
    title: 'MIDAS MKI · Design Report',
    file: 'design-report-2023.pdf',
    meta: '2023 · Anglès · 15 pàgines',
    text: 'La primera missió MIDAS: mesures atmosfèriques, proposta de detecció de gasos, estructura, electrònica i proves del CanSat.',
    href: '/projectes/midas2023',
  },
];
export default function Documentation() {
  return (
    <ContentPage
      active="/documentacio"
      label="Documentació"
      title="Informes i documents de l’equip"
      intro="Als informes expliquem com hem construït cada missió, què va passar a les proves i què vam obtenir. Hi trobaràs els detalls per aprofundir en els projectes, juntament amb les notícies dels reconeixements."
      contents={[
        ['informes', 'Informes tècnics'],
        ['referencies', 'Reconeixements i premsa'],
      ]}
    >
      <section id="informes">
        <h2>Informes tècnics</h2>
        <div className="report-list">
          {reports.map((r) => (
            <article key={r.year} className="report-entry">
              <span className="eyebrow">{r.year}</span>
              <h3>{r.title}</h3>
              <p className="report-meta">{r.meta}</p>
              <p>{r.text}</p>
              <div className="report-actions">
                <a
                  className="text-link"
                  href={`/reports/${r.file}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Llegeix el PDF ↗
                </a>
                <a className="text-link" href={`/reports/${r.file}`} download>
                  Descarrega ↓
                </a>
                <a className="text-link" href={r.href}>
                  Resum de la missió →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section id="referencies">
        <h2>Reconeixements i premsa</h2>
        <p>
          Hem reunit en una pàgina totes les notícies, entrevistes, peces de
          ràdio i televisió i publicacions institucionals que hem localitzat des
          de 2023.
        </p>
        <a className="button sponsor-cta" href="/premsa">
          Consulta el recull de premsa →
        </a>
      </section>
    </ContentPage>
  );
}
