import React from 'react';
import { SUBCATEGORIES } from '../data/taxonomy';

export default function Footer({ navigate }) {
  const compSubs = SUBCATEGORIES.filter((s) => s.parentId === 'componentes');
  const periphSubs = SUBCATEGORIES.filter((s) => s.parentId === 'complementos');

  return (
    <footer className="fat-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>MAGItechnology</h4>
            <p style={{ fontSize: 13, color: '#94a3b8', margin: '0 0 10px 0' }}>
              Tienda virtual de componentes de cómputo y complementos diseñada sobre la Arquitectura de
              la Información de Nielsen Norman Group (NN/g), Baymard Institute y Schema.org.
            </p>
          </div>

          <div>
            <h4>Componentes de Cómputo</h4>
            <ul>
              {compSubs.map((s) => (
                <li key={s.id}>
                  <button onClick={() => navigate({ page: 'category', categoryId: s.id })}>
                    {s.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Complementos y Periféricos</h4>
            <ul>
              {periphSubs.map((s) => (
                <li key={s.id}>
                  <button onClick={() => navigate({ page: 'category', categoryId: s.id })}>
                    {s.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Herramientas, Ofertas y Soporte</h4>
            <ul>
              <li>
                <button onClick={() => navigate({ page: 'compare' })}>Comparador de Productos</button>
              </li>
              <li>
                <button onClick={() => navigate({ page: 'promotions' })}>Promociones y Combos</button>
              </li>
              <li>
                <button onClick={() => navigate({ page: 'checkout' })}>Carrito y Compra en Línea</button>
              </li>
              <li>
                <button onClick={() => navigate({ page: 'support', tab: 'cuenta' })}>Mi Cuenta y Lista</button>
              </li>
              <li>
                <button onClick={() => navigate({ page: 'support', tab: 'garantias' })}>
                  Garantías y Devoluciones
                </button>
              </li>
              <li>
                <button onClick={() => navigate({ page: 'support', tab: 'envios' })}>
                  Envíos y Métodos de Pago
                </button>
              </li>
              <li>
                <button onClick={() => navigate({ page: 'support', tab: 'ayuda' })}>
                  Guías de Compatibilidad
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 MAGItechnology · Proyecto SIS310 IHC</span>
          <span>Arquitectura de Información: NN/g (5 Actividades) · Baymard UX · Schema.org</span>
        </div>
      </div>
    </footer>
  );
}
