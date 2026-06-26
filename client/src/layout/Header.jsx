import { Menu, Phone, X } from 'lucide-react';
import { ContactButton } from '../components/ContactButton.jsx';
import { Link } from '../components/Link.jsx';
import { navItems } from '../data/siteData.js';

export function Header({ content, activePath, menuOpen, setMenuOpen, navigate }) {
  return (
    <header className="site-header">
      <Link className="brand-lockup" href="/" navigate={navigate} aria-label="Accueil" onClick={() => setMenuOpen(false)}>
        <img className="brand-logo" src="/batispark-logo.svg" alt="" aria-hidden="true" />
        <span className="brand-text">
          <strong>{content.brand.name}</strong>
          <small>{content.brand.tagline}</small>
        </span>
      </Link>

      <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'} aria-label="Navigation principale">
        {navItems.map((item) => (
          <Link
            key={item.path}
            className={activePath === item.path ? 'active' : ''}
            href={item.path}
            navigate={navigate}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="header-actions">
        <ContactButton icon={<Phone size={18} />} href={`tel:${content.brand.phone}`} label="Appeler" />
        <button className="icon-button menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
