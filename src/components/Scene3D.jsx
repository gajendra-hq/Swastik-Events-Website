import React, { useEffect, useRef } from "react";
import * as THREE from "three";

function createBokehTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.35, "rgba(255, 255, 255, 0.5)");
  grad.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

export default function Scene3D({ pulseTrigger }) {
  const mountRef = useRef(null);
  const pulseRef = useRef(0);

  useEffect(() => {
    if (pulseTrigger > 0) {
      pulseRef.current = 1.0;
    }
  }, [pulseTrigger]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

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
    scene.fog = new THREE.FogExp2(isLightSystem() ? 0xf8fafc : 0x06080d, 0.032);

    const mediaQuery = window.matchMedia("(prefers-color-scheme: light)");
    const onThemeChange = (e) => {
      if (!document.documentElement.hasAttribute("data-theme")) {
        scene.fog.color.setHex(e.matches ? 0xf8fafc : 0x06080d);
      }
    };
    const onCustomTheme = (e) => {
      scene.fog.color.setHex(e.detail?.isLight ? 0xf8fafc : 0x06080d);
    };
    mediaQuery.addEventListener("change", onThemeChange);
    window.addEventListener("swastik-theme-change", onCustomTheme);

    const camera = new THREE.PerspectiveCamera(
      48,
      window.innerWidth / window.innerHeight,
      0.1,
      100,
    );
    camera.position.set(0, 0.2, 9.2);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "default",
      });
    } catch {
      return undefined;
    }
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // Subtle Ambient Bokeh Particles only (no background images)
    const bokehTex = createBokehTexture();
    const bokehCount = 70;
    const bPos = new Float32Array(bokehCount * 3);
    const bCol = new Float32Array(bokehCount * 3);
    const palette = [
      new THREE.Color(0xf97316),
      new THREE.Color(0x38bdf8),
      new THREE.Color(0xffffff),
    ];

    for (let i = 0; i < bokehCount; i++) {
      bPos[i * 3] = (Math.random() - 0.5) * 20;
      bPos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      bPos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 3;

      const c = palette[i % palette.length];
      bCol[i * 3] = c.r;
      bCol[i * 3 + 1] = c.g;
      bCol[i * 3 + 2] = c.b;
    }

    const bokehGeo = new THREE.BufferGeometry();
    bokehGeo.setAttribute("position", new THREE.BufferAttribute(bPos, 3));
    bokehGeo.setAttribute("color", new THREE.BufferAttribute(bCol, 3));

    const bokehMat = new THREE.PointsMaterial({
      size: 0.36,
      map: bokehTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const bokehField = new THREE.Points(bokehGeo, bokehMat);
    scene.add(bokehField);

    // Subtle Celebration Particle Burst on Hero Click
    const burstCount = 55;
    const burstPos = new Float32Array(burstCount * 3);
    const burstCol = new Float32Array(burstCount * 3);
    const burstVel = [];
    for (let i = 0; i < burstCount; i++) {
      burstPos[i * 3] = 0;
      burstPos[i * 3 + 1] = 0;
      burstPos[i * 3 + 2] = 0;
      const c = palette[i % palette.length];
      burstCol[i * 3] = c.r;
      burstCol[i * 3 + 1] = c.g;
      burstCol[i * 3 + 2] = c.b;
      burstVel.push(new THREE.Vector3(0, 0, 0));
    }
    const burstGeo = new THREE.BufferGeometry();
    burstGeo.setAttribute("position", new THREE.BufferAttribute(burstPos, 3));
    burstGeo.setAttribute("color", new THREE.BufferAttribute(burstCol, 3));
    const burstMat = new THREE.PointsMaterial({
      size: 0.32,
      map: bokehTex,
      vertexColors: true,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const burstPoints = new THREE.Points(burstGeo, burstMat);
    scene.add(burstPoints);

    let prevPulse = 0;
    const targetMouse = new THREE.Vector2(0, 0);
    const currentMouse = new THREE.Vector2(0, 0);

    const handleMouseMove = (e) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("resize", handleResize);

    const clock = new THREE.Clock();
    let animId;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (document.hidden) return;
      const t = clock.getElapsedTime();

      currentMouse.lerp(targetMouse, 0.05);

      if (pulseRef.current > 0.85 && prevPulse <= 0.85) {
        const pAttr = burstGeo.attributes.position;
        for (let i = 0; i < burstCount; i++) {
          pAttr.setXYZ(i, 0, 0, 1.5);
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.random() * Math.PI;
          const spd = 0.05 + Math.random() * 0.1;
          burstVel[i].set(
            Math.sin(phi) * Math.cos(theta) * spd,
            Math.cos(phi) * spd,
            Math.sin(phi) * Math.sin(theta) * spd,
          );
        }
        pAttr.needsUpdate = true;
        burstMat.opacity = 0.85;
      }
      prevPulse = pulseRef.current;

      if (burstMat.opacity > 0.01) {
        const pAttr = burstGeo.attributes.position;
        for (let i = 0; i < burstCount; i++) {
          pAttr.setXYZ(
            i,
            pAttr.getX(i) + burstVel[i].x,
            pAttr.getY(i) + burstVel[i].y,
            pAttr.getZ(i) + burstVel[i].z,
          );
          burstVel[i].multiplyScalar(0.95);
        }
        pAttr.needsUpdate = true;
        burstMat.opacity *= 0.93;
      }

      pulseRef.current *= 0.93;

      bokehField.rotation.y = t * 0.015 + currentMouse.x * 0.04;
      bokehField.rotation.x = currentMouse.y * 0.03;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      mediaQuery.removeEventListener("change", onThemeChange);
      window.removeEventListener("swastik-theme-change", onCustomTheme);
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      bokehGeo.dispose();
      bokehTex.dispose();
      burstGeo.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
      aria-hidden="true"
    />
  );
}
