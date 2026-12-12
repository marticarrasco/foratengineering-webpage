import type { ReactNode } from 'react';
import SiteHeader from './site-header';

type ContentPageProps = {
  active: string;
  label: string;
  title: string;
  intro: string;
  contents?: [string, string][];
  contactTitle?: string;
  children: ReactNode;
};

export default function ContentPage({
  active,
  label,
  title,
  intro,
  contents,
  contactTitle = 'Vols saber-ne més?',
  children,
}: ContentPageProps) {
  return (
    <>
      <SiteHeader active={active} />
      <main id="contingut" className="container editorial">
        <div className="breadcrumbs">
          <a href="/">Inici</a>
          <span>/</span>
          <span>{label}</span>
        </div>
        <header className="editorial-intro">
          <p className="eyebrow">FORAT ENGINEERING · {label.toUpperCase()}</p>
          <h1>{title}</h1>
          <p className="editorial-lede">{intro}</p>
        </header>
        <div className={contents ? 'editorial-layout' : 'editorial-layout editorial-layout-compact'}>
          {contents && (
            <aside>
              <nav className="contents" aria-label="En aquesta pàgina">
                <span className="eyebrow">EN AQUESTA PÀGINA</span>
                {contents.map(([id, text]) => <a href={`#${id}`} key={id}>{text}</a>)}
                {active !== '/documentacio' && <a href="/documentacio">Informes tècnics i fonts →</a>}
              </nav>
            </aside>
          )}
          <div className="editorial-body">{children}</div>
        </div>
        <div className="editorial-contact">
          <div>
            <h2>{contactTitle}</h2>
            <p>Martí Carrasco · Contacte i acompanyament de l’equip</p>
          </div>
          <a className="button" href="mailto:marti.carrasco@foratengineering.com">
            Escriu a l’equip ↗
          </a>
        </div>
      </main>
      <footer className="container footer">
        <a href="/">© {new Date().getFullYear()} Forat Engineering</a>
        <span>Institut Forat del Vent · Cerdanyola del Vallès</span>
        <a href="#contingut">Torna a dalt ↑</a>
      </footer>
    </>
  );
}
