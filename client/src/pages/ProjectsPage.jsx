import { useState } from 'react';
import { X } from 'lucide-react';
import { PageCta } from '../components/PageCta.jsx';
import { PageHero } from '../components/PageHero.jsx';
import { SectionIntro } from '../components/SectionIntro.jsx';

const FALLBACK_GALLERIES = [
  {
    id: 'gros-oeuvre',
    label: 'Gros Œuvre',
    title: 'Structure & Fondations',
    subtitle: 'La solidité avant tout : fondations en béton armé, élévation structurelle et maçonnerie lourde de précision.',
    images: [
      {
        src: 'https://images.pexels.com/photos/14546924/pexels-photo-14546924.jpeg?auto=compress&cs=tinysrgb&w=1200',
        label: 'Coulage de dalle béton armé',
        desc: 'Moulage haute résistance pour une base structurelle inaltérable.',
        tag: 'Fondations'
      },
      {
        src: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=1200',
        label: 'Ferraillage de poutre',
        tag: 'Structure'
      },
      {
        src: 'https://images.pexels.com/photos/159306/construction-site-build-construction-work-159306.jpeg?auto=compress&cs=tinysrgb&w=1200',
        label: 'Nivellement laser',
        tag: 'Précision'
      },
      {
        src: 'https://images.pexels.com/photos/29181494/pexels-photo-29181494.jpeg?auto=compress&cs=tinysrgb&w=1200',
        label: 'Villa en cours d\'élévation structurelle',
        desc: 'Étape cruciale d\'élévation pour une résidence individuelle de standing.',
        tag: 'Villa'
      }
    ]
  },
  {
    id: 'second-oeuvre',
    label: 'Second Œuvre',
    title: 'Technique & Équipements',
    subtitle: 'Maîtrise des flux invisibles : plomberie, électricité et installations sanitaires intégrées avec précision.',
    images: [
      {
        src: 'https://images.pexels.com/photos/6585758/pexels-photo-6585758.jpeg?auto=compress&cs=tinysrgb&w=1200',
        label: 'Distribution des réseaux',
        desc: 'Mise en œuvre rigoureuse des réseaux d\'eau chaude, froide et évacuation avant coulage de chape.',
        tag: 'Plomberie'
      },
      {
        src: 'https://images.pexels.com/photos/34277650/pexels-photo-34277650.jpeg?auto=compress&cs=tinysrgb&w=1200',
        label: 'Intégration électrique & LED',
        desc: 'Câblage complet et intégration d\'éclairage LED encastré pour une ambiance technique maîtrisée.',
        tag: 'Électricité'
      },
      {
        src: 'https://images.pexels.com/photos/33685863/pexels-photo-33685863.jpeg?auto=compress&cs=tinysrgb&w=1200',
        label: 'Installation sanitaire',
        desc: 'Pose et raccordement de l\'ensemble des équipements sanitaires avec bâti-supports encastrés.',
        tag: 'Sanitaire'
      }
    ]
  },
  {
    id: 'finitions',
    label: 'Finitions',
    title: 'Aménagements & Finitions',
    subtitle: 'L\'esthétique haut de gamme : marbre, bois, jeux de lumières et carrelages de prestige posés à la perfection.',
    images: [
      {
        src: 'https://images.pexels.com/photos/7937304/pexels-photo-7937304.jpeg?auto=compress&cs=tinysrgb&w=1200',
        label: 'Salle de bain en marbre',
        desc: 'Revêtement marbré intégral avec joints fins pour une atmosphère minérale et luxueuse.',
        tag: 'Luxe'
      },
      {
        src: 'https://images.pexels.com/photos/6585760/pexels-photo-6585760.jpeg?auto=compress&cs=tinysrgb&w=1200',
        label: 'Cuisine bois & marbre',
        desc: 'Cuisine contemporaine alliant la chaleur du bois et l\'élégance froide du marbre.',
        tag: 'Artisanat'
      },
      {
        src: 'https://images.pexels.com/photos/8961251/pexels-photo-8961251.jpeg?auto=compress&cs=tinysrgb&w=1200',
        label: 'Douche italienne en marbre',
        desc: 'Douche à l\'italienne avec robinetterie noire mate et revêtement marbré à grands formats.',
        tag: 'Prestige'
      },
      {
        src: 'https://images.pexels.com/photos/5691622/pexels-photo-5691622.jpeg?auto=compress&cs=tinysrgb&w=1200',
        label: 'Pose en chevron',
        desc: 'Précision de pose en motif chevron pour un rendu visuel unique et très texturé.',
        tag: 'Précision'
      }
    ]
  },
  {
    id: 'facades',
    label: 'Façades',
    title: 'Façades & Architectures',
    subtitle: 'Sublimer l\'enveloppe du bâtiment pour une identité visuelle forte, durable et techniquement irréprochable.',
    images: [
      {
        src: 'https://images.pexels.com/photos/159306/construction-site-build-construction-work-159306.jpeg?auto=compress&cs=tinysrgb&w=1200',
        label: 'Conception 3D',
        desc: 'Modélisation architecturale précise pour une visualisation parfaite avant exécution.',
        tag: 'Modélisation'
      },
      {
        src: 'https://images.pexels.com/photos/14546924/pexels-photo-14546924.jpeg?auto=compress&cs=tinysrgb&w=1200',
        label: 'Parements Artisanaux',
        desc: 'Pose de pierre naturelle de caractère pour des façades aux textures authentiques et durables.',
        tag: 'Pierre naturelle'
      },
      {
        src: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=1200',
        label: 'Isolation & Ravalement',
        tag: 'ITE'
      },
      {
        src: 'https://images.pexels.com/photos/5691622/pexels-photo-5691622.jpeg?auto=compress&cs=tinysrgb&w=1200',
        label: 'Parements & Bardage',
        tag: 'Bardage'
      }
    ]
  }
];

export function ProjectsPage({ content, navigate }) {
  return (
    <>
      <PageHero
        eyebrow="Réalisations"
        title="Un portfolio clair pour montrer la qualité du travail."
        text="Gros œuvre, second œuvre, finitions et façades : chaque chantier est documenté pour illustrer le savoir-faire."
        image={content.hero.image}
      />
      <ProjectsGallery galleries={content.projects?.length ? buildGalleries(content.projects) : FALLBACK_GALLERIES} />
      <PageCta navigate={navigate} />
    </>
  );
}

function buildGalleries(projects) {
  const map = {};
  for (const p of projects) {
    const key = p.type || 'other';
    if (!map[key]) map[key] = { id: key, label: key, title: key, subtitle: '', images: [] };
    map[key].images.push({ src: p.image, label: p.title, desc: p.description, tag: p.stage });
  }
  return Object.values(map);
}

function ProjectsGallery({ galleries }) {
  const [active, setActive] = useState(null);

  return (
    <section className="section gallery-page-section">
      <SectionIntro
        eyebrow="Portfolio"
        title="Des réalisations présentées pour inspirer confiance."
        text="Galerie classée par prestation avec photos avant, pendant et après chantier."
      />
      <div className="gallery-page-stack">
        {galleries.map((gallery, gi) => (
          <GalleryBlock key={gallery.id} gallery={gallery} index={gi} total={galleries.length} onImageClick={setActive} />
        ))}
      </div>
      {active && (
        <Lightbox image={active} onClose={() => setActive(null)} />
      )}
    </section>
  );
}

function GalleryBlock({ gallery, index, total, onImageClick }) {
  return (
    <article className="gallery-block">
      <header className="gallery-block-header">
        <span className="gallery-counter">{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} — {gallery.label}</span>
        <h2>{gallery.title}</h2>
        {gallery.subtitle && <p>{gallery.subtitle}</p>}
      </header>
      <div className="gallery-block-grid">
        {gallery.images.map((img, ii) => (
          <button key={ii} className="gallery-block-card" type="button" onClick={() => onImageClick(img)}>
            <div className="gallery-block-media">
              <img src={img.src} alt={img.label} loading="lazy" />
            </div>
            <div className="gallery-block-info">
              <h3>{img.label}</h3>
              {img.desc && <p>{img.desc}</p>}
              {img.tag && <span className="gallery-block-tag">{img.tag}</span>}
            </div>
          </button>
        ))}
      </div>
    </article>
  );
}

function Lightbox({ image, onClose }) {
  return (
    <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label={image.label} onClick={onClose}>
      <button className="gallery-lightbox-close" type="button" onClick={onClose} aria-label="Fermer">
        <X size={28} />
      </button>
      <div className="gallery-lightbox-content" onClick={(e) => e.stopPropagation()}>
        <img src={image.src} alt={image.label} />
        <div className="gallery-lightbox-caption">
          <h3>{image.label}</h3>
          {image.desc && <p>{image.desc}</p>}
        </div>
      </div>
    </div>
  );
}
