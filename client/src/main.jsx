import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { API_URL } from './config.js';
import { fallbackContent, navItems, pageMeta } from './data/siteData.js';
import { organizationSchema } from './seo.js';
import { Header } from './layout/Header.jsx';
import { Footer } from './layout/Footer.jsx';
import { MobileActions } from './layout/MobileActions.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { ServicesPage } from './pages/ServicesPage.jsx';
import { ProductsPage } from './pages/ProductsPage.jsx';
import { ProjectsPage } from './pages/ProjectsPage.jsx';
import { AboutPage } from './pages/AboutPage.jsx';
import { ContactPage } from './pages/ContactPage.jsx';
import { AdminPage } from './pages/AdminPage.jsx';
import './styles.css';

function normalizePath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return clean === '/admin' ? '/admin' : navItems.some((item) => item.path === clean) ? clean : '/';
}

function useRoute() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const onPopState = () => setPath(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (nextPath) => {
    const normalized = normalizePath(nextPath);
    if (normalized !== path) {
      window.history.pushState({}, '', normalized);
      setPath(normalized);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return [path, navigate];
}

function App() {
  const [content, setContent] = useState(fallbackContent);
  const [menuOpen, setMenuOpen] = useState(false);
  const [path, navigate] = useRoute();

  useEffect(() => {
    fetch(API_URL + '/api/content')
      .then((response) => response.json())
      .then((data) => setContent({ ...fallbackContent, ...data }))
      .catch(() => setContent(fallbackContent));
  }, []);

  useEffect(() => {
    const meta = pageMeta[path] || pageMeta['/'];
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);

    let schemaTag = document.getElementById('organization-schema');
    if (!schemaTag) {
      schemaTag = document.createElement('script');
      schemaTag.type = 'application/ld+json';
      schemaTag.id = 'organization-schema';
      document.head.appendChild(schemaTag);
    }
    schemaTag.textContent = JSON.stringify(organizationSchema(content.brand));
  }, [content.brand, path]);

  if (path === '/admin') {
    return <AdminPage content={content} onUpdate={setContent} navigate={navigate} />;
  }

  return (
    <>
      <Header content={content} activePath={path} menuOpen={menuOpen} setMenuOpen={setMenuOpen} navigate={navigate} />
      <main>
        <PublicPage path={path} content={content} navigate={navigate} />
      </main>
      <Footer content={content} navigate={navigate} />
      <MobileActions content={content} />
    </>
  );
}

function PublicPage({ path, content, navigate }) {
  if (path === '/services') return <ServicesPage content={content} navigate={navigate} />;
  if (path === '/produits') return <ProductsPage content={content} navigate={navigate} />;
  if (path === '/realisations') return <ProjectsPage content={content} navigate={navigate} />;
  if (path === '/a-propos') return <AboutPage content={content} navigate={navigate} />;
  if (path === '/contact') return <ContactPage content={content} />;
  return <HomePage content={content} navigate={navigate} />;
}

createRoot(document.getElementById('root')).render(<App />);
