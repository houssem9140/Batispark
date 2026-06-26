import { Facebook, Mail, MapPin, MessageCircle } from 'lucide-react';
import { Link } from '../components/Link.jsx';

export function Footer({ content, navigate }) {
  const footerLinks = [
    { label: 'Gros Oeuvre', href: '/services' },
    { label: 'Second Oeuvre', href: '/services' },
    { label: 'Finitions', href: '/services' },
    { label: 'Facades', href: '/realisations' },
    { label: 'Contact', href: '/contact' }
  ];
  const zones = (content.brand.zones || 'Sousse, Mahdia, Kasserine, Monastir').split(',').map((zone) => zone.trim());
  const legalLinks = ['Politique de Confidentialite', 'Mentions Legales', 'Accessibilite', 'Plan du Site'];

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <img src="/batispark-logo.svg" alt="Logo Groupe BatiSpark" />
          <strong>{content.brand.name}</strong>
          <p>{content.brand.tagline}</p>
          <a className="footer-whatsapp" href={`https://wa.me/${content.brand.whatsapp}`} target="_blank" rel="noreferrer">
            <MessageCircle size={16} /> {content.brand.phone}
          </a>
        </div>

        <div className="footer-column">
          <h3>Navigation</h3>
          {footerLinks.map((item) => (
            <Link href={item.href} navigate={navigate} key={item.label}>
              {item.label}
            </Link>
          ))}
        </div>

        <div className="footer-column">
          <h3>Zones</h3>
          {zones.map((zone) => (
            <span key={zone}>
              <MapPin size={15} /> {zone}
            </span>
          ))}
        </div>

        <div className="footer-column">
          <h3>Legal</h3>
          {legalLinks.map((item) => (
            <a href="/#" key={item}>
              {item}
            </a>
          ))}
        </div>

        <div className="footer-column footer-contact">
          <h3>Contact Direct</h3>
          <a href={`https://wa.me/${content.brand.whatsapp}`} target="_blank" rel="noreferrer">
            <MessageCircle size={16} /> {content.brand.phone}
          </a>
          <a href={content.brand.facebook} target="_blank" rel="noreferrer">
            <Facebook size={16} /> Page Facebook
          </a>
          <a href={`mailto:${content.brand.email}`}>
            <Mail size={16} /> Email
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>(c) 2026 Kweektech. Tous droits reserves.</span>
        <a href="https://www.kweektech.com/" target="_blank" rel="noreferrer">
          Made by Kweekytech
        </a>
        <span>Excellence - Precision - Durabilite</span>
      </div>
    </footer>
  );
}
