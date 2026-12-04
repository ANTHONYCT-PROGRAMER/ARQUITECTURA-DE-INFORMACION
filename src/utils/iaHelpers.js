import { SUBCATEGORIES, TAXONOMY_SYNONYMS } from '../data/taxonomy.js';

export function getEffectivePrice(product) {
  return product.promoPrice != null ? product.promoPrice : product.price;
}

export function getDiscountPct(product) {
  if (product.promoPrice == null || product.promoPrice >= product.price) return 0;
  return Math.round(((product.price - product.promoPrice) / product.price) * 100);
}

export function getSubcategory(categoryId) {
  return SUBCATEGORIES.find((s) => s.id === categoryId) || null;
}

export function getFacetValue(product, key) {
  if (key === 'brand') return product.brand;
  return product.specs?.[key] ?? null;
}

// Lógica Baymard: OR dentro de una misma faceta, AND entre facetas distintas
export function filterProductsByFacets(products, activeFilters) {
  const activeKeys = Object.keys(activeFilters).filter((k) => activeFilters[k]?.length > 0);
  if (activeKeys.length === 0) return products;

  return products.filter((product) =>
    activeKeys.every((facetKey) => {
      const val = getFacetValue(product, facetKey);
      return val != null && activeFilters[facetKey].includes(val);
    })
  );
}

// Conteo dinámico por opción (simula qué quedaría si se selecciona esa opción)
export function getFacetOptionsWithCounts(allCategoryProducts, facetKey, activeFilters) {
  const otherFilters = { ...activeFilters };
  delete otherFilters[facetKey];
  const baseMatching = filterProductsByFacets(allCategoryProducts, otherFilters);

  const counts = {};
  allCategoryProducts.forEach((p) => {
    const val = getFacetValue(p, facetKey);
    if (val != null && !(val in counts)) counts[val] = 0;
  });

  baseMatching.forEach((p) => {
    const val = getFacetValue(p, facetKey);
    if (val != null) counts[val] = (counts[val] || 0) + 1;
  });

  return Object.entries(counts)
    .map(([value, count]) => ({ value, count }))
    .sort((a, b) => a.value.localeCompare(b.value, 'es'));
}

// Buscador con resolución de vocabulario controlado y sinónimos (Actividad 4 NN/g)
export function searchCatalog(products, rawQuery) {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return { products: [], matchedCategory: null, resolvedSynonym: null };

  let matchedCategoryId = TAXONOMY_SYNONYMS[q] || null;
  let resolvedSynonym = matchedCategoryId ? q : null;

  if (!matchedCategoryId) {
    for (const [syn, catId] of Object.entries(TAXONOMY_SYNONYMS)) {
      if (q.includes(syn)) {
        matchedCategoryId = catId;
        resolvedSynonym = syn;
        break;
      }
    }
  }

  const matchedCatObj = matchedCategoryId ? getSubcategory(matchedCategoryId) : null;

  const hits = products.filter((p) => {
    const sub = getSubcategory(p.categoryId);
    const haystack = [
      p.name,
      p.brand,
      p.sku,
      p.mpn,
      p.gtin13,
      p.shortDesc,
      ...(p.tags || []),
      sub?.name || '',
      ...Object.values(p.specs || {}),
    ]
      .join(' ')
      .toLowerCase();

    if (haystack.includes(q)) return true;
    if (matchedCategoryId && p.categoryId === matchedCategoryId) return true;
    return false;
  });

  return {
    products: hits,
    matchedCategory: matchedCatObj,
    resolvedSynonym,
  };
}

// Verificador básico de compatibilidad cruzada entre componentes (Actividad 5 NN/g)
export function analyzeBuildCompatibility(items) {
  const cpus = items.filter((i) => i.categoryId === 'cpu');
  const mbs = items.filter((i) => i.categoryId === 'motherboard');
  const rams = items.filter((i) => i.categoryId === 'ram');
  const gpus = items.filter((i) => i.categoryId === 'gpu');
  const psus = items.filter((i) => i.categoryId === 'psu');
  const cases = items.filter((i) => i.categoryId === 'case');
  const coolers = items.filter((i) => i.categoryId === 'cooling');

  const checks = [];

  if (cpus.length && mbs.length) {
    const cpuSocket = cpus[0].compatibility?.socket;
    const mbSocket = mbs[0].compatibility?.socket;
    if (cpuSocket && mbSocket) {
      checks.push({
        ok: cpuSocket === mbSocket,
        label: 'Socket CPU ↔ Tarjeta Madre',
        detail:
          cpuSocket === mbSocket
            ? `Compatible (${cpuSocket})`
            : `Incompatibilidad: ${cpus[0].name} usa ${cpuSocket}, pero ${mbs[0].name} usa ${mbSocket}`,
      });
    }
  }

  if (mbs.length && rams.length) {
    const mbRam = mbs[0].compatibility?.ramType;
    const ramType = rams[0].compatibility?.ramType;
    if (mbRam && ramType) {
      checks.push({
        ok: mbRam === ramType,
        label: 'Memoria RAM ↔ Tarjeta Madre',
        detail:
          mbRam === ramType
            ? `Compatible (${ramType})`
            : `Incompatibilidad: la placa requiere ${mbRam} y la memoria seleccionada es ${ramType}`,
      });
    }
  }

  if (gpus.length && cases.length) {
    const gpuLen = gpus[0].compatibility?.gpuLengthMm;
    const caseMax = cases[0].compatibility?.maxGpuMm;
    if (gpuLen && caseMax) {
      checks.push({
        ok: gpuLen <= caseMax,
        label: 'Longitud GPU ↔ Gabinete',
        detail:
          gpuLen <= caseMax
            ? `Cabe holgadamente (${gpuLen} mm ≤ ${caseMax} mm máx.)`
            : `Conflicto físico: GPU de ${gpuLen} mm excede el máximo del gabinete (${caseMax} mm)`,
      });
    }
  }

  if (psus.length && (gpus.length || cpus.length)) {
    const psuW = psus[0].compatibility?.psuW || 0;
    const reqW = Math.max(gpus[0]?.compatibility?.minPsuW || 0, cpus[0]?.compatibility?.minPsuW || 0);
    if (reqW > 0) {
      checks.push({
        ok: psuW >= reqW,
        label: 'Potencia Fuente (PSU) ↔ GPU/CPU',
        detail:
          psuW >= reqW
            ? `Suficiente (${psuW} W ≥ ${reqW} W recomendados)`
            : `Potencia insuficiente: se recomiendan al menos ${reqW} W (PSU actual: ${psuW} W)`,
      });
    }
  }

  if (coolers.length && cpus.length) {
    const cpuSocket = cpus[0].compatibility?.socket;
    const supported = coolers[0].compatibility?.sockets || [];
    if (cpuSocket && supported.length) {
      const ok = supported.includes(cpuSocket);
      checks.push({
        ok,
        label: 'Refrigeración ↔ Socket CPU',
        detail: ok
          ? `Montaje compatible con ${cpuSocket}`
          : `El cooler no lista compatibilidad directa con ${cpuSocket}`,
      });
    }
  }

  return checks;
}

export function buildProductJsonLd(product, subcategory) {
  return {
    '@context': 'https://schema.org/',
    '@type': 'Product',
    name: product.name,
    description: product.shortDesc,
    sku: product.sku,
    mpn: product.mpn,
    gtin13: product.gtin13,
    brand: { '@type': 'Brand', name: product.brand },
    category: subcategory?.googleTaxonomy || 'Electronics',
    additionalProperty: Object.entries(product.specs || {}).map(([key, value]) => ({
      '@type': 'PropertyValue',
      name: subcategory?.specLabels?.[key] || key,
      value,
    })),
    offers: {
      '@type': 'Offer',
      priceCurrency: 'USD',
      price: getEffectivePrice(product).toFixed(2),
      ...(product.priceValidUntil ? { priceValidUntil: product.priceValidUntil } : {}),
      itemCondition: `https://schema.org/${product.itemCondition}`,
      availability: `https://schema.org/${product.availability}`,
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        merchantReturnDays: product.returnDays,
      },
    },
  };
}
