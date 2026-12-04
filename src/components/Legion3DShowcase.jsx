import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Play, Pause, RotateCw } from 'lucide-react';

function createScreenTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');

  // Fondo degradado Legion
  const grad = ctx.createLinearGradient(0, 0, 512, 320);
  grad.addColorStop(0, '#020617');
  grad.addColorStop(0.55, '#0f172a');
  grad.addColorStop(1, '#0c4a6e');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 320);

  // Grilla sutil
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
  ctx.lineWidth = 1;
  for (let x = 0; x < 512; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 320);
    ctx.stroke();
  }
  for (let y = 0; y < 320; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Anillo decorativo estilo Legion
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(256, 138, 62, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(168, 85, 247, 0.75)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(256, 138, 72, 0.4, Math.PI * 1.65);
  ctx.stroke();

  // Texto central
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 34px Segoe UI, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('LENOVO LEGION', 256, 146);

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 14px Segoe UI, Arial, sans-serif';
  ctx.fillText('MAGITECHNOLOGY EDITION · RTX SERIES', 256, 174);

  // Barra inferior simulada
  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.fillRect(28, 250, 456, 42);
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
  ctx.strokeRect(28, 250, 456, 42);

  ctx.fillStyle = '#7dd3fc';
  ctx.font = '600 13px Consolas, monospace';
  ctx.textAlign = 'left';
  ctx.fillText('GPU: RTX 4080  |  CPU: RYZEN 7  |  240Hz QHD+', 44, 276);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createLidLogoTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 480;
  const ctx = canvas.getContext('2d');

  // Acabado metálico cepillado oscuro estilo Legion
  const grad = ctx.createLinearGradient(0, 0, 768, 480);
  grad.addColorStop(0, '#141923');
  grad.addColorStop(0.5, '#1e2533');
  grad.addColorStop(1, '#111620');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 768, 480);

  // Líneas de cepillado sutiles
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.025)';
  ctx.lineWidth = 1;
  for (let y = 0; y < 480; y += 4) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(768, y);
    ctx.stroke();
  }

  // Etiqueta metálica "LENOVO" en la esquina superior izquierda (característica de Legion)
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(36, 36, 132, 38);
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, 132, 38);
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 21px Segoe UI, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('LENOVO', 102, 62);

  // Símbolo Y estilizado + LEGION en el centro
  ctx.save();
  ctx.translate(384, 195);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 8;
  ctx.shadowColor = '#38bdf8';
  ctx.shadowBlur = 18;
  ctx.beginPath();
  ctx.arc(0, 0, 56, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 44);
  ctx.moveTo(0, 0);
  ctx.lineTo(-35, -32);
  ctx.moveTo(0, 0);
  ctx.lineTo(35, -32);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 46px Segoe UI, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('L E G I O N', 384, 312);

  // Marca de la tienda en la parte inferior de la tapa
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 24px Segoe UI, Arial, sans-serif';
  ctx.fillText('MAGItechnology', 384, 418);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 13px Segoe UI, Arial, sans-serif';
  ctx.fillText('PRO HARDWARE & GAMING EDITION', 384, 444);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildLegionLaptop() {
  const laptop = new THREE.Group();

  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x1c212b,
    metalness: 0.72,
    roughness: 0.32,
  });
  const darkDeckMat = new THREE.MeshStandardMaterial({
    color: 0x11151c,
    metalness: 0.45,
    roughness: 0.55,
  });
  const keyMat = new THREE.MeshStandardMaterial({
    color: 0x0b0e14,
    metalness: 0.25,
    roughness: 0.6,
  });
  const rgbCyanMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 1.5,
    roughness: 0.2,
  });
  const rgbPurpleMat = new THREE.MeshStandardMaterial({
    color: 0xa855f7,
    emissive: 0x7e22ce,
    emissiveIntensity: 1.2,
    roughness: 0.2,
  });

  // Base principal (3.2 x 0.14 x 2.25)
  const baseGeo = new THREE.BoxGeometry(3.2, 0.14, 2.25);
  const baseMesh = new THREE.Mesh(baseGeo, bodyMat);
  baseMesh.position.y = 0.07;
  laptop.add(baseMesh);

  // Saliente térmico trasero típico de Lenovo Legion
  const rearShelfGeo = new THREE.BoxGeometry(3.16, 0.16, 0.36);
  const rearShelf = new THREE.Mesh(rearShelfGeo, darkDeckMat);
  rearShelf.position.set(0, 0.08, -1.16);
  laptop.add(rearShelf);

  // Franja RGB trasera + ventilación
  const rearLedGeo = new THREE.BoxGeometry(2.7, 0.035, 0.04);
  const rearLed = new THREE.Mesh(rearLedGeo, rgbCyanMat);
  rearLed.position.set(0, 0.09, -1.345);
  laptop.add(rearLed);

  // Tira RGB frontal inferior
  const frontLedGeo = new THREE.BoxGeometry(2.3, 0.025, 0.03);
  const frontLed = new THREE.Mesh(frontLedGeo, rgbPurpleMat);
  frontLed.position.set(0, 0.03, 1.12);
  laptop.add(frontLed);

  // Bandeja retroiluminada del teclado
  const kbBackGeo = new THREE.BoxGeometry(2.86, 0.015, 1.05);
  const kbBack = new THREE.Mesh(kbBackGeo, rgbCyanMat);
  kbBack.position.set(0, 0.143, -0.24);
  laptop.add(kbBack);

  // Teclas en filas
  const keyGeo = new THREE.BoxGeometry(0.165, 0.024, 0.155);
  for (let row = 0; row < 5; row += 1) {
    for (let col = 0; col < 14; col += 1) {
      const key = new THREE.Mesh(keyGeo, keyMat);
      key.position.set(-1.26 + col * 0.194, 0.152, -0.64 + row * 0.195);
      laptop.add(key);
    }
  }

  // Botón de encendido Legion iluminado
  const powerBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.02, 20), rgbCyanMat);
  powerBtn.position.set(0, 0.146, -0.87);
  laptop.add(powerBtn);

  // Trackpad desplazado levemente a la izquierda (característico de Legion)
  const trackpad = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.01, 0.64), darkDeckMat);
  trackpad.position.set(-0.22, 0.143, 0.66);
  laptop.add(trackpad);

  // Grupo de la tapa / pantalla articulada sobre las bisagras traseras
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.15, -0.96);
  lidPivot.rotation.x = -0.32; // Abierta ~108°

  const screenTex = createScreenTexture();
  const lidLogoTex = createLidLogoTexture();

  // Marco de la tapa
  const lidBackGeo = new THREE.BoxGeometry(3.18, 2.02, 0.075);
  const lidBody = new THREE.Mesh(lidBackGeo, bodyMat);
  lidBody.position.set(0, 1.01, 0);
  lidPivot.add(lidBody);

  // Panel frontal (pantalla)
  const screenMat = new THREE.MeshStandardMaterial({
    map: screenTex,
    emissiveMap: screenTex,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 0.72,
    roughness: 0.2,
  });
  const screenPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.98, 1.82), screenMat);
  screenPlane.position.set(0, 1.01, 0.04);
  lidPivot.add(screenPlane);

  // Cara trasera con marca LENOVO LEGION + MAGItechnology
  const lidLogoMat = new THREE.MeshStandardMaterial({
    map: lidLogoTex,
    emissiveMap: lidLogoTex,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 0.65,
    metalness: 0.55,
    roughness: 0.35,
  });
  const lidBackPlane = new THREE.Mesh(new THREE.PlaneGeometry(3.12, 1.96), lidLogoMat);
  lidBackPlane.position.set(0, 1.01, -0.04);
  lidBackPlane.rotation.y = Math.PI;
  lidPivot.add(lidBackPlane);

  // Bisagras metálicas
  const hingeGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.36, 16);
  hingeGeo.rotateZ(Math.PI / 2);
  const hingeL = new THREE.Mesh(hingeGeo, darkDeckMat);
  hingeL.position.set(-1.1, 0, 0);
  const hingeR = new THREE.Mesh(hingeGeo, darkDeckMat);
  hingeR.position.set(1.1, 0, 0);
  lidPivot.add(hingeL, hingeR);

  laptop.add(lidPivot);

  return { laptop, lidPivot, screenTex, lidLogoTex };
}

export default function Legion3DShowcase() {
  const mountRef = useRef(null);
  const [orbitActive, setOrbitActive] = useState(true);
  const orbitRef = useRef(true);
  const dragRef = useRef({ dragging: false, lastX: 0, yawOffset: 0 });

  useEffect(() => {
    orbitRef.current = orbitActive;
  }, [orbitActive]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 300;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 2.25, 5.45);
    camera.lookAt(0, 0.72, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Iluminación de estudio hardware
    const ambient = new THREE.AmbientLight(0xdbeafe, 1.15);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimCyan = new THREE.PointLight(0x38bdf8, 4.5, 16);
    rimCyan.position.set(-3.5, 2.5, -3);
    scene.add(rimCyan);

    const rimPurple = new THREE.PointLight(0xa855f7, 3.2, 16);
    rimPurple.position.set(3.5, 2.0, 2.5);
    scene.add(rimPurple);

    // Plataforma circular fija bajo la laptop
    const baseRadius = 1.85;
    const ringGeo = new THREE.RingGeometry(baseRadius - 0.04, baseRadius + 0.04, 64);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.48,
      side: THREE.DoubleSide,
    });
    const orbitRing = new THREE.Mesh(ringGeo, ringMat);
    orbitRing.position.y = -0.25;
    scene.add(orbitRing);

    const outerRingGeo = new THREE.RingGeometry(baseRadius + 0.28, baseRadius + 0.31, 64);
    outerRingGeo.rotateX(-Math.PI / 2);
    const outerRing = new THREE.Mesh(
      outerRingGeo,
      new THREE.MeshBasicMaterial({
        color: 0x94a3b8,
        transparent: true,
        opacity: 0.25,
        side: THREE.DoubleSide,
      })
    );
    outerRing.position.y = -0.25;
    scene.add(outerRing);

    const { laptop, screenTex, lidLogoTex } = buildLegionLaptop();
    laptop.scale.setScalar(0.92);
    scene.add(laptop);

    let animId = 0;
    let angle = 0;
    let lastTime = performance.now();

    const animate = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (orbitRef.current && !dragRef.current.dragging) {
        angle += dt * 0.85;
      }

      // Giro continuo sobre su propio eje central (en un mismo punto)
      laptop.position.x = 0;
      laptop.position.z = 0;
      laptop.position.y = Math.sin(angle * 2) * 0.05;
      laptop.rotation.y = angle + dragRef.current.yawOffset;

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 300;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      screenTex.dispose();
      lidLogoTex.dispose();
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handlePointerDown = (e) => {
    dragRef.current.dragging = true;
    dragRef.current.lastX = e.clientX;
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.dragging) return;
    const dx = e.clientX - dragRef.current.lastX;
    dragRef.current.lastX = e.clientX;
    dragRef.current.yawOffset += dx * 0.012;
  };

  const handlePointerUp = () => {
    dragRef.current.dragging = false;
  };

  return (
    <div className="legion-3d-card">
      <div className="legion-3d-badge">
        <span>Modelo 3D Interactivo · Lenovo Legion (Giro 360°)</span>
      </div>
      <div
        ref={mountRef}
        className="legion-3d-canvas"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        title="Arrastra horizontalmente para girar el modelo"
      />
      <div className="legion-3d-controls">
        <button
          type="button"
          className="btn btn-outline-light btn-sm"
          onClick={() => setOrbitActive((v) => !v)}
        >
          {orbitActive ? <Pause size={13} /> : <Play size={13} />}
          {orbitActive ? 'Pausar giro' : 'Reanudar giro'}
        </button>
        <button
          type="button"
          className="btn btn-outline-light btn-sm"
          onClick={() => {
            dragRef.current.yawOffset = 0;
          }}
        >
          <RotateCw size={13} /> Centrar ángulo
        </button>
      </div>
    </div>
  );
}
