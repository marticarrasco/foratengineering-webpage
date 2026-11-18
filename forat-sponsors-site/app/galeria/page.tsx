import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '../../components/site-header';
import ImageGallery, {
  type GalleryImage,
} from '../../components/image-gallery';

export const metadata: Metadata = {
  title: 'Galeria · Forat Engineering',
  description:
    'Imatges de l’equip de Forat Engineering al taller, durant les proves de camp i en el desenvolupament dels seus projectes.',
};

const images: GalleryImage[] = [
  {
    src: '/photos/team.webp',
    alt: 'L’equip de Forat Engineering reunit en una trobada del projecte',
    caption: 'Un projecte que construïm en equip',
    category: 'Equip',
    width: 1800,
    height: 1200,
    featured: true,
  },
  {
    src: '/photos/workshop.webp',
    alt: 'Un estudiant ajustant una peça del CanSat al taller',
    caption: 'Donant forma al prototip',
    category: 'Taller',
    width: 1800,
    height: 1199,
  },
  {
    src: '/photos/fieldwork.webp',
    alt: 'Quatre membres de l’equip treballant amb un ordinador al camp',
    caption: 'Preparant una prova a l’exterior',
    category: 'Proves de camp',
    width: 1800,
    height: 1199,
  },
  {
    src: '/photos/electronics.webp',
    alt: 'Placa electrònica de Forat Engineering amb sensors i mòduls',
    caption: 'L’electrònica d’una missió',
    category: 'Enginyeria',
    width: 1800,
    height: 1350,
  },
  {
    src: '/photos/team-at-event.jpeg',
    alt: 'Membres de Forat Engineering conversant durant una competició CanSat',
    caption: 'Compartint el projecte a la competició',
    category: 'CanSat',
    width: 1618,
    height: 1080,
    featured: true,
  },
  {
    src: '/photos/engineering/estructura-caja.jpg',
    alt: 'Disseny de l’estructura exterior d’un prototip de Forat Engineering',
    caption: 'Dissenyar abans de construir',
    category: 'Disseny',
    width: 1200,
    height: 900,
  },
  {
    src: '/photos/engineering/base-modular-perspectiva.jpg',
    alt: 'Vistes en perspectiva de la placa base modular i els seus mòduls',
    caption: 'Una base modular i reutilitzable',
    category: 'Projecte actual',
    width: 1200,
    height: 900,
  },
  {
    src: '/photos/engineering/interfaz-pantalla.jpg',
    alt: 'Interfície de control i lectura de dades del projecte',
    caption: 'Llegir i entendre les dades',
    category: 'Programari',
    width: 1200,
    height: 900,
  },
  {
    src: '/photos/engineering/base-modular-frontal.jpg',
    alt: 'Vista frontal del disseny de la placa base modular',
    caption: 'Del concepte al detall tècnic',
    category: 'Enginyeria',
    width: 1200,
    height: 900,
    featured: true,
  },
];

export default function GalleryPage() {
  return (
    <>
      <SiteHeader active="/galeria" />
      <main id="contingut" className="container gallery-page">
        <div className="breadcrumbs">
          <Link href="/">Inici</Link>
          <span>/</span>
          <span>Galeria</span>
        </div>
        <header className="gallery-intro">
          <div>
            <p className="eyebrow">FORAT ENGINEERING · GALERIA</p>
            <h1>El projecte, vist de prop</h1>
          </div>
          <p className="editorial-lede">
            Del primer esbós a les proves de camp. Una mirada al taller, a la
            tecnologia i a les persones que fan possible cada missió.
          </p>
        </header>
        <ImageGallery images={images} />
        <aside className="gallery-cta">
          <div>
            <p className="eyebrow">FES-NE PART</p>
            <h2>La pròxima imatge encara està per fer</h2>
            <p>
              Busquem persones, empreses i entitats que vulguin ajudar-nos a
              portar el projecte més lluny.
            </p>
          </div>
          <Link className="button" href="/collabora">
            Col·labora amb nosaltres →
          </Link>
        </aside>
      </main>
      <footer className="container footer">
        <Link href="/">© {new Date().getFullYear()} Forat Engineering</Link>
        <span>Institut Forat del Vent · Cerdanyola del Vallès</span>
        <a href="#contingut">Torna a dalt ↑</a>
      </footer>
    </>
  );
}
