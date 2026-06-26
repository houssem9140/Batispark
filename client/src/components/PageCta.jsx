import { ArrowRight } from 'lucide-react';
import { Link } from './Link.jsx';

export function PageCta({ navigate }) {
  return (
    <section className="section page-cta">
      <div>
        <p className="eyebrow">Prochaine etape</p>
        <h2>Parlez-nous du chantier a realiser.</h2>
        <p>Un devis clair commence par quelques informations simples : type de projet, gouvernorat, delais et photos.</p>
      </div>
      <Link className="primary-button" href="/contact" navigate={navigate}>
        Demander un devis <ArrowRight size={18} />
      </Link>
    </section>
  );
}
