import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { SCENE_COLORS } from './sceneUtils';

THREE.Cache.enabled = true;

const BASE_URL = import.meta.env.BASE_URL;

export const MODEL_URLS = {
  ship: `${BASE_URL}models/ship.glb`,
  truck: `${BASE_URL}models/truck.glb`,
  plane: `${BASE_URL}models/plane.glb`,
  house: `${BASE_URL}models/house.glb`,
  building: `${BASE_URL}models/building.glb`,
  computer: `${BASE_URL}models/computer.glb`,
} as const;

export type ModelKey = keyof typeof MODEL_URLS;

const loader = new GLTFLoader();
const templateCache = new Map<string, Promise<THREE.Group>>();

/**
 * Fetches and caches a GLB model once across all Three.js scenes.
 * Returns a fresh clone wrapped in a normalized pivot group (bottom-center at 0,0,0).
 */
function fetchTemplate(url: string): Promise<THREE.Group> {
  let cached = templateCache.get(url);
  if (!cached) {
    cached = new Promise<THREE.Group>((resolve, reject) => {
      loader.load(
        url,
        (gltf) => {
          resolve(gltf.scene);
        },
        undefined,
        (err) => {
          templateCache.delete(url);
          reject(err);
        }
      );
    });
    templateCache.set(url, cached);
  }
  return cached;
}

export interface NormalizeOptions {
  targetSize: number;
  rotationY?: number;
  elevationY?: number;
  styleMode?: 'textured' | 'house' | 'computer' | 'building';
}

/**
 * Loads a cached GLB, clones its scene graph and materials, tunes PBR finish
 * to match Innovatek's cool studio + electric-blue palette, and returns a
 * normalized THREE.Group whose bottom sits flush at y = elevationY.
 */
export async function loadNormalizedModel(
  key: ModelKey,
  options: NormalizeOptions
): Promise<THREE.Group> {
  const { targetSize, rotationY = 0, elevationY = 0, styleMode = 'textured' } = options;
  const template = await fetchTemplate(MODEL_URLS[key]);
  const clone = template.clone(true);

  // Upgrade materials for studio lighting cohesion
  clone.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) return;
    child.castShadow = false;
    child.receiveShadow = false;

    const upgradeSingle = (mat: THREE.Material): THREE.Material => {
      const m = mat.clone();
      if (m instanceof THREE.MeshStandardMaterial) {
        const name = (m.name || '').toLowerCase();

        if (styleMode === 'house') {
          // Restyle Quaternius House1 into Modura-inspired anthracite steel & crisp white
          if (name.includes('darkgrey')) {
            m.color.setHex(SCENE_COLORS.midnight);
            m.metalness = 0.65;
            m.roughness = 0.3;
          } else if (name.includes('grey')) {
            m.color.setHex(0x94a3b8);
            m.metalness = 0.35;
            m.roughness = 0.42;
          } else if (name.includes('brown')) {
            m.color.setHex(0x1e293b);
            m.metalness = 0.52;
            m.roughness = 0.38;
          } else if (name.includes('white')) {
            m.color.setHex(0xf1f5f9);
            m.metalness = 0.08;
            m.roughness = 0.32;
          }
          m.envMapIntensity = 1.45;
        } else if (styleMode === 'computer') {
          // Restyle Quaternius Props_Computer into sleek IT hardware with electric-blue accents
          if (name.includes('darkaccent')) {
            m.color.setHex(SCENE_COLORS.electric);
            m.emissive.setHex(SCENE_COLORS.electric);
            m.emissiveIntensity = 0.7;
            m.metalness = 0.3;
            m.roughness = 0.2;
          } else if (name.includes('accent')) {
            m.color.setHex(SCENE_COLORS.electricBright);
            m.emissive.setHex(SCENE_COLORS.electricBright);
            m.emissiveIntensity = 1.35;
            m.roughness = 0.15;
          } else if (name.includes('black')) {
            m.color.setHex(0x0b1222);
            m.metalness = 0.65;
            m.roughness = 0.22;
          } else if (name.includes('darkgrey')) {
            m.color.setHex(0x1e293b);
            m.metalness = 0.55;
            m.roughness = 0.32;
          } else {
            m.color.setHex(0xe2e8f0);
            m.metalness = 0.32;
            m.roughness = 0.28;
          }
          m.envMapIntensity = 1.55;
        } else if (styleMode === 'building') {
          if (m.map) {
            m.map.colorSpace = THREE.SRGBColorSpace;
          }
          m.metalness = 0.22;
          m.roughness = 0.36;
          m.envMapIntensity = 1.3;
        } else {
          // Preserve real artist textures (ship, truck, A350 airliner)
          if (m.map) {
            m.map.colorSpace = THREE.SRGBColorSpace;
          }
          m.metalness = Math.min(Math.max(m.metalness, 0.12), 0.5);
          m.roughness = Math.min(Math.max(m.roughness, 0.28), 0.58);
          m.envMapIntensity = 1.35;
        }
        m.needsUpdate = true;
      }
      return m;
    };

    if (Array.isArray(child.material)) {
      child.material = child.material.map(upgradeSingle);
    } else if (child.material) {
      child.material = upgradeSingle(child.material);
    }
  });

  // Reset into wrapper so rotation/scale/grounding are exact
  const pivot = new THREE.Group();
  pivot.add(clone);

  if (rotationY !== 0) {
    clone.rotation.y += rotationY;
  }

  pivot.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(pivot);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  const maxDim = Math.max(size.x, size.y, size.z, 0.0001);
  const scale = targetSize / maxDim;
  clone.scale.multiplyScalar(scale);

  pivot.updateMatrixWorld(true);
  const scaledBox = new THREE.Box3().setFromObject(pivot);
  const scaledCenter = new THREE.Vector3();
  scaledBox.getCenter(scaledCenter);

  clone.position.x -= scaledCenter.x;
  clone.position.z -= scaledCenter.z;
  clone.position.y -= scaledBox.min.y - elevationY;

  return pivot;
}

/**
 * Disposes cloned materials inside a loaded model group without disposing
 * shared cached template geometries or textures.
 */
export function disposeClonedMaterials(group: THREE.Object3D | null) {
  if (!group) return;
  group.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      if (Array.isArray(child.material)) {
        child.material.forEach((m) => m.dispose());
      } else if (child.material) {
        child.material.dispose();
      }
    }
  });
}
