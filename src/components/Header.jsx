import React, { useState } from 'react';
import {
  Search,
  ShoppingCart,
  Scale,
  Heart,
  ChevronDown,
  Layers,
} from 'lucide-react';
import { LEVEL1_SECTIONS, SUBCATEGORIES } from '../data/taxonomy';

export default function Header({
  route,
  navigate,
  searchQuery,
  onSearchSubmit,
  compareCount,
  cartCount,
  wishlistCount,
  showIaBadges,
  onToggleIaBadges,
}) {
  const [openMenu, setOpenMenu] = useState(null);
  const [inputVal, setInputVal] = useState(searchQuery || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    setOpenMenu(null);
    onSearchSubmit(inputVal);
  };

  const handleNavClick = (sectionId) => {
    setOpenMenu(null);
    if (sectionId === 'componentes' || sectionId === 'complementos') {
      navigate({ page: 'section', sectionId });
    } else if (sectionId === 'comparador') {
      navigate({ page: 'compare' });
    } else if (sectionId === 'promociones') {
      navigate({ page: 'promotions' });
    } else if (sectionId === 'compra') {
      navigate({ page: 'checkout' });
    } else if (sectionId === 'soporte') {
      navigate({ page: 'support', tab: 'garantias' });
    }
  };

  const megaSubcats = openMenu
    ? SUBCATEGORIES.filter((s) => s.parentId === openMenu)
    : [];

  return (
    <>
      {/* Utility Navigation (Nivel 2 bajo TAX-06: Soporte y Cuenta) */}
      <div className="topbar-util">
        <div className="container">
          <span>
            MAGItechnology · Tienda Virtual de Hardware · Envíos en 24–48 h y 30 días de devolución
          </span>
          <div className="topbar-util-links">
            <button onClick={() => navigate({ page: 'support', tab: 'garantias' })}>
              Garantías y Devoluciones
            </button>
            <button onClick={() => navigate({ page: 'support', tab: 'envios' })}>
              Envíos y Pagos
            </button>
            <button onClick={() => navigate({ page: 'support', tab: 'ayuda' })}>
              Guías de Compatibilidad
            </button>
            <button onClick={onToggleIaBadges} title="Muestra códigos de taxonomía NN/g en la interfaz">
              {showIaBadges ? 'Ocultar códigos IA (NN/g)' : 'Ver códigos IA (NN/g)'}
            </button>
          </div>
        </div>
      </div>

      <header
        className="site-header"
        onMouseLeave={() => setOpenMenu(null)}
      >
        <div className="container">
          <div className="header-main">
            <button
              className="brand"
              onClick={() => {
                setOpenMenu(null);
                navigate({ page: 'home' });
              }}
            >
              <span className="brand-mark">M</span>
              <span>
                <span className="brand-title">MAGItechnology</span>
                <span className="brand-sub">Componentes &amp; Complementos de Cómputo</span>
              </span>
            </button>

            <form className="search-form" onSubmit={handleSubmit}>
              <Search size={16} color="#64748b" />
              <input
                type="search"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Buscar por producto, SKU, MPN o sinónimo (ej. placa base, GPU, DDR5)..."
                aria-label="Buscar en catálogo"
              />
              <button type="submit">Buscar</button>
            </form>

            <div className="header-actions">
              <button
                className="action-btn"
                onClick={() => navigate({ page: 'support', tab: 'cuenta' })}
                title="Mi Cuenta y Listas de Deseo"
              >
                <Heart size={16} />
                <span>Lista</span>
                {wishlistCount > 0 && <span className="pill-count">{wishlistCount}</span>}
              </button>

              <button
                className="action-btn"
                onClick={() => navigate({ page: 'compare' })}
                title="Comparador de Productos"
              >
                <Scale size={16} />
                <span>Comparar</span>
                {compareCount > 0 && <span className="pill-count">{compareCount}</span>}
              </button>

              <button
                className="action-btn primary"
                onClick={() => navigate({ page: 'checkout' })}
                title="Carrito y Compra en Línea"
              >
                <ShoppingCart size={16} />
                <span>Carrito</span>
                <span className="pill-count">{cartCount}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Navegación Global (Nivel 1 de la IA) */}
        <nav className="global-nav" aria-label="Navegación principal">
          <div className="container">
            <div className="global-nav-list">
              {LEVEL1_SECTIONS.map((sec) => {
                const hasMega = sec.id === 'componentes' || sec.id === 'complementos';
                const isActive =
                  (route.page === 'section' && route.sectionId === sec.id) ||
                  (route.page === 'category' &&
                    SUBCATEGORIES.find((s) => s.id === route.categoryId)?.parentId === sec.id) ||
                  (route.page === 'compare' && sec.id === 'comparador') ||
                  (route.page === 'promotions' && sec.id === 'promociones') ||
                  (route.page === 'checkout' && sec.id === 'compra') ||
                  (route.page === 'support' && sec.id === 'soporte');

                return (
                  <button
                    key={sec.id}
                    className={`nav-item-btn ${isActive ? 'active' : ''}`}
                    onMouseEnter={() => setOpenMenu(hasMega ? sec.id : null)}
                    onClick={() => handleNavClick(sec.id)}
                  >
                    {showIaBadges && <span className="ia-code-tag">{sec.code}</span>}
                    <span>{sec.name}</span>
                    {hasMega && <ChevronDown size={14} />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Megamenú (Patrón NN/g para exponer Nivel 2 de la taxonomía) */}
          {openMenu && (
            <div className="megamenu">
              <div className="container">
                <div className="megamenu-header">
                  <strong style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14 }}>
                    <Layers size={16} color="#0284c7" />
                    {LEVEL1_SECTIONS.find((s) => s.id === openMenu)?.name} — Subcategorías (Nivel 2)
                  </strong>
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => {
                      const target = openMenu;
                      setOpenMenu(null);
                      navigate({ page: 'section', sectionId: target });
                    }}
                  >
                    Ver todas las subcategorías
                  </button>
                </div>
                <div className="megamenu-grid">
                  {megaSubcats.map((sub) => (
                    <button
                      key={sub.id}
                      className="megamenu-card"
                      onClick={() => {
                        setOpenMenu(null);
                        navigate({ page: 'category', categoryId: sub.id });
                      }}
                    >
                      <strong>
                        {showIaBadges ? `[${sub.code}] ` : ''}
                        {sub.name}
                      </strong>
                      <span>{sub.description}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </nav>
      </header>
    </>
  );
}
