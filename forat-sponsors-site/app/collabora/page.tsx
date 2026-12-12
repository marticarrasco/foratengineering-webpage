import type { Metadata } from 'next';
import Link from 'next/link';
import ContentPage from '../../components/content-page';

export const metadata: Metadata = {
  title: 'Col·laboració i patrocini · Forat Engineering',
  description:
    'Ajuda Forat Engineering a desenvolupar una placa reutilitzable per a CanSat amb finançament, material o assessorament tècnic.',
};

export default function Collaboration() {
  return (
    <ContentPage
      active="/collabora"
      label="Col·labora"
      title="Fem possible una placa reutilitzable"
      intro="Volem dissenyar una placa que es pugui reutilitzar en diferents missions CanSat. Busquem empreses i entitats que ens ajudin a construir i provar el primer prototip."
      contactTitle="Parlem-ne"
    >
      <section id="suport">
        <h2>Com ens podeu ajudar</h2>
        <dl className="definition-list">
          <div>
            <dt>Suport econòmic</dt>
            <dd>Per comprar components, fabricar prototips i fer proves.</dd>
          </div>
          <div>
            <dt>Material i fabricació</dt>
            <dd>
              Components electrònics, fabricació de plaques o accés a equips de prova.
            </dd>
          </div>
          <div>
            <dt>Assessorament tècnic</dt>
            <dd>Revisió del disseny electrònic i suport en les proves.</dd>
          </div>
        </dl>
      </section>

      <section id="retorn">
        <h2>Què us podem oferir</h2>
        <p>
          Podem donar visibilitat a la vostra aportació al web i compartir amb
          vosaltres el progrés del projecte.
        </p>
        <Link className="text-link" href="/patrocinadors">
          Vegeu qui ja hi col·labora →
        </Link>
      </section>
    </ContentPage>
  );
}
