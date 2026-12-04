import React, { useState } from 'react';
import {
  Cpu,
  CircuitBoard,
  MonitorPlay,
  MemoryStick,
  HardDrive,
  Zap,
  Box,
  Fan,
  Monitor,
  Keyboard,
  Mouse,
  Headphones,
  Wifi,
  Cable,
} from 'lucide-react';

const ICON_MAP = {
  cpu: Cpu,
  motherboard: CircuitBoard,
  gpu: MonitorPlay,
  ram: MemoryStick,
  storage: HardDrive,
  psu: Zap,
  case: Box,
  cooling: Fan,
  monitor: Monitor,
  keyboard: Keyboard,
  mouse: Mouse,
  audio: Headphones,
  network: Wifi,
  cables: Cable,
};

export function CategoryIcon({ categoryId, size = 20 }) {
  const Icon = ICON_MAP[categoryId] || Cpu;
  return <Icon size={size} />;
}

export function ProductVisual({ product, size = 'md' }) {
  const [imgError, setImgError] = useState(false);
  const Icon = ICON_MAP[product.categoryId] || Cpu;
  const isLg = size === 'lg';

  if (product.image && !imgError) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width: '100%' }}>
        <div className={isLg ? 'pdp-photo-box' : 'product-photo-box'}>
          <img
            src={product.image}
            alt={product.name}
            className={isLg ? 'pdp-photo-img' : 'product-photo-img'}
            loading="lazy"
            onError={() => setImgError(true)}
          />
        </div>
        <div className="product-photo-caption">
          <span style={{ fontWeight: 700, color: '#0369a1', textTransform: 'uppercase' }}>
            {product.brand}
          </span>
          <span className="product-sku">{product.sku}</span>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div
        style={{
          width: isLg ? 76 : 48,
          height: isLg ? 76 : 48,
          borderRadius: 10,
          background: 'linear-gradient(135deg, #e0f2fe 0%, #f1f5f9 100%)',
          border: '1px solid #bae6fd',
          color: '#0369a1',
          display: 'grid',
          placeItems: 'center',
          flexShrink: 0,
        }}
      >
        <Icon size={isLg ? 46 : 30} />
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: '#0369a1', textTransform: 'uppercase' }}>
          {product.brand}
        </div>
        <div className="product-sku">{product.sku}</div>
      </div>
    </div>
  );
}
