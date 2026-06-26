import { useEffect, useState } from 'react';
import { Check, Hammer, HardHat, Images, Paintbrush, ShieldCheck, X } from 'lucide-react';
import { PageCta } from '../components/PageCta.jsx';
import { PageHero } from '../components/PageHero.jsx';
import { SectionIntro } from '../components/SectionIntro.jsx';

export function ServicesPage({ content, navigate }) {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Tous les lots essentiels, organises avec methode."
        text="Du gros oeuvre aux finitions, l'entreprise coordonne les travaux pour garder un chantier clair, propre et maitrise."
        image={content.services[0]?.image || content.hero.image}
      />
      <Services services={content.services} />
      <PageCta navigate={navigate} />
    </>
  );
}

function Services({ services }) {
  const [activeService, setActiveService] = useState(null);
  const icons = [HardHat, Hammer, Paintbrush, ShieldCheck];
  const serviceGalleries = [
    [
      'https://images.pexels.com/photos/14546924/pexels-photo-14546924.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/159306/construction-site-build-construction-work-159306.jpeg?auto=compress&cs=tinysrgb&w=1400'
    ],
    [
      'https://images.pexels.com/photos/7937304/pexels-photo-7937304.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/8961251/pexels-photo-8961251.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/5691622/pexels-photo-5691622.jpeg?auto=compress&cs=tinysrgb&w=1400'
    ],
    [
      'https://images.pexels.com/photos/33685863/pexels-photo-33685863.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/34277650/pexels-photo-34277650.jpeg?auto=compress&cs=tinysrgb&w=1400',
      'https://images.pexels.com/photos/6585758/pexels-photo-6585758.jpeg?auto=compress&cs=tinysrgb&w=1400'
    ]
  ];

  useEffect(() => {
    document.body.classList.toggle('modal-open', Boolean(activeService));
    return () => document.body.classList.remove('modal-open');
  }, [activeService]);

  const getGallery = (service, index) => {
    const gallery = service.gallery?.length ? service.gallery : serviceGalleries[index % serviceGalleries.length];
    return [...new Set([service.image, ...gallery].filter(Boolean))];
  };

  return (
    <section className="section services-section">
      <SectionIntro
        eyebrow="Prestations"
        title="Une equipe pour coordonner l'ensemble du chantier."
        text="Construction, renovation, entretien general : les lots essentiels sont pris en charge avec une lecture claire des priorites et du resultat attendu."
      />
      <div className="service-stack">
        {services.map((service, index) => {
          const Icon = icons[index % icons.length];
          const gallery = getGallery(service, index);
          return (
            <article className="service-feature" key={service.title}>
              <div className="service-body">
                <div className="service-topline">
                  <Icon size={22} />
                  <span>{service.category}</span>
                </div>
                <h3>{service.title}</h3>
                <p>Une prise en charge structuree pour cadrer les etapes, proteger la qualite d'execution et garder une lecture claire de l'avancement.</p>
                <ul>
                  {service.items.map((item) => (
                    <li key={item}>
                      <Check size={16} /> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <button className="service-media" type="button" onClick={() => setActiveService({ ...service, gallery })}>
                <img src={service.image} alt={service.title} />
                <span>
                  <Images size={18} /> Voir les images
                </span>
              </button>
            </article>
          );
        })}
      </div>
      {activeService && (
        <div className="service-gallery-backdrop" role="dialog" aria-modal="true" aria-label={activeService.title}>
          <button className="gallery-scrim" type="button" onClick={() => setActiveService(null)} aria-label="Fermer" />
          <div className="service-gallery-panel">
            <div className="gallery-heading">
              <div>
                <p className="eyebrow">{activeService.category}</p>
                <h3>{activeService.title}</h3>
              </div>
              <button className="icon-button" type="button" onClick={() => setActiveService(null)} aria-label="Fermer">
                <X size={22} />
              </button>
            </div>
            <div className="gallery-strip">
              {activeService.gallery.map((image, index) => (
                <figure key={image}>
                  <img src={image} alt={`${activeService.title} ${index + 1}`} />
                  <figcaption>
                    {String(index + 1).padStart(2, '0')} / {activeService.gallery.length}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
