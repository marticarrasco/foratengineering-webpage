import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ContentPage from '../../components/content-page';

export const metadata: Metadata = {
  title: 'Projectes · Forat Engineering',
  description:
    'La placa reutilitzable que volem desenvolupar i les pàgines de cada missió de Forat Engineering: SPIRA. 2026, MIDAS 2023, 2024 i 2025, i el CubeSat LUCID.',
};

export default function Projects() {
  return (
    <ContentPage
      active="/projectes"
      label="Projectes"
      title="Cada missió, una pregunta i una pàgina pròpia"
      intro="Cada projecte ens ha obligat a resoldre un repte diferent. Aquí pots entrar a cada missió per conèixer-ne l’objectiu, el disseny, les proves, els resultats i allò que vam aprendre."
      contents={[
        ['cansat', 'El projecte actual'],
        ['spira2026', 'SPIRA. · 2026'],
        ['midas2025', 'MIDAS MK3 · 2025'],
        ['midas2024', 'MIDAS MKII · 2024'],
        ['midas2023', 'MIDAS MKI · 2023'],
        ['cubesat', 'CubeSat LUCID · 2024'],
        ['debat', 'Saber explicar-nos'],
      ]}
    >
      <section id="cansat">
        <p className="eyebrow">
          EL REPTE D’AQUEST ANY · PROJECTE PER DESENVOLUPAR
        </p>
        <h2>Una placa per a moltes missions</h2>
        <p>
          En cada CanSat hi ha una part de la feina que es repeteix: alimentar
          el dispositiu, controlar-lo, guardar les dades i comunicar-lo amb
          terra. Volem integrar aquests sistemes en una sola placa, pensada des
          del principi per tornar-la a utilitzar.
        </p>
        <p>
          La idea és poder canviar l’experiment i conservar aquesta base. Això
          hauria de reduir la despesa en components i el temps que dediquem a
          refer i connectar sistemes que ja hem utilitzat en altres missions.
        </p>
        <p>
          Volem que aquesta tecnologia també pugui servir a altres estudiants i
          equips. Si preparar la part comuna d’un CanSat és més assequible, més
          persones podran dedicar els seus recursos a allò que volen investigar.
        </p>
        <figure className="editorial-photo board-photo">
          <Image
            src="/photos/engineering/base-modular-perspectiva.jpg"
            alt="Vistes en perspectiva de la placa base modular i del mòdul de connexions"
            width="1200"
            height="900"
            loading="lazy"
          />
        </figure>
        <div id="arquitectura" className="compact-grid">
          <div>
            <h3>Una base que es pugui conservar</h3>
            <p>
              Volem reunir-hi els sistemes comuns de funcionament, comunicació i
              registre de dades del CanSat.
            </p>
          </div>
          <div>
            <h3>Un experiment que es pugui canviar</h3>
            <p>
              Cada equip hi podria adaptar la seva missió sense haver de
              reconstruir tota l’electrònica.
            </p>
          </div>
        </div>
        <h3>De la proposta a una placa provada</h3>
        <p>
          La placa encara s’ha de desenvolupar. El repte és fer el disseny,
          fabricar els prototips i comprovar-ne el funcionament. Busquem
          col·laboradors que ens ajudin a recórrer aquest camí amb experiència,
          materials i suport per a les proves.
        </p>
        <Link className="text-link" href="/collabora">
          Ajuda’ns a fer-la realitat →
        </Link>
      </section>

      <section id="spira2026">
        <p className="eyebrow">SPIRA. · CANSAT 2026</p>
        <h2>Investigar la resistència als antibiòtics</h2>
        <p>
          Amb SPIRA. vam recollir bioaerosols a diferents altures per estudiar
          els microorganismes i investigar la possible presència de bacteris i
          fongs resistents als antibiòtics.
        </p>
        <p>
          La missió uneix la feina d’enginyeria amb la recerca al laboratori.
          Ens ha portat a guanyar CanSat Catalunya i el premi al millor projecte
          científic a la final estatal de 2026.
        </p>
        <Link className="text-link" href="/projectes/spira2026">
          Entra al projecte SPIRA. 2026 →
        </Link>
      </section>

      <section id="midas2025">
        <p className="eyebrow">MIDAS MK3 · 2025</p>
        <h2>Analitzar riscos ambientals del terreny</h2>
        <p>
          Vam preparar una missió per fotografiar el terreny i detectar indicis
          de riscos com ara incendis forestals i aridesa. Quan el llançament no
          va permetre obtenir les imatges, vam adaptar el projecte per demostrar
          l’anàlisi amb material de referència.
        </p>
        <Link className="text-link" href="/projectes/midas2025">
          Entra al projecte MIDAS MK3 · 2025 →
        </Link>
      </section>

      <section id="midas2024">
        <p className="eyebrow">MIDAS MKII · 2024</p>
        <h2>Recollir bioaerosols durant el descens</h2>
        <p>
          Una placa de Petri recollia una mostra de l’aire durant el vol. En vam
          observar 97 colònies després d’incubar-la: un primer resultat que ens
          va ajudar a millorar el mostreig i el registre de dades.
        </p>
        <Link className="text-link" href="/projectes/midas2024">
          Entra al projecte MIDAS MKII · 2024 →
        </Link>
      </section>

      <section id="midas2023">
        <p className="eyebrow">MIDAS MKI · 2023</p>
        <h2>Mesurar l’atmosfera i explorar la detecció de gasos</h2>
        <p>
          El primer CanSat mesurava temperatura, pressió i humitat. El seu
          disseny també explorava com detectar gasos relacionats amb la
          contaminació ambiental i estudiar-ne la dispersió.
        </p>
        <Link className="text-link" href="/projectes/midas2023">
          Entra al projecte MIDAS MKI · 2023 →
        </Link>
      </section>

      <section id="cubesat">
        <p className="eyebrow">
          CUBESAT · COSMIC RESEARCH · SPACEPORT AMERICA CUP 2024
        </p>
        <h2>Una càrrega útil de 3U dins del coet LUCID</h2>
        <p>
          Amb Cosmic Research vam preparar un CubeSat de 30 × 10 × 10 cm per
          integrar-lo a la càrrega útil de LUCID. El projecte va portar el
          nostre experiment de lectura de gasos fins a uns 9 km d’altura.
        </p>
        <Link className="text-link" href="/projectes/cubesat">
          Entra al projecte CubeSat LUCID →
        </Link>
      </section>

      <section id="debat">
        <h2>També aprenem a explicar-nos</h2>
        <p>
          Compartir un projecte vol dir saber explicar què has fet, escoltar
          preguntes i defensar les decisions. Aquesta part també té un lloc en
          la nostra trajectòria: el nostre equip s’ha proclamat campió de la
          Lliga de Debat de Secundària de la Xarxa Vives.
        </p>
        <a
          className="text-link"
          href="https://www.youtube.com/live/8jainxOjVl0?si=CclSQpowBK-_3g8t&t=84"
          target="_blank"
          rel="noreferrer"
        >
          Veure la Lliga de Debat ↗
        </a>
      </section>
    </ContentPage>
  );
}
