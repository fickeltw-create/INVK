import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  SCENE_COLORS,
  createContactShadowTexture,
  createSharedMaterials,
  detectSoftwareGl,
} from './three/sceneUtils';
import { disposeClonedMaterials, loadNormalizedModel } from './three/modelLoader';

export type EcosystemFocus = 'all' | 'transport' | 'it' | 'real-estate';
type TransportMode = 0 | 1 | 2; // 0: ship, 1: truck, 2: plane

export interface HeroEcosystemLabels {
  all: string;
  transport: string;
  it: string;
  realEstate: string;
  ship: string;
  truck: string;
  plane: string;
}

interface HeroEcosystem3DProps {
  labels: HeroEcosystemLabels;
  className?: string;
}

const CAMERA_PRESETS: Record<
  EcosystemFocus,
  { pos: [number, number, number]; look: [number, number, number] }
> = {
  all: { pos: [0.0, 3.85, 8.7], look: [0.0, 0.45, -0.05] },
  transport: { pos: [-3.5, 2.05, 4.35], look: [-2.05, 0.45, 0.95] },
  it: { pos: [0.25, 2.35, 3.3], look: [0.0, 0.65, -1.65] },
  'real-estate': { pos: [3.85, 2.3, 4.35], look: [2.05, 0.6, 0.95] },
};

export function HeroEcosystem3D({ labels, className = '' }: HeroEcosystem3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [focus, setFocus] = useState<EcosystemFocus>('all');
  const [activeMode, setActiveMode] = useState<TransportMode>(0);
  const [modelsReady, setModelsReady] = useState(false);

  const focusRef = useRef<EcosystemFocus>('all');
  const onModeChangeRef = useRef<(m: TransportMode) => void>(() => {});
  focusRef.current = focus;
  onModeChangeRef.current = setActiveMode;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let width = Math.max(container.clientWidth, 300);
    let height = Math.max(container.clientHeight, 260);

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

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0.0, 3.85, 8.7);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Crisp cool studio + electric-blue rim lighting
    scene.add(new THREE.HemisphereLight(0xf8fbff, 0x94a3b8, 1.45));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.35);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const blueRim = new THREE.DirectionalLight(SCENE_COLORS.electric, 2.9);
    blueRim.position.set(-6, 3.5, -5);
    scene.add(blueRim);

    const bluePool = new THREE.PointLight(SCENE_COLORS.electricBright, 14, 16, 1.6);
    bluePool.position.set(0, 2.4, 0.8);
    scene.add(bluePool);

    const cyanFill = new THREE.PointLight(SCENE_COLORS.cyanGlow, 9, 14, 1.8);
    cyanFill.position.set(3.4, 1.5, 2.5);
    scene.add(cyanFill);

    const mats = createSharedMaterials(isSoftwareGl);
    const extraMaterials: THREE.Material[] = [];
    const geometries: THREE.BufferGeometry[] = [];
    const textures: THREE.Texture[] = [];
    const loadedGroups: THREE.Group[] = [];

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // Contact shadow beneath ecosystem
    const shadowTex = createContactShadowTexture();
    textures.push(shadowTex);
    const shadowGeo = new THREE.PlaneGeometry(9.0, 7.8);
    geometries.push(shadowGeo);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.9,
    });
    extraMaterials.push(shadowMat);
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.22;
    worldGroup.add(shadowPlane);

    // Main electric-blue circular track connecting the 3 domain pads
    const mainRingGeo = new THREE.TorusGeometry(2.55, 0.024, 10, 96);
    geometries.push(mainRingGeo);
    const mainRingMat = new THREE.MeshStandardMaterial({
      color: SCENE_COLORS.electric,
      emissive: SCENE_COLORS.electric,
      emissiveIntensity: 0.45,
      metalness: 0.65,
      roughness: 0.22,
      transparent: true,
      opacity: 0.52,
    });
    extraMaterials.push(mainRingMat);
    const mainRing = new THREE.Mesh(mainRingGeo, mainRingMat);
    mainRing.rotation.x = Math.PI / 2;
    mainRing.position.y = -0.02;
    worldGroup.add(mainRing);

    const outerRingGeo = new THREE.TorusGeometry(3.28, 0.012, 8, 120);
    geometries.push(outerRingGeo);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: 0x64748b,
      transparent: true,
      opacity: 0.25,
    });
    extraMaterials.push(outerRingMat);
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.x = Math.PI / 2;
    outerRing.position.y = -0.04;
    worldGroup.add(outerRing);

    // Central luminous hub beacon
    const hubGroup = new THREE.Group();
    const hubBaseGeo = new THREE.CylinderGeometry(0.38, 0.48, 0.12, 24);
    const hubCollarGeo = new THREE.TorusGeometry(0.48, 0.02, 8, 48);
    const hubCoreGeo = new THREE.OctahedronGeometry(0.18, 0);
    geometries.push(hubBaseGeo, hubCollarGeo, hubCoreGeo);
    const hubBase = new THREE.Mesh(hubBaseGeo, mats.hullDark);
    hubBase.position.y = 0.06;
    const hubCollar = new THREE.Mesh(hubCollarGeo, mats.accentEmissive);
    hubCollar.rotation.x = Math.PI / 2;
    hubCollar.position.y = 0.12;
    const hubCore = new THREE.Mesh(hubCoreGeo, mats.accentEmissive);
    hubCore.position.y = 0.42;
    hubGroup.add(hubBase, hubCollar, hubCore);
    worldGroup.add(hubGroup);

    // Domain pedestal helper
    const createPad = (pos: [number, number, number]) => {
      const pad = new THREE.Group();
      pad.position.set(pos[0], pos[1], pos[2]);
      const cylGeo = new THREE.CylinderGeometry(1.18, 1.3, 0.14, 36);
      const rimGeo = new THREE.TorusGeometry(1.2, 0.018, 8, 64);
      geometries.push(cylGeo, rimGeo);

      const cyl = new THREE.Mesh(cylGeo, mats.concreteBase);
      cyl.position.y = -0.07;
      pad.add(cyl);

      const rim = new THREE.Mesh(rimGeo, mats.accentBlue);
      rim.rotation.x = Math.PI / 2;
      pad.add(rim);

      worldGroup.add(pad);
      return pad;
    };

    // 1. TRANSPORT PAD (front-left)
    const transportPad = createPad([-2.05, 0, 0.95]);
    const transportStage = new THREE.Group();
    transportStage.rotation.y = Math.PI * 0.28;
    transportPad.add(transportStage);

    const morphRingGeo = new THREE.TorusGeometry(1.08, 0.022, 8, 64);
    geometries.push(morphRingGeo);
    const morphRingMat = new THREE.MeshBasicMaterial({
      color: SCENE_COLORS.electricBright,
      transparent: true,
      opacity: 0.0,
    });
    extraMaterials.push(morphRingMat);
    const morphRing = new THREE.Mesh(morphRingGeo, morphRingMat);
    morphRing.rotation.x = Math.PI / 2;
    morphRing.position.y = 0.42;
    transportPad.add(morphRing);

    // 2. IT PAD (rear-center)
    const itPad = createPad([0.0, 0, -1.65]);
    const nodeGeo = new THREE.SphereGeometry(0.075, 12, 12);
    geometries.push(nodeGeo);
    const orbitNodes: THREE.Mesh[] = [];
    for (let i = 0; i < 4; i++) {
      const node = new THREE.Mesh(nodeGeo, i % 2 === 0 ? mats.accentEmissive : mats.accentBlue);
      orbitNodes.push(node);
      itPad.add(node);
    }

    // 3. REAL ESTATE / MODURA PAD (front-right)
    const rePad = createPad([2.05, 0, 0.95]);
    const reStage = new THREE.Group();
    rePad.add(reStage);

    // Curved data/logistics flow arcs connecting all 3 domains
    const arcPairs: [THREE.Vector3, THREE.Vector3][] = [
      [new THREE.Vector3(-2.05, 0.14, 0.95), new THREE.Vector3(0.0, 0.28, -1.65)],
      [new THREE.Vector3(0.0, 0.28, -1.65), new THREE.Vector3(2.05, 0.14, 0.95)],
      [new THREE.Vector3(2.05, 0.14, 0.95), new THREE.Vector3(-2.05, 0.14, 0.95)],
    ];

    const arcCurves: THREE.QuadraticBezierCurve3[] = [];
    const pulseBeads: THREE.Mesh[] = [];
    const beadGeo = new THREE.SphereGeometry(0.075, 12, 12);
    geometries.push(beadGeo);
    const arcMat = new THREE.MeshBasicMaterial({
      color: SCENE_COLORS.electric,
      transparent: true,
      opacity: 0.4,
    });
    extraMaterials.push(arcMat);

    arcPairs.forEach(([a, b]) => {
      const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
      mid.y += 1.15;
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      arcCurves.push(curve);
      const tubeGeo = new THREE.TubeGeometry(curve, 36, 0.017, 6, false);
      geometries.push(tubeGeo);
      worldGroup.add(new THREE.Mesh(tubeGeo, arcMat));

      const bead = new THREE.Mesh(beadGeo, mats.accentEmissive);
      pulseBeads.push(bead);
      worldGroup.add(bead);
    });

    // Dynamic vehicle references (populated asynchronously once GLBs resolve)
    let disposed = false;
    const vehicles: (THREE.Group | null)[] = [null, null, null];

    Promise.all([
      loadNormalizedModel('ship', { targetSize: 2.05, rotationY: Math.PI * 0.5, styleMode: 'textured' }),
      loadNormalizedModel('truck', { targetSize: 1.55, rotationY: Math.PI * 0.5, styleMode: 'textured' }),
      loadNormalizedModel('plane', { targetSize: 2.1, rotationY: Math.PI * 0.5, elevationY: 0.25, styleMode: 'textured' }),
      loadNormalizedModel('computer', { targetSize: 1.48, rotationY: -Math.PI * 0.08, styleMode: 'computer' }),
      loadNormalizedModel('house', { targetSize: 1.65, rotationY: -Math.PI * 0.2, styleMode: 'house' }),
      loadNormalizedModel('building', { targetSize: 1.62, rotationY: -Math.PI * 0.12, styleMode: 'building' }),
    ])
      .then(([ship, truck, plane, computer, house, tower]) => {
        if (disposed) {
          [ship, truck, plane, computer, house, tower].forEach(disposeClonedMaterials);
          return;
        }
        vehicles[0] = ship;
        vehicles[1] = truck;
        vehicles[2] = plane;
        transportStage.add(ship, truck, plane);

        itPad.add(computer);

        // Place architectural house front-center + commercial skyscraper slightly behind-right
        house.position.set(-0.18, 0, 0.18);
        tower.position.set(0.45, 0, -0.45);
        tower.scale.setScalar(0.85);
        reStage.add(house, tower);

        loadedGroups.push(ship, truck, plane, computer, house, tower);
        setModelsReady(true);

        if (!isSoftwareGl) {
          renderer.compile(scene, camera);
        }
      })
      .catch((err) => {
        console.warn('3D model load failed:', err);
      });

    // Pointer parallax (zero allocations in loop)
    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };
    const camPos = new THREE.Vector3(0.0, 3.85, 8.7);
    const camLook = new THREE.Vector3(0.0, 0.45, -0.05);
    const targetPos = new THREE.Vector3();
    const targetLook = new THREE.Vector3();
    const beadPos = new THREE.Vector3();

    const onPointerMove = (e: PointerEvent) => {
      pointer.targetX = THREE.MathUtils.clamp((e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1, -1, 1);
      pointer.targetY = THREE.MathUtils.clamp((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1, -1, 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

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
      { threshold: 0.04 }
    );
    visObserver.observe(container);

    let frameId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let lastReportedMode: TransportMode = 0;
    const CYCLE_DURATION = 3.2;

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

      pointer.x = THREE.MathUtils.damp(pointer.x, pointer.targetX, 3.8, dt);
      pointer.y = THREE.MathUtils.damp(pointer.y, pointer.targetY, 3.8, dt);

      if (!prefersReducedMotion && focusRef.current === 'all') {
        worldGroup.rotation.y = Math.sin(elapsed * 0.22) * 0.14 + pointer.x * 0.18;
      } else {
        worldGroup.rotation.y = THREE.MathUtils.damp(worldGroup.rotation.y, pointer.x * 0.12, 3.2, dt);
      }

      const preset = CAMERA_PRESETS[focusRef.current];
      targetPos.set(
        preset.pos[0] + pointer.x * 0.26,
        preset.pos[1] - pointer.y * 0.16,
        preset.pos[2]
      );
      targetLook.set(preset.look[0], preset.look[1], preset.look[2]);
      camPos.x = THREE.MathUtils.damp(camPos.x, targetPos.x, 3.5, dt);
      camPos.y = THREE.MathUtils.damp(camPos.y, targetPos.y, 3.5, dt);
      camPos.z = THREE.MathUtils.damp(camPos.z, targetPos.z, 3.5, dt);
      camLook.x = THREE.MathUtils.damp(camLook.x, targetLook.x, 4.0, dt);
      camLook.y = THREE.MathUtils.damp(camLook.y, targetLook.y, 4.0, dt);
      camLook.z = THREE.MathUtils.damp(camLook.z, targetLook.z, 4.0, dt);
      camera.position.copy(camPos);
      camera.lookAt(camLook);

      hubCore.rotation.y = elapsed * 0.9;
      hubCore.position.y = 0.42 + Math.sin(elapsed * 1.8) * 0.06;

      arcCurves.forEach((curve, idx) => {
        const u = (elapsed * 0.34 + idx * 0.33) % 1;
        curve.getPoint(u, beadPos);
        pulseBeads[idx].position.copy(beadPos);
      });

      orbitNodes.forEach((node, idx) => {
        const angle = elapsed * 0.88 + (idx * Math.PI) / 2;
        const r = 0.98;
        node.position.set(
          Math.cos(angle) * r,
          0.72 + Math.sin(elapsed * 2 + idx) * 0.16,
          Math.sin(angle) * r
        );
      });

      // Transport multimodal sequence (ship → truck → plane)
      const totalCycle = CYCLE_DURATION * 3;
      const cyclePos = prefersReducedMotion ? 0 : elapsed % totalCycle;
      const modeIdx = Math.floor(cyclePos / CYCLE_DURATION) as TransportMode;
      const localT = (cyclePos % CYCLE_DURATION) / CYCLE_DURATION;

      if (modeIdx !== lastReportedMode) {
        lastReportedMode = modeIdx;
        onModeChangeRef.current(modeIdx);
      }

      let ringBurst = 0;
      vehicles.forEach((v, idx) => {
        if (!v) return;
        const isActive = idx === modeIdx;
        let s = 0.001;
        if (isActive) {
          const enter = Math.min(localT / 0.22, 1);
          const exit = localT > 0.8 ? 1 - (localT - 0.8) / 0.2 : 1;
          const easeEnter = 1 - Math.pow(1 - enter, 3);
          const easeExit = Math.max(0, exit * exit);
          s = Math.max(0.001, easeEnter * easeExit);
          ringBurst = Math.max(ringBurst, 1 - enter, localT > 0.8 ? (localT - 0.8) / 0.2 : 0);
        }
        v.visible = s > 0.015;
        v.scale.setScalar(s);
        v.rotation.y = isActive ? Math.sin(localT * Math.PI) * 0.24 : 0;

        if (idx === 0 && v.visible) {
          v.position.y = Math.sin(elapsed * 2.2) * 0.035;
          v.rotation.z = Math.sin(elapsed * 1.8) * 0.03;
        } else if (idx === 1 && v.visible) {
          v.position.y = 0;
          v.rotation.z = 0;
        } else if (idx === 2 && v.visible) {
          v.position.y = 0.14 + Math.sin(elapsed * 2.1) * 0.07;
          v.rotation.z = 0.06 + Math.sin(elapsed * 1.5) * 0.04;
        }
      });

      morphRingMat.opacity = prefersReducedMotion ? 0.2 : 0.18 + ringBurst * 0.72;
      const rScale = 0.9 + ringBurst * 0.36;
      morphRing.scale.set(rScale, rScale, 1);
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
      window.removeEventListener('pointermove', onPointerMove);
      resizeObserver.disconnect();
      visObserver.disconnect();
      loadedGroups.forEach(disposeClonedMaterials);
      geometries.forEach((g) => g.dispose());
      extraMaterials.forEach((m) => m.dispose());
      mats.dispose();
      textures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const focusOptions: { key: EcosystemFocus; label: string }[] = [
    { key: 'all', label: labels.all },
    { key: 'transport', label: labels.transport },
    { key: 'it', label: labels.it },
    { key: 'real-estate', label: labels.realEstate },
  ];

  const modeLabel =
    activeMode === 0 ? labels.ship : activeMode === 1 ? labels.truck : labels.plane;

  return (
    <div className={`flex flex-col items-center w-full ${className}`}>
      <div
        ref={mountRef}
        className={`relative w-full h-[300px] sm:h-[370px] lg:h-[430px] select-none transition-opacity duration-500 ${
          modelsReady ? 'opacity-100' : 'opacity-65'
        }`}
        aria-hidden="true"
      />

      <div className="mt-2 flex flex-col sm:flex-row items-center gap-3 z-20">
        <div
          role="tablist"
          aria-label={labels.all}
          className="inline-flex flex-wrap justify-center items-center gap-1 rounded-full bg-white/95 border border-[#0E1629]/12 p-1 shadow-[0_12px_28px_-16px_rgba(14,22,41,0.2)]"
        >
          {focusOptions.map((opt) => {
            const active = focus === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFocus(opt.key)}
                className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.05em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#0B1BFF] text-white'
                    : 'text-[#475569] hover:text-[#0E1629]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#64748B] whitespace-nowrap">
          {labels.transport} : <span className="text-[#0B1BFF]">{modeLabel}</span>
        </span>
      </div>
    </div>
  );
}
