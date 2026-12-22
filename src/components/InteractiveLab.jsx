import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { prefersReducedMotion } from "../utils/motion";

const MODES = [
  { id: "wireframe", label: "Wireframe" },
  { id: "orbital", label: "Orbital" },
  { id: "pulse", label: "Pulse" },
];

export default function InteractiveLab() {
  const mountRef = useRef(null);
  const modeRef = useRef("wireframe");
  const [mode, setMode] = useState("wireframe");
  const [webglSupported, setWebglSupported] = useState(true);
  const [reduced] = useState(() => prefersReducedMotion());

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    if (reduced) return;

    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => setWebglSupported(false));
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.z = 5.4;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Core kinetic sculpture
    const group = new THREE.Group();
    scene.add(group);

    const icoGeo = new THREE.IcosahedronGeometry(1.55, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x4055f5,
      wireframe: true,
      transparent: true,
      opacity: 0.72,
    });
    const wireMesh = new THREE.Mesh(icoGeo, wireMat);
    group.add(wireMesh);

    const innerGeo = new THREE.OctahedronGeometry(0.85, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerMesh);

    // Particle field
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 160 : 340;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.1 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.032,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(pGeo, pMat);
    group.add(particles);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      pointer.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.targetY = -(((e.clientY - rect.top) / rect.height - 0.5) * 2);
    };
    container.addEventListener("pointermove", onPointerMove, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;

      const currentMode = modeRef.current;
      if (currentMode === "wireframe") {
        wireMesh.rotation.y = t * 0.28 + pointer.x * 0.6;
        wireMesh.rotation.x = t * 0.16 + pointer.y * 0.5;
        innerMesh.rotation.y = -t * 0.45;
        wireMesh.scale.setScalar(1);
      } else if (currentMode === "orbital") {
        group.rotation.y = t * 0.35 + pointer.x * 0.8;
        group.rotation.z = Math.sin(t * 0.5) * 0.25 + pointer.y * 0.3;
        innerMesh.rotation.x = t * 0.8;
        wireMesh.scale.setScalar(1.05);
      } else {
        const s = 1 + Math.sin(t * 2.4) * 0.08;
        wireMesh.scale.setScalar(s);
        wireMesh.rotation.y = t * 0.22 + pointer.x * 0.5;
        innerMesh.rotation.y = -t * 0.6;
      }

      particles.rotation.y = -t * 0.08 + pointer.x * 0.25;
      particles.rotation.x = pointer.y * 0.2;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener("pointermove", onPointerMove);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      icoGeo.dispose();
      wireMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reduced]);

  return (
    <section className="w-full bg-[#101010] text-white py-20 sm:py-28 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#4055F5] font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#4055F5]" />
              Experimental Lab
            </span>

            <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.08]">
              Kinetic geometry &amp; spatial motion
            </h2>

            <p className="mt-4 text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-md">
              A lightweight Three.js playground exploring cursor-reactive WebGL
              surfaces, orbital particle fields, and 60 FPS GPU-friendly motion.
            </p>

            {/* Mode Switcher */}
            <div className="mt-7 flex flex-wrap gap-2">
              {MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                    mode === m.id
                      ? "bg-[#4055F5] text-white shadow-[0_0_20px_rgba(64,85,245,0.45)]"
                      : "bg-white/5 text-neutral-300 border border-white/10 hover:border-white/30"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right 3D Canvas */}
          <div className="lg:col-span-7">
            <div
              data-cursor="MOVE"
              className="relative w-full h-[340px] sm:h-[420px] rounded-3xl border border-white/10 bg-[#151518] overflow-hidden"
            >
              {webglSupported && !reduced ? (
                <div ref={mountRef} className="w-full h-full" />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-28 h-28 rounded-full border border-[#4055F5]/60 flex items-center justify-center">
                    <div className="w-16 h-16 rotate-45 border border-white/30" />
                  </div>
                  <p className="mt-4 text-xs text-neutral-400">
                    Interactive 3D view paused for reduced motion or static fallback.
                  </p>
                </div>
              )}

              <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-neutral-500">
                <span>WebGL • Three.js</span>
                <span>Move pointer to interact</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
