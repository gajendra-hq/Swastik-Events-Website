import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Sparkles, ShieldCheck, ArrowUpRight, Check } from "lucide-react";
import { PASS_TIERS } from "../data/eventsData";

function drawPassTexture(canvas, { name, org, tier }) {
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;

  // Pearl Titanium Light Gradient
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(0.5, "#f1f5ff");
  grad.addColorStop(1, "#e8f4ff");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Soft Iridescent Orb
  const orb = ctx.createRadialGradient(
    w * 0.82,
    h * 0.18,
    10,
    w * 0.82,
    h * 0.18,
    340,
  );
  orb.addColorStop(0, `${tier.accent}33`);
  orb.addColorStop(1, "transparent");
  ctx.fillStyle = orb;
  ctx.fillRect(0, 0, w, h);

  // Architectural Grid
  ctx.strokeStyle = "rgba(15, 23, 42, 0.05)";
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Border
  ctx.strokeStyle = tier.accent;
  ctx.lineWidth = 7;
  ctx.strokeRect(18, 18, w - 36, h - 36);

  // Header
  ctx.fillStyle = tier.accent;
  ctx.font = "bold 22px monospace";
  ctx.fillText("SWASTIK EVENTS // OFFICIAL PASS", 48, 70);

  // Tier Pill
  ctx.fillStyle = `${tier.accent}1f`;
  ctx.fillRect(48, 90, 270, 40);
  ctx.strokeStyle = tier.accent;
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 90, 270, 40);
  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 20px sans-serif";
  ctx.fillText(tier.name.toUpperCase(), 64, 117);

  // Gold Smart Chip
  ctx.fillStyle = "#eab308";
  ctx.fillRect(48, 165, 76, 56);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2;
  ctx.strokeRect(58, 175, 56, 36);

  // Attendee Name
  ctx.fillStyle = "#64748b";
  ctx.font = "18px monospace";
  ctx.fillText("ATTENDEE", 48, 285);

  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 44px sans-serif";
  const safeName = (name || "ALEX MERCER").toUpperCase().slice(0, 18);
  ctx.fillText(safeName, 48, 338);

  // Organization
  ctx.fillStyle = "#64748b";
  ctx.font = "18px monospace";
  ctx.fillText("AFFILIATION", 48, 398);

  ctx.fillStyle = tier.accent;
  ctx.font = "bold 26px sans-serif";
  const safeOrg = (org || "INSTITUTE OF TECH").toUpperCase().slice(0, 26);
  ctx.fillText(safeOrg, 48, 434);

  // Bottom Metadata
  ctx.fillStyle = "#334155";
  ctx.font = "18px monospace";
  ctx.fillText("MAR 20-22 • MAIN ARENA", 48, 530);
  ctx.fillText(`ID: SWK-${tier.id.toUpperCase().slice(0, 3)}-2027`, 48, 562);

  // Deterministic QR-style Matrix
  const qrX = w - 210;
  const qrY = h - 210;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(qrX - 12, qrY - 12, 164, 164);
  ctx.strokeStyle = "rgba(15, 23, 42, 0.12)";
  ctx.lineWidth = 2;
  ctx.strokeRect(qrX - 12, qrY - 12, 164, 164);
  ctx.fillStyle = "#0f172a";
  const seedStr = safeName + tier.id;
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 10; c++) {
      const charCode = seedStr.charCodeAt((r * 10 + c) % seedStr.length) || 7;
      if (
        (charCode + r * 3 + c * 7) % 2 === 0 ||
        (r < 3 && c < 3) ||
        (r > 6 && c < 3) ||
        (r < 3 && c > 6)
      ) {
        ctx.fillRect(qrX + c * 14, qrY + r * 14, 12, 12);
      }
    }
  }
}

export default function HoloPass3D({ onBookPass }) {
  const mountRef = useRef(null);
  const [name, setName] = useState("Aarav Sharma");
  const [org, setOrg] = useState("Dept. of Computer Science");
  const [selectedTier, setSelectedTier] = useState(PASS_TIERS[1]);

  const textureRef = useRef(null);
  const canvasTexRef = useRef(null);
  const rimMatRef = useRef(null);

  useEffect(() => {
    if (!canvasTexRef.current || !textureRef.current) return;
    drawPassTexture(canvasTexRef.current, { name, org, tier: selectedTier });
    textureRef.current.needsUpdate = true;
    if (rimMatRef.current) {
      rimMatRef.current.color.set(selectedTier.accent);
      rimMatRef.current.emissive.set(selectedTier.accent);
    }
  }, [name, org, selectedTier]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 50);
    camera.position.set(0, 0, 6.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.55));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.2);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const backLight = new THREE.DirectionalLight(0x4f46e5, 0.9);
    backLight.position.set(-4, -3, 4);
    scene.add(backLight);

    const texCanvas = document.createElement("canvas");
    texCanvas.width = 960;
    texCanvas.height = 600;
    canvasTexRef.current = texCanvas;
    drawPassTexture(texCanvas, { name, org, tier: selectedTier });

    const frontTex = new THREE.CanvasTexture(texCanvas);
    frontTex.colorSpace = THREE.SRGBColorSpace;
    textureRef.current = frontTex;

    const cardGroup = new THREE.Group();
    scene.add(cardGroup);

    const rimMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(selectedTier.accent),
      emissive: new THREE.Color(selectedTier.accent),
      emissiveIntensity: 0.25,
      metalness: 0.6,
      roughness: 0.25,
    });
    rimMatRef.current = rimMat;

    const faceMat = new THREE.MeshStandardMaterial({
      map: frontTex,
      metalness: 0.15,
      roughness: 0.22,
    });

    const backMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.35,
      roughness: 0.25,
    });

    const cardGeo = new THREE.BoxGeometry(3.8, 2.38, 0.08);
    const cardMesh = new THREE.Mesh(cardGeo, [
      rimMat,
      rimMat,
      rimMat,
      rimMat,
      faceMat,
      backMat,
    ]);
    cardGroup.add(cardMesh);

    const haloGeo = new THREE.TorusGeometry(2.15, 0.015, 16, 100);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0x4f46e5,
      transparent: true,
      opacity: 0.25,
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.position.z = -0.35;
    cardGroup.add(halo);

    let targetRotX = 0;
    let targetRotY = 0;
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    const onPointerMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (isDragging) {
        targetRotY += (e.clientX - prevX) * 0.012;
        targetRotX += (e.clientY - prevY) * 0.012;
        prevX = e.clientX;
        prevY = e.clientY;
      } else {
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        targetRotY = nx * 0.42;
        targetRotX = ny * 0.28;
      }
    };

    const onPointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onPointerLeave = () => {
      isDragging = false;
      targetRotX = 0;
      targetRotY = 0;
    };

    const dom = renderer.domElement;
    dom.addEventListener("pointermove", onPointerMove);
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    dom.addEventListener("pointerleave", onPointerLeave);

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

      cardGroup.rotation.y +=
        (targetRotY + Math.sin(t * 0.8) * 0.12 - cardGroup.rotation.y) * 0.08;
      cardGroup.rotation.x +=
        (targetRotX + Math.cos(t * 0.6) * 0.06 - cardGroup.rotation.x) * 0.08;
      cardGroup.position.y = Math.sin(t * 1.4) * 0.08;
      halo.rotation.z = t * 0.25;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      dom.removeEventListener("pointermove", onPointerMove);
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      dom.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", handleResize);
      cardGeo.dispose();
      frontTex.dispose();
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  return (
    <section id="holopass" style={{ padding: "6rem 0", position: "relative" }}>
      <div className="section-container">
        <div style={{ marginBottom: "2.5rem", maxWidth: "660px" }}>
          <div
            className="font-mono"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              fontSize: "0.78rem",
              color: "var(--rose)",
              letterSpacing: "0.12em",
              marginBottom: "0.65rem",
              fontWeight: 700,
            }}
          >
            <Sparkles size={14} />
            <span>DIGITAL PASS PREVIEW</span>
          </div>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 800,
              lineHeight: 1.05,
            }}
          >
            Customize Your <span className="text-holo">Event Pass</span>
          </h2>
          <p
            style={{
              color: "var(--text-secondary)",
              marginTop: "0.75rem",
              lineHeight: 1.6,
            }}
          >
            Enter your name and organization below to preview your personalized
            digital pass card before downloading your E-Pass.
          </p>
        </div>

        <div
          className="glass-panel-strong"
          style={{
            borderRadius: "28px",
            padding: "2rem",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
            gap: "2rem",
            alignItems: "center",
          }}
        >
          <div style={{ position: "relative" }}>
            <div
              ref={mountRef}
              style={{
                width: "100%",
                height: "380px",
                cursor: "grab",
                borderRadius: "20px",
                background:
                  "radial-gradient(circle at center, rgba(79, 70, 229, 0.08), transparent 70%)",
              }}
            />
            <div
              className="font-mono"
              style={{
                textAlign: "center",
                fontSize: "0.72rem",
                color: "var(--text-muted)",
                marginTop: "0.5rem",
              }}
            >
              DRAG OR MOVE CURSOR TO PREVIEW PASS FINISH
            </div>
          </div>

          <div
            style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}
          >
            <div>
              <label
                className="font-mono"
                style={{
                  display: "block",
                  fontSize: "0.75rem",
                  color: "var(--text-secondary)",
                  marginBottom: "0.45rem",
                  fontWeight: 600,
                }}
              >
                YOUR FULL NAME
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                maxLength={24}
                style={{
                  width: "100%",
                  padding: "0.85rem 1rem",
                  borderRadius: "12px",
                  border: "1px solid var(--border-strong)",
                  background: "var(--input-bg)",
                  color: "var(--text-primary)",
                  fontSize: "0.95rem",
                  fontFamily: "var(--font-sans)",
                  outline: "none",
                }}
              />
            </div>

            <div>
              <label
                className="font-mono"
                style={{
                  display: "block",
                  fontSize: "0.75rem",
                  color: "var(--text-secondary)",
                  marginBottom: "0.45rem",
                  fontWeight: 600,
                }}
              >
                COLLEGE / ORGANIZATION
              </label>
              <input
                type="text"
                value={org}
                onChange={(e) => setOrg(e.target.value)}
                placeholder="e.g. NIT / IIT / Computer Science"
                maxLength={32}
                style={{
                  width: "100%",
                  padding: "0.85rem 1rem",
                  borderRadius: "12px",
                  border: "1px solid var(--border-strong)",
                  background: "var(--input-bg)",
                  color: "var(--text-primary)",
                  fontSize: "0.95rem",
                  fontFamily: "var(--font-sans)",
                  outline: "none",
                }}
              />
            </div>

            <div>
              <label
                className="font-mono"
                style={{
                  display: "block",
                  fontSize: "0.75rem",
                  color: "var(--text-secondary)",
                  marginBottom: "0.55rem",
                  fontWeight: 600,
                }}
              >
                SELECT ACCESS TIER
              </label>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(115px, 1fr))",
                  gap: "0.65rem",
                }}
              >
                {PASS_TIERS.map((tier) => {
                  const active = selectedTier.id === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => {
                        setSelectedTier(tier);
                      }}
                      style={{
                        padding: "0.85rem 0.75rem",
                        borderRadius: "14px",
                        border: active
                          ? `1.5px solid ${tier.accent}`
                          : "1px solid var(--border-strong)",
                        background: active
                          ? `${tier.accent}1e`
                          : "var(--bg-subtle)",
                        color: "var(--text-primary)",
                        cursor: "pointer",
                        textAlign: "left",
                        transition: "all 0.2s ease",
                      }}
                    >
                      <div
                        className="font-mono"
                        style={{
                          fontSize: "0.62rem",
                          fontWeight: 700,
                          color: tier.accent,
                          marginBottom: "0.2rem",
                        }}
                      >
                        {tier.tag}
                      </div>
                      <div style={{ fontSize: "0.82rem", fontWeight: 700 }}>
                        {tier.name.split(" ")[0]}
                      </div>
                      <div
                        className="font-mono"
                        style={{
                          fontSize: "0.95rem",
                          fontWeight: 800,
                          color: "var(--text-primary)",
                          marginTop: "0.2rem",
                        }}
                      >
                        ₹{tier.price}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              style={{
                padding: "1rem",
                borderRadius: "14px",
                background: "var(--bg-subtle)",
                border: "1px solid var(--border-glass)",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: "0.5rem",
              }}
            >
              {selectedTier.perks.map((perk) => (
                <div
                  key={perk}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.45rem",
                    fontSize: "0.82rem",
                    color: "var(--text-secondary)",
                    fontWeight: 500,
                  }}
                >
                  <Check size={14} color={selectedTier.accent} />
                  <span>{perk}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                onBookPass({
                  title: `${selectedTier.name} — ${name || "Attendee"}`,
                  price: selectedTier.price,
                  venue: "All-Access Summit Pass",
                  date: "March 20–22, 2027",
                  prefillName: name,
                  prefillOrg: org,
                });
              }}
              style={{ width: "100%", padding: "1rem" }}
            >
              <ShieldCheck size={18} />
              <span>
                Mint &amp; Claim {selectedTier.name} (₹{selectedTier.price})
              </span>
              <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
