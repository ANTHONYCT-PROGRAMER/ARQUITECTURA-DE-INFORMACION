import React, { useState } from 'react';
import {
  ChevronRight,
  ShoppingCart,
  Scale,
  Heart,
  ShieldCheck,
  Truck,
  RotateCcw,
  Code2,
  Link2,
} from 'lucide-react';
import { AVAILABILITY_LABELS, LEVEL1_SECTIONS } from '../data/taxonomy';
import { PRODUCTS } from '../data/catalog';
import {
  buildProductJsonLd,
  getDiscountPct,
  getEffectivePrice,
  getSubcategory,
} from '../utils/iaHelpers';
import { ProductVisual } from './ProductVisual';
import ProductCard from './ProductCard';

export default function ProductDetailView({
  productId,
  navigate,
  onOpenProduct,
  onAddToCart,
  onToggleCompare,
  compareIds,
  onToggleWishlist,
  wishlistIds,
  showIaBadges,
}) {
  const [showJsonLd, setShowJsonLd] = useState(false);
  const product = PRODUCTS.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="container" style={{ marginTop: 24 }}>
        <div className="panel">
          <h2>Producto no encontrado</h2>
          <button className="btn btn-primary" onClick={() => navigate({ page: 'home' })}>
            Volver al inicio
          </button>
        </div>
      </div>
    );
  }

  const subcat = getSubcategory(product.categoryId);
  const parentSection = LEVEL1_SECTIONS.find((s) => s.id === subcat?.parentId);
  const avail = AVAILABILITY_LABELS[product.availability] || AVAILABILITY_LABELS.InStock;
  const effectivePrice = getEffectivePrice(product);
  const discountPct = getDiscountPct(product);
  const jsonLd = buildProductJsonLd(product, subcat);

  // Actividad 5 NN/g: Productos relacionados generados mediante metadatos (SKUs compatibles / complementarios)
  const relatedProducts = PRODUCTS.filter((p) => (product.relatedSkus || []).includes(p.sku));

  return (
    <div className="container">
      <div className="breadcrumbs">
        <button onClick={() => navigate({ page: 'home' })}>Inicio</button>
        <ChevronRight size={13} />
        <button onClick={() => navigate({ page: 'section', sectionId: parentSection?.id })}>
          {parentSection?.name}
        </button>
        <ChevronRight size={13} />
        <button onClick={() => navigate({ page: 'category', categoryId: subcat?.id })}>
          {subcat?.name}
        </button>
        <ChevronRight size={13} />
        <span>{product.name}</span>
      </div>

      <div className="pdp-grid">
        {/* Columna izquierda: Identidad, Precio y Compra */}
        <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <span className={`badge ${avail.badgeClass}`}>
              {avail.label} {product.stockCount > 0 ? `(${product.stockCount} uds.)` : ''}
            </span>
            {discountPct > 0 && <span className="badge badge-promo">Ahorro -{discountPct}%</span>}
          </div>

          <ProductVisual product={product} size="lg" />

          <div>
            <h1 style={{ margin: '0 0 6px 0', fontSize: 22 }}>{product.name}</h1>
            <p style={{ margin: 0, color: '#475569', fontSize: 14 }}>{product.shortDesc}</p>
          </div>

          <div style={{ fontSize: 12, color: '#64748b', display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <span>SKU: <code>{product.sku}</code></span>
            <span>MPN: <code>{product.mpn}</code></span>
            <span>GTIN-13: <code>{product.gtin13}</code></span>
          </div>

          <div className="panel" style={{ background: '#f8fafc', padding: 14 }}>
            <div className="price-block">
              <span className="price-now" style={{ fontSize: 28 }}>
                ${effectivePrice.toFixed(2)} USD
              </span>
              {discountPct > 0 && (
                <span className="price-old" style={{ fontSize: 16 }}>
                  ${product.price.toFixed(2)} USD
                </span>
              )}
            </div>
            {product.priceValidUntil && (
              <div style={{ fontSize: 12, color: '#1e40af', marginTop: 4 }}>
                Promoción válida hasta: <strong>{product.priceValidUntil}</strong>
              </div>
            )}
          </div>

          <div style={{ display: 'grid', gap: 8, fontSize: 13, color: '#334155' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Truck size={16} color="#0284c7" />
              <span>
                Envío:{' '}
                <strong>
                  {product.shippingCost === 0 ? 'Gratis' : `$${product.shippingCost.toFixed(2)} USD`}
                </strong>{' '}
                · Entrega estimada: {product.shippingEta}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <RotateCcw size={16} color="#0284c7" />
              <span>Devolución garantizada dentro de <strong>{product.returnDays} días</strong>.</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <ShieldCheck size={16} color="#0284c7" />
              <span>Garantía oficial: <strong>{product.warrantyMonths} meses</strong> (Condición: Nuevo).</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 4 }}>
            <button
              className="btn btn-primary"
              style={{ flex: 1 }}
              disabled={product.availability === 'OutOfStock'}
              onClick={() => onAddToCart(product)}
            >
              <ShoppingCart size={16} />
              {product.availability === 'OutOfStock'
                ? 'Agotado'
                : product.availability === 'PreOrder'
                  ? 'Reservar en Preventa'
                  : 'Agregar al carrito'}
            </button>
            <button
              className={`btn ${compareIds.includes(product.id) ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => onToggleCompare(product)}
            >
              <Scale size={16} />
              {compareIds.includes(product.id) ? 'En comparador' : 'Comparar'}
            </button>
            <button
              className={`btn ${wishlistIds.includes(product.id) ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => onToggleWishlist(product.id)}
              title="Guardar en Lista de Deseo"
            >
              <Heart size={16} />
            </button>
          </div>
        </div>

        {/* Columna derecha: Especificaciones normalizadas + Schema.org */}
        <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <h2 style={{ margin: 0, fontSize: 18 }}>Especificaciones Técnicas Homologadas</h2>
            <button
              className="btn btn-outline btn-sm"
              onClick={() => setShowJsonLd((s) => !s)}
            >
              <Code2 size={14} /> {showJsonLd ? 'Ocultar JSON-LD' : 'Ver Schema.org JSON-LD'}
            </button>
          </div>

          <table className="specs-table">
            <tbody>
              <tr>
                <th>Categoría Taxonómica</th>
                <td>{subcat?.name} ({subcat?.code})</td>
              </tr>
              <tr>
                <th>Google Product Taxonomy</th>
                <td style={{ fontSize: 12 }}>{subcat?.googleTaxonomy}</td>
              </tr>
              <tr>
                <th>Marca</th>
                <td>{product.brand}</td>
              </tr>
              {(subcat?.specOrder || []).map((key) => (
                <tr key={key}>
                  <th>{subcat?.specLabels?.[key] || key}</th>
                  <td><strong>{product.specs[key]}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>

          {showJsonLd && (
            <pre
              style={{
                background: '#0f172a',
                color: '#e2e8f0',
                padding: 12,
                borderRadius: 8,
                fontSize: 11.5,
                overflowX: 'auto',
                margin: 0,
              }}
            >
              {JSON.stringify(jsonLd, null, 2)}
            </pre>
          )}
        </div>
      </div>

      {/* Actividad 5 NN/g: Related Links generados desde metadatos */}
      {relatedProducts.length > 0 && (
        <section style={{ marginTop: 28 }}>
          <div className="section-head">
            <div>
              <h2 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Link2 size={18} color="#0284c7" />
                Componentes Compatibles y Complementos Relacionados
              </h2>
              <p>
                Generado mediante metadatos descriptivos y reglas de compatibilidad (Actividad 5 de NN/g).
              </p>
            </div>
          </div>
          <div className="products-grid">
            {relatedProducts.map((rp) => (
              <ProductCard
                key={rp.id}
                product={rp}
                onOpenProduct={onOpenProduct}
                onAddToCart={onAddToCart}
                onToggleCompare={onToggleCompare}
                isCompared={compareIds.includes(rp.id)}
                onToggleWishlist={onToggleWishlist}
                isWishlisted={wishlistIds.includes(rp.id)}
                showIaBadges={showIaBadges}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
