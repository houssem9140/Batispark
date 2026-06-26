import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, Package, RefreshCw, Search, Tag } from 'lucide-react';
import { DASHBOARD_API_URL, DASHBOARD_ASSET_URL, PRODUCT_PLACEHOLDER_IMAGE } from '../config.js';
import { Link } from '../components/Link.jsx';
import { PageHero } from '../components/PageHero.jsx';
import { SectionIntro } from '../components/SectionIntro.jsx';

export function ProductsPage({ content, navigate }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [offline, setOffline] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [categories, setCategories] = useState([]);

  const doFetch = useCallback(({ search, category }) => {
    return loadDashboardProducts({ search, category }).then((result) => {
      setProducts(result.products);
      setCategories(result.categories);
      setOffline(result.offline);
      return result;
    });
  }, []);

  useEffect(() => {
    let cancelled = false;
    doFetch({ search, category }).then(() => {
      if (cancelled) return;
      setLoading(false);
    });
    const interval = setInterval(() => { doFetch({ search, category }); }, 30000);
    return () => { cancelled = true; clearInterval(interval); };
  }, [search, category, doFetch]);

  return (
    <>
      <PageHero
        eyebrow="Catalogue"
        title="Produits et materiaux pour vos chantiers."
        text="Retrouvez les produits actifs ajoutes depuis le dashboard BatiSpark, tries par categorie."
        image={content.hero.image}
      />
      <section className="section products-section">
        <SectionIntro
          eyebrow="Produits"
          title="Catalogue chantier"
          text="Liste des produits disponibles commandes depuis le dashboard."
        />
        <div className="products-toolbar">
          <div className="toolbar-left">
            <button className="icon-button" type="button" onClick={() => { setRefreshing(true); doFetch({ search, category }).finally(() => setRefreshing(false)); }} aria-label="Rafraichir">
              <RefreshCw size={18} className={refreshing ? 'spin' : ''} />
            </button>
          </div>
          <div className="product-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Rechercher un produit..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button type="button" onClick={() => setSearch('')}>
                Effacer
              </button>
            )}
          </div>
        </div>
        <div className="filter-row">
          {categories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              className={cat.slug === category ? 'ghost-filter' : ''}
              style={cat.slug === category ? { background: 'var(--primary)', color: '#fff' } : {}}
              onClick={() => setCategory(cat.slug === category ? '' : cat.slug)}
            >
              <Tag size={14} />
              {cat.label}
            </button>
          ))}
        </div>
        {offline && (
          <div className="catalog-status offline">
            <Package size={20} />
            <span>Dashboard hors ligne — catalogue en mode dégradé</span>
          </div>
        )}
        {loading ? (
          <div className="catalog-status">
            <RefreshCw size={20} className="spin" />
            <span>Chargement des produits...</span>
          </div>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} navigate={navigate} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

function ProductCard({ product, navigate }) {
  return (
    <article className={product.isPlaceholder ? 'product-card is-placeholder' : 'product-card'}>
      <div className="product-media">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.isPromo && <span className="promo-badge">Promo</span>}
      </div>
      <div className="product-body">
        <div className="product-meta">
          <span>{product.brand}</span>
          <span>{formatProductCategory(product.category)}</span>
        </div>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-bottom">
          <strong>{formatProductPrice(product)}</strong>
          <Link href="/contact" navigate={navigate}>
            Devis <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}

async function loadDashboardProducts({ search = '', category = '' }) {
  try {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (category) params.set('category', category);
    const qs = params.toString();
    const url = `${DASHBOARD_API_URL}/products${qs ? '?' + qs : ''}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Dashboard unreachable');
    const data = await res.json();
    const list = data.products || data.data || data || [];
    const products = (Array.isArray(list) ? list : []).map(normalizeDashboardProduct);
    const seen = new Set();
    const cats = [{ slug: '', label: 'Tous' }];
    for (const p of products) {
      const slug = p.category;
      if (slug && !seen.has(slug)) {
        seen.add(slug);
        cats.push({ slug, label: formatProductCategory(slug) });
      }
    }
    return { products, categories: cats, offline: false };
  } catch {
    return {
      products: getProductPlaceholders(),
      categories: [{ slug: '', label: 'Tous' }, { slug: 'gros-oeuvre', label: 'Gros oeuvre' }, { slug: 'carrelage', label: 'Carrelage' }, { slug: 'outillage', label: 'Outillage' }],
      offline: true
    };
  }
}

function normalizeDashboardProduct(product) {
  const image = Array.isArray(product.images) && product.images.length ? resolveDashboardAsset(product.images[0]) : PRODUCT_PLACEHOLDER_IMAGE;

  return {
    id: product._id || product.id || product.sku || product.name,
    name: product.name || 'Produit BatiSpark',
    description: product.shortDescription || product.description || 'Produit disponible depuis le dashboard BatiSpark.',
    price: Number(product.price || 0),
    oldPrice: Number(product.oldPrice || 0),
    priceUnit: product.priceUnit || 'piece',
    category: product.category || 'other',
    brand: product.brand || '',
    image,
    isPromo: Boolean(product.isPromo)
  };
}

function resolveDashboardAsset(src) {
  if (!src) return PRODUCT_PLACEHOLDER_IMAGE;
  if (/^https?:\/\//i.test(src)) return src;
  return `${DASHBOARD_ASSET_URL}/${src.replace(/^\/+/, '')}`;
}

function formatProductCategory(category) {
  const labels = {
    'gros-oeuvre': 'Gros oeuvre',
    'second-oeuvre': 'Second oeuvre',
    electricite: 'Electricite',
    plomberie: 'Plomberie',
    peinture: 'Peinture',
    carrelage: 'Carrelage',
    menuiserie: 'Menuiserie',
    quincaillerie: 'Quincaillerie',
    outillage: 'Outillage',
    isolation: 'Isolation',
    toiture: 'Toiture',
    sanitaire: 'Sanitaire',
    chauffage: 'Chauffage',
    jardin: 'Jardin',
    other: 'Autre'
  };

  return labels[category] || category;
}

function formatProductPrice(product) {
  if (!product.price) return 'Prix sur demande';
  const units = { piece: 'piece', m2: 'm2', ml: 'ml', kg: 'kg', tonne: 'tonne', sac: 'sac', palette: 'palette', lot: 'lot' };
  return `${product.price.toLocaleString('fr-FR')} TND / ${units[product.priceUnit] || product.priceUnit}`;
}

function getProductPlaceholders() {
  return [
    {
      id: 'placeholder-ciment',
      name: 'Ciment haute resistance',
      description: 'Placeholder catalogue en attendant les produits actifs du dashboard.',
      price: 0,
      priceUnit: 'sac',
      category: 'gros-oeuvre',
      brand: 'BatiSpark',
      image: PRODUCT_PLACEHOLDER_IMAGE,
      isPlaceholder: true
    },
    {
      id: 'placeholder-carrelage',
      name: 'Carrelage sol interieur',
      description: 'Ajoutez le vrai produit dans le dashboard pour remplacer cette carte.',
      price: 0,
      priceUnit: 'm2',
      category: 'carrelage',
      brand: 'BatiSpark',
      image: 'https://images.pexels.com/photos/6585760/pexels-photo-6585760.jpeg?auto=compress&cs=tinysrgb&w=1200',
      isPlaceholder: true
    },
    {
      id: 'placeholder-outillage',
      name: 'Outillage chantier',
      description: 'Carte temporaire affichee quand le dashboard ne retourne pas encore de produit.',
      price: 0,
      priceUnit: 'lot',
      category: 'outillage',
      brand: 'BatiSpark',
      image: 'https://images.pexels.com/photos/5691622/pexels-photo-5691622.jpeg?auto=compress&cs=tinysrgb&w=1200',
      isPlaceholder: true
    }
  ];
}
