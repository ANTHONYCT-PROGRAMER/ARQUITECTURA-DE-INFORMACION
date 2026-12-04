import React, { useState } from 'react';
import {
  ChevronRight,
  Trash2,
  CheckCircle2,
  Truck,
  CreditCard,
  ShieldCheck,
} from 'lucide-react';
import { PROMO_COUPONS } from '../data/catalog';
import { getEffectivePrice } from '../utils/iaHelpers';

export default function CheckoutView({
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  navigate,
  onOrderComplete,
  lastOrder,
}) {
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponMsg, setCouponMsg] = useState('');
  const [shippingMode, setShippingMode] = useState('standard');

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    paymentMethod: 'card',
  });
  const [orderDone, setOrderDone] = useState(null);

  const subtotal = cartItems.reduce(
    (acc, item) => acc + (item.unitPrice ?? getEffectivePrice(item.product)) * item.qty,
    0
  );

  const baseShipping = cartItems.reduce(
    (max, item) => Math.max(max, item.product?.shippingCost || 0),
    0
  );
  const shippingCost =
    cartItems.length === 0
      ? 0
      : appliedCoupon?.freeShipping
        ? 0
        : shippingMode === 'express'
          ? 12
          : baseShipping;

  const discountAmount = appliedCoupon?.discountPct
    ? (subtotal * appliedCoupon.discountPct) / 100
    : 0;
  const total = Math.max(0, subtotal - discountAmount + shippingCost);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    const found = PROMO_COUPONS[code];
    if (!found) {
      setAppliedCoupon(null);
      setCouponMsg('Cupón no válido. Prueba con MAGI10 o ENVIOFREE.');
    } else {
      setAppliedCoupon(found);
      setCouponMsg(`Cupón aplicado: ${found.description}`);
    }
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    const order = {
      orderId: `MAGI-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleString('es-ES'),
      customer: form,
      items: cartItems,
      total: total.toFixed(2),
      shippingMode,
    };
    setOrderDone(order);
    onOrderComplete(order);
    onClearCart();
  };

  const shownOrder = orderDone || lastOrder;

  if (orderDone) {
    return (
      <div className="container">
        <div className="breadcrumbs">
          <button onClick={() => navigate({ page: 'home' })}>Inicio</button>
          <ChevronRight size={13} />
          <span>Confirmación de Pedido</span>
        </div>

        <div className="panel" style={{ maxWidth: 720, margin: '12px auto', display: 'grid', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#059669' }}>
            <CheckCircle2 size={28} />
            <h1 style={{ margin: 0, fontSize: 22 }}>¡Pedido confirmado!</h1>
          </div>
          <p style={{ margin: 0, color: '#334155' }}>
            Tu orden <strong>{orderDone.orderId}</strong> ha sido registrada correctamente el {orderDone.date}.
          </p>
          <div className="alert alert-ok">
            <span>
              Estado actual: <strong>Preparando despacho</strong> · Comprobante enviado a{' '}
              <strong>{orderDone.customer.email}</strong> · Total pagado:{' '}
              <strong>${orderDone.total} USD</strong>.
            </span>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-primary" onClick={() => navigate({ page: 'home' })}>
              Seguir explorando catálogo
            </button>
            <button
              className="btn btn-outline"
              onClick={() => navigate({ page: 'support', tab: 'cuenta' })}
            >
              Ver en Mi Cuenta
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="breadcrumbs">
        <button onClick={() => navigate({ page: 'home' })}>Inicio</button>
        <ChevronRight size={13} />
        <span>Compra en Línea (Carrito y Checkout)</span>
      </div>

      <h1 style={{ margin: '4px 0 14px 0', fontSize: 24 }}>Compra en Línea (TAX-05)</h1>

      {cartItems.length === 0 ? (
        <div className="panel" style={{ textAlign: 'center', padding: 36 }}>
          <p style={{ margin: '0 0 14px 0', fontSize: 15, color: '#475569' }}>
            Tu carrito de compras está vacío.
          </p>
          {shownOrder && (
            <p style={{ margin: '0 0 14px 0', fontSize: 13, color: '#059669' }}>
              Último pedido registrado: <strong>{shownOrder.orderId}</strong> (${shownOrder.total} USD)
            </p>
          )}
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              className="btn btn-primary"
              onClick={() => navigate({ page: 'section', sectionId: 'componentes' })}
            >
              Explorar Componentes
            </button>
            <button className="btn btn-outline" onClick={() => navigate({ page: 'promotions' })}>
              Ver Promociones y Combos
            </button>
          </div>
        </div>
      ) : (
        <div className="pdp-grid" style={{ gridTemplateColumns: '1.35fr 1fr', alignItems: 'start' }}>
          {/* Carrito de compras */}
          <div className="panel" style={{ display: 'grid', gap: 12 }}>
            <h2 style={{ margin: 0, fontSize: 18 }}>1. Carrito de Compras</h2>
            {cartItems.map((item) => {
              const unit = item.unitPrice ?? getEffectivePrice(item.product);
              return (
                <div
                  key={item.key}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 12,
                    borderBottom: '1px solid #e2e8f0',
                    paddingBottom: 10,
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ minWidth: 200, flex: 1 }}>
                    <strong>{item.label || item.product.name}</strong>
                    <div className="product-sku">{item.product?.sku}</div>
                    <div style={{ fontSize: 12, color: '#059669' }}>
                      {item.product?.availability === 'PreOrder' ? 'Preventa' : 'Stock verificado'}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <button
                      className="btn btn-outline btn-sm"
                      onClick={() => onUpdateQty(item.key, item.qty - 1)}
                    >
                      -
                    </button>
                    <strong>{item.qty}</strong>
                    <button
                      className="btn btn-outline btn-sm"
                      onClick={() => onUpdateQty(item.key, item.qty + 1)}
                    >
                      +
                    </button>
                  </div>
                  <div style={{ minWidth: 90, textAlign: 'right' }}>
                    <strong>${(unit * item.qty).toFixed(2)}</strong>
                  </div>
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => onRemoveItem(item.key)}
                    aria-label="Eliminar del carrito"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              );
            })}

            {/* Cupón promocional */}
            <form onSubmit={handleApplyCoupon} style={{ display: 'flex', gap: 8, marginTop: 6 }}>
              <input
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="Cupón (ej. MAGI10 o ENVIOFREE)"
                style={{ flex: 1, padding: '8px 10px', borderRadius: 6, border: '1px solid #cbd5e1' }}
              />
              <button type="submit" className="btn btn-outline btn-sm">
                Aplicar cupón
              </button>
            </form>
            {couponMsg && (
              <div style={{ fontSize: 12.5, color: appliedCoupon ? '#059669' : '#dc2626' }}>
                {couponMsg}
              </div>
            )}
          </div>

          {/* Resumen y Checkout */}
          <form className="panel" onSubmit={handleCheckoutSubmit} style={{ display: 'grid', gap: 12 }}>
            <h2 style={{ margin: 0, fontSize: 18 }}>2. Finalización de Compra (Checkout)</h2>

            <div style={{ background: '#f8fafc', padding: 12, borderRadius: 8, fontSize: 13.5, display: 'grid', gap: 6 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Subtotal</span>
                <strong>${subtotal.toFixed(2)} USD</strong>
              </div>
              {discountAmount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#059669' }}>
                  <span>Descuento ({appliedCoupon.code})</span>
                  <strong>-${discountAmount.toFixed(2)} USD</strong>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Envío ({shippingMode === 'express' ? 'Exprés 24h' : 'Estándar 24-48h'})</span>
                <strong>{shippingCost === 0 ? 'Gratis' : `$${shippingCost.toFixed(2)} USD`}</strong>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  borderTop: '1px solid #cbd5e1',
                  paddingTop: 8,
                  fontSize: 16,
                }}
              >
                <strong>Total</strong>
                <strong>${total.toFixed(2)} USD</strong>
              </div>
            </div>

            <label style={{ display: 'grid', gap: 4, fontSize: 13 }}>
              <span>Modalidad de entrega</span>
              <select
                value={shippingMode}
                onChange={(e) => setShippingMode(e.target.value)}
                style={{ padding: '8px 10px', borderRadius: 6, border: '1px solid #cbd5e1' }}
              >
                <option value="standard">Envío estándar (24–48 h)</option>
                <option value="express">Envío exprés prioritario 24 h (+ $12.00)</option>
              </select>
            </label>

            <input
              required
              type="text"
              placeholder="Nombre completo / Razón social"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              style={{ padding: '8px 10px', borderRadius: 6, border: '1px solid #cbd5e1' }}
            />
            <input
              required
              type="email"
              placeholder="Correo electrónico para comprobante"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              style={{ padding: '8px 10px', borderRadius: 6, border: '1px solid #cbd5e1' }}
            />
            <input
              required
              type="text"
              placeholder="Dirección de entrega"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              style={{ padding: '8px 10px', borderRadius: 6, border: '1px solid #cbd5e1' }}
            />
            <input
              required
              type="text"
              placeholder="Ciudad"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              style={{ padding: '8px 10px', borderRadius: 6, border: '1px solid #cbd5e1' }}
            />

            <label style={{ display: 'grid', gap: 4, fontSize: 13 }}>
              <span>Método de pago</span>
              <select
                value={form.paymentMethod}
                onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
                style={{ padding: '8px 10px', borderRadius: 6, border: '1px solid #cbd5e1' }}
              >
                <option value="card">Tarjeta de Crédito / Débito</option>
                <option value="transfer">Transferencia Bancaria Instantánea</option>
                <option value="wallet">Billetera Digital</option>
              </select>
            </label>

            <button type="submit" className="btn btn-primary">
              <CreditCard size={16} /> Confirmar y realizar compra
            </button>

            <div style={{ fontSize: 11.5, color: '#64748b', display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <Truck size={13} /> Envío asegurado
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <ShieldCheck size={13} /> 30 días de devolución
              </span>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
