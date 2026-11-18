'use client';
import { useState } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  Copy,
  ChevronDown,
} from 'lucide-react';
import SiteHeader from '../components/site-header';
const modes = [
  {
    title: 'Suport econòmic',
    text: 'Una aportació pot cobrir despeses concretes del projecte.',
    details: [
      'Compra de components i materials',
      'Fabricació de prototips',
      'Proves de funcionament',
    ],
  },
  {
    title: 'Material i tecnologia',
    text: 'Hi ha components i eines que fem servir a cada prototip.',
    details: [
      'Components electrònics i sensors',
      'Eines i equipament de laboratori',
      'Fabricació i prototipatge',
    ],
  },
  {
    title: 'Coneixement',
    text: 'Una revisió tècnica a temps ens pot ajudar molt.',
    details: [
      'Mentoria tècnica',
      'Tallers i visites',
      'Revisió i orientació dels projectes',
    ],
  },
];
const email = 'marti.carrasco@foratengineering.com';
export default function Home() {
  const [mode, setMode] = useState(0);
  const [copyStatus, setCopyStatus] = useState('');
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus('Correu copiat');
      window.setTimeout(() => setCopyStatus(''), 2500);
    } catch {
      setCopyStatus('Pots seleccionar i copiar l’adreça.');
    }
  }
  return (
    <>
      <SiteHeader />
      <main id="contingut">
        <div id="inici" />
        <section className="container hero">
          <div className="hero-intro">
            <div>
              <p className="eyebrow">
                FORAT ENGINEERING · CERDANYOLA DEL VALLÈS
              </p>
              <h1>
                Construïm per entendre
                <br />
                <span>el que ens envolta.</span>
              </h1>
            </div>
            <div className="intro-side">
              <p>
                Som Forat Engineering, un equip d’estudiants de l’Institut Forat
                del Vent. Construïm petits satèl·lits experimentals per
                investigar l’aire que respirem i el medi que ens envolta.
              </p>
              <a className="text-link" href="/projectes">
                Coneix els projectes <ArrowRight size={17} />
              </a>
            </div>
          </div>
          <div className="home-achievements" aria-label="Què hem aconseguit">
            <div>
              <strong>Campions de CanSat Catalunya</strong>
              <span>2026 · Amb SPIRA.</span>
            </div>
            <div>
              <strong>Millor projecte científic</strong>
              <span>En totes les edicions en què hem participat</span>
            </div>
            <div>
              <strong>Vols a més de 9 km</strong>
              <span>Amb Cosmic Research</span>
            </div>
          </div>
          <figure className="hero-photo">
            <img
              src="/photos/team-at-event.jpeg"
              alt="Quatre membres de Forat Engineering conversant en una fira"
              fetchPriority="high"
              width="1800"
              height="1200"
            />
            <figcaption>
              <span>Forat Engineering</span>
            </figcaption>
          </figure>
          <div className="hero-foot">
            <span>Institut Forat del Vent</span>
            <a href="#equip">
              Descobreix Forat <ChevronDown size={15} />
            </a>
            <span>Projectes en equip des de 2023</span>
          </div>
        </section>
        <section className="container latest-mission">
          <div>
            <span className="eyebrow">EL REPTE D’AQUEST ANY</span>
            <h2>Una placa per a moltes missions</h2>
            <p>
              Volem reunir en una sola placa l’electrònica que necessita un
              CanSat i fer-la reutilitzable entre missions. L’objectiu és reduir
              el cost i la feina de preparar cada experiment, i facilitar que
              altres equips també puguin fer servir aquesta tecnologia.
            </p>
          </div>
          <a className="text-link" href="/projectes#cansat">
            Què volem desenvolupar →
          </a>
        </section>
        <section id="equip" className="container section about">
          <div className="section-label">
            <span>01</span> Qui Som
          </div>
          <div>
            <div className="about-heading">
              <h2>Idees diferents, un repte compartit.</h2>
              <p>
                Som estudiants amb interessos diferents i ganes de fer un
                projecte junts. Uns ens acostem a la biologia, altres a la
                programació o al disseny. A Forat Engineering posem el que sabem
                en comú per construir alguna cosa que cap de nosaltres faria tot
                sol.
              </p>
            </div>
            <div className="about-grid">
              <figure>
                <img
                  src="/photos/team.webp"
                  alt="L’equip compartint el projecte al voltant d’una taula en una trobada"
                  loading="lazy"
                  width="1800"
                  height="1200"
                />
              </figure>
              <div className="principles">
                <div>
                  <h3>De la idea a les mans</h3>
                  <p>
                    Donem forma a una pregunta i construïm el que necessitem per
                    investigar-la.
                  </p>
                </div>
                <div>
                  <h3>Aprendre amb un repte real</h3>
                  <p>
                    El dia del llançament, tot el que hem preparat al taller es
                    posa a prova.
                  </p>
                </div>
                <div>
                  <h3>Passar el relleu</h3>
                  <p>
                    Els exalumnes ens acompanyen i cada equip deixa experiència
                    als que vindran després.
                  </p>
                  <a className="text-link" href="/associacio">
                    Coneix-nos millor →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="projectes" className="project-section">
          <div className="container section">
            <div className="section-label">
              <span>02</span> Projectes
            </div>
            <div className="section-top">
              <h2>Cada projecte ens porta al següent</h2>
              <p>
                Preguntes noves, amb l’experiència de les missions anteriors.
              </p>
            </div>
            <article className="featured-project">
              <div className="project-image">
                <img
                  src="/photos/engineering/base-modular-perspectiva.jpg"
                  alt="Representació del concepte de placa reutilitzable que volem desenvolupar"
                  loading="lazy"
                  width="1200"
                  height="900"
                />
              </div>
              <div className="project-copy">
                <span className="eyebrow">EL PROJECTE QUE VOLEM FER</span>
                <h3>Aprofitar el que hem après</h3>
                <p>
                  Les missions anteriors ens han donat experiència per plantejar
                  aquest pas: una placa que integri els sistemes comuns del
                  CanSat i que puguem conservar quan canviï l’experiment. Ara
                  volem convertir aquesta idea en una eina que també sigui útil
                  a altres equips.
                </p>
                <div className="project-tags">
                  <span>Projecte per desenvolupar</span>
                  <span>Objectiu: reutilitzar</span>
                </div>
                <details>
                  <summary>
                    Què volem fer més accessible? <ChevronDown size={17} />
                  </summary>
                  <p>
                    Volem que preparar un CanSat requereixi menys despesa i
                    menys feina repetida. Amb una base comuna, cada equip podria
                    dedicar més recursos a l’experiment que vol fer.
                  </p>
                </details>
                <a className="text-link" href="/projectes#arquitectura">
                  Coneix la proposta →
                </a>
              </div>
            </article>
            <div className="project-rows">
              <a href="/projectes/spira2026">
                <span className="row-category">SPIRA. · 2026</span>
                <div>
                  <h3>Investigar la resistència als antibiòtics</h3>
                  <p>
                    Els bacteris resistents també volen? SPIRA. recull
                    bioaerosols a diferents altures per investigar si l’aire els
                    pot transportar i com hi responen els microorganismes.
                  </p>
                </div>
                <ArrowUpRight size={20} />
              </a>
              <a href="/projectes/midas2025">
                <span className="row-category">MIDAS MK3 · 2025</span>
                <div>
                  <h3>Detectar riscos ambientals des de l’aire</h3>
                  <p>
                    Quan el foc corre, cada hectàrea compta: amb MIDAS MK3 vam
                    explorar com detectar senyals d’incendi i aridesa des de
                    l’aire.
                  </p>
                </div>
                <ArrowUpRight size={20} />
              </a>
              <a href="/projectes/midas2024">
                <span className="row-category">MIDAS MKII · 2024</span>
                <div>
                  <h3>Recollir bioaerosols en vol</h3>
                  <p>
                    L’aire també pot ser una alerta: amb MIDAS MKII vam capturar
                    bioaerosols en vol per estudiar quan poden afectar la salut
                    i anticipar riscos respiratoris.
                  </p>
                </div>
                <ArrowUpRight size={20} />
              </a>
              <a href="/projectes/midas2023">
                <span className="row-category">MIDAS MKI · 2023</span>
                <div>
                  <h3>Mesurar l’atmosfera i estudiar gasos</h3>
                  <p>
                    Els purins no només contaminen el sòl: el nitrogen pot
                    acabar a l’aigua i a l’aire. Amb MIDAS MKI volíem mesurar
                    els gasos i cartografiar-ne la dispersió.
                  </p>
                </div>
                <ArrowUpRight size={20} />
              </a>
              <a href="/projectes/cubesat">
                <span className="row-category">CubeSat · 2024</span>
                <div>
                  <h3>Una càrrega útil per al coet LUCID</h3>
                  <p>
                    El CubeSat de 3U de Forat va arribar a uns 9 km amb Cosmic
                    Research.
                  </p>
                </div>
                <ArrowUpRight size={20} />
              </a>
            </div>
          </div>
        </section>
        <section id="collabora" className="container section">
          <div className="section-label">
            <span>03</span> Col·labora
          </div>
          <div className="section-top">
            <h2>Ajudeu-nos a desenvolupar la placa</h2>
            <p>
              Busquem suport per dissenyar-la, fabricar els prototips i
              posar-los a prova.
            </p>
          </div>
          <div className="collab-layout">
            <div
              className="mode-list"
              role="group"
              aria-label="Maneres de col·laborar"
            >
              {modes.map((item, i) => (
                <button
                  key={item.title}
                  aria-pressed={mode === i}
                  onClick={() => setMode(i)}
                  className={mode === i ? 'selected' : ''}
                >
                  <span className="mode-number">0{i + 1}</span>
                  {item.title}
                  <ArrowRight size={18} />
                </button>
              ))}
            </div>
            <div className="mode-panel" aria-live="polite">
              <h3>{modes[mode].text}</h3>
              <ul>
                {modes[mode].details.map((detail) => (
                  <li key={detail}>
                    <Check size={16} />
                    {detail}
                  </li>
                ))}
              </ul>
              <a
                className="button"
                href={`mailto:${email}?subject=${encodeURIComponent(`Col·laboració amb Forat Engineering · ${modes[mode].title}`)}`}
              >
                Parlem de{' '}
                {mode === 0
                  ? 'suport econòmic'
                  : mode === 1
                    ? 'material'
                    : 'coneixement'}{' '}
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>
        <section className="container home-more">
          <div>
            <h3>Per a empreses i entitats</h3>
            <p>
              L’experiència en disseny electrònic, la fabricació i les proves
              ens poden ajudar a fer realitat aquesta placa. Parlem de com hi
              podeu participar.
            </p>
          </div>
          <a className="text-link" href="/collabora">
            Veure les formes de col·laborar →
          </a>
        </section>
        <section id="contacte" className="contact-section">
          <div className="container contact-inner">
            <div>
              <span className="eyebrow">CONTACTE</span>
              <h2>Escriu-nos</h2>
              <p>Martí Carrasco · Contacte i acompanyament de l’equip</p>
            </div>
            <div>
              <div className="email-line">
                <a href={`mailto:${email}`}>{email}</a>
                <button
                  onClick={copyEmail}
                  aria-label="Copia el correu"
                  title="Copia el correu"
                >
                  {copyStatus === 'Correu copiat' ? (
                    <Check size={18} />
                  ) : (
                    <Copy size={18} />
                  )}
                </button>
              </div>
              <span className="copy-status" role="status">
                {copyStatus}
              </span>
              <div className="social-links">
                <a href="tel:+34621216908">+34 621 21 69 08</a>
                <a
                  href="https://www.instagram.com/foratengineering/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="container footer">
        <span>© {new Date().getFullYear()} Forat Engineering</span>
        <span>Institut Forat del Vent · Cerdanyola del Vallès</span>
        <a href="#inici">Torna a dalt ↑</a>
      </footer>
    </>
  );
}
