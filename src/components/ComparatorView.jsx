import React, { useMemo, useState } from 'react';
import {
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  Trash2,
  Plus,
  ShoppingCart,
} from 'lucide-react';
import { SUBCATEGORIES } from '../data/taxonomy';
import { PRODUCTS } from '../data/catalog';
import {
  analyzeBuildCompatibility,
  getEffectivePrice,
  getSubcategory,
} from '../utils/iaHelpers';

export default function ComparatorView({
  compareIds,
  onToggleCompare,
  onClearCompare,
  onAddToCart,
  onOpenProduct,
  cartItems,
  navigate,
}) {
  const [onlyDifferences, setOnlyDifferences] = useState(false);
  const [selectedCat, setSelectedCat] = useState('cpu');

  const comparedProducts = useMemo(
    () => PRODUCTS.filter((p) => compareIds.includes(p.id)),
    [compareIds]
  );

  // Agrupar por subcategoría (regla TAX-03: se comparan lado a lado ítems equivalentes)
  const activeCategories = useMemo(() => {
    const ids = [...new Set(comparedProducts.map((p) => p.categoryId))];
    return ids.map((id) => getSubcategory(id)).filter(Boolean);
  }, [comparedProducts]);

  const currentCategoryId =
    activeCategories.find((c) => c.id === selectedCat)?.id ||
    activeCategories[0]?.id ||
    selectedCat;

  const currentSubcat = getSubcategory(currentCategoryId);
  const itemsInCategory = comparedProducts.filter((p) => p.categoryId === currentCategoryId);

  // Sugerencias rápidas para añadir al comparador si está vacío o con 1 ítem
  const addableInCat = PRODUCTS.filter(
    (p) => p.categoryId === currentCategoryId && !compareIds.includes(p.id)
  );

  // Analizar compatibilidad tanto de los ítems en el comparador como del carrito actual
  const buildPool = useMemo(() => {
    const map = new Map();
    [...comparedProducts, ...cartItems.map((c) => c.product)].forEach((p) => {
      if (p) map.set(p.id, p);
    });
    return Array.from(map.values());
  }, [comparedProducts, cartItems]);

  const compatChecks = useMemo(() => analyzeBuildCompatibility(buildPool), [buildPool]);

  const rows = useMemo(() => {
    if (!currentSubcat || itemsInCategory.length === 0) return [];
    const baseRows = [
      {
        key: '_brand',
        label: 'Marca',
        values: itemsInCategory.map((p) => p.brand),
      },
      {
        key: '_price',
        label: 'Precio vigente',
        values: itemsInCategory.map((p) => `$${getEffectivePrice(p).toFixed(2)} USD`),
      },
      {
        key: '_warranty',
        label: 'Garantía',
        values: itemsInCategory.map((p) => `${p.warrantyMonths} meses`),
      },
      ...(currentSubcat.specOrder || []).map((specKey) => ({
        key: specKey,
        label: currentSubcat.specLabels?.[specKey] || specKey,
        values: itemsInCategory.map((p) => p.specs?.[specKey] || '—'),
      })),
    ];

    return baseRows.map((row) => {
      const unique = new Set(row.values);
      return { ...row, isDifferent: itemsInCategory.length > 1 && unique.size > 1 };
    });
  }, [currentSubcat, itemsInCategory]);

  const displayedRows = onlyDifferences ? rows.filter((r) => r.isDifferent) : rows;

  return (
    <div className="container">
      <div className="breadcrumbs">
        <button onClick={() => navigate({ page: 'home' })}>Inicio</button>
        <ChevronRight size={13} />
        <span>Comparador de Productos</span>
      </div>

      <div className="panel" style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 style={{ margin: '0 0 4px 0', fontSize: 23 }}>
              Comparador Técnico de Productos (TAX-03)
            </h1>
            <p style={{ margin: 0, fontSize: 13.5, color: '#475569' }}>
              Compara hasta 4 productos de una misma categoría con atributos normalizados (NN/g &amp; Baymard).
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
              <input
                type="checkbox"
                checked={onlyDifferences}
                onChange={(e) => setOnlyDifferences(e.target.checked)}
              />
              Resaltar solo diferencias
            </label>
            {comparedProducts.length > 0 && (
              <button className="btn btn-outline btn-sm" onClick={onClearCompare}>
                <Trash2 size={14} /> Vaciar comparador
              </button>
            )}
          </div>
        </div>

        {/* Selector de categoría para explorar o cambiar de grupo comparado */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 14 }}>
          {SUBCATEGORIES.map((sub) => {
            const countIn = comparedProducts.filter((p) => p.categoryId === sub.id).length;
            const active = sub.id === currentCategoryId;
            return (
              <button
                key={sub.id}
                className={`btn btn-sm ${active ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setSelectedCat(sub.id)}
              >
                {sub.shortName} {countIn > 0 ? `(${countIn})` : ''}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tabla Comparativa */}
      <div className="panel" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>
            Tabla comparativa: {currentSubcat?.name} ({itemsInCategory.length}/4)
          </h2>

          {addableInCat.length > 0 && itemsInCategory.length < 4 && (
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
              <span style={{ fontSize: 12.5, color: '#64748b' }}>Agregar rápido:</span>
              {addableInCat.slice(0, 3).map((p) => (
                <button
                  key={p.id}
                  className="btn btn-outline btn-sm"
                  onClick={() => onToggleCompare(p)}
                >
                  <Plus size={13} /> {p.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {itemsInCategory.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 28, color: '#475569' }}>
            <p style={{ margin: '0 0 12px 0' }}>
              No has agregado modelos de <strong>{currentSubcat?.name}</strong> al comparador todavía.
              Usa los botones de arriba o selecciona «Comparar» desde el catálogo.
            </p>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => navigate({ page: 'category', categoryId: currentCategoryId })}
            >
              Explorar {currentSubcat?.name}
            </button>
          </div>
        ) : (
          <div className="compare-table-wrap">
            <table className="compare-table">
              <thead>
                <tr>
                  <th>Atributo técnico</th>
                  {itemsInCategory.map((p) => (
                    <th key={p.id}>
                      <div style={{ display: 'grid', gap: 6 }}>
                        <button
                          onClick={() => onOpenProduct(p.id)}
                          style={{
                            background: 'none',
                            border: 'none',
                            padding: 0,
                            textAlign: 'left',
                            fontWeight: 700,
                            fontSize: 14,
                            color: '#0369a1',
                          }}
                        >
                          {p.name}
                        </button>
                        <span className="product-sku">{p.sku}</span>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          <button
                            className="btn btn-primary btn-sm"
                            disabled={p.availability === 'OutOfStock'}
                            onClick={() => onAddToCart(p)}
                          >
                            <ShoppingCart size={13} /> Comprar
                          </button>
                          <button
                            className="btn btn-outline btn-sm"
                            onClick={() => onToggleCompare(p)}
                          >
                            Quitar
                          </button>
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {displayedRows.map((row) => (
                  <tr key={row.key} className={row.isDifferent ? 'compare-row-diff' : ''}>
                    <th>
                      {row.label}
                      {row.isDifferent && (
                        <span style={{ display: 'block', fontSize: 10.5, color: '#a16207', fontWeight: 500 }}>
                          Diferencia detectada
                        </span>
                      )}
                    </th>
                    {row.values.map((val, idx) => (
                      <td key={idx}>{val}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Verificador de Compatibilidad Cruzada */}
      <div className="panel">
        <h2 style={{ margin: '0 0 6px 0', fontSize: 18 }}>
          Verificador de Compatibilidad (Comparador + Carrito)
        </h2>
        <p style={{ margin: '0 0 12px 0', fontSize: 13, color: '#475569' }}>
          Evalúa reglas cruzadas entre los componentes presentes en tu comparador y tu carrito actual
          (Socket CPU ↔ Placa Madre, DDR4 vs. DDR5, Longitud GPU ↔ Gabinete, Potencia PSU).
        </p>

        {compatChecks.length === 0 ? (
          <div className="alert alert-info">
            Agrega al menos dos tipos de componentes relacionados (ej. CPU + Tarjeta Madre, o GPU + Fuente de Poder)
            al comparador o carrito para ejecutar la validación automática.
          </div>
        ) : (
          <div style={{ display: 'grid', gap: 8 }}>
            {compatChecks.map((chk, idx) => (
              <div key={idx} className={`alert ${chk.ok ? 'alert-ok' : 'alert-err'}`}>
                {chk.ok ? <CheckCircle2 size={17} /> : <AlertTriangle size={17} />}
                <div>
                  <strong>{chk.label}: </strong>
                  <span>{chk.detail}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
