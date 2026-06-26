import { useState } from 'react';
import { ChevronRight, Facebook, MessageCircle, Phone, Upload } from 'lucide-react';
import { API_URL } from '../config.js';
import { ContactButton } from '../components/ContactButton.jsx';
import { PageHero } from '../components/PageHero.jsx';
import { SectionIntro } from '../components/SectionIntro.jsx';

export function ContactPage({ content }) {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Demandez un devis clair pour votre projet."
        text="Envoyez les informations principales, ajoutez des photos si possible, et l'equipe revient vers vous rapidement."
        image={content.hero.image}
      />
      <Contact content={content} />
    </>
  );
}

function Contact({ content }) {
  const [status, setStatus] = useState('');

  const submitInquiry = async (event) => {
    event.preventDefault();
    setStatus('Envoi en cours...');
    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch(`${API_URL}/api/inquiries`, {
        method: 'POST',
        body: formData
      });

      if (!response.ok) throw new Error('Erreur formulaire');
      event.currentTarget.reset();
      setStatus('Demande envoyee. Nous vous recontactons rapidement.');
    } catch {
      setStatus("Impossible d'envoyer maintenant. Appelez ou utilisez WhatsApp.");
    }
  };

  return (
    <section className="section contact-section">
      <div className="contact-panel">
        <SectionIntro
          eyebrow="Demande de devis"
          title="Expliquez votre projet, nous preparons la suite."
          text="Ajoutez les informations utiles et, si possible, des photos du chantier ou de l'espace a renover."
        />
        <div className="contact-shortcuts">
          <ContactButton icon={<Phone size={18} />} href={`tel:${content.brand.phone}`} label={content.brand.phone} />
          <ContactButton icon={<MessageCircle size={18} />} href={`https://wa.me/${content.brand.whatsapp}`} label="WhatsApp direct" />
          <ContactButton icon={<Facebook size={18} />} href={content.brand.facebook} label="Facebook" />
        </div>
      </div>

      <form className="quote-form" onSubmit={submitInquiry}>
        <label>
          Nom complet *
          <input name="name" required placeholder="Votre nom" />
        </label>
        <label>
          Telephone *
          <input name="phone" required placeholder="+216 ..." />
        </label>
        <label>
          Gouvernorat
          <input name="region" placeholder="Ex. Sousse, Monastir, Sfax" />
        </label>
        <label>
          Type de projet *
          <select name="projectType" required defaultValue="">
            <option value="" disabled>
              Selectionner
            </option>
            <option>Construction</option>
            <option>Renovation</option>
            <option>Entretien general</option>
            <option>Securite</option>
          </select>
        </label>
        <label className="full-field">
          Description *
          <textarea name="description" required rows="5" placeholder="Surface, etat actuel, travaux souhaites, delais..." />
        </label>
        <label className="file-field full-field">
          <Upload size={18} /> Ajouter des photos
          <input name="photos" type="file" multiple accept="image/*" />
        </label>
        <button className="primary-button full-field" type="submit">
          Envoyer la demande <ChevronRight size={18} />
        </button>
        {status && <p className="form-status full-field">{status}</p>}
      </form>
    </section>
  );
}
