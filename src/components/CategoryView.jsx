import React, { useEffect, useMemo, useState } from 'react';
import { ChevronRight, FilterX, Info } from 'lucide-react';
import { LEVEL1_SECTIONS, SUBCATEGORIES } from '../data/taxonomy';
import { PRODUCTS } from '../data/catalog';
import {
  filterProductsByFacets,
  getEffectivePrice,
  getFacetOptionsWithCounts,
  getSubcategory,
} from '../utils/iaHelpers';
import { CategoryIcon } from './ProductVisual';
import ProductCard from './ProductCard';

export default function CategoryView({
  mode, // 'section' | 'category'
  sectionId,
  categoryId,
  navigate,
  onOpenProduct,
  onAddToCart,
  onToggleCompare,
  compareIds,
  onToggleWishlist,
  wishlistIds,
  showIaBadges,
}) {
  const [activeFilters, setActiveFilters] = useState({});
  const [facetSearch, setFacetSearch] = useState({});
  const [sortBy, setSortBy] = useState('featured');
  const [onlyInStock, setOnlyInStock] = useState(false);

  useEffect(() => {
    setActiveFilters({});
    setFacetSearch({});
    setOnlyInStock(false);
  }, [categoryId, mode]);

  const categoryProducts = useMemo(
    () => (categoryId ? PRODUCTS.filter((p) => p.categoryId === categoryId) : []),
    [categoryId]
  );

  const filteredProducts = useMemo(() => {
    let list = filterProductsByFacets(categoryProducts, activeFilters);
    if (onlyInStock) list = list.filter((p) => p.availability === 'InStock');

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
    }
    return list;
  }, [categoryProducts, activeFilters, onlyInStock, sortBy]);

  // Vista intermedia de Nivel 1 (Baymard: páginas intermedias en catálogos complejos)
  if (mode === 'section') {
    const section = LEVEL1_SECTIONS.find((s) => s.id === sectionId);
    const subcats = SUBCATEGORIES.filter((s) => s.parentId === sectionId);
    const sectionProducts = PRODUCTS.filter((p) => subcats.some((s) => s.id === p.categoryId));

    return (
      <div className="container">
        <div className="breadcrumbs">
          <button onClick={() => navigate({ page: 'home' })}>Inicio</button>
          <ChevronRight size={13} />
          <span>{section?.name}</span>
        </div>

        <div className="panel" style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <h1 style={{ margin: '0 0 4px 0', fontSize: 24 }}>
                {showIaBadges && <span className="ia-code-tag" style={{ marginRight: 8 }}>{section?.code}</span>}
                {section?.name}
              </h1>
              <p style={{ margin: 0, color: '#475569', fontSize: 14 }}>{section?.description}</p>
            </div>
            <span className="badge badge-promo">{sectionProducts.length} productos disponibles</span>
          </div>
          {showIaBadges && (
            <div style={{ marginTop: 10, fontSize: 12, color: '#64748b' }}>
              Google Product Taxonomy: <code>{section?.googleTaxonomy}</code>
            </div>
          )}
        </div>

        <div className="grid-subcats">
          {subcats.map((sub) => {
            const count = PRODUCTS.filter((p) => p.categoryId === sub.id).length;
            return (
              <button
                key={sub.id}
                className="subcat-tile"
                onClick={() => {
                  setActiveFilters({});
                  navigate({ page: 'category', categoryId: sub.id });
                }}
              >
                <div className="subcat-tile-top">
                  <span className="subcat-icon">
                    <CategoryIcon categoryId={sub.id} size={20} />
                  </span>
                  <span className="facet-count">{count} modelos</span>
                </div>
                <strong style={{ fontSize: 15 }}>
                  {showIaBadges ? `[${sub.code}] ` : ''}
                  {sub.name}
                </strong>
                <span style={{ fontSize: 12.5, color: '#64748b' }}>{sub.description}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Vista de Subcategoría Nivel 2 con Filtros Facetados (Baymard OR/AND)
  const subcat = getSubcategory(categoryId);
  const parentSection = LEVEL1_SECTIONS.find((s) => s.id === subcat?.parentId);

  const toggleFacetValue = (key, value) => {
    setActiveFilters((prev) => {
      const current = prev[key] || [];
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      return { ...prev, [key]: next };
    });
  };

  const hasActiveFilters =
    onlyInStock || Object.values(activeFilters).some((arr) => arr && arr.length > 0);

  return (
    <div className="container">
      {/* Breadcrumbs reflejando 3 niveles de profundidad */}
      <div className="breadcrumbs">
        <button onClick={() => navigate({ page: 'home' })}>Inicio</button>
        <ChevronRight size={13} />
        <button onClick={() => navigate({ page: 'section', sectionId: parentSection?.id })}>
          {parentSection?.name}
        </button>
        <ChevronRight size={13} />
        <span>{subcat?.name}</span>
      </div>

      {/* Cabecera híbrida NN/g: breve guía antes del listado */}
      <div className="panel" style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 style={{ margin: '0 0 4px 0', fontSize: 23 }}>
              {showIaBadges && <span className="ia-code-tag" style={{ marginRight: 8 }}>{subcat?.code}</span>}
              {subcat?.name}
            </h1>
            <p style={{ margin: 0, fontSize: 13.5, color: '#475569' }}>{subcat?.description}</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 13, color: '#64748b' }}>
              Mostrando <strong>{filteredProducts.length}</strong> de {categoryProducts.length}
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Ordenar productos"
              style={{ padding: '7px 10px', borderRadius: 6, border: '1px solid #cbd5e1', fontSize: 13 }}
            >
              <option value="featured">Orden: Relevancia</option>
              <option value="price-asc">Precio: Menor a mayor</option>
              <option value="price-desc">Precio: Mayor a menor</option>
            </select>
          </div>
        </div>
      </div>

      <div className="catalog-layout">
        {/* Sidebar de Facetas Específicas por Categoría (Baymard) */}
        <aside className="facet-sidebar">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <strong style={{ fontSize: 14 }}>Filtros técnicos</strong>
            {hasActiveFilters && (
              <button
                className="btn btn-outline btn-sm"
                onClick={() => {
                  setActiveFilters({});
                  setOnlyInStock(false);
                }}
              >
                <FilterX size={13} /> Limpiar
              </button>
            )}
          </div>

          <div className="facet-group">
            <div className="facet-option">
              <label>
                <input
                  type="checkbox"
                  checked={onlyInStock}
                  onChange={(e) => setOnlyInStock(e.target.checked)}
                />
                <span>Solo disponibilidad inmediata</span>
              </label>
            </div>
          </div>

          {(subcat?.facets || []).map((facet) => {
            const options = getFacetOptionsWithCounts(categoryProducts, facet.key, activeFilters);
            const q = (facetSearch[facet.key] || '').toLowerCase();
            const visibleOptions = q
              ? options.filter((o) => o.value.toLowerCase().includes(q))
              : options;

            return (
              <div className="facet-group" key={facet.key}>
                <h3 className="facet-title">{facet.label}</h3>
                {options.length > 4 && (
                  <input
                    className="facet-search"
                    type="text"
                    placeholder={`Buscar en ${facet.label.toLowerCase()}...`}
                    value={facetSearch[facet.key] || ''}
                    onChange={(e) =>
                      setFacetSearch((prev) => ({ ...prev, [facet.key]: e.target.value }))
                    }
                  />
                )}
                {visibleOptions.map((opt) => {
                  const checked = (activeFilters[facet.key] || []).includes(opt.value);
                  return (
                    <div
                      key={opt.value}
                      className={`facet-option ${opt.count === 0 && !checked ? 'zero' : ''}`}
                    >
                      <label>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleFacetValue(facet.key, opt.value)}
                        />
                        <span>{opt.value}</span>
                      </label>
                      <span className="facet-count">{opt.count}</span>
                    </div>
                  );
                })}
              </div>
            );
          })}

          <div className="alert alert-info" style={{ marginTop: 14, fontSize: 11.5 }}>
            <Info size={15} style={{ flexShrink: 0 }} />
            <span>Filtros con lógica OR dentro del mismo atributo y AND entre atributos (Baymard).</span>
          </div>
        </aside>

        {/* Grid de productos */}
        <div>
          {filteredProducts.length === 0 ? (
            <div className="panel" style={{ textAlign: 'center', padding: 36 }}>
              <p style={{ margin: '0 0 12px 0', color: '#475569' }}>
                No hay productos que coincidan con la combinación de filtros aplicada.
              </p>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setActiveFilters({});
                  setOnlyInStock(false);
                }}
              >
                Restablecer filtros
              </button>
            </div>
          ) : (
            <div className="products-grid">
              {filteredProducts.map((p) => (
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
      </div>
    </div>
  );
}
