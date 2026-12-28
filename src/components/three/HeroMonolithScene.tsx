import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import { RotateCcw } from 'lucide-react';
import {
  createArchitecturalFiveShape,
  createBrushedMetalTexture,
  createFramePacer,
  createSoftGlowTexture,
  createStudioEnvironment,
  detectWebGLCapabilities,
  disposeObject3D,
} from './webglUtils';

interface HeroMonolithSceneProps {
  /** Normalized scroll progress [0..1] across the hero section for subtle spatial parallax */
  scrollProgress?: number;
}

/**
 * Full-bleed interactive 3D "5" Monolith hero centerpiece inspired by Awwwards-grade
 * architectural WebGL showcases. Features a 10-part composite obsidian/cobalt monolith,
 * counter-rotating precision orbital rings, an instanced binary micro-prism field,
 * pointer tilt inertia, and click-and-drag 360° inspection.
 */
export function HeroMonolithScene({ scrollProgress = 0 }: HeroMonolithSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const scrollProgressRef = useRef(scrollProgress);
  const resetHandlerRef = useRef<(() => void) | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  scrollProgressRef.current = scrollProgress;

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

    // 1. Renderer setup with studio PBR tone mapping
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
    renderer.toneMappingExposure = 1.15;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = false;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.style.touchAction = 'pan-y';
    container.appendChild(renderer.domElement);

    // 2. Scene & Atmospheric Depth (matching obsidian-navy brand palette #05092b)
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#05092b');
    scene.fog = new THREE.FogExp2('#05092b', 0.052);

    const studioEnv = createStudioEnvironment(renderer);
    scene.environment = studioEnv.envTexture;
    scene.environmentIntensity = 0.85;

    // 3. Camera
    const initialWidth = container.clientWidth || 1200;
    const initialHeight = container.clientHeight || 720;
    const camera = new THREE.PerspectiveCamera(
      36,
      initialWidth / initialHeight,
      0.1,
      60
    );
    camera.position.set(0, 0.25, 7.8);

    // 4. Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight('#bfd9ff', '#071038', 0.55);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#f8fafc', 2.6);
    keyLight.position.set(5.5, 6.5, 5.2);
    scene.add(keyLight);

    const cobaltRimLight = new THREE.DirectionalLight('#3b82f6', 2.8);
    cobaltRimLight.position.set(-6.0, 2.2, -4.5);
    scene.add(cobaltRimLight);

    const warmFillLight = new THREE.PointLight('#60a5fa', 3.4, 14, 1.8);
    warmFillLight.position.set(2.4, -2.2, 3.2);
    scene.add(warmFillLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softboxTop = new THREE.RectAreaLight('#dbeafe', 4.5, 4.5, 2.2);
      softboxTop.position.set(1.8, 4.2, 2.5);
      softboxTop.lookAt(1.4, 0, 0);
      scene.add(softboxTop);

      const softboxSide = new THREE.RectAreaLight('#2563eb', 5.2, 2.6, 5.0);
      softboxSide.position.set(-2.5, 0.4, 3.6);
      softboxSide.lookAt(1.4, 0, 0);
      scene.add(softboxSide);
    }

    // 5. Procedural Textures & Physically Differentiated Materials
    const brushedTex = createBrushedMetalTexture();
    const glowTex = createSoftGlowTexture(
      'rgba(37, 99, 235, 0.42)',
      'rgba(40, 51, 196, 0.16)',
      'rgba(5, 9, 43, 0)'
    );

    const obsidianTitaniumMat = new THREE.MeshStandardMaterial({
      color: '#0b143c',
      metalness: 0.9,
      roughness: 0.22,
      roughnessMap: brushedTex,
      bumpMap: brushedTex,
      bumpScale: 0.008,
    });

    const satinChassisMat = new THREE.MeshStandardMaterial({
      color: '#172554',
      metalness: 0.72,
      roughness: 0.48,
    });

    const brushedSilverMat = new THREE.MeshStandardMaterial({
      color: '#cbd5e1',
      metalness: 0.94,
      roughness: 0.18,
    });

    const cobaltAnodizedMat = new THREE.MeshStandardMaterial({
      color: '#2563eb',
      metalness: 0.65,
      roughness: 0.28,
      emissive: '#1d4ed8',
      emissiveIntensity: 0.35,
    });

    const cobaltGlowMat = new THREE.MeshStandardMaterial({
      color: '#60a5fa',
      emissive: '#3b82f6',
      emissiveIntensity: 1.5,
      roughness: 0.15,
      metalness: 0.2,
    });

    const sapphireGlassMat = new THREE.MeshPhysicalMaterial({
      color: '#1e3a8a',
      metalness: 0.08,
      roughness: 0.1,
      ior: 1.5,
      thickness: 0.55,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.78,
      transparent: true,
      opacity: isSoftwareGl ? 0.34 : 0.92,
      side: THREE.DoubleSide,
    });

    // 6. Composite Multi-Part "5" Monolith Assembly (shifted right on desktop for editorial balance)
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    const monolithGroup = new THREE.Group();
    stageGroup.add(monolithGroup);

    // Part A: Primary Beveled Extruded "5" Core
    const fiveShape = createArchitecturalFiveShape();
    const fiveCoreGeo = new THREE.ExtrudeGeometry(fiveShape, {
      depth: 0.38,
      bevelEnabled: true,
      bevelThickness: 0.055,
      bevelSize: 0.045,
      bevelSegments: 4,
      curveSegments: 24,
    });
    fiveCoreGeo.center();
    const fiveCoreMesh = new THREE.Mesh(fiveCoreGeo, obsidianTitaniumMat);
    monolithGroup.add(fiveCoreMesh);

    // Part B: Front White-Silver Precision Inlay Face (echoing crisp white "5" on navy tile)
    const fiveFaceGeo = new THREE.ExtrudeGeometry(fiveShape, {
      depth: 0.03,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.012,
      bevelSegments: 2,
      curveSegments: 24,
    });
    fiveFaceGeo.center();
    const fiveFaceMesh = new THREE.Mesh(fiveFaceGeo, brushedSilverMat);
    fiveFaceMesh.position.z = 0.235;
    fiveFaceMesh.scale.set(0.92, 0.92, 1);
    monolithGroup.add(fiveFaceMesh);

    // Part C: Recessed Cobalt Light-Guide Spine on Back/Edge
    const fiveSpineMesh = new THREE.Mesh(fiveFaceGeo, cobaltGlowMat);
    fiveSpineMesh.position.z = -0.23;
    fiveSpineMesh.scale.set(0.96, 0.96, 1.2);
    monolithGroup.add(fiveSpineMesh);

    // Part D: Architectural Square Glass Tile Backing (echoing the 5Digital square badge)
    const tileShape = new THREE.Shape();
    const halfTile = 1.48;
    const cornerR = 0.14;
    tileShape.moveTo(-halfTile + cornerR, -halfTile);
    tileShape.lineTo(halfTile - cornerR, -halfTile);
    tileShape.quadraticCurveTo(halfTile, -halfTile, halfTile, -halfTile + cornerR);
    tileShape.lineTo(halfTile, halfTile - cornerR);
    tileShape.quadraticCurveTo(halfTile, halfTile, halfTile - cornerR, halfTile);
    tileShape.lineTo(-halfTile + cornerR, halfTile);
    tileShape.quadraticCurveTo(-halfTile, halfTile, -halfTile, halfTile - cornerR);
    tileShape.lineTo(-halfTile, -halfTile + cornerR);
    tileShape.quadraticCurveTo(-halfTile, -halfTile, -halfTile + cornerR, -halfTile);

    const tileSlabGeo = new THREE.ExtrudeGeometry(tileShape, {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 3,
    });
    tileSlabGeo.center();
    const tileSlabMesh = new THREE.Mesh(tileSlabGeo, sapphireGlassMat);
    tileSlabMesh.position.z = -0.34;
    monolithGroup.add(tileSlabMesh);

    // Part E: Machined Outer Bezel Frame Around the Glass Tile (4 precision rails)
    const railLongGeo = new THREE.BoxGeometry(3.08, 0.055, 0.18);
    const railSideGeo = new THREE.BoxGeometry(0.055, 3.08, 0.18);

    const topRail = new THREE.Mesh(railLongGeo, satinChassisMat);
    topRail.position.set(0, 1.52, -0.34);
    monolithGroup.add(topRail);

    const bottomRail = new THREE.Mesh(railLongGeo, satinChassisMat);
    bottomRail.position.set(0, -1.52, -0.34);
    monolithGroup.add(bottomRail);

    const leftRail = new THREE.Mesh(railSideGeo, satinChassisMat);
    leftRail.position.set(-1.52, 0, -0.34);
    monolithGroup.add(leftRail);

    const rightRail = new THREE.Mesh(railSideGeo, cobaltAnodizedMat);
    rightRail.position.set(1.52, 0, -0.34);
    monolithGroup.add(rightRail);

    // Part F: Corner Calibration Pins (4 chamfered corner anchors)
    const pinGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.24, 16);
    pinGeo.rotateX(Math.PI / 2);
    const pinOffsets: [number, number][] = [
      [-1.52, 1.52],
      [1.52, 1.52],
      [-1.52, -1.52],
      [1.52, -1.52],
    ];
    for (const [px, py] of pinOffsets) {
      const pin = new THREE.Mesh(pinGeo, brushedSilverMat);
      pin.position.set(px, py, -0.34);
      monolithGroup.add(pin);
    }

    // Part G: Dual Precision Counter-Rotating Orbital Chassis Rings
    const outerRingGroup = new THREE.Group();
    const outerRingGeo = new THREE.TorusGeometry(2.22, 0.018, 16, 96);
    const outerRingMesh = new THREE.Mesh(outerRingGeo, cobaltAnodizedMat);
    outerRingGroup.add(outerRingMesh);

    // Precision tick markers on outer ring
    const tickGeo = new THREE.BoxGeometry(0.08, 0.024, 0.024);
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const tick = new THREE.Mesh(tickGeo, i % 3 === 0 ? cobaltGlowMat : brushedSilverMat);
      tick.position.set(Math.cos(angle) * 2.22, Math.sin(angle) * 2.22, 0);
      tick.rotation.z = angle;
      outerRingGroup.add(tick);
    }
    outerRingGroup.rotation.set(0.38, -0.25, 0);
    monolithGroup.add(outerRingGroup);

    const innerRingGroup = new THREE.Group();
    const innerRingGeo = new THREE.TorusGeometry(1.92, 0.012, 12, 84);
    const innerRingMesh = new THREE.Mesh(innerRingGeo, brushedSilverMat);
    innerRingGroup.add(innerRingMesh);

    // Orbiting telemetry node bead
    const nodeBeadGeo = new THREE.OctahedronGeometry(0.065, 0);
    const nodeBead = new THREE.Mesh(nodeBeadGeo, cobaltGlowMat);
    nodeBead.position.set(1.92, 0, 0);
    innerRingGroup.add(nodeBead);

    innerRingGroup.rotation.set(-0.55, 0.42, 0.2);
    monolithGroup.add(innerRingGroup);

    // Part H: Instanced Binary Micro-Prism Field (evoking the binary matrix in 5Digital's logo)
    const NODE_COUNT = isSoftwareGl ? 64 : 112;
    const prismGeo = new THREE.BoxGeometry(0.055, 0.11, 0.024);
    const prismMat = new THREE.MeshStandardMaterial({
      color: '#60a5fa',
      metalness: 0.78,
      roughness: 0.28,
      emissive: '#1d4ed8',
      emissiveIntensity: 0.45,
    });
    const instancedPrisms = new THREE.InstancedMesh(prismGeo, prismMat, NODE_COUNT);
    instancedPrisms.frustumCulled = false;

    interface PrismOrbit {
      radius: number;
      angle: number;
      speed: number;
      yBase: number;
      yAmp: number;
      scaleY: number;
      phase: number;
    }

    const prismOrbits: PrismOrbit[] = [];
    const dummy = new THREE.Object3D();
    for (let i = 0; i < NODE_COUNT; i++) {
      // Deterministic golden-angle distribution for clean architectural balance
      const frac = i / NODE_COUNT;
      const radius = 2.45 + (i % 7) * 0.24;
      const angle = i * 2.3999632;
      const speed = (i % 2 === 0 ? 1 : -1) * (0.06 + (i % 5) * 0.015);
      const yBase = (frac - 0.5) * 3.4;
      const yAmp = 0.08 + (i % 4) * 0.04;
      const scaleY = i % 3 === 0 ? 1.55 : 0.72; // alternates "1" (tall bar) and "0" (compact block)
      const phase = i * 0.61;
      prismOrbits.push({ radius, angle, speed, yBase, yAmp, scaleY, phase });

      dummy.position.set(Math.cos(angle) * radius, yBase, Math.sin(angle) * radius * 0.65);
      dummy.scale.set(1, scaleY, 1);
      dummy.rotation.set(0, -angle, 0);
      dummy.updateMatrix();
      instancedPrisms.setMatrixAt(i, dummy.matrix);
    }
    instancedPrisms.instanceMatrix.needsUpdate = true;
    stageGroup.add(instancedPrisms);

    // Part I: Subtle Atmospheric Back Halo Plane (soft cobalt radial depth behind monolith)
    const haloGeo = new THREE.PlaneGeometry(7.2, 7.2);
    const haloMat = new THREE.MeshBasicMaterial({
      map: glowTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    haloMesh.position.set(0, 0, -1.35);
    stageGroup.add(haloMesh);

    // Part J: Architectural Ground Grid Floor Hint (below monolith for spatial grounding)
    const floorGrid = new THREE.GridHelper(18, 28, '#1d4ed8', '#0f1c52');
    floorGrid.position.set(0, -2.55, 0);
    const gridMaterials = Array.isArray(floorGrid.material)
      ? floorGrid.material
      : [floorGrid.material];
    for (const gm of gridMaterials) {
      gm.transparent = true;
      gm.opacity = 0.26;
    }
    scene.add(floorGrid);

    // 7. Layout Responsive Positioning (offset monolith right on desktop so left H1 is unobstructed)
    const targetOffset = new THREE.Vector3(1.65, 0.06, 0);
    const applyLayoutSize = () => {
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      if (w >= 1024) {
        targetOffset.set(1.75, 0.08, 0);
        stageGroup.scale.setScalar(0.98);
        camera.position.z = 7.6;
      } else if (w >= 768) {
        targetOffset.set(1.25, 0.05, 0);
        stageGroup.scale.setScalar(0.84);
        camera.position.z = 8.4;
      } else {
        targetOffset.set(0, -0.9, 0);
        stageGroup.scale.setScalar(0.68);
        camera.position.z = 9.4;
      }
      stageGroup.position.copy(targetOffset);
    };
    applyLayoutSize();

    // 8. Interactive Pointer Tilt & Drag-to-Orbit Inspection
    let pointerX = 0;
    let pointerY = 0;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let orbitYawTarget = -0.26;
    let orbitPitchTarget = 0.08;
    let orbitYaw = orbitYawTarget;
    let orbitPitch = orbitPitchTarget;
    let floatTime = 0;

    resetHandlerRef.current = () => {
      orbitYawTarget = -0.26;
      orbitPitchTarget = 0.08;
      setHasInteracted(false);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerY = ((e.clientY - rect.top) / rect.height) * 2 - 1;

      if (isDragging) {
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        orbitYawTarget += dx * 0.0085;
        orbitPitchTarget = THREE.MathUtils.clamp(
          orbitPitchTarget + dy * 0.006,
          -0.65,
          0.65
        );
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      renderer.domElement.style.cursor = 'grabbing';
      setHasInteracted(true);
      try {
        renderer.domElement.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if capture unsupported
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      renderer.domElement.style.cursor = 'grab';
      try {
        renderer.domElement.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    };

    const handlePointerLeave = () => {
      pointerX = 0;
      pointerY = 0;
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      pacer.cancel();
      isVisible = false;
    };

    const handleContextRestored = () => {
      isVisible = true;
      lastTime = performance.now();
      pacer.scheduleNext(animate);
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    container.addEventListener('pointerleave', handlePointerLeave);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const resizeObserver = new ResizeObserver(() => {
      applyLayoutSize();
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    });
    resizeObserver.observe(container);

    // 9. Pause offscreen via IntersectionObserver
    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const nextVisible = Boolean(entry?.isIntersecting);
        if (nextVisible && !isVisible && !prefersReducedMotion) {
          isVisible = true;
          lastTime = performance.now();
          pacer.scheduleNext(animate);
        } else if (!nextVisible && isVisible) {
          isVisible = false;
          pacer.cancel();
        }
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(container);

    // 10. Render Loop (zero allocations inside tick)
    const pacer = createFramePacer(renderer, isSoftwareGl);
    let lastTime = performance.now();

    const animate = () => {
      if (!isVisible) return;

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      floatTime += dt;

      const scrollP = scrollProgressRef.current;

      // Gentle autonomous idle sweep when not dragging
      if (!isDragging && !prefersReducedMotion) {
        orbitYawTarget += dt * 0.14;
      }

      const targetYawWithParallax = orbitYawTarget + pointerX * 0.22 + scrollP * 0.45;
      const targetPitchWithParallax = orbitPitchTarget + pointerY * 0.14 - scrollP * 0.18;

      orbitYaw = THREE.MathUtils.damp(orbitYaw, targetYawWithParallax, 5.2, dt);
      orbitPitch = THREE.MathUtils.damp(orbitPitch, targetPitchWithParallax, 5.2, dt);

      monolithGroup.rotation.y = orbitYaw;
      monolithGroup.rotation.x = orbitPitch;
      monolithGroup.position.y = Math.sin(floatTime * 1.15) * 0.09 - scrollP * 0.35;

      // Counter-rotating orbital rings
      outerRingGroup.rotation.z += dt * 0.22;
      outerRingGroup.rotation.x = 0.38 + Math.sin(floatTime * 0.65) * 0.08;
      innerRingGroup.rotation.z -= dt * 0.38;
      innerRingGroup.rotation.y = 0.42 + Math.cos(floatTime * 0.55) * 0.1;

      // Update instanced binary micro-prism orbit field without allocating
      for (let i = 0; i < NODE_COUNT; i++) {
        const p = prismOrbits[i];
        const a = p.angle + floatTime * p.speed;
        const y = p.yBase + Math.sin(floatTime * 1.1 + p.phase) * p.yAmp;
        dummy.position.set(Math.cos(a) * p.radius, y, Math.sin(a) * p.radius * 0.62);
        dummy.scale.set(1, p.scaleY, 1);
        dummy.rotation.set(0, -a, floatTime * 0.3 * p.speed);
        dummy.updateMatrix();
        instancedPrisms.setMatrixAt(i, dummy.matrix);
      }
      instancedPrisms.instanceMatrix.needsUpdate = true;

      // Subtle camera breathing & scroll push
      const targetCamY = 0.25 - scrollP * 0.55;
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 4.5, dt);
      camera.lookAt(0, -scrollP * 0.25, 0);

      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        pacer.scheduleNext(animate);
      }
    };

    if (prefersReducedMotion) {
      monolithGroup.rotation.set(0.08, -0.32, 0);
      renderer.render(scene, camera);
    } else {
      pacer.scheduleNext(animate);
    }

    return () => {
      isVisible = false;
      pacer.cancel();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      container.removeEventListener('pointerleave', handlePointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      disposeObject3D(scene);
      brushedTex.dispose();
      glowTex.dispose();
      studioEnv.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglUnavailable) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden bg-[#05092b]"
      >
        <div
          className="absolute right-[8%] top-1/2 h-[340px] w-[340px] -translate-y-1/2 rounded-full opacity-35"
          style={{
            background:
              'radial-gradient(circle, rgba(37,99,235,0.6) 0%, rgba(40,51,196,0.2) 48%, rgba(5,9,43,0) 72%)',
          }}
        />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#05092b]">
      {/* Isolated WebGL canvas host */}
      <div
        ref={mountRef}
        className="h-full w-full"
        aria-label="Interactive 3D 5Digital architectural monolith — drag to rotate"
      />

      {/* Minimal grounded interaction hint & Reset View button (solid rgba surface, no backdrop-blur) */}
      <div className="pointer-events-none absolute right-5 bottom-6 hidden items-center gap-2 lg:flex">
        <span className="rounded-[var(--radius-sm)] border border-[#1e2d6b] bg-[#070d38]/90 px-2.5 py-1 font-mono text-[11.5px] text-[#94a3b8]">
          Drag to orbit 3D monolith
        </span>
        {hasInteracted && (
          <button
            type="button"
            onClick={() => resetHandlerRef.current?.()}
            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[#2833c4] bg-[#0a134a]/95 px-2.5 py-1 font-mono text-[11.5px] text-white transition-colors hover:bg-[#1e3a8a]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset View</span>
          </button>
        )}
      </div>
    </div>
  );
}
