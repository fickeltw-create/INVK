import * as THREE from 'three';

/**
 * Shared palette tokens aligned with Innovatek SRL design system.
 */
export const SCENE_COLORS = {
  electric: 0x0b1bff,
  electricBright: 0x4f75ff,
  cyanGlow: 0x38bdf8,
  midnight: 0x0e1629,
  midnightSoft: 0x1b294a,
  slate: 0x64748b,
  silver: 0xdbe4f3,
  offWhite: 0xf4f7fc,
  glassTint: 0xc7dcff,
} as const;

export interface SharedSceneMaterials {
  hullLight: THREE.MeshStandardMaterial;
  hullDark: THREE.MeshStandardMaterial;
  accentBlue: THREE.MeshPhysicalMaterial;
  accentEmissive: THREE.MeshStandardMaterial;
  steelDark: THREE.MeshStandardMaterial;
  glassPanel: THREE.MeshPhysicalMaterial;
  concreteBase: THREE.MeshStandardMaterial;
  deckRing: THREE.MeshStandardMaterial;
  dispose: () => void;
}

export function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function createSharedMaterials(isSoftwareGl: boolean): SharedSceneMaterials {
  const hullLight = new THREE.MeshStandardMaterial({
    color: SCENE_COLORS.offWhite,
    metalness: 0.12,
    roughness: 0.28,
  });

  const hullDark = new THREE.MeshStandardMaterial({
    color: SCENE_COLORS.midnight,
    metalness: 0.48,
    roughness: 0.34,
  });

  const accentBlue = new THREE.MeshPhysicalMaterial({
    color: SCENE_COLORS.electric,
    metalness: 0.35,
    roughness: 0.18,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12,
    emissive: SCENE_COLORS.electric,
    emissiveIntensity: 0.22,
  });

  const accentEmissive = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: SCENE_COLORS.electricBright,
    emissiveIntensity: 1.5,
    metalness: 0.1,
    roughness: 0.15,
  });

  const steelDark = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.82,
    roughness: 0.28,
  });

  const glassPanel = new THREE.MeshPhysicalMaterial({
    color: SCENE_COLORS.glassTint,
    metalness: 0.08,
    roughness: 0.08,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    transparent: true,
    opacity: isSoftwareGl ? 0.56 : 0.62,
    envMapIntensity: 1.6,
  });

  const concreteBase = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.04,
    roughness: 0.72,
  });

  const deckRing = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    metalness: 0.62,
    roughness: 0.26,
  });

  const all: THREE.Material[] = [
    hullLight,
    hullDark,
    accentBlue,
    accentEmissive,
    steelDark,
    glassPanel,
    concreteBase,
    deckRing,
  ];

  return {
    hullLight,
    hullDark,
    accentBlue,
    accentEmissive,
    steelDark,
    glassPanel,
    concreteBase,
    deckRing,
    dispose: () => all.forEach((m) => m.dispose()),
  };
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.04,
      size / 2,
      size / 2,
      size * 0.49
    );
    grad.addColorStop(0, 'rgba(11, 27, 255, 0.22)');
    grad.addColorStop(0.32, 'rgba(14, 22, 41, 0.16)');
    grad.addColorStop(0.68, 'rgba(100, 116, 139, 0.05)');
    grad.addColorStop(1, 'rgba(100, 116, 139, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

