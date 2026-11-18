import type { Metadata } from 'next';
import ContentPage from '../../components/content-page';

export const metadata: Metadata = {
  title: 'Patrocinadors i col·laboradors · Forat Engineering',
  description:
    'Empreses, institucions i entitats que donen suport als projectes de Forat Engineering.',
};

const partners = [
  { name: 'HP', logo: '/sponsors/hp.png' },
  { name: 'ALLPCB', logo: '/sponsors/allpcb.png' },
  { name: 'SOLIDWORKS', logo: '/sponsors/solidworks.png' },
  { name: 'Sartorius', logo: '/sponsors/sartorius.jpg' },
  { name: 'Bettair', logo: '/sponsors/bettair.svg' },
  { name: 'Applus', logo: '/sponsors/applus.png' },
  {
    name: 'Rockwell Automation',
    logo: '/sponsors/rockwell-automation.png',
  },
  { name: 'Universitat Autònoma de Barcelona', logo: '/sponsors/uab.png' },
  { name: 'Meeting Point', logo: '/sponsors/meeting-point.png' },
  { name: 'Fruteria Olga', logo: '/sponsors/fruteria-olga.png' },
  { name: 'Eurocir' },
  { name: 'Regidoria de Salut i Medi Ambient' },
];

export default function Sponsors() {
  return (
    <ContentPage
      active="/patrocinadors"
      label="Patrocinadors"
      title="Patrocinadors i col·laboradors"
      intro="Gràcies a totes les empreses i entitats que donen suport als projectes de Forat Engineering."
      contents={[["xarxa", "Patrocinadors i col·laboradors"]]}
    >
      <section id="xarxa">
        <div className="sponsor-logo-grid">
          {partners.map((partner) => (
            <article className="sponsor-logo-card" key={partner.name}>
              {partner.logo ? (
                <img src={partner.logo} alt={partner.name} loading="lazy" />
              ) : (
                <div
                  className="sponsor-logo-placeholder"
                  role="img"
                  aria-label={`${partner.name}, logotip pendent`}
                >
                  {partner.name}
                  <span>Logotip pendent</span>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </ContentPage>
  );
}
