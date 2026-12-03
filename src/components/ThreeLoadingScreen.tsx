import { useEffect, useRef, useState } from 'react';
import {
  CanvasTexture,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  Shape,
  ShapeGeometry,
  SRGBColorSpace,
  TorusGeometry,
  WebGLRenderer,
} from 'three';

interface ThreeLoadingScreenProps {
  variant?: 'fullscreen' | 'inline';
  exiting?: boolean;
  label?: string;
}

function createRoundedSquareShape(size: number, radius: number): Shape {
  const half = size / 2;
  const r = Math.min(radius, half);
  const shape = new Shape();
  shape.moveTo(-half + r, -half);
  shape.lineTo(half - r, -half);
  shape.quadraticCurveTo(half, -half, half, -half + r);
  shape.lineTo(half, half - r);
  shape.quadraticCurveTo(half, half, half - r, half);
  shape.lineTo(-half + r, half);
  shape.quadraticCurveTo(-half, half, -half, half - r);
  shape.lineTo(-half, -half + r);
  shape.quadraticCurveTo(-half, -half, -half + r, -half);
  return shape;
}

function createFaviconFaceTexture(): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Exact reproduction of public/favicon.svg at 8x resolution (64 -> 512)
    ctx.scale(8, 8);

    // 1. Diagonal blue gradient background (#0091FF -> #0074D9)
    const grad = ctx.createLinearGradient(0, 0, 64, 64);
    grad.addColorStop(0, '#0091FF');
    grad.addColorStop(1, '#0074D9');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);

    // 2. Soft inner white disc (cx=32, cy=32, r=23, opacity=0.18)
    ctx.beginPath();
    ctx.arc(32, 32, 23, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
    ctx.fill();

    // 3. Exact Neon Lime graduation cap stroke (#E6F000)
    ctx.save();
    ctx.translate(12, 12);
    ctx.scale(1.6667, 1.6667);
    ctx.strokeStyle = '#E6F000';
    ctx.lineWidth = 2.15;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Tassel line: M22 10v6
    ctx.beginPath();
    ctx.moveTo(22, 10);
    ctx.lineTo(22, 16);
    ctx.stroke();

    // Diamond mortarboard: M2 10l10-5 10 5-10 5z
    ctx.beginPath();
    ctx.moveTo(2, 10);
    ctx.lineTo(12, 5);
    ctx.lineTo(22, 10);
    ctx.lineTo(12, 15);
    ctx.closePath();
    ctx.stroke();

    // Cap base: M6 12v5c3 3 9 3 12 0v-5
    ctx.beginPath();
    ctx.moveTo(6, 12);
    ctx.lineTo(6, 17);
    ctx.bezierCurveTo(9, 20, 15, 20, 18, 17);
    ctx.lineTo(18, 12);
    ctx.stroke();

    ctx.restore();
  }

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

function createContactShadowTexture(): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 118);
    grad.addColorStop(0, 'rgba(0, 116, 217, 0.22)');
    grad.addColorStop(0.55, 'rgba(30, 41, 59, 0.08)');
    grad.addColorStop(1, 'rgba(30, 41, 59, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const texture = new CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function normalizeShapeGeometryUvs(geometry: ShapeGeometry, size: number): void {
  const pos = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  const half = size / 2;
  for (let i = 0; i < pos.count; i += 1) {
    const u = (pos.getX(i) + half) / size;
    const v = (pos.getY(i) + half) / size;
    uv.setXY(i, u, v);
  }
  uv.needsUpdate = true;
}

export function ThreeLoadingScreen({
  variant = 'fullscreen',
  exiting = false,
  label = 'Memuat halaman...',
}: ThreeLoadingScreenProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const stageSize = variant === 'fullscreen' ? 184 : 136;

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    let renderer: WebGLRenderer | null = null;
    try {
      renderer = new WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(stageSize, stageSize);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.className = 'three-loader-canvas';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new Scene();
    const camera = new PerspectiveCamera(34, 1, 0.1, 40);
    camera.position.set(0, 0.25, 6.2);
    camera.lookAt(0, 0, 0);

    // Clean bright studio lighting matching design.md white canvas
    const hemiLight = new HemisphereLight(0xffffff, 0xdbeafe, 1.45);
    scene.add(hemiLight);

    const keyLight = new DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(3.5, 4.5, 5.5);
    scene.add(keyLight);

    const rimLight = new DirectionalLight(0x93c5fd, 0.85);
    rimLight.position.set(-4.2, -2.0, -3.5);
    scene.add(rimLight);

    // 1. 3D Extruded Rounded-Square LokaUji Favicon Badge
    const badgeSize = 1.9;
    const badgeRadius = 0.475; // Exact 16/64 = 0.25 ratio from favicon.svg
    const badgeDepth = 0.22;
    const bevelSize = 0.06;

    const badgeGroup = new Group();
    const roundedShape = createRoundedSquareShape(badgeSize, badgeRadius);

    const bodyGeo = new ExtrudeGeometry(roundedShape, {
      depth: badgeDepth,
      bevelEnabled: true,
      bevelThickness: bevelSize,
      bevelSize: bevelSize,
      bevelSegments: 5,
      curveSegments: 24,
    });
    bodyGeo.center();

    const bodyMat = new MeshStandardMaterial({
      color: 0x0074d9,
      roughness: 0.34,
      metalness: 0.14,
    });
    const bodyMesh = new Mesh(bodyGeo, bodyMat);
    badgeGroup.add(bodyMesh);

    // Crisp favicon vector face on front & back of 3D badge
    const faceSize = badgeSize * 0.965;
    const faceShape = createRoundedSquareShape(faceSize, badgeRadius * 0.96);
    const faceGeo = new ShapeGeometry(faceShape, 24);
    normalizeShapeGeometryUvs(faceGeo, faceSize);

    const faceTex = createFaviconFaceTexture();
    const faceMat = new MeshBasicMaterial({
      map: faceTex,
      transparent: true,
    });

    const faceOffsetZ = badgeDepth / 2 + bevelSize + 0.004;
    const frontFace = new Mesh(faceGeo, faceMat);
    frontFace.position.z = faceOffsetZ;
    badgeGroup.add(frontFace);

    const backFace = new Mesh(faceGeo, faceMat);
    backFace.position.z = -faceOffsetZ;
    backFace.rotation.y = Math.PI;
    badgeGroup.add(backFace);

    scene.add(badgeGroup);

    // 2. Single precision studio orbital ring (Electric Blue + subtle Lime accent arc)
    const orbitGroup = new Group();
    orbitGroup.rotation.x = Math.PI * 0.36;
    orbitGroup.rotation.y = -0.22;

    const blueArcGeo = new TorusGeometry(1.56, 0.022, 16, 96, Math.PI * 1.38);
    const blueArcMat = new MeshStandardMaterial({
      color: 0x0091ff,
      roughness: 0.28,
      metalness: 0.12,
    });
    const blueArc = new Mesh(blueArcGeo, blueArcMat);
    orbitGroup.add(blueArc);

    const limeArcGeo = new TorusGeometry(1.56, 0.026, 16, 48, Math.PI * 0.34);
    const limeArcMat = new MeshStandardMaterial({
      color: 0xe6f000,
      roughness: 0.3,
      metalness: 0.08,
    });
    const limeArc = new Mesh(limeArcGeo, limeArcMat);
    limeArc.rotation.z = Math.PI * 1.5;
    orbitGroup.add(limeArc);

    scene.add(orbitGroup);

    // 3. Soft grounded shadow under floating badge
    const shadowGeo = new PlaneGeometry(2.3, 2.3);
    const shadowTex = createContactShadowTexture();
    const shadowMat = new MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    const shadowMesh = new Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -1.48;
    scene.add(shadowMesh);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    const startMs = performance.now();

    if (prefersReduced) {
      // Static balanced 3D studio hero pose under reduced-motion preference
      badgeGroup.rotation.set(0.12, -0.35, 0);
      renderer.render(scene, camera);
    } else {
      const renderFrame = (nowMs: number) => {
        const t = (nowMs - startMs) * 0.001;
        badgeGroup.rotation.y = t * 1.35;
        badgeGroup.rotation.x = Math.sin(t * 1.4) * 0.1;
        const bob = Math.sin(t * 2.2) * 0.065;
        badgeGroup.position.y = bob;

        orbitGroup.rotation.z = -t * 0.9;

        const shadowScale = 1 - bob * 0.55;
        shadowMesh.scale.set(shadowScale, shadowScale, 1);

        renderer?.render(scene, camera);
        rafId = window.requestAnimationFrame(renderFrame);
      };
      rafId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      bodyGeo.dispose();
      bodyMat.dispose();
      faceGeo.dispose();
      faceMat.dispose();
      faceTex.dispose();
      blueArcGeo.dispose();
      blueArcMat.dispose();
      limeArcGeo.dispose();
      limeArcMat.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      renderer?.dispose();
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [stageSize]);

  return (
    <div
      className={`three-loader-shell ${
        variant === 'fullscreen' ? 'three-loader-fullscreen' : 'three-loader-inline'
      } ${exiting ? 'is-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={`LokaUji: ${label}`}
    >
      <div className="three-loader-card">
        <div
          className="three-loader-stage"
          style={{ width: `${stageSize}px`, height: `${stageSize}px` }}
        >
          {webglUnavailable ? (
            <div className="three-loader-fallback">
              <img
                src="/favicon.svg"
                alt="Logo LokaUji"
                width={variant === 'fullscreen' ? 76 : 60}
                height={variant === 'fullscreen' ? 76 : 60}
              />
            </div>
          ) : (
            <div ref={hostRef} className="three-loader-canvas-host" />
          )}
        </div>

        <div className="three-loader-copy">
          <div className="three-loader-brand">LokaUji</div>
          <div className="three-loader-label">{label}</div>
        </div>

        <div className="three-loader-bar" aria-hidden="true">
          <div className="three-loader-bar-fill" />
        </div>
      </div>
    </div>
  );
}
