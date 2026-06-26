import { MessageCircle, Phone } from 'lucide-react';

export function MobileActions({ content }) {
  return (
    <div className="mobile-actions">
      <a href={`tel:${content.brand.phone}`}>
        <Phone size={18} /> Appeler
      </a>
      <a href={`https://wa.me/${content.brand.whatsapp}`} target="_blank" rel="noreferrer">
        <MessageCircle size={18} /> WhatsApp
      </a>
    </div>
  );
}
