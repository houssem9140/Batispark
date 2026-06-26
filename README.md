# Groupe SAC Bât'icore

Site web professionnel MERN stack (MongoDB, Express, React, Node.js) pour une entreprise de construction, rénovation et entretien général en Tunisie.

## Stack technique

- **Frontend** : React 19 + Vite 7 (JSX, CSS natif, `lucide-react` icons)
- **Backend** : Express 5 + Node.js 22
- **Base de données** : MongoDB (Mongoose 9) avec fallback JSON local
- **Email** : Nodemailer (SMTP)
- **Upload** : Multer (photos de devis)

## Lancer en développement

```bash
npm install
npm run dev
```

- Frontend : `http://localhost:5173`
- API : `http://localhost:5002`
- Back-office (admin) : `http://localhost:5173/admin`

## Scripts disponibles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Démarre client + serveur en parallèle |
| `npm run build` | Build le frontend (Vite) |
| `npm run start` | Lance le serveur seul (production) |
| `npm run lint` | ESLint sur le client |

## Configuration

### Variables d'environnement

**`server/.env`** :
```env
PORT=5002
MONGO_URI=mongodb://127.0.0.1:27017/sac-baticore
CONTACT_EMAIL=contact@example.com
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=user
SMTP_PASS=password
```

**`client/.env`** :
```env
VITE_API_URL=http://localhost:5002
```

Avec `MONGO_URI`, le projet fonctionne en MERN complet. Sans MongoDB, l'API utilise un fallback JSON local.

## Fonctionnalités

- 📱 Site responsive (mobile-first)
- 🏠 Pages : Accueil, Services, Produits, Réalisations, À propos, Contact
- 📋 Formulaire de devis avec upload de photos (max 6)
- 🔧 Back-office administrable (`/admin`) pour modifier le contenu
- 📧 Envoi d'emails de notification pour les demandes de devis
- 🔍 SEO : balises meta, JSON-LD, sitemap, robots.txt

## Structure du projet

```
├── client/              # Frontend React + Vite
│   ├── src/
│   │   ├── layout/      # Header, Footer, MobileActions
│   │   ├── pages/       # Pages de l'application
│   │   ├── data/        # Données statiques et fallback
│   │   ├── main.jsx     # Point d'entrée + routage
│   │   └── styles.css   # Styles globaux
│   └── dist/            # Build de production
├── server/              # Backend Express
│   ├── src/index.js     # Serveur API
│   ├── data/            # JSON de fallback
│   ├── uploads/         # Fichiers uploadés
│   └── .env.example     # Exemple de configuration
└── package.json         # Workspace racine
```
