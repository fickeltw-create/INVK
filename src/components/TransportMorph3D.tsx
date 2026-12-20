import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  SCENE_COLORS,
  createContactShadowTexture,
  detectSoftwareGl,
} from './three/sceneUtils';
import { disposeClonedMaterials, loadNormalizedModel } from './three/modelLoader';

type ModeKey = 0 | 1 | 2;

export interface TransportMorphLabels {
  ship: string;
  truck: string;
  plane: string;
  cycleHint: string;
}

interface TransportMorph3DProps {
  labels: TransportMorphLabels;
  className?: string;
}

export function TransportMorph3D({ labels, className = '' }: TransportMorph3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [selectedMode, setSelectedMode] = useState<ModeKey>(0);
  const [modelsReady, setModelsReady] = useState(false);
  const autoCycleRef = useRef(true);
  const targetModeRef = useRef<ModeKey>(0);

  const handleSelectMode = (mode: ModeKey) => {
    autoCycleRef.current = false;
    targetModeRef.current = mode;
    setSelectedMode(mode);
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let width = Math.max(container.clientWidth, 240);
    let height = Math.max(container.clientHeight, 220);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 60);
    camera.position.set(2.55, 1.85, 4.55);
    camera.lookAt(0, 0.42, 0);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    scene.add(new THREE.HemisphereLight(0xf6f9ff, 0x94a3b8, 1.45));

    const key = new THREE.DirectionalLight(0xffffff, 2.3);
    key.position.set(4, 6, 4);
    scene.add(key);

    const rim = new THREE.DirectionalLight(SCENE_COLORS.electric, 3.1);
    rim.position.set(-4, 2.2, -3);
    scene.add(rim);

    const extraMats: THREE.Material[] = [];
    const geometries: THREE.BufferGeometry[] = [];
    const textures: THREE.Texture[] = [];
    const loadedGroups: THREE.Group[] = [];

    const stage = new THREE.Group();
    scene.add(stage);

    const shadowTex = createContactShadowTexture();
    textures.push(shadowTex);
    const shadowGeo = new THREE.PlaneGeometry(4.6, 4.6);
    geometries.push(shadowGeo);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.85,
    });
    extraMats.push(shadowMat);
    const shadow = new THREE.Mesh(shadowGeo, shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -0.05;
    stage.add(shadow);

    const outerGeo = new THREE.TorusGeometry(1.62, 0.016, 8, 80);
    const innerGeo = new THREE.TorusGeometry(1.26, 0.024, 10, 80);
    const sweepGeo = new THREE.TorusGeometry(1.4, 0.02, 8, 64);
    geometries.push(outerGeo, innerGeo, sweepGeo);

    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x64748b,
      transparent: true,
      opacity: 0.28,
    });
    const pulseRingMat = new THREE.MeshBasicMaterial({
      color: SCENE_COLORS.electric,
      transparent: true,
      opacity: 0.65,
    });
    const sweepMat = new THREE.MeshBasicMaterial({
      color: SCENE_COLORS.electricBright,
      transparent: true,
      opacity: 0.0,
    });
    extraMats.push(outerMat, pulseRingMat, sweepMat);

    const outerRing = new THREE.Mesh(outerGeo, outerMat);
    outerRing.rotation.x = Math.PI / 2;
    const pulseRing = new THREE.Mesh(innerGeo, pulseRingMat);
    pulseRing.rotation.x = Math.PI / 2;
    pulseRing.position.y = 0.04;
    const sweepRing = new THREE.Mesh(sweepGeo, sweepMat);
    sweepRing.rotation.x = Math.PI / 2;
    stage.add(outerRing, pulseRing, sweepRing);

    let disposed = false;
    const vehicles: (THREE.Group | null)[] = [null, null, null];

    Promise.all([
      loadNormalizedModel('ship', { targetSize: 2.55, rotationY: Math.PI * 0.5, styleMode: 'textured' }),
      loadNormalizedModel('truck', { targetSize: 1.95, rotationY: Math.PI * 0.5, styleMode: 'textured' }),
      loadNormalizedModel('plane', { targetSize: 2.55, rotationY: Math.PI * 0.5, elevationY: 0.28, styleMode: 'textured' }),
    ])
      .then(([ship, truck, plane]) => {
        if (disposed) {
          [ship, truck, plane].forEach(disposeClonedMaterials);
          return;
        }
        vehicles[0] = ship;
        vehicles[1] = truck;
        vehicles[2] = plane;
        stage.add(ship, truck, plane);
        loadedGroups.push(ship, truck, plane);
        setModelsReady(true);

        if (!isSoftwareGl) {
          renderer.compile(scene, camera);
        }
      })
      .catch((err) => {
        console.warn('Transport 3D model load failed:', err);
      });

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      width = Math.max(Math.round(entry.contentRect.width), 200);
      height = Math.max(Math.round(entry.contentRect.height), 200);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    });
    resizeObserver.observe(container);

    let isVisible = true;
    const visObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    visObserver.observe(container);

    let frameId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let cycleTimer = 0;
    let burstEnergy = 0;
    let previousMode: ModeKey = 0;
    const scales = [1, 0, 0];

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 6);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 85);
          }
        };
        frameId = window.setTimeout(poll, 6);
      } else {
        frameId = window.setTimeout(cb, 130);
      }
    }

    function updateScene(dt: number) {
      elapsed += dt;
      if (!prefersReducedMotion && autoCycleRef.current) {
        cycleTimer += dt;
        if (cycleTimer >= 3.2) {
          cycleTimer = 0;
          const next = ((targetModeRef.current + 1) % 3) as ModeKey;
          targetModeRef.current = next;
          setSelectedMode(next);
        }
      }

      if (targetModeRef.current !== previousMode) {
        previousMode = targetModeRef.current;
        burstEnergy = 1.0;
      }
      burstEnergy = Math.max(0, burstEnergy - dt * 1.45);

      stage.rotation.y = Math.sin(elapsed * 0.42) * 0.3 + elapsed * (prefersReducedMotion ? 0 : 0.16);

      vehicles.forEach((v, idx) => {
        if (!v) return;
        const targetS = idx === targetModeRef.current ? 1 : 0;
        scales[idx] = THREE.MathUtils.damp(scales[idx], targetS, 6.2, dt);
        const s = scales[idx];
        v.visible = s > 0.015;
        v.scale.setScalar(Math.max(s, 0.001));
        v.rotation.y = (1 - s) * (idx === 2 ? -0.8 : 0.7);

        if (idx === 0 && v.visible) {
          v.position.y = Math.sin(elapsed * 2.1) * 0.04;
          v.rotation.z = Math.sin(elapsed * 1.7) * 0.035;
        } else if (idx === 1 && v.visible) {
          v.position.y = 0;
          v.rotation.z = 0;
        } else if (idx === 2 && v.visible) {
          v.position.y = 0.16 + Math.sin(elapsed * 2.0) * 0.07;
          v.rotation.z = 0.06 + Math.sin(elapsed * 1.3) * 0.04;
        }
      });

      sweepMat.opacity = burstEnergy * 0.85;
      sweepRing.position.y = 0.05 + (1 - burstEnergy) * 1.45;
      const sr = 0.9 + burstEnergy * 0.35;
      sweepRing.scale.set(sr, sr, 1);

      pulseRingMat.opacity = 0.42 + Math.sin(elapsed * 2.2) * 0.18 + burstEnergy * 0.35;
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (isVisible) {
        updateScene(dt);
        renderer.render(scene, camera);
      }

      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      visObserver.disconnect();
      loadedGroups.forEach(disposeClonedMaterials);
      geometries.forEach((g) => g.dispose());
      extraMats.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const modes: { key: ModeKey; label: string }[] = [
    { key: 0, label: labels.ship },
    { key: 1, label: labels.truck },
    { key: 2, label: labels.plane },
  ];

  return (
    <div className={`flex flex-col items-center w-full ${className}`}>
      <div
        ref={mountRef}
        className={`w-full h-[240px] sm:h-[265px] select-none transition-opacity duration-500 ${
          modelsReady ? 'opacity-100' : 'opacity-60'
        }`}
        aria-hidden="true"
      />
      <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-white border border-[#0E1629]/12 p-1">
        {modes.map((mode) => {
          const active = selectedMode === mode.key;
          return (
            <button
              key={mode.key}
              type="button"
              onClick={() => handleSelectMode(mode.key)}
              aria-pressed={active}
              className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.05em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                active ? 'bg-[#0B1BFF] text-white' : 'text-[#64748B] hover:text-[#0E1629]'
              }`}
            >
              {mode.label}
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-[11px] font-medium text-[#8D9BB5]">{labels.cycleHint}</p>
    </div>
  );
}
