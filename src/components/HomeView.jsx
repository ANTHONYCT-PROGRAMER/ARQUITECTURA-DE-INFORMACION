import React from 'react';
import { ArrowRight, CheckCircle2, Layers, Scale, Tag, ShieldCheck } from 'lucide-react';
import { SUBCATEGORIES } from '../data/taxonomy';
import { BUNDLES, PRODUCTS } from '../data/catalog';
import { CategoryIcon } from './ProductVisual';
import ProductCard from './ProductCard';
import Legion3DShowcase from './Legion3DShowcase';

export default function HomeView({
  navigate,
  onOpenProduct,
  onAddToCart,
  onToggleCompare,
  compareIds,
  onToggleWishlist,
  wishlistIds,
  showIaBadges,
}) {
  const compSubs = SUBCATEGORIES.filter((s) => s.parentId === 'componentes');
  const periphSubs = SUBCATEGORIES.filter((s) => s.parentId === 'complementos');
  const promoProducts = PRODUCTS.filter((p) => p.promoPrice != null).slice(0, 4);

  return (
    <div className="container">
      {/* Hero */}
      <section className="hero">
        <div>
          <span className="hero-kicker">
            <Layers size={14} /> Arquitectura NN/g + Taxonomía Hardware
          </span>
          <h1>Componentes de cómputo y complementos con compatibilidad verificada</h1>
          <p>
            Explora hardware interno y periféricos organizados según su uso real, compara
            especificaciones lado a lado con unidades homogéneas y compra con precios y envíos
            transparentes.
          </p>
          <div className="hero-cta">
            <button
              className="btn btn-light"
              onClick={() => navigate({ page: 'section', sectionId: 'componentes' })}
            >
              Explorar Componentes <ArrowRight size={15} />
            </button>
            <button
              className="btn btn-outline-light"
              onClick={() => navigate({ page: 'promotions' })}
            >
              <Tag size={15} /> Ver Promociones y Combos
            </button>
            <button
              className="btn btn-outline-light"
              onClick={() => navigate({ page: 'compare' })}
            >
              <Scale size={15} /> Ir al Comparador
            </button>
          </div>

          <div className="hero-mini-pills">
            <span><CheckCircle2 size={14} color="#38bdf8" /> 14 subcategorías NN/g</span>
            <span><Scale size={14} color="#38bdf8" /> Comparador técnico</span>
            <span><ShieldCheck size={14} color="#38bdf8" /> Schema.org Offer</span>
          </div>
        </div>

        <Legion3DShowcase />
      </section>

      {/* Hub Intermedio 1: Componentes de Cómputo */}
      <div className="section-head">
        <div>
          <h2>
            {showIaBadges && <span className="ia-code-tag" style={{ marginRight: 8 }}>TAX-01</span>}
            Componentes de Cómputo
          </h2>
          <p>Piezas internas clasificadas para facilitar compatibilidad física, lógica y eléctrica.</p>
        </div>
        <button
          className="btn btn-outline btn-sm"
          onClick={() => navigate({ page: 'section', sectionId: 'componentes' })}
        >
          Ver sección completa
        </button>
      </div>

      <div className="grid-subcats">
        {compSubs.map((sub) => {
          const count = PRODUCTS.filter((p) => p.categoryId === sub.id).length;
          return (
            <button
              key={sub.id}
              className="subcat-tile"
              onClick={() => navigate({ page: 'category', categoryId: sub.id })}
            >
              <div className="subcat-tile-top">
                <span className="subcat-icon">
                  <CategoryIcon categoryId={sub.id} size={20} />
                </span>
                <span className="facet-count">{count} ítems</span>
              </div>
              <strong style={{ fontSize: 14.5 }}>
                {showIaBadges ? `[${sub.code}] ` : ''}
                {sub.name}
              </strong>
              <span style={{ fontSize: 12.5, color: '#64748b' }}>{sub.description}</span>
            </button>
          );
        })}
      </div>

      {/* Hub Intermedio 2: Complementos y Periféricos */}
      <div className="section-head">
        <div>
          <h2>
            {showIaBadges && <span className="ia-code-tag" style={{ marginRight: 8 }}>TAX-02</span>}
            Complementos y Periféricos
          </h2>
          <p>Pantallas, entrada de datos, audio, redes y cables certificados para completar tu equipo.</p>
        </div>
        <button
          className="btn btn-outline btn-sm"
          onClick={() => navigate({ page: 'section', sectionId: 'complementos' })}
        >
          Ver sección completa
        </button>
      </div>

      <div className="grid-subcats">
        {periphSubs.map((sub) => {
          const count = PRODUCTS.filter((p) => p.categoryId === sub.id).length;
          return (
            <button
              key={sub.id}
              className="subcat-tile"
              onClick={() => navigate({ page: 'category', categoryId: sub.id })}
            >
              <div className="subcat-tile-top">
                <span className="subcat-icon">
                  <CategoryIcon categoryId={sub.id} size={20} />
                </span>
                <span className="facet-count">{count} ítems</span>
              </div>
              <strong style={{ fontSize: 14.5 }}>
                {showIaBadges ? `[${sub.code}] ` : ''}
                {sub.name}
              </strong>
              <span style={{ fontSize: 12.5, color: '#64748b' }}>{sub.description}</span>
            </button>
          );
        })}
      </div>

      {/* Ofertas Vigentes */}
      <div className="section-head">
        <div>
          <h2>
            {showIaBadges && <span className="ia-code-tag" style={{ marginRight: 8 }}>TAX-04</span>}
            Ofertas Destacadas por Tiempo Limitado
          </h2>
          <p>Descuentos directos y {BUNDLES.length} combos compatibles disponibles en Promociones.</p>
        </div>
        <button
          className="btn btn-primary btn-sm"
          onClick={() => navigate({ page: 'promotions' })}
        >
          Ver todas las promociones
        </button>
      </div>

      <div className="products-grid">
        {promoProducts.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            onOpenProduct={onOpenProduct}
            onAddToCart={onAddToCart}
            onToggleCompare={onToggleCompare}
            isCompared={compareIds.includes(p.id)}
            onToggleWishlist={onToggleWishlist}
            isWishlisted={wishlistIds.includes(p.id)}
            showIaBadges={showIaBadges}
          />
        ))}
      </div>
    </div>
  );
}
