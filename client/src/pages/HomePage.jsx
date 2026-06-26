import { ArrowRight, BadgeCheck, Hammer, HardHat, MessageCircle } from 'lucide-react';
import { Link } from '../components/Link.jsx';
import { SectionIntro } from '../components/SectionIntro.jsx';

export function HomePage({ content, navigate }) {
  return (
    <>
      <Hero content={content} navigate={navigate} />
      <HomeHighlights navigate={navigate} />
    </>
  );
}

function Hero({ content, navigate }) {
  return (
    <section className="hero-section">
      <div className="hero-media">
        <img src={content.hero.image} alt="Chantier realise par Groupe SAC Bat'icore" />
      </div>
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="eyebrow">{content.hero.eyebrow}</p>
        <h1>{content.hero.title}</h1>
        <p className="hero-copy">{content.hero.body}</p>
        <div className="hero-actions">
          <Link className="primary-button" href="/contact" navigate={navigate}>
            Demander un devis <ArrowRight size={18} />
          </Link>
          <a className="secondary-button" href={`https://wa.me/${content.brand.whatsapp}`} target="_blank" rel="noreferrer">
            <MessageCircle size={18} /> WhatsApp
          </a>
        </div>
      </div>
      <div className="trust-strip">
        {content.trust.map((item) => (
          <span key={item}>
            <BadgeCheck size={17} /> {item}
          </span>
        ))}
      </div>
    </section>
  );
}

function HomeHighlights({ navigate }) {
  return (
    <section className="section home-highlights">
      <SectionIntro
        eyebrow="Site officiel"
        title="Un interlocuteur pour construire, renover et entretenir."
        text="Le site presente les services cles, les realisations et un parcours de contact direct par telephone, WhatsApp ou formulaire."
      />
      <div className="home-card-grid">
        <article>
          <HardHat size={28} />
          <h3>Services complets</h3>
          <p>Gros oeuvre, second oeuvre, finitions et securite pour projets residentiels ou professionnels.</p>
          <Link href="/services" navigate={navigate}>
            Voir les services <ArrowRight size={16} />
          </Link>
        </article>
        <article>
          <Hammer size={28} />
          <h3>Portfolio organise</h3>
          <p>Galerie prete a evoluer avec les photos avant, pendant et apres des vrais chantiers.</p>
          <Link href="/realisations" navigate={navigate}>
            Voir les realisations <ArrowRight size={16} />
          </Link>
        </article>
        <article>
          <MessageCircle size={28} />
          <h3>Conversion rapide</h3>
          <p>Les appels a l'action restent visibles pour transformer les visiteurs en demandes de devis.</p>
          <Link href="/contact" navigate={navigate}>
            Demander un devis <ArrowRight size={16} />
          </Link>
        </article>
      </div>
    </section>
  );
}
