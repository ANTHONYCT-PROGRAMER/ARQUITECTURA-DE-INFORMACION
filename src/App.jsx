import React, { useState } from 'react';
import { Scale } from 'lucide-react';
import { PRODUCTS } from './data/catalog';
import { getEffectivePrice } from './utils/iaHelpers';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import CategoryView from './components/CategoryView';
import ProductDetailView from './components/ProductDetailView';
import ComparatorView from './components/ComparatorView';
import PromotionsView from './components/PromotionsView';
import CheckoutView from './components/CheckoutView';
import SupportAccountView from './components/SupportAccountView';
import SearchResultsView from './components/SearchResultsView';

export default function App() {
  const [route, setRoute] = useState({ page: 'home' });
  const [searchQuery, setSearchQuery] = useState('');
  const [compareIds, setCompareIds] = useState(['cpu-amd-7800x3d', 'cpu-intel-14700k']);
  const [wishlistIds, setWishlistIds] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [lastOrder, setLastOrder] = useState(null);
  const [showIaBadges, setShowIaBadges] = useState(false);
  const [toast, setToast] = useState('');

  const notify = (msg) => {
    setToast(msg);
    window.clearTimeout(window.__magiToast);
    window.__magiToast = window.setTimeout(() => setToast(''), 2800);
  };

  const navigate = (nextRoute) => {
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenProduct = (productId) => {
    navigate({ page: 'product', productId });
  };

  const handleSearchSubmit = (q) => {
    const clean = q.trim();
    if (!clean) return;
    setSearchQuery(clean);
    navigate({ page: 'search', query: clean });
  };

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.key === product.id);
      if (existing) {
        return prev.map((i) => (i.key === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [
        ...prev,
        {
          key: product.id,
          product,
          label: product.name,
          unitPrice: getEffectivePrice(product),
          qty: 1,
        },
      ];
    });
    notify(`Agregado al carrito: ${product.name}`);
  };

  const handleAddBundleToCart = (bundle) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.key === bundle.id);
      if (existing) {
        return prev.map((i) => (i.key === bundle.id ? { ...i, qty: i.qty + 1 } : i));
      }
      const firstProd = PRODUCTS.find((p) => p.id === bundle.includedIds[0]);
      return [
        ...prev,
        {
          key: bundle.id,
          product: { ...firstProd, sku: bundle.sku, shippingCost: 0 },
          label: bundle.name,
          unitPrice: bundle.bundlePrice,
          qty: 1,
        },
      ];
    });
    notify(`Combo agregado al carrito: ${bundle.name}`);
  };

  const handleUpdateQty = (key, nextQty) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((i) => i.key !== key));
      return;
    }
    setCartItems((prev) => prev.map((i) => (i.key === key ? { ...i, qty: nextQty } : i)));
  };

  const handleRemoveCartItem = (key) => {
    setCartItems((prev) => prev.filter((i) => i.key !== key));
  };

  const handleToggleCompare = (product) => {
    setCompareIds((prev) => {
      if (prev.includes(product.id)) {
        return prev.filter((id) => id !== product.id);
      }
      const sameCatCount = prev.filter(
        (id) => PRODUCTS.find((p) => p.id === id)?.categoryId === product.categoryId
      ).length;
      if (sameCatCount >= 4) {
        notify('Máximo 4 productos de la misma categoría en el comparador.');
        return prev;
      }
      notify(`Agregado al comparador: ${product.name}`);
      return [...prev, product.id];
    });
  };

  const handleToggleWishlist = (productId) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const cartCount = cartItems.reduce((acc, i) => acc + i.qty, 0);
  const comparedProducts = PRODUCTS.filter((p) => compareIds.includes(p.id));

  return (
    <div>
      <Header
        route={route}
        navigate={navigate}
        searchQuery={searchQuery}
        onSearchSubmit={handleSearchSubmit}
        compareCount={compareIds.length}
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        showIaBadges={showIaBadges}
        onToggleIaBadges={() => setShowIaBadges((v) => !v)}
      />

      <main>
        {route.page === 'home' && (
          <HomeView
            navigate={navigate}
            onOpenProduct={handleOpenProduct}
            onAddToCart={handleAddToCart}
            onToggleCompare={handleToggleCompare}
            compareIds={compareIds}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlistIds}
            showIaBadges={showIaBadges}
          />
        )}

        {(route.page === 'section' || route.page === 'category') && (
          <CategoryView
            key={`${route.page}-${route.sectionId || route.categoryId || ''}`}
            mode={route.page}
            sectionId={route.sectionId}
            categoryId={route.categoryId}
            navigate={navigate}
            onOpenProduct={handleOpenProduct}
            onAddToCart={handleAddToCart}
            onToggleCompare={handleToggleCompare}
            compareIds={compareIds}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlistIds}
            showIaBadges={showIaBadges}
          />
        )}

        {route.page === 'product' && (
          <ProductDetailView
            productId={route.productId}
            navigate={navigate}
            onOpenProduct={handleOpenProduct}
            onAddToCart={handleAddToCart}
            onToggleCompare={handleToggleCompare}
            compareIds={compareIds}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlistIds}
            showIaBadges={showIaBadges}
          />
        )}

        {route.page === 'compare' && (
          <ComparatorView
            compareIds={compareIds}
            onToggleCompare={handleToggleCompare}
            onClearCompare={() => setCompareIds([])}
            onAddToCart={handleAddToCart}
            onOpenProduct={handleOpenProduct}
            cartItems={cartItems}
            navigate={navigate}
          />
        )}

        {route.page === 'promotions' && (
          <PromotionsView
            navigate={navigate}
            onOpenProduct={handleOpenProduct}
            onAddToCart={handleAddToCart}
            onAddBundleToCart={handleAddBundleToCart}
            onToggleCompare={handleToggleCompare}
            compareIds={compareIds}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlistIds}
            showIaBadges={showIaBadges}
          />
        )}

        {route.page === 'checkout' && (
          <CheckoutView
            cartItems={cartItems}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveCartItem}
            onClearCart={() => setCartItems([])}
            navigate={navigate}
            onOrderComplete={(order) => setLastOrder(order)}
            lastOrder={lastOrder}
          />
        )}

        {route.page === 'support' && (
          <SupportAccountView
            tab={route.tab}
            navigate={navigate}
            wishlistIds={wishlistIds}
            onOpenProduct={handleOpenProduct}
            onAddToCart={handleAddToCart}
            onToggleCompare={handleToggleCompare}
            compareIds={compareIds}
            onToggleWishlist={handleToggleWishlist}
            lastOrder={lastOrder}
            showIaBadges={showIaBadges}
          />
        )}

        {route.page === 'search' && (
          <SearchResultsView
            query={route.query}
            navigate={navigate}
            onOpenProduct={handleOpenProduct}
            onAddToCart={handleAddToCart}
            onToggleCompare={handleToggleCompare}
            compareIds={compareIds}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlistIds}
            showIaBadges={showIaBadges}
          />
        )}
      </main>

      {/* Bandeja flotante de comparación (Baymard: acceso rápido sin perder scroll) */}
      {comparedProducts.length > 0 && route.page !== 'compare' && (
        <div className="compare-tray">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700 }}>
            <Scale size={15} color="#38bdf8" /> Comparador ({comparedProducts.length}):
          </span>
          {comparedProducts.slice(0, 4).map((p) => (
            <span key={p.id} className="compare-chip">
              <span>{p.name}</span>
              <button onClick={() => handleToggleCompare(p)} title="Quitar">×</button>
            </span>
          ))}
          <button
            className="btn btn-primary btn-sm"
            onClick={() => navigate({ page: 'compare' })}
          >
            Comparar ahora
          </button>
        </div>
      )}

      {toast && (
        <div
          style={{
            position: 'fixed',
            top: 84,
            right: 20,
            background: '#0f172a',
            color: '#fff',
            padding: '10px 16px',
            borderRadius: 8,
            fontSize: 13,
            fontWeight: 600,
            boxShadow: '0 8px 20px rgba(15, 23, 42, 0.25)',
            zIndex: 70,
          }}
        >
          {toast}
        </div>
      )}

      <Footer navigate={navigate} />
    </div>
  );
}
