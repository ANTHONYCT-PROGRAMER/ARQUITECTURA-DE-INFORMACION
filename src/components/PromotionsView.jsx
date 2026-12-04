import React from 'react';
import { ChevronRight, Tag, PackageCheck, Clock, ShoppingCart } from 'lucide-react';
import { PROMO_SUBSECTIONS } from '../data/taxonomy';
import { BUNDLES, PRODUCTS } from '../data/catalog';
import ProductCard from './ProductCard';

export default function PromotionsView({
  navigate,
  onOpenProduct,
  onAddToCart,
  onAddBundleToCart,
  onToggleCompare,
  compareIds,
  onToggleWishlist,
  wishlistIds,
  showIaBadges,
}) {
  const ofertasLimitadas = PRODUCTS.filter((p) => p.promoType === 'ofertas');
  const liquidacion = PRODUCTS.filter((p) => p.promoType === 'liquidacion');

  return (
    <div className="container">
      <div className="breadcrumbs">
        <button onClick={() => navigate({ page: 'home' })}>Inicio</button>
        <ChevronRight size={13} />
        <span>Promociones y Ofertas</span>
      </div>

      <div className="panel" style={{ marginBottom: 20 }}>
        <h1 style={{ margin: '0 0 6px 0', fontSize: 24 }}>
          {showIaBadges && <span className="ia-code-tag" style={{ marginRight: 8 }}>TAX-04</span>}
          Promociones y Ofertas Vigentes
        </h1>
        <p style={{ margin: 0, fontSize: 14, color: '#475569' }}>
          Precios promocionales transparentes con fecha de vigencia explícita (<code>Offer.priceValidUntil</code>)
          y paquetes armados con compatibilidad garantizada. Usa el cupón <strong>MAGI10</strong> (10% dto.) o{' '}
          <strong>ENVIOFREE</strong> en el carrito.
        </p>
      </div>

      {/* Subsección 1: Ofertas por Tiempo Limitado */}
      <div className="section-head">
        <div>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Clock size={18} color="#0284c7" /> {PROMO_SUBSECTIONS[0].name}
          </h2>
          <p>{PROMO_SUBSECTIONS[0].description}</p>
        </div>
      </div>
      <div className="products-grid">
        {ofertasLimitadas.map((p) => (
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

      {/* Subsección 2: Combos y Paquetes */}
      <div className="section-head" style={{ marginTop: 34 }}>
        <div>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <PackageCheck size={18} color="#059669" /> {PROMO_SUBSECTIONS[1].name}
          </h2>
          <p>{PROMO_SUBSECTIONS[1].description}</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16 }}>
        {BUNDLES.map((bnd) => {
          const saving = bnd.regularPrice - bnd.bundlePrice;
          const pct = Math.round((saving / bnd.regularPrice) * 100);
          return (
            <div key={bnd.id} className="panel" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="badge badge-stock">Compatibilidad Verificada</span>
                <span className="badge badge-promo">
                  <Tag size={11} /> Ahorras ${saving.toFixed(0)} (-{pct}%)
                </span>
              </div>
              <h3 style={{ margin: 0, fontSize: 16 }}>{bnd.name}</h3>
              <p style={{ margin: 0, fontSize: 13, color: '#475569' }}>{bnd.description}</p>
              <div className="alert alert-ok" style={{ fontSize: 12, padding: '7px 10px' }}>
                {bnd.compatibilitySummary}
              </div>
              <div className="price-block">
                <span className="price-now">${bnd.bundlePrice.toFixed(2)}</span>
                <span className="price-old">${bnd.regularPrice.toFixed(2)}</span>
                <span style={{ fontSize: 11.5, color: '#64748b' }}>
                  Vigencia: {bnd.priceValidUntil}
                </span>
              </div>
              <button
                className="btn btn-primary btn-sm"
                style={{ marginTop: 'auto' }}
                onClick={() => onAddBundleToCart(bnd)}
              >
                <ShoppingCart size={14} /> Agregar combo completo al carrito
              </button>
            </div>
          );
        })}
      </div>

      {/* Subsección 3: Liquidación / Últimas Unidades */}
      <div className="section-head" style={{ marginTop: 34 }}>
        <div>
          <h2>{PROMO_SUBSECTIONS[2].name}</h2>
          <p>{PROMO_SUBSECTIONS[2].description}</p>
        </div>
      </div>
      <div className="products-grid">
        {liquidacion.map((p) => (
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
