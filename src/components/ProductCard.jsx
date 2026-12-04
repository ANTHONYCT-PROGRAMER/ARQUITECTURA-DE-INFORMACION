import React from 'react';
import { Scale, Heart, ShoppingCart, Tag } from 'lucide-react';
import { AVAILABILITY_LABELS } from '../data/taxonomy';
import { getDiscountPct, getEffectivePrice, getSubcategory } from '../utils/iaHelpers';
import { ProductVisual } from './ProductVisual';

export default function ProductCard({
  product,
  onOpenProduct,
  onAddToCart,
  onToggleCompare,
  isCompared,
  onToggleWishlist,
  isWishlisted,
  showIaBadges,
}) {
  const subcat = getSubcategory(product.categoryId);
  const effectivePrice = getEffectivePrice(product);
  const discountPct = getDiscountPct(product);
  const avail = AVAILABILITY_LABELS[product.availability] || AVAILABILITY_LABELS.InStock;
  const specKeys = (subcat?.specOrder || []).slice(0, 3);

  return (
    <article className="product-card">
      <div className="product-card-top">
        <span className={`badge ${avail.badgeClass}`}>{avail.label}</span>
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          {discountPct > 0 && (
            <span className="badge badge-promo">
              <Tag size={11} /> -{discountPct}%
            </span>
          )}
          {showIaBadges && subcat && (
            <span className="ia-code-tag">{subcat.code}</span>
          )}
        </div>
      </div>

      <div onClick={() => onOpenProduct(product.id)} style={{ cursor: 'pointer' }}>
        <ProductVisual product={product} />
      </div>

      <h3 className="product-title" onClick={() => onOpenProduct(product.id)}>
        {product.name}
      </h3>

      <ul className="spec-mini-list">
        {specKeys.map((k) => (
          <li key={k}>
            <span>{subcat?.specLabels?.[k] || k}</span>
            <strong>{product.specs[k]}</strong>
          </li>
        ))}
      </ul>

      <div className="price-block">
        <span className="price-now">${effectivePrice.toFixed(2)}</span>
        {discountPct > 0 && <span className="price-old">${product.price.toFixed(2)}</span>}
        <span style={{ fontSize: 11.5, color: '#64748b' }}>
          {product.shippingCost === 0 ? 'Envío gratis' : `+ $${product.shippingCost} envío`}
        </span>
      </div>

      <div className="card-actions">
        <button
          className="btn btn-primary btn-sm"
          disabled={product.availability === 'OutOfStock'}
          onClick={() => onAddToCart(product)}
        >
          <ShoppingCart size={14} />
          {product.availability === 'OutOfStock'
            ? 'Sin stock'
            : product.availability === 'PreOrder'
              ? 'Reservar (Preventa)'
              : 'Agregar al carrito'}
        </button>

        <div className="card-actions-row">
          <button
            className={`btn btn-sm ${isCompared ? 'btn-primary' : 'btn-outline'}`}
            style={{ flex: 1 }}
            onClick={() => onToggleCompare(product)}
          >
            <Scale size={14} />
            {isCompared ? 'En comparador' : 'Comparar'}
          </button>
          <button
            className={`btn btn-sm ${isWishlisted ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => onToggleWishlist(product.id)}
            title="Guardar en Lista de Deseo"
            aria-label="Guardar en Lista de Deseo"
          >
            <Heart size={14} />
          </button>
        </div>
      </div>
    </article>
  );
}
