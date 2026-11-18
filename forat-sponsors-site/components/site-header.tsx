'use client';
import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
const links = [
  ['/associacio', 'Qui Som'],
  ['/projectes', 'Projectes'],
  ['/galeria', 'Galeria'],
  ['/patrocinadors', 'Patrocinadors'],
  ['/premsa', 'Premsa'],
  ['/documentacio', 'Informes'],
  ['/collabora', 'Col·labora'],
];
export default function SiteHeader({ active = '' }: { active?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <a className="skip-link" href="#contingut">
        Salta al contingut
      </a>
      <header className="header">
        <div className="container header-inner">
          <a href="/" className="brand" aria-label="Forat Engineering, inici">
            <img
              src="/photos/forat-logo.png"
              alt="Forat Engineering"
              width="190"
              height="44"
            />
          </a>
          <button
            className="menu-toggle"
            aria-label={open ? 'Tanca el menú' : 'Obre el menú'}
            aria-expanded={open}
            aria-controls="navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav
            id="navigation"
            className={open ? 'navigation open' : 'navigation'}
            aria-label="Principal"
          >
            {links.map(([href, label]) => (
              <a
                key={href}
                href={href}
                aria-current={active === href ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ))}
            <a
              className="nav-contact"
              href="/#contacte"
              onClick={() => setOpen(false)}
            >
              Parlem <ArrowUpRight size={15} />
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
