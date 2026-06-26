import { useState } from 'react';
import { ClipboardList, Save } from 'lucide-react';
import { API_URL } from '../config.js';
import { Link } from '../components/Link.jsx';

export function AdminPage({ content, onUpdate, navigate }) {
  const [draftOverride, setDraftOverride] = useState(null);
  const [status, setStatus] = useState('');
  const draft = draftOverride ?? JSON.stringify(content, null, 2);

  const save = async () => {
    setStatus('Sauvegarde...');
    try {
      const parsed = JSON.parse(draft);
      const response = await fetch(`${API_URL}/api/content`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed)
      });
      if (!response.ok) throw new Error('Save failed');
      onUpdate(parsed);
      setDraftOverride(null);
      setStatus('Contenu sauvegarde.');
    } catch {
      setStatus('JSON invalide ou API indisponible.');
    }
  };

  return (
    <main className="admin-shell">
      <section className="admin-heading">
        <div>
          <p className="eyebrow">Back-office</p>
          <h1>Gestion du contenu</h1>
          <p>Modifiez les textes, services, coordonnees et realisations. Les changements alimentent directement le site.</p>
        </div>
        <Link className="secondary-button" href="/" navigate={navigate}>
          Voir le site
        </Link>
      </section>
      <section className="admin-editor">
        <div className="admin-toolbar">
          <span>
            <ClipboardList size={18} /> siteContent.json
          </span>
          <button className="primary-button" onClick={save}>
            <Save size={18} /> Sauvegarder
          </button>
        </div>
        <textarea value={draft} onChange={(event) => setDraftOverride(event.target.value)} spellCheck="false" />
        {status && <p className="form-status">{status}</p>}
      </section>
    </main>
  );
}
