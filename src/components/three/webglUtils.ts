import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface WebGLCapabilities {
  supported: boolean;
  isSoftwareGl: boolean;
}

/**
 * Probes WebGL support and identifies software rasterizers (SwiftShader, llvmpipe, etc.)
 * so scenes can adjust antialiasing, pixel ratio, transmission, and frame pacing without
 * stripping geometry or architectural lighting.
 */
export function detectWebGLCapabilities(): WebGLCapabilities {
  if (typeof document === 'undefined') {
    return { supported: false, isSoftwareGl: false };
  }

  let canvas: HTMLCanvasElement | null = document.createElement('canvas');
  let gl: WebGLRenderingContext | WebGL2RenderingContext | null = null;
  try {
    gl =
      (canvas.getContext('webgl2', { powerPreference: 'high-performance' }) as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) {
      return { supported: false, isSoftwareGl: false };
    }

    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererString = debugInfo
      ? String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || '')
      : String(gl.getParameter(gl.RENDERER) || '');

    const isSoftwareGl =
      /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererString);

    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: false };
  } finally {
    if (gl) {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    }
    canvas = null;
  }
}

/**
 * Builds a studio RoomEnvironment PMREM texture so metallic and glass bevels
 * catch crisp directional specular reflections on every GPU.
 */
export function createStudioEnvironment(renderer: THREE.WebGLRenderer): {
  envTexture: THREE.Texture;
  dispose: () => void;
} {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const roomEnv = new RoomEnvironment();
  const renderTarget = pmrem.fromScene(roomEnv, 0.04);
  roomEnv.dispose();
  pmrem.dispose();

  return {
    envTexture: renderTarget.texture,
    dispose: () => renderTarget.dispose(),
  };
}

/**
 * Paces frames safely on software WebGL via fenceSync + 80ms cooldown so CPU-rendered
 * WebGL never saturates the main thread, while running at native requestAnimationFrame
 * on hardware GPUs.
 */
export function createFramePacer(
  renderer: THREE.WebGLRenderer,
  isSoftwareGl: boolean
): {
  scheduleNext: (tick: () => void) => void;
  cancel: () => void;
} {
  let rafId = 0;
  let timerId = 0;
  let cancelled = false;

  const cancel = () => {
    cancelled = true;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (timerId) {
      window.clearTimeout(timerId);
      timerId = 0;
    }
  };

  const scheduleNext = (tick: () => void) => {
    cancelled = false;
    if (!isSoftwareGl) {
      rafId = requestAnimationFrame(tick);
      return;
    }

    const gl = renderer.getContext();
    if ('fenceSync' in gl && typeof gl.fenceSync === 'function') {
      const gl2 = gl as WebGL2RenderingContext;
      const sync = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (sync) {
        gl2.flush();
        const pollFence = () => {
          if (cancelled) {
            gl2.deleteSync(sync);
            return;
          }
          const status = gl2.getSyncParameter(sync, gl2.SYNC_STATUS);
          if (status === gl2.SIGNALED) {
            gl2.deleteSync(sync);
            timerId = window.setTimeout(() => {
              if (!cancelled) {
                rafId = requestAnimationFrame(tick);
              }
            }, 80);
          } else {
            timerId = window.setTimeout(pollFence, 16);
          }
        };
        timerId = window.setTimeout(pollFence, 16);
        return;
      }
    }

    gl.finish();
    timerId = window.setTimeout(() => {
      if (!cancelled) {
        rafId = requestAnimationFrame(tick);
      }
    }, 80);
  };

  return { scheduleNext, cancel };
}

/**
 * Recursively disposes geometries, materials, and texture maps inside a Three.js hierarchy.
 */
export function disposeObject3D(root: THREE.Object3D): void {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.Points) {
      obj.geometry?.dispose();
      const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const mat of materials) {
        if (!mat) continue;
        for (const value of Object.values(mat)) {
          if (value instanceof THREE.Texture) {
            value.dispose();
          }
        }
        mat.dispose();
      }
    }
  });
}

/**
 * Builds the geometric architectural "5" emblem shape matching the 5Digital brand mark.
 * Coordinates are centered around (0, 0) with uniform ~0.33 stroke thickness.
 */
export function createArchitecturalFiveShape(): THREE.Shape {
  const s = new THREE.Shape();

  // Start at top-right of the horizontal bar
  s.moveTo(0.66, 1.08);
  // Top bar across to top-left
  s.lineTo(-0.62, 1.08);
  // Left vertical stem down to bowl break
  s.lineTo(-0.62, 0.02);
  // Step right into inner counter
  s.lineTo(-0.32, 0.02);
  // Inner upper shoulder of the bowl
  s.quadraticCurveTo(-0.14, 0.14, 0.04, 0.14);
  // Inner right curve of the bowl
  s.bezierCurveTo(0.32, 0.14, 0.4, -0.04, 0.4, -0.3);
  // Inner bottom curve of the bowl
  s.bezierCurveTo(0.4, -0.58, 0.24, -0.76, -0.04, -0.76);
  // Inner lower-left curve
  s.bezierCurveTo(-0.24, -0.76, -0.38, -0.66, -0.48, -0.52);
  // Crisp angled terminal cut at the bottom-left tail
  s.lineTo(-0.74, -0.74);
  // Outer bottom arc
  s.bezierCurveTo(-0.54, -0.98, -0.3, -1.1, -0.02, -1.1);
  // Outer right arc
  s.bezierCurveTo(0.48, -1.1, 0.76, -0.78, 0.76, -0.3);
  // Outer upper shoulder
  s.bezierCurveTo(0.76, 0.16, 0.46, 0.44, 0.06, 0.44);
  // Join back to inner right edge of stem
  s.bezierCurveTo(-0.1, 0.44, -0.22, 0.4, -0.3, 0.34);
  // Inner right edge of stem upward
  s.lineTo(-0.28, 0.74);
  // Bottom edge of top bar rightward
  s.lineTo(0.66, 0.74);
  s.closePath();

  return s;
}

/**
 * Creates a clean radial glow texture on an offscreen canvas for grounded architectural halos
 * without loading external image assets.
 */
export function createSoftGlowTexture(
  innerColor: string,
  midColor: string,
  outerColor: string
): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, innerColor);
    grad.addColorStop(0.45, midColor);
    grad.addColorStop(1, outerColor);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Generates a subtle procedural brushed-metal roughness bump map for titanium/obsidian surfaces.
 */
export function createBrushedMetalTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y++) {
      const shade = 116 + Math.floor(Math.sin(y * 0.73) * 10 + ((y * 37) % 19) - 9);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, size, 1);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 4);
  return texture;
}
