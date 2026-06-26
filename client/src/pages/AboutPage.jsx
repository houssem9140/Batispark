import { MapPin } from 'lucide-react';
import { PageCta } from '../components/PageCta.jsx';
import { PageHero } from '../components/PageHero.jsx';

export function AboutPage({ content, navigate }) {
  return (
    <>
      <PageHero
        eyebrow="A propos"
        title="Une equipe pensee pour rassurer avant, pendant et apres le chantier."
        text="Suivi, organisation, qualite d'execution et respect des delais sont au centre de la methode de travail."
        image={content.projects[2]?.image || content.hero.image}
      />
      <About content={content} />
      <PageCta navigate={navigate} />
    </>
  );
}

function About({ content }) {
  return (
    <section className="section about-section">
      <div className="about-copy">
        <p className="eyebrow">A propos</p>
        <h2>Une organisation serieuse pour des clients qui veulent de la clarte.</h2>
        <p>
          {content.brand.name} intervient sur des projets residentiels et professionnels avec une attention forte portee au suivi, a la qualite
          d'execution et au respect des engagements. L'objectif est simple : reduire l'incertitude du chantier et livrer un resultat propre.
        </p>
        <div className="zone-pill">
          <MapPin size={18} /> Zones : {content.brand.zones}
        </div>
      </div>
      <div className="method-list">
        {content.method.map((step, index) => (
          <article key={step.title}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
