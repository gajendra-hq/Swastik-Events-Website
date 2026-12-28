import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Eye, Sun, RotateCw, Move3d } from "lucide-react";
import { soundEngine } from "../utils/soundEngine";

const VENUE_MODES = [
  {
    id: "concert",
    label: "DJ & Concert",
    primary: 0xf97316,
    secondary: 0x38bdf8,
    hex: "#f97316",
    showEq: true,
    showLasers: true,
  },
  {
    id: "corporate",
    label: "Corporate Summit",
    primary: 0x0ea5e9,
    secondary: 0xffffff,
    hex: "#38bdf8",
    showEq: false,
    showLasers: false,
  },
  {
    id: "ceremony",
    label: "College & Ceremony",
    primary: 0xfb923c,
    secondary: 0x38bdf8,
    hex: "#fb923c",
    showEq: false,
    showLasers: true,
  },
  {
    id: "esports",
    label: "Esports Arena",
    primary: 0x38bdf8,
    secondary: 0xf97316,
    hex: "#0ea5e9",
    showEq: true,
    showLasers: false,
  },
];

const CAMERA_PRESETS = [
  { id: "front", label: "Front Pit", pos: [0, 3.2, 10.5], target: [0, 1.5, 0] },
  {
    id: "skybox",
    label: "VIP Skybox",
    pos: [7.5, 5.8, 7.5],
    target: [0, 1.2, 0],
  },
  {
    id: "drone",
    label: "Aerial Drone",
    pos: [-6.5, 9.5, 6.5],
    target: [0, 0.5, 0],
  },
  {
    id: "stage",
    label: "Stage View",
    pos: [0.5, 2.3, -2.5],
    target: [0, 1.4, 5],
  },
];

export default function StageExplorer3D() {
  const containerRef = useRef(null);
  const [theme, setTheme] = useState(VENUE_MODES[0]);
  const [preset, setPreset] = useState(CAMERA_PRESETS[0]);
  const [autoRotate, setAutoRotate] = useState(true);

  const controlsRef = useRef(null);
  const cameraRef = useRef(null);
  const materialsRef = useRef({});
  const targetCamPos = useRef(new THREE.Vector3(0, 3.2, 10.5));
  const targetLookAt = useRef(new THREE.Vector3(0, 1.5, 0));
  const lerpingCam = useRef(false);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  useEffect(() => {
    const {
      primaryMat,
      secondaryMat,
      laserMat,
      spotLight1,
      spotLight2,
      eqBars,
      lasers,
    } = materialsRef.current;
    if (primaryMat) {
      primaryMat.color.setHex(theme.primary);
      if (primaryMat.emissive) primaryMat.emissive.setHex(theme.primary);
    }
    if (secondaryMat) secondaryMat.color.setHex(theme.secondary);
    if (laserMat) laserMat.color.setHex(theme.primary);
    if (spotLight1) spotLight1.color.setHex(theme.primary);
    if (spotLight2) spotLight2.color.setHex(theme.secondary);
    if (eqBars)
      eqBars.forEach((b) => {
        b.mesh.visible = theme.showEq;
      });
    if (lasers)
      lasers.forEach((l) => {
        l.mesh.visible = theme.showLasers;
      });
  }, [theme]);

  useEffect(() => {
    targetCamPos.current.set(...preset.pos);
    targetLookAt.current.set(...preset.target);
    lerpingCam.current = true;
  }, [preset]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const isLightSystem = () => {
      const attr = document.documentElement.getAttribute("data-theme");
      if (attr === "light") return true;
      if (attr === "dark") return false;
      const forced = new URLSearchParams(window.location.search).get("theme");
      if (forced === "light") return true;
      if (forced === "dark") return false;
      return (
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: light)").matches
      );
    };

    const scene = new THREE.Scene();
    const initialLight = isLightSystem();
    scene.background = new THREE.Color(initialLight ? 0xf1f5f9 : 0x070a12);
    scene.fog = new THREE.FogExp2(initialLight ? 0xf1f5f9 : 0x070a12, 0.032);

    const mediaQuery = window.matchMedia("(prefers-color-scheme: light)");
    const onThemeChange = (e) => {
      if (!document.documentElement.hasAttribute("data-theme")) {
        const col = e.matches ? 0xf1f5f9 : 0x070a12;
        scene.background.setHex(col);
        scene.fog.color.setHex(col);
      }
    };
    const onCustomTheme = (e) => {
      const col = e.detail?.isLight ? 0xf1f5f9 : 0x070a12;
      scene.background.setHex(col);
      scene.fog.color.setHex(col);
    };
    mediaQuery.addEventListener("change", onThemeChange);
    window.addEventListener("swastik-theme-change", onCustomTheme);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 3.2, 10.5);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.minDistance = 4;
    controls.maxDistance = 18;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.8;
    controls.target.set(0, 1.5, 0);
    controlsRef.current = controls;

    controls.addEventListener("start", () => {
      lerpingCam.current = false;
    });

    // Bright Daylight Studio Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 1.65));
    const sunLight = new THREE.DirectionalLight(0xffffff, 1.4);
    sunLight.position.set(6, 12, 8);
    scene.add(sunLight);

    const spotLight1 = new THREE.PointLight(0x4f46e5, 18, 22);
    spotLight1.position.set(-4, 5.5, 2);
    scene.add(spotLight1);

    const spotLight2 = new THREE.PointLight(0x0ea5e9, 18, 22);
    spotLight2.position.set(4, 5.5, 2);
    scene.add(spotLight2);

    const grid = new THREE.GridHelper(28, 28, 0x38bdf8, 0x1e293b);
    grid.position.y = 0;
    scene.add(grid);

    const floorGeo = new THREE.CylinderGeometry(9.5, 9.8, 0.15, 64);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x0d121d,
      metalness: 0.75,
      roughness: 0.25,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.position.y = -0.08;
    scene.add(floor);

    const primaryMat = new THREE.MeshStandardMaterial({
      color: 0x4f46e5,
      emissive: 0x4f46e5,
      emissiveIntensity: 0.65,
      metalness: 0.3,
      roughness: 0.25,
    });

    const secondaryMat = new THREE.MeshBasicMaterial({
      color: 0x0ea5e9,
      transparent: true,
      opacity: 0.85,
    });

    const stageGeo = new THREE.BoxGeometry(6.8, 0.7, 3.8);
    const stageMat = new THREE.MeshStandardMaterial({
      color: 0x111827,
      metalness: 0.7,
      roughness: 0.25,
    });
    const stage = new THREE.Mesh(stageGeo, stageMat);
    stage.position.set(0, 0.35, -1.2);
    scene.add(stage);

    const trimGeo = new THREE.BoxGeometry(6.9, 0.08, 3.9);
    const trim = new THREE.Mesh(trimGeo, primaryMat);
    trim.position.set(0, 0.7, -1.2);
    scene.add(trim);

    // 3 Glass-Framed LED Monolith Screens
    const screenPositions = [
      { x: 0, y: 2.8, z: -3.2, w: 3.4, h: 3.8, rotY: 0 },
      { x: -2.9, y: 2.5, z: -2.5, w: 1.9, h: 3.1, rotY: 0.38 },
      { x: 2.9, y: 2.5, z: -2.5, w: 1.9, h: 3.1, rotY: -0.38 },
    ];
    screenPositions.forEach((sp) => {
      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(sp.w, sp.h, 0.14),
        new THREE.MeshStandardMaterial({
          color: 0xe2e8f0,
          metalness: 0.4,
          roughness: 0.2,
        }),
      );
      frame.position.set(sp.x, sp.y, sp.z);
      frame.rotation.y = sp.rotY;
      scene.add(frame);

      const led = new THREE.Mesh(
        new THREE.PlaneGeometry(sp.w - 0.18, sp.h - 0.18),
        secondaryMat,
      );
      led.position.set(0, 0, 0.08);
      frame.add(led);
    });

    // Brushed Silver Overhead Truss Arch
    const trussGeo = new THREE.TorusGeometry(4.6, 0.1, 8, 48, Math.PI);
    const trussMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.65,
      roughness: 0.25,
    });
    const truss = new THREE.Mesh(trussGeo, trussMat);
    truss.position.set(0, 0.7, -1.2);
    scene.add(truss);

    // Soft Volumetric Light Cones
    const laserMat = new THREE.MeshBasicMaterial({
      color: 0x4f46e5,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const lasers = [];
    const laserOrigins = [-3.2, -1.6, 0, 1.6, 3.2];
    laserOrigins.forEach((lx, i) => {
      const coneGeo = new THREE.ConeGeometry(0.95, 7.5, 24, 1, true);
      coneGeo.translate(0, -3.75, 0);
      const cone = new THREE.Mesh(coneGeo, laserMat);
      cone.position.set(lx, 4.9, -1.2);
      scene.add(cone);
      lasers.push({ mesh: cone, offset: i * 1.1 });
    });

    // Audio-Reactive Equalizer Bars
    const eqBars = [];
    const barCount = 16;
    for (let i = 0; i < barCount; i++) {
      const barGeo = new THREE.BoxGeometry(0.24, 1, 0.24);
      const bar = new THREE.Mesh(barGeo, primaryMat);
      bar.position.set((i - (barCount - 1) / 2) * 0.4, 0.8, 0.65);
      scene.add(bar);
      eqBars.push({ mesh: bar, phase: i * 0.45 });
    }

    // Floating Prism Emblem
    const holoGeo = new THREE.OctahedronGeometry(0.65, 0);
    const holoMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.4,
      roughness: 0.1,
      wireframe: true,
    });
    const holo = new THREE.Mesh(holoGeo, holoMat);
    holo.position.set(0, 2.0, -0.5);
    scene.add(holo);

    // Arena VIP Ring
    const ringGeo = new THREE.RingGeometry(4.8, 5.0, 64);
    const ring = new THREE.Mesh(ringGeo, laserMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.03;
    scene.add(ring);

    materialsRef.current = {
      primaryMat,
      secondaryMat,
      laserMat,
      spotLight1,
      spotLight2,
      eqBars,
      lasers,
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    const clock = new THREE.Clock();
    let animId;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (lerpingCam.current) {
        camera.position.lerp(targetCamPos.current, 0.06);
        controls.target.lerp(targetLookAt.current, 0.06);
        if (camera.position.distanceTo(targetCamPos.current) < 0.05) {
          lerpingCam.current = false;
        }
      }

      controls.update();

      lasers.forEach((l, idx) => {
        l.mesh.rotation.z = Math.sin(t * 1.4 + l.offset) * 0.48;
        l.mesh.rotation.x = Math.cos(t * 1.1 + idx) * 0.28 + 0.25;
      });

      eqBars.forEach((b) => {
        const s = 0.25 + Math.abs(Math.sin(t * 4.2 + b.phase)) * 1.15;
        b.mesh.scale.y = s;
        b.mesh.position.y = 0.75 + s * 0.35;
      });

      holo.rotation.y = t * 1.2;
      holo.rotation.x = Math.sin(t * 0.8) * 0.3;
      holo.position.y = 2.0 + Math.sin(t * 2) * 0.15;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      mediaQuery.removeEventListener("change", onThemeChange);
      window.removeEventListener("swastik-theme-change", onCustomTheme);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section id="stage-3d" style={{ padding: "6rem 0", position: "relative" }}>
      <div className="section-container">
        <div style={{ marginBottom: "2rem", maxWidth: "680px" }}>
          <div
            className="font-mono"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              fontSize: "0.78rem",
              color: "var(--indigo)",
              letterSpacing: "0.12em",
              marginBottom: "0.65rem",
            }}
          >
            <Move3d size={15} />
            <span>INTERACTIVE 3D VENUE</span>
          </div>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 800,
              lineHeight: 1.05,
            }}
          >
            Explore the <span className="text-holo">3D Event Venue</span>
          </h2>
          <p
            style={{
              color: "var(--text-secondary)",
              marginTop: "0.75rem",
              lineHeight: 1.6,
            }}
          >
            Drag to orbit 360°, switch camera angles, or preview different event
            setups — DJ &amp; Concert, Corporate Summit, College Ceremony, or
            Esports Arena.
          </p>
        </div>

        <div
          className="glass-panel-strong"
          style={{
            borderRadius: "28px",
            overflow: "hidden",
            position: "relative",
            border: `1px solid ${theme.hex}44`,
            boxShadow: `0 25px 60px rgba(15, 23, 42, 0.1), 0 0 36px ${theme.hex}18`,
          }}
        >
          <div
            ref={containerRef}
            style={{
              width: "100%",
              height: "min(540px, 65vh)",
              cursor: "grab",
            }}
          />

          {/* Top-Left Live HUD Badge */}
          <div
            style={{
              position: "absolute",
              top: "1.15rem",
              left: "1.15rem",
              display: "flex",
              alignItems: "center",
              gap: "0.6rem",
              padding: "0.45rem 0.9rem",
              borderRadius: "999px",
              background: "var(--bg-surface-strong)",
              backdropFilter: "blur(12px)",
              border: "1px solid var(--border-strong)",
              pointerEvents: "none",
            }}
          >
            <span
              className="pulse-dot"
              style={{
                background: theme.hex,
                boxShadow: `0 0 10px ${theme.hex}`,
              }}
            />
            <span
              className="font-mono"
              style={{ fontSize: "0.72rem", color: "var(--text-primary)" }}
            >
              DRAG TO ORBIT • SCROLL TO ZOOM
            </span>
          </div>

          {/* Top-Right Auto-Rotate Toggle */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setAutoRotate((v) => !v);
            }}
            style={{
              position: "absolute",
              top: "1.15rem",
              right: "1.15rem",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              padding: "0.48rem 0.9rem",
              borderRadius: "999px",
              background: autoRotate
                ? "rgba(79, 70, 229, 0.12)"
                : "rgba(255, 255, 255, 0.85)",
              border: `1px solid ${autoRotate ? "var(--indigo)" : "rgba(15, 23, 42, 0.12)"}`,
              color: autoRotate ? "var(--indigo)" : "var(--text-secondary)",
              fontSize: "0.76rem",
              fontWeight: 600,
              cursor: "pointer",
              backdropFilter: "blur(12px)",
            }}
          >
            <RotateCw size={14} />
            <span>{autoRotate ? "Auto-Orbit ON" : "Auto-Orbit OFF"}</span>
          </button>

          {/* Bottom Control Deck */}
          <div
            style={{
              padding: "1.1rem 1.4rem",
              background: "var(--bg-surface-strong)",
              borderTop: "1px solid var(--border-glass)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1rem",
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <span
                className="font-mono"
                style={{
                  fontSize: "0.72rem",
                  color: "var(--text-muted)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.35rem",
                  marginRight: "0.35rem",
                }}
              >
                <Eye size={13} /> CAMERA:
              </span>
              {CAMERA_PRESETS.map((p) => {
                const active = preset.id === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setPreset(p);
                    }}
                    style={{
                      padding: "0.42rem 0.85rem",
                      borderRadius: "999px",
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      cursor: "pointer",
                      border: active
                        ? `1px solid ${theme.hex}`
                        : "1px solid rgba(15, 23, 42, 0.1)",
                      background: active
                        ? `${theme.hex}18`
                        : "rgba(15, 23, 42, 0.03)",
                      color: active ? theme.hex : "var(--text-secondary)",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <span
                className="font-mono"
                style={{
                  fontSize: "0.72rem",
                  color: "var(--text-muted)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.35rem",
                  marginRight: "0.35rem",
                }}
              >
                <Sun size={13} /> VENUE MODE:
              </span>
              {VENUE_MODES.map((t) => {
                const active = theme.id === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setTheme(t);
                    }}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      padding: "0.42rem 0.85rem",
                      borderRadius: "999px",
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      cursor: "pointer",
                      border: active
                        ? `1px solid ${t.hex}`
                        : "1px solid rgba(15, 23, 42, 0.1)",
                      background: active
                        ? `${t.hex}18`
                        : "rgba(15, 23, 42, 0.03)",
                      color: active ? t.hex : "var(--text-secondary)",
                    }}
                  >
                    <span
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "50%",
                        background: t.hex,
                        boxShadow: `0 0 8px ${t.hex}`,
                      }}
                    />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
