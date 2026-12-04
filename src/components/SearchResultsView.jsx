import React from 'react';
import { ChevronRight, Info } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { searchCatalog } from '../utils/iaHelpers';
import ProductCard from './ProductCard';

export default function SearchResultsView({
  query,
  navigate,
  onOpenProduct,
  onAddToCart,
  onToggleCompare,
  compareIds,
  onToggleWishlist,
  wishlistIds,
  showIaBadges,
}) {
  const { products, matchedCategory, resolvedSynonym } = searchCatalog(PRODUCTS, query);

  return (
    <div className="container">
      <div className="breadcrumbs">
        <button onClick={() => navigate({ page: 'home' })}>Inicio</button>
        <ChevronRight size={13} />
        <span>Búsqueda: &ldquo;{query}&rdquo;</span>
      </div>

      <div className="panel" style={{ marginBottom: 18 }}>
        <h1 style={{ margin: '0 0 6px 0', fontSize: 22 }}>
          Resultados para &ldquo;{query}&rdquo; ({products.length})
        </h1>
        {matchedCategory && (
          <div className="alert alert-info" style={{ marginTop: 8 }}>
            <Info size={16} />
            <span>
              Resolución taxonómica (NN/g): el término <strong>&ldquo;{resolvedSynonym}&rdquo;</strong> se
              mapeó a la categoría controlada{' '}
              <button
                onClick={() => navigate({ page: 'category', categoryId: matchedCategory.id })}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  color: '#0369a1',
                  fontWeight: 700,
                  textDecoration: 'underline',
                }}
              >
                {matchedCategory.name}
              </button>{' '}
              para mostrarte los filtros técnicos específicos.
            </span>
          </div>
        )}
      </div>

      {products.length === 0 ? (
        <div className="panel" style={{ textAlign: 'center', padding: 36 }}>
          <p style={{ margin: '0 0 12px 0', color: '#475569' }}>
            No se encontraron productos para &ldquo;{query}&rdquo;. Intenta con otro término, SKU o explora las categorías.
          </p>
          <button className="btn btn-primary btn-sm" onClick={() => navigate({ page: 'home' })}>
            Volver al inicio
          </button>
        </div>
      ) : (
        <div className="products-grid">
          {products.map((p) => (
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
      )}
    </div>
  );
}
