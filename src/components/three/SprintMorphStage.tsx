import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  createBrushedMetalTexture,
  createFramePacer,
  createSoftGlowTexture,
  createStudioEnvironment,
  detectWebGLCapabilities,
  disposeObject3D,
} from './webglUtils';

interface SprintMorphStageProps {
  activeIndex: number;
  onSelectSprint: (index: number) => void;
}

const SPRINT_PRESETS = [
  { id: 0, code: '01', shortLabel: 'Websites', spec: 'Next.js / WordPress · $199' },
  { id: 1, code: '02', shortLabel: 'AI & n8n', spec: 'Autonomous Flows · $149' },
  { id: 2, code: '03', shortLabel: 'SaaS MVP', spec: 'Prototype / Micro-SaaS · $249' },
  { id: 3, code: '04', shortLabel: 'Tech SEO', spec: 'CWV & Schema · $149' },
];

/**
 * Interactive 3D architectural stage paired with the 4 Fixed-Scope Sprints Under $500.
 * Smoothly morphs between four multi-part procedural sculptures as the user hovers
 * or clicks any sprint card, with full drag-to-inspect orbit control.
 */
export function SprintMorphStage({
  activeIndex,
  onSelectSprint,
}: SprintMorphStageProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const activeIndexRef = useRef(activeIndex);
  const reducedMotionRenderRef = useRef<((idx: number) => void) | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  activeIndexRef.current = activeIndex;

  useEffect(() => {
    reducedMotionRenderRef.current?.(activeIndex);
  }, [activeIndex]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const caps = detectWebGLCapabilities();
    if (!caps.supported) {
      setWebglUnavailable(true);
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = caps.isSoftwareGl;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = false;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.style.touchAction = 'pan-y';
    container.appendChild(renderer.domElement);

    // Scene & Studio Environment
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#070d33');
    scene.fog = new THREE.FogExp2('#070d33', 0.068);

    const studioEnv = createStudioEnvironment(renderer);
    scene.environment = studioEnv.envTexture;
    scene.environmentIntensity = 0.9;

    const camera = new THREE.PerspectiveCamera(
      34,
      (container.clientWidth || 600) / (container.clientHeight || 520),
      0.1,
      50
    );
    camera.position.set(0, 0.95, 6.4);
    camera.lookAt(0, 0, 0);

    // Studio 3-point lighting
    const hemi = new THREE.HemisphereLight('#dbeafe', '#0a123f', 0.65);
    scene.add(hemi);

    const key = new THREE.DirectionalLight('#f8fafc', 2.4);
    key.position.set(4.5, 6.2, 4.5);
    scene.add(key);

    const rim = new THREE.DirectionalLight('#3b82f6', 2.6);
    rim.position.set(-5.0, 2.5, -4.0);
    scene.add(rim);

    const underFill = new THREE.PointLight('#2563eb', 2.8, 12, 1.8);
    underFill.position.set(0, -1.8, 2.2);
    scene.add(underFill);

    // Materials with clear roughness & metalness contrast
    const brushedTex = createBrushedMetalTexture();
    const pedestalGlowTex = createSoftGlowTexture(
      'rgba(37, 99, 235, 0.36)',
      'rgba(40, 51, 196, 0.12)',
      'rgba(7, 13, 51, 0)'
    );

    const titaniumMat = new THREE.MeshStandardMaterial({
      color: '#101d4f',
      metalness: 0.88,
      roughness: 0.24,
      roughnessMap: brushedTex,
    });

    const matteSlateMat = new THREE.MeshStandardMaterial({
      color: '#1e293b',
      metalness: 0.42,
      roughness: 0.62,
    });

    const silverMat = new THREE.MeshStandardMaterial({
      color: '#e2e8f0',
      metalness: 0.92,
      roughness: 0.16,
    });

    const cobaltMat = new THREE.MeshStandardMaterial({
      color: '#2563eb',
      metalness: 0.68,
      roughness: 0.26,
      emissive: '#1d4ed8',
      emissiveIntensity: 0.4,
    });

    const emissiveAccentMat = new THREE.MeshStandardMaterial({
      color: '#93c5fd',
      emissive: '#3b82f6',
      emissiveIntensity: 1.55,
      roughness: 0.15,
      metalness: 0.2,
    });

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: '#1d4ed8',
      metalness: 0.08,
      roughness: 0.09,
      ior: 1.48,
      thickness: 0.45,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      transmission: isSoftwareGl ? 0 : 0.72,
      transparent: true,
      opacity: isSoftwareGl ? 0.38 : 0.9,
    });

    // Grounded Architectural Turntable Pedestal
    const pedestalGroup = new THREE.Group();
    pedestalGroup.position.y = -1.65;
    scene.add(pedestalGroup);

    const baseRing = new THREE.Mesh(
      new THREE.CylinderGeometry(2.05, 2.22, 0.12, 48),
      matteSlateMat
    );
    pedestalGroup.add(baseRing);

    const baseAccentRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.05, 0.014, 12, 64),
      cobaltMat
    );
    baseAccentRing.rotation.x = Math.PI / 2;
    baseAccentRing.position.y = 0.065;
    pedestalGroup.add(baseAccentRing);

    const pedestalGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 4.4),
      new THREE.MeshBasicMaterial({
        map: pedestalGlowTex,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    pedestalGlow.rotation.x = -Math.PI / 2;
    pedestalGlow.position.y = 0.07;
    pedestalGroup.add(pedestalGlow);

    // Master Turntable Group (drag-rotatable)
    const turntable = new THREE.Group();
    scene.add(turntable);

    // =========================================================================
    // SCULPTURE 0: Business Websites (Layered Responsive Viewport Rig)
    // =========================================================================
    const webGroup = new THREE.Group();
    const desktopFrame = new THREE.Mesh(
      new THREE.BoxGeometry(2.65, 1.72, 0.09),
      titaniumMat
    );
    webGroup.add(desktopFrame);

    const desktopGlass = new THREE.Mesh(
      new THREE.BoxGeometry(2.5, 1.56, 0.04),
      glassMat
    );
    desktopGlass.position.z = 0.05;
    webGroup.add(desktopGlass);

    // Top browser header bar
    const navBar = new THREE.Mesh(
      new THREE.BoxGeometry(2.34, 0.18, 0.05),
      matteSlateMat
    );
    navBar.position.set(0, 0.62, 0.11);
    webGroup.add(navBar);

    const navAccent = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.08, 0.055),
      cobaltMat
    );
    navAccent.position.set(0.84, 0.62, 0.12);
    webGroup.add(navAccent);

    // Hero headline slab + 3 modular bento content tiles
    const heroCard = new THREE.Mesh(
      new THREE.BoxGeometry(1.32, 0.56, 0.06),
      silverMat
    );
    heroCard.position.set(-0.46, 0.1, 0.14);
    webGroup.add(heroCard);

    const heroVisualTile = new THREE.Mesh(
      new THREE.BoxGeometry(0.86, 0.56, 0.09),
      cobaltMat
    );
    heroVisualTile.position.set(0.72, 0.1, 0.17);
    webGroup.add(heroVisualTile);

    const subTileGeo = new THREE.BoxGeometry(0.7, 0.36, 0.055);
    for (let i = 0; i < 3; i++) {
      const tile = new THREE.Mesh(subTileGeo, i === 1 ? cobaltMat : matteSlateMat);
      tile.position.set(-0.76 + i * 0.76, -0.46, 0.13 + i * 0.015);
      webGroup.add(tile);
    }

    // Floating companion Mobile Viewport Card
    const mobileGroup = new THREE.Group();
    mobileGroup.position.set(1.22, -0.28, 0.48);
    mobileGroup.rotation.y = -0.22;
    const mobileBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 1.24, 0.08),
      titaniumMat
    );
    const mobileScreen = new THREE.Mesh(
      new THREE.BoxGeometry(0.58, 1.1, 0.04),
      glassMat
    );
    mobileScreen.position.z = 0.045;
    const mobileCta = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.16, 0.05),
      emissiveAccentMat
    );
    mobileCta.position.set(0, -0.26, 0.08);
    mobileGroup.add(mobileBody, mobileScreen, mobileCta);
    webGroup.add(mobileGroup);

    turntable.add(webGroup);

    // =========================================================================
    // SCULPTURE 1: AI & n8n Automation (Neural Pipeline Graph + Flowing Pulses)
    // =========================================================================
    const aiGroup = new THREE.Group();

    // Central hexagonal processor core
    const coreHub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.58, 0.58, 0.34, 6),
      titaniumMat
    );
    coreHub.rotation.x = Math.PI / 2;
    aiGroup.add(coreHub);

    const coreHalo = new THREE.Mesh(
      new THREE.TorusGeometry(0.66, 0.025, 12, 48),
      emissiveAccentMat
    );
    aiGroup.add(coreHalo);

    const coreCrystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.28, 0),
      cobaltMat
    );
    coreCrystal.position.z = 0.24;
    aiGroup.add(coreCrystal);

    const nodePositions = [
      new THREE.Vector3(-1.42, 0.78, 0.22),
      new THREE.Vector3(1.44, 0.68, -0.24),
      new THREE.Vector3(-1.26, -0.82, -0.28),
      new THREE.Vector3(1.32, -0.76, 0.32),
    ];

    const aiCurves: THREE.CatmullRomCurve3[] = [];
    const pulseMeshes: THREE.Mesh[] = [];
    const nodeBoxGeo = new THREE.BoxGeometry(0.42, 0.42, 0.22);
    const nodeCapGeo = new THREE.BoxGeometry(0.22, 0.22, 0.26);
    const pulseGeo = new THREE.SphereGeometry(0.068, 12, 12);

    nodePositions.forEach((pos, idx) => {
      const nodeMesh = new THREE.Mesh(nodeBoxGeo, idx % 2 === 0 ? titaniumMat : matteSlateMat);
      nodeMesh.position.copy(pos);
      nodeMesh.lookAt(0, 0, 0);
      aiGroup.add(nodeMesh);

      const cap = new THREE.Mesh(nodeCapGeo, idx % 2 === 0 ? cobaltMat : silverMat);
      cap.position.copy(pos);
      cap.lookAt(0, 0, 0);
      aiGroup.add(cap);

      const mid = pos
        .clone()
        .multiplyScalar(0.52)
        .add(new THREE.Vector3(0, idx < 2 ? 0.26 : -0.26, 0.22));
      const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), mid, pos]);
      aiCurves.push(curve);

      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 24, 0.024, 10, false),
        silverMat
      );
      aiGroup.add(tube);

      const pulse = new THREE.Mesh(pulseGeo, emissiveAccentMat);
      aiGroup.add(pulse);
      pulseMeshes.push(pulse);
    });

    turntable.add(aiGroup);

    // =========================================================================
    // SCULPTURE 2: SaaS MVP Prototypes (3-Tier Exploded Architecture Stack)
    // =========================================================================
    const mvpGroup = new THREE.Group();

    // Tier 1: Database / Supabase Foundation
    const tierDb = new THREE.Group();
    const dbPlate = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 0.14, 1.65),
      titaniumMat
    );
    tierDb.add(dbPlate);
    const dbCylGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.34, 24);
    for (let i = 0; i < 3; i++) {
      const cyl = new THREE.Mesh(dbCylGeo, i === 1 ? cobaltMat : silverMat);
      cyl.position.set(-0.62 + i * 0.62, 0.2, 0);
      tierDb.add(cyl);
    }
    tierDb.position.y = -0.78;
    mvpGroup.add(tierDb);

    // Tier 2: API & Auth Logic Slab
    const tierApi = new THREE.Group();
    const apiPlate = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 0.12, 1.65),
      cobaltMat
    );
    tierApi.add(apiPlate);
    const apiRail = new THREE.Mesh(
      new THREE.BoxGeometry(1.72, 0.16, 0.34),
      matteSlateMat
    );
    apiRail.position.set(0, 0.1, 0);
    tierApi.add(apiRail);
    tierApi.position.y = 0;
    mvpGroup.add(tierApi);

    // Tier 3: Interactive Frontend Glass Dashboard
    const tierUi = new THREE.Group();
    const uiGlass = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 0.1, 1.65),
      glassMat
    );
    tierUi.add(uiGlass);
    const uiHeader = new THREE.Mesh(
      new THREE.BoxGeometry(1.82, 0.08, 0.24),
      silverMat
    );
    uiHeader.position.set(0, 0.08, -0.54);
    tierUi.add(uiHeader);
    const stripeBlock = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 0.24, 0.56),
      emissiveAccentMat
    );
    stripeBlock.position.set(0.56, 0.16, 0.32);
    tierUi.add(stripeBlock);
    const chartBlock = new THREE.Mesh(
      new THREE.BoxGeometry(0.92, 0.14, 0.72),
      titaniumMat
    );
    chartBlock.position.set(-0.36, 0.11, 0.22);
    tierUi.add(chartBlock);
    tierUi.position.y = 0.78;
    mvpGroup.add(tierUi);

    // 4 Corner Vertical Bus Columns
    const pillarGeo = new THREE.CylinderGeometry(0.025, 0.025, 1.66, 12);
    const pillarCoords: [number, number][] = [
      [-0.94, -0.72],
      [0.94, -0.72],
      [-0.94, 0.72],
      [0.94, 0.72],
    ];
    for (const [px, pz] of pillarCoords) {
      const pillar = new THREE.Mesh(pillarGeo, silverMat);
      pillar.position.set(px, 0, pz);
      mvpGroup.add(pillar);
    }

    mvpGroup.rotation.x = 0.24;
    turntable.add(mvpGroup);

    // =========================================================================
    // SCULPTURE 3: Technical SEO Kickstart (Stepped Rising Signal Architecture)
    // =========================================================================
    const seoGroup = new THREE.Group();

    const seoBase = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 0.14, 1.25),
      matteSlateMat
    );
    seoBase.position.y = -0.92;
    seoGroup.add(seoBase);

    const barHeights = [0.46, 0.78, 1.08, 1.42, 1.74, 2.06];
    barHeights.forEach((height, idx) => {
      const x = -1.0 + idx * 0.4;
      const isPeak = idx >= 4;
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, height, 0.44),
        isPeak ? cobaltMat : titaniumMat
      );
      bar.position.set(x, -0.85 + height / 2, 0);
      seoGroup.add(bar);

      const cap = new THREE.Mesh(
        new THREE.BoxGeometry(0.3, 0.055, 0.46),
        idx === barHeights.length - 1 ? emissiveAccentMat : silverMat
      );
      cap.position.set(x, -0.85 + height + 0.03, 0);
      seoGroup.add(cap);
    });

    // Sweeping CWV benchmark glass plane
    const scanPlane = new THREE.Mesh(
      new THREE.BoxGeometry(2.74, 0.03, 1.32),
      glassMat
    );
    scanPlane.position.y = 0.2;
    seoGroup.add(scanPlane);

    const scanEdge = new THREE.Mesh(
      new THREE.BoxGeometry(2.76, 0.035, 0.04),
      emissiveAccentMat
    );
    scanEdge.position.set(0, 0.2, 0.66);
    seoGroup.add(scanEdge);

    turntable.add(seoGroup);

    // Morph state tracking
    const sculptures = [webGroup, aiGroup, mvpGroup, seoGroup];
    const morphWeights: number[] = sculptures.map((_, idx) =>
      idx === activeIndexRef.current ? 1 : 0
    );

    sculptures.forEach((group, idx) => {
      const active = idx === activeIndexRef.current;
      group.scale.setScalar(active ? 1 : 0.001);
      group.visible = active;
    });

    // Drag-to-orbit state
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let yawTarget = -0.35;
    let pitchTarget = 0.08;
    let yaw = yawTarget;
    let pitch = pitchTarget;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      renderer.domElement.style.cursor = 'grabbing';
      try {
        renderer.domElement.setPointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      yawTarget += dx * 0.009;
      pitchTarget = THREE.MathUtils.clamp(pitchTarget + dy * 0.006, -0.45, 0.55);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      renderer.domElement.style.cursor = 'grab';
      try {
        renderer.domElement.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    };

    const applySize = () => {
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    applySize();

    const resizeObserver = new ResizeObserver(() => {
      applySize();
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    });
    resizeObserver.observe(container);

    let isVisible = true;
    const pacer = createFramePacer(renderer, isSoftwareGl);
    let lastTime = performance.now();
    let elapsed = 0;
    const tempVec = new THREE.Vector3();

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const nextVisible = Boolean(entries[0]?.isIntersecting);
        if (nextVisible && !isVisible && !prefersReducedMotion) {
          isVisible = true;
          lastTime = performance.now();
          pacer.scheduleNext(animate);
        } else if (!nextVisible && isVisible) {
          isVisible = false;
          pacer.cancel();
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      isVisible = false;
      pacer.cancel();
    };

    const handleContextRestored = () => {
      isVisible = true;
      lastTime = performance.now();
      pacer.scheduleNext(animate);
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const animate = () => {
      if (!isVisible) return;

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      if (!isDragging && !prefersReducedMotion) {
        yawTarget += dt * 0.24;
      }

      yaw = THREE.MathUtils.damp(yaw, yawTarget, 6.0, dt);
      pitch = THREE.MathUtils.damp(pitch, pitchTarget, 6.0, dt);
      turntable.rotation.y = yaw;
      turntable.rotation.x = pitch;

      // Cross-morph weights between the 4 architectural sculptures
      const activeIdx = activeIndexRef.current;
      for (let i = 0; i < sculptures.length; i++) {
        const target = i === activeIdx ? 1 : 0;
        morphWeights[i] = THREE.MathUtils.damp(morphWeights[i], target, 7.5, dt);
        const w = morphWeights[i];
        const group = sculptures[i];
        if (w < 0.015) {
          group.visible = false;
        } else {
          group.visible = true;
          const easedScale = 0.72 + w * 0.28;
          group.scale.setScalar(easedScale);
          group.position.y = (1 - w) * -0.55 + Math.sin(elapsed * 1.3 + i) * 0.04;
          group.rotation.y = (1 - w) * 0.6;
        }
      }

      // Sculpture-specific subtle micro-choreography (zero allocations)
      if (webGroup.visible) {
        mobileGroup.position.y = -0.28 + Math.sin(elapsed * 1.8) * 0.05;
      }

      if (aiGroup.visible) {
        coreCrystal.rotation.y = elapsed * 1.1;
        coreCrystal.rotation.x = elapsed * 0.65;
        coreHalo.rotation.z = -elapsed * 0.5;
        for (let i = 0; i < aiCurves.length; i++) {
          const t = (elapsed * 0.42 + i * 0.25) % 1;
          aiCurves[i].getPointAt(t, tempVec);
          pulseMeshes[i].position.copy(tempVec);
        }
      }

      if (mvpGroup.visible) {
        const breath = Math.sin(elapsed * 1.4) * 0.07;
        tierUi.position.y = 0.78 + breath;
        tierDb.position.y = -0.78 - breath * 0.5;
      }

      if (seoGroup.visible) {
        const scanY = -0.45 + ((Math.sin(elapsed * 1.25) + 1) * 0.5) * 1.55;
        scanPlane.position.y = scanY;
        scanEdge.position.y = scanY;
      }

      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        pacer.scheduleNext(animate);
      }
    };

    if (prefersReducedMotion) {
      turntable.rotation.set(0.08, -0.35, 0);
      reducedMotionRenderRef.current = (idx: number) => {
        sculptures.forEach((group, i) => {
          const active = i === idx;
          morphWeights[i] = active ? 1 : 0;
          group.visible = active;
          group.scale.setScalar(active ? 1 : 0.001);
          group.position.y = 0;
          group.rotation.y = 0;
        });
        renderer.render(scene, camera);
      };
      renderer.render(scene, camera);
    } else {
      pacer.scheduleNext(animate);
    }

    return () => {
      reducedMotionRenderRef.current = null;
      isVisible = false;
      pacer.cancel();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      disposeObject3D(scene);
      brushedTex.dispose();
      pedestalGlowTex.dispose();
      studioEnv.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Re-render once when activeIndex changes under prefers-reduced-motion
  const activePreset = SPRINT_PRESETS[activeIndex] ?? SPRINT_PRESETS[0];

  return (
    <div className="relative flex h-[400px] sm:h-[460px] lg:h-[540px] w-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[#1a2763] bg-[#070d33]">
      {/* Top quiet architectural caption */}
      <div className="pointer-events-none absolute top-4 right-4 left-4 z-10 flex items-center justify-between gap-3">
        <span className="rounded-[var(--radius-sm)] border border-[#1e2d6b] bg-[#05092b]/92 px-2.5 py-1 font-mono text-[11.5px] font-medium text-[#93c5fd] tabular-nums">
          {activePreset.code} · {activePreset.spec}
        </span>
        <span className="hidden rounded-[var(--radius-sm)] border border-[#1e2d6b] bg-[#05092b]/92 px-2.5 py-1 font-mono text-[11px] text-[#94a3b8] sm:inline-block">
          Drag to inspect
        </span>
      </div>

      {/* Isolated 3D WebGL viewport */}
      {webglUnavailable ? (
        <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
          <p className="font-mono text-[13px] font-medium text-[#60a5fa]">
            {activePreset.code} · {activePreset.shortLabel}
          </p>
          <p className="mt-2 font-[var(--font-display)] text-[22px] font-bold text-white">
            {activePreset.spec}
          </p>
          <p className="mt-2 max-w-xs text-[13.5px] text-[#94a3b8]">
            Fixed-scope engineering deliverables engineered and handed over cleanly.
          </p>
        </div>
      ) : (
        <div
          ref={mountRef}
          className="h-full w-full flex-1"
          aria-label={`Interactive 3D architectural model for ${activePreset.shortLabel}`}
        />
      )}

      {/* Single-row bottom preset dock (solid rgba surface, no backdrop-blur over WebGL) */}
      <div className="absolute right-3 bottom-3 left-3 z-10 flex items-center justify-center">
        <div
          role="tablist"
          aria-label="Inspect 3D sprint architecture"
          className="grid w-full max-w-md grid-cols-4 gap-1 rounded-[var(--radius-md)] border border-[#1e2d6b] bg-[#05092b]/94 p-1"
        >
          {SPRINT_PRESETS.map((preset) => {
            const isSelected = preset.id === activeIndex;
            return (
              <button
                key={preset.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectSprint(preset.id)}
                className={`rounded-[var(--radius-sm)] px-2 py-1.5 font-mono text-[11.5px] font-medium transition-colors whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#2563eb] text-white'
                    : 'text-[#94a3b8] hover:bg-[#101c52] hover:text-white'
                }`}
              >
                <span className="hidden sm:inline">{preset.code} </span>
                {preset.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
