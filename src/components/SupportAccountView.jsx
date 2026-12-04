import React from 'react';
import { ChevronRight, ShieldCheck, Truck, HelpCircle, Heart } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { analyzeBuildCompatibility } from '../utils/iaHelpers';
import ProductCard from './ProductCard';

export default function SupportAccountView({
  tab = 'garantias',
  navigate,
  wishlistIds,
  onOpenProduct,
  onAddToCart,
  onToggleCompare,
  compareIds,
  onToggleWishlist,
  lastOrder,
  showIaBadges,
}) {
  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));
  const wishlistCompat = analyzeBuildCompatibility(wishlistProducts);

  return (
    <div className="container">
      <div className="breadcrumbs">
        <button onClick={() => navigate({ page: 'home' })}>Inicio</button>
        <ChevronRight size={13} />
        <span>Cuenta y Soporte al Cliente</span>
      </div>

      <div className="panel" style={{ marginBottom: 18 }}>
        <h1 style={{ margin: '0 0 8px 0', fontSize: 23 }}>Cuenta y Soporte al Cliente (TAX-06)</h1>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            className={`btn btn-sm ${tab === 'cuenta' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => navigate({ page: 'support', tab: 'cuenta' })}
          >
            <Heart size={14} /> Mi Cuenta y Lista de Armado ({wishlistProducts.length})
          </button>
          <button
            className={`btn btn-sm ${tab === 'garantias' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => navigate({ page: 'support', tab: 'garantias' })}
          >
            <ShieldCheck size={14} /> Garantías y Devoluciones
          </button>
          <button
            className={`btn btn-sm ${tab === 'envios' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => navigate({ page: 'support', tab: 'envios' })}
          >
            <Truck size={14} /> Envíos y Métodos de Pago
          </button>
          <button
            className={`btn btn-sm ${tab === 'ayuda' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => navigate({ page: 'support', tab: 'ayuda' })}
          >
            <HelpCircle size={14} /> Centro de Ayuda y Compatibilidad
          </button>
        </div>
      </div>

      {tab === 'cuenta' && (
        <div style={{ display: 'grid', gap: 18 }}>
          {lastOrder && (
            <div className="panel">
              <h2 style={{ margin: '0 0 8px 0', fontSize: 18 }}>Último Pedido Realizado</h2>
              <p style={{ margin: 0, fontSize: 13.5 }}>
                Orden <strong>{lastOrder.orderId}</strong> · Fecha: {lastOrder.date} · Total:{' '}
                <strong>${lastOrder.total} USD</strong> · Estado: <strong>Preparando despacho</strong>
              </p>
            </div>
          )}

          <div className="panel">
            <h2 style={{ margin: '0 0 6px 0', fontSize: 18 }}>Lista de Deseo / Armado Guardado</h2>
            <p style={{ margin: '0 0 12px 0', fontSize: 13, color: '#475569' }}>
              Guarda componentes candidatos para revisar su compatibilidad antes de comprar.
            </p>
            {wishlistCompat.length > 0 && (
              <div style={{ display: 'grid', gap: 8, marginBottom: 14 }}>
                {wishlistCompat.map((c, i) => (
                  <div key={i} className={`alert ${c.ok ? 'alert-ok' : 'alert-err'}`}>
                    <strong>{c.label}:</strong> {c.detail}
                  </div>
                ))}
              </div>
            )}
            {wishlistProducts.length === 0 ? (
              <p style={{ margin: 0, color: '#64748b', fontSize: 13.5 }}>
                No has guardado productos en tu lista todavía. Usa el icono de corazón en cualquier producto.
              </p>
            ) : (
              <div className="products-grid">
                {wishlistProducts.map((p) => (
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
      )}

      {tab === 'garantias' && (
        <div className="panel" style={{ display: 'grid', gap: 12 }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>Política de Garantías y Devoluciones (RMA)</h2>
          <p style={{ margin: 0, fontSize: 14, color: '#334155' }}>
            Todos los productos nuevos en MAGItechnology cuentan con <strong>30 días de devolución</strong> sin
            penalidad si el empaque permanece íntegro, más garantía oficial por fabricante de{' '}
            <strong>12 a 120 meses</strong> según la subcategoría (ej. fuentes RMx hasta 10 años, memorias RAM
            hasta 5 años, CPUs/placas base 3 años).
          </p>
          <div className="alert alert-info">
            Para iniciar un trámite RMA necesitas únicamente tu número de orden y el código SKU/MPN indicado en la ficha del producto.
          </div>
        </div>
      )}

      {tab === 'envios' && (
        <div className="panel" style={{ display: 'grid', gap: 12 }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>Envíos y Métodos de Pago</h2>
          <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14, color: '#334155', display: 'grid', gap: 6 }}>
            <li><strong>Envío Estándar (24–48 h):</strong> Gratuito en la mayoría de componentes principales o tarifa plana visible desde la ficha del producto.</li>
            <li><strong>Envío Exprés (24 h):</strong> Disponible en Checkout por $12.00 USD (gratis con cupón <code>ENVIOFREE</code>).</li>
            <li><strong>Medios de pago aceptados:</strong> Tarjetas de crédito/débito, transferencia bancaria instantánea y billeteras digitales.</li>
          </ul>
        </div>
      )}

      {tab === 'ayuda' && (
        <div className="panel" style={{ display: 'grid', gap: 12 }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>Centro de Ayuda y Guía Rápida de Compatibilidad</h2>
          <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14, color: '#334155', display: 'grid', gap: 8 }}>
            <li><strong>CPU + Tarjeta Madre:</strong> Verifica siempre que el <em>Socket</em> coincida (ej. AM5 con placas B650/B650E; LGA1700 con placas Z790).</li>
            <li><strong>Placa Madre + RAM:</strong> Comprueba la generación soportada (DDR5 no es intercambiable físicamente con DDR4).</li>
            <li><strong>GPU + Gabinete y Fuente (PSU):</strong> Revisa la longitud máxima en milímetros admitida por el gabinete y la potencia recomendada en Watts.</li>
            <li><strong>Monitor + Cable:</strong> Para 1440p a 165Hz o 4K a 120Hz utiliza DisplayPort 1.4 o HDMI 2.1 certificado.</li>
          </ul>
        </div>
      )}
    </div>
  );
}
