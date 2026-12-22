"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export type Variant = "ingot" | "stack" | "coin" | "globe" | "chip" | "rings" | "shield" | "candles";

/* Objets 3D décoratifs des pages intérieures (aucune donnée de marché représentée). */

const GOLD = 0xdcaa48;
const goldMat = (extra: Partial<THREE.MeshPhysicalMaterialParameters> = {}) =>
  new THREE.MeshPhysicalMaterial({ color: GOLD, metalness: 1, roughness: 0.18, clearcoat: 0.6, clearcoatRoughness: 0.15, envMapIntensity: 1.45, sheen: 0.3, sheenColor: new THREE.Color(0xfff0c8), ...extra });

/** Texture de relief : texte sombre sur fond gris neutre (servira de bumpMap / roughnessMap). */
function reliefTexture(draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, w = 1024, h = 512) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const g = c.getContext("2d")!;
  g.fillStyle = "#808080"; g.fillRect(0, 0, w, h);
  g.fillStyle = "#1c1c1c"; g.strokeStyle = "#1c1c1c";
  g.textAlign = "center"; g.textBaseline = "middle";
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = 8;
  return t;
}

/* ---------- Lingot : boîte arrondie dont le haut est resserré ---------- */
function makeIngot() {
  const L = 2.1, H = 0.56, D = 1.05, TX = 0.8, TZ = 0.74;
  const geo = new RoundedBoxGeometry(L, H, D, 6, 0.07);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const t = (pos.getY(i) + H / 2) / H; // 0 en bas, 1 en haut
    pos.setX(i, pos.getX(i) * (1 - (1 - TX) * t));
    pos.setZ(i, pos.getZ(i) * (1 - (1 - TZ) * t));
  }
  geo.computeVertexNormals();
  const group = new THREE.Group();
  const body = new THREE.Mesh(geo, goldMat());
  group.add(body);

  const relief = reliefTexture((g, w, h) => {
    g.font = "700 150px 'Inter Tight Variable', Arial, sans-serif";
    g.fillText("ALPHA IA", w / 2, h / 2 - 40);
    g.font = "600 46px 'Inter Tight Variable', Arial, sans-serif";
    g.fillText("BEYOND THE MARKET", w / 2, h / 2 + 80);
    g.lineWidth = 10; g.strokeRect(40, 40, w - 80, h - 80);
  });
  const top = new THREE.Mesh(
    new THREE.PlaneGeometry(L * TX - 0.22, D * TZ - 0.16),
    goldMat({ bumpMap: relief, bumpScale: 2.5, roughnessMap: relief, roughness: 0.32 })
  );
  top.rotation.x = -Math.PI / 2;
  top.position.y = H / 2 + 0.001;
  group.add(top);
  return group;
}

/* ---------- Pièce frappée ---------- */
function makeCoin() {
  const group = new THREE.Group();
  const R = 1.15, T = 0.16;
  const face = reliefTexture((g, w, h) => {
    g.font = "700 420px 'Inter Tight Variable', Georgia, serif";
    g.fillText("α", w / 2, h / 2 - 30);
    g.font = "700 64px 'Inter Tight Variable', Arial, sans-serif";
    g.fillText("ALPHA IA", w / 2, h / 2 + 250);
    g.lineWidth = 14; g.beginPath(); g.arc(w / 2, h / 2, w / 2 - 50, 0, Math.PI * 2); g.stroke();
    g.lineWidth = 4; g.beginPath(); g.arc(w / 2, h / 2, w / 2 - 80, 0, Math.PI * 2); g.stroke();
  }, 1024, 1024);
  face.center.set(0.5, 0.5);
  face.rotation = Math.PI / 2; // remet la gravure droite sur la face du cylindre
  const faceMat = goldMat({ bumpMap: face, bumpScale: 3, roughnessMap: face, roughness: 0.28 });
  const edge = goldMat({ roughness: 0.35 });
  const coin = new THREE.Mesh(new THREE.CylinderGeometry(R, R, T, 128, 1), [edge, faceMat, faceMat]);
  coin.rotation.x = Math.PI / 2; // face vers la caméra
  group.add(coin);
  // liseré en relief sur chaque face
  const rimGeo = new THREE.TorusGeometry(R - 0.03, 0.035, 16, 128);
  [T / 2, -T / 2].forEach((z) => {
    const rim = new THREE.Mesh(rimGeo, edge);
    rim.position.z = z;
    group.add(rim);
  });
  return group;
}

/* ---------- Globe des sessions ---------- */
const CITIES: [string, number, number][] = [
  ["Sydney", -33.87, 151.21],
  ["Tokyo", 35.68, 139.69],
  ["Londres", 51.51, -0.13],
  ["New York", 40.71, -74.01],
];
function latLon(lat: number, lon: number, r: number) {
  const phi = ((90 - lat) * Math.PI) / 180, th = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th));
}
function makeGlobe() {
  const group = new THREE.Group();
  const R = 1.4;
  // sphère sombre pour masquer les points de la face arrière
  group.add(new THREE.Mesh(new THREE.SphereGeometry(R * 0.985, 64, 64), new THREE.MeshStandardMaterial({ color: 0x0a0a0a, roughness: 1 })));
  // nuage de points régulier (spirale de Fibonacci)
  const N = 2600, pts: number[] = [];
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), a = i * Math.PI * (3 - Math.sqrt(5));
    pts.push(Math.cos(a) * r * R, y * R, Math.sin(a) * r * R);
  }
  const pg = new THREE.BufferGeometry();
  pg.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
  group.add(new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xb59a5e, size: 0.022, sizeAttenuation: true })));
  // anneau équatorial
  // villes et arcs
  const pins = CITIES.map(([, la, lo]) => latLon(la, lo, R));
  pins.forEach((p) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 16), new THREE.MeshBasicMaterial({ color: 0xf2c55a }));
    m.position.copy(p);
    group.add(m);
    const halo = new THREE.Mesh(new THREE.RingGeometry(0.06, 0.09, 32), new THREE.MeshBasicMaterial({ color: 0xf2c55a, transparent: true, opacity: 0.6, side: THREE.DoubleSide }));
    halo.position.copy(p.clone().multiplyScalar(1.002));
    halo.lookAt(p.clone().multiplyScalar(2));
    halo.userData.pulse = true;
    group.add(halo);
  });
  for (let i = 0; i < pins.length; i++) {
    const a = pins[i], b = pins[(i + 1) % pins.length];
    const mid = a.clone().add(b).multiplyScalar(0.5);
    mid.setLength(R + Math.min(0.55, a.distanceTo(b) * 0.22));
    const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 64, 0.011, 8, false), new THREE.MeshBasicMaterial({ color: 0xf2c55a }));
    group.add(tube);
  }
  // Le globe tourne autour d'un axe incliné ; le groupe parent porte l'inclinaison.
  const tilt = new THREE.Group();
  tilt.rotation.z = 0.2;
  tilt.rotation.x = 0.35;
  tilt.add(group);
  return tilt;
}

/* ---------- Processeur : support sombre, capot doré gravé, broches ---------- */
function makeChip() {
  const group = new THREE.Group();
  const dark = new THREE.MeshPhysicalMaterial({ color: 0x141416, metalness: 0.4, roughness: 0.45, clearcoat: 0.8, clearcoatRoughness: 0.25 });
  group.add(new THREE.Mesh(new RoundedBoxGeometry(2.4, 0.22, 2.4, 4, 0.06), dark));
  const relief = reliefTexture((g, w, h) => {
    g.font = "700 360px 'Inter Tight Variable', Georgia, serif";
    g.fillText("α", w / 2, h / 2 - 40);
    g.font = "700 70px 'Inter Tight Variable', Arial, sans-serif";
    g.fillText("ALPHA IA", w / 2, h / 2 + 260);
    g.lineWidth = 8; g.strokeRect(60, 60, w - 120, h - 120);
  }, 1024, 1024);
  const cap = new THREE.Mesh(new RoundedBoxGeometry(1.55, 0.14, 1.55, 4, 0.05), goldMat({ roughness: 0.25 }));
  cap.position.y = 0.17;
  group.add(cap);
  const top = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.4), goldMat({ bumpMap: relief, bumpScale: 2.5, roughnessMap: relief, roughness: 0.3 }));
  top.rotation.x = -Math.PI / 2; top.position.y = 0.241;
  group.add(top);
  const pin = new THREE.BoxGeometry(0.07, 0.05, 0.32), pm = goldMat({ roughness: 0.3 });
  for (let side = 0; side < 4; side++) {
    for (let i = 0; i < 10; i++) {
      const m = new THREE.Mesh(pin, pm);
      const off = -0.95 + i * 0.211;
      m.position.set(off, -0.02, 1.32);
      const holder = new THREE.Group(); holder.rotation.y = (side * Math.PI) / 2; holder.add(m);
      group.add(holder);
    }
  }
  return group;
}

/* ---------- Gyroscope : anneaux imbriqués autour d'une sphère ---------- */
function makeRings() {
  const group = new THREE.Group();
  const radii = [1.35, 1.08, 0.82];
  radii.forEach((r, i) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.055 - i * 0.008, 32, 160), goldMat({ roughness: 0.18 + i * 0.05 }));
    ring.userData.ring = i;
    group.add(ring);
  });
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 1), goldMat({ roughness: 0.15, flatShading: true }));
  core.userData.core = true;
  group.add(core);
  return group;
}

/* ---------- Écusson : forme extrudée et biseautée, coche en relief ---------- */
function makeShield() {
  const s = new THREE.Shape();
  s.moveTo(0, 1.25);
  s.bezierCurveTo(0.45, 1.05, 0.8, 1.0, 1.05, 1.0);
  s.lineTo(1.05, 0.1);
  s.bezierCurveTo(1.05, -0.65, 0.5, -1.05, 0, -1.3);
  s.bezierCurveTo(-0.5, -1.05, -1.05, -0.65, -1.05, 0.1);
  s.lineTo(-1.05, 1.0);
  s.bezierCurveTo(-0.8, 1.0, -0.45, 1.05, 0, 1.25);
  const group = new THREE.Group();
  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.07, bevelSegments: 8, curveSegments: 48 }), goldMat({ roughness: 0.22 }));
  body.position.z = -0.11;
  group.add(body);
  const inner = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 3 }),
    new THREE.MeshPhysicalMaterial({ color: 0x0d0d0f, metalness: 0.5, roughness: 0.35, clearcoat: 1 }));
  inner.scale.set(0.8, 0.8, 1); inner.position.set(0, 0.0, 0.17);
  group.add(inner);
  const check = new THREE.Shape();
  check.moveTo(-0.42, 0.02); check.lineTo(-0.12, -0.3); check.lineTo(0.46, 0.34); check.lineTo(0.34, 0.45);
  check.lineTo(-0.12, -0.06); check.lineTo(-0.3, -0.12); check.closePath();
  const ck = new THREE.Mesh(new THREE.ExtrudeGeometry(check, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 4 }), goldMat({ roughness: 0.15 }));
  ck.position.z = 0.22;
  group.add(ck);
  return group;
}

/* ---------- Bougies décoratives (aucune donnée : simple motif) ---------- */
function makeCandles() {
  const group = new THREE.Group();
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x1a1a1d, metalness: 0.2, roughness: 0.1, transmission: 0, clearcoat: 1, clearcoatRoughness: 0.05 });
  const shape = [[0.55, 0.7], [0.9, 0.5], [0.75, 0.85], [1.25, 0.6], [1.1, 0.95], [1.6, 0.7], [1.5, 1.0]];
  shape.forEach(([y, h], i) => {
    const up = i % 2 === 0 || i === shape.length - 1;
    const x = -1.5 + i * 0.5;
    const b = new THREE.Mesh(new RoundedBoxGeometry(0.28, h, 0.28, 3, 0.04), up ? goldMat({ roughness: 0.2 }) : glass);
    b.position.set(x, y - 0.9, 0);
    group.add(b);
    const wick = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, h + 0.5, 8), up ? goldMat({ roughness: 0.4 }) : new THREE.MeshStandardMaterial({ color: 0x55555a, metalness: 0.6, roughness: 0.4 }));
    wick.position.set(x, y - 0.9, 0);
    group.add(wick);
    b.userData.bob = i;
  });
  return group;
}

export function Scene3D({ variant }: { variant: Variant }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    el.appendChild(renderer.domElement);
    Object.assign(renderer.domElement.style, { width: "100%", height: "100%", display: "block" });

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(0, 0.8, 7);
    camera.lookAt(0, 0, 0);
    const key = new THREE.DirectionalLight(0xfff1d6, 2); key.position.set(3, 4, 5); scene.add(key);
    const rim = new THREE.DirectionalLight(0xffd27a, 1.4); rim.position.set(-4, 2, -3); scene.add(rim);

    let obj: THREE.Object3D;
    if (variant === "ingot") {
      obj = makeIngot();
      obj.scale.setScalar(1.45);
      obj.rotation.set(0.55, -0.6, 0.05);
    } else if (variant === "stack") {
      obj = new THREE.Group();
      const a = makeIngot(), b = makeIngot(), c = makeIngot();
      a.position.set(0, 0, -0.5); b.position.set(0, 0, 0.5);
      c.position.set(0, 0.56, 0);
      obj.add(a, b, c);
      obj.scale.setScalar(1.1);
      obj.position.y = -0.3;
      obj.rotation.set(0.4, -0.55, 0);
    } else if (variant === "coin") {
      obj = makeCoin();
      obj.scale.setScalar(1.0);
      obj.rotation.set(0.15, 0, 0);
    } else if (variant === "chip") {
      obj = makeChip();
      obj.scale.setScalar(1.05);
      obj.rotation.set(0.62, -0.5, 0);
    } else if (variant === "rings") {
      obj = makeRings();
      obj.scale.setScalar(1.05);
    } else if (variant === "shield") {
      obj = makeShield();
      obj.scale.setScalar(1.0);
      obj.rotation.set(0.05, -0.35, 0);
    } else if (variant === "candles") {
      obj = makeCandles();
      obj.scale.setScalar(1.0);
      obj.rotation.set(0.18, -0.35, 0);
      camera.position.set(0, 0.6, 8);
    } else {
      obj = makeGlobe();
      obj.scale.setScalar(0.92);
      camera.position.set(0, 0.4, 7.4);
    }
    // Pivot manipulable à la souris / au doigt (rotation avec inertie)
    const pivot = new THREE.Group();
    pivot.add(obj);
    scene.add(pivot);
    const baseRot = obj.rotation.clone();
    const fill = new THREE.PointLight(0xffc870, 6, 12, 2); fill.position.set(0, -2.2, 2.5); scene.add(fill);
    const top = new THREE.DirectionalLight(0xffffff, 0.8); top.position.set(0, 6, 1); scene.add(top);

    // ombre douce sous les objets posés
    if (variant !== "globe" && variant !== "rings" && variant !== "shield") {
      const sc = document.createElement("canvas"); sc.width = sc.height = 256;
      const sg = sc.getContext("2d")!;
      const grd = sg.createRadialGradient(128, 128, 0, 128, 128, 128);
      grd.addColorStop(0, "rgba(0,0,0,.7)"); grd.addColorStop(1, "rgba(0,0,0,0)");
      sg.fillStyle = grd; sg.fillRect(0, 0, 256, 256);
      const sh = new THREE.Mesh(new THREE.PlaneGeometry(4, 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }));
      sh.rotation.x = -Math.PI / 2;
      sh.position.y = variant === "coin" ? -1.4 : variant === "candles" ? -1.12 : variant === "chip" ? -0.75 : -0.9;
      scene.add(sh);
    }

    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(el);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => { mouse.tx = e.clientX / innerWidth - 0.5; mouse.ty = e.clientY / innerHeight - 0.5; };
    const drag = { on: false, x: 0, y: 0, vy: 0, vx: 0, tiltX: 0 };
    const cv = renderer.domElement;
    cv.style.cursor = "grab";
    cv.style.touchAction = "pan-y";
    const onDown = (e: PointerEvent) => { drag.on = true; drag.x = e.clientX; drag.y = e.clientY; cv.style.cursor = "grabbing"; cv.setPointerCapture(e.pointerId); };
    const onDrag = (e: PointerEvent) => {
      if (!drag.on) return;
      drag.vy = (e.clientX - drag.x) * 0.012; drag.vx = (e.clientY - drag.y) * 0.006;
      drag.x = e.clientX; drag.y = e.clientY;
      pivot.rotation.y += drag.vy;
      drag.tiltX = Math.max(-0.5, Math.min(0.5, drag.tiltX + drag.vx));
    };
    const onUp = () => { drag.on = false; cv.style.cursor = "grab"; };
    cv.addEventListener("pointerdown", onDown);
    cv.addEventListener("pointermove", onDrag);
    cv.addEventListener("pointerup", onUp);
    cv.addEventListener("pointercancel", onUp);
    addEventListener("pointermove", onMove, { passive: true });

    let raf = 0, visible = true;
    const t0 = performance.now();
    const frame = (now: number) => {
      const t = (now - t0) / 1000;
      mouse.x += (mouse.tx - mouse.x) * 0.05; mouse.y += (mouse.ty - mouse.y) * 0.05;
      if (!drag.on) {
        pivot.rotation.y += drag.vy; drag.vy *= 0.94;
        drag.tiltX *= 0.92;
      }
      pivot.rotation.x = drag.tiltX;
      const scrollTurn = Math.min(1, scrollY / 800) * 0.6;
      if (variant === "coin") {
        obj.rotation.y = (reduce ? 0.35 : Math.sin(t * 0.6) * 0.75) + mouse.x * 0.4;
        obj.rotation.x = baseRot.x + mouse.y * 0.2;
        obj.position.y = reduce ? 0 : Math.sin(t * 1.2) * 0.06;
      } else if (variant === "globe") {
        const inner = obj.children[0];
        inner.rotation.y = -1.35 + (reduce ? 0 : t * 0.12) + mouse.x * 0.5 + scrollTurn;
        obj.rotation.y = mouse.x * 0.1;
        obj.traverse((o) => {
          if (o.userData.pulse) {
            const s = 1 + ((t * 0.8) % 1) * 1.6;
            o.scale.setScalar(s);
            ((o as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = 0.7 * (1 - ((t * 0.8) % 1));
          }
        });
      } else if (variant === "rings") {
        obj.children.forEach((c) => {
          const i = c.userData.ring;
          if (i === 0) { c.rotation.x = (reduce ? 0.9 : t * 0.35) + mouse.y * 0.4; c.rotation.y = 0.3; }
          if (i === 1) { c.rotation.y = (reduce ? 0.8 : t * 0.5) + mouse.x * 0.5; c.rotation.x = 1.1; }
          if (i === 2) { c.rotation.x = (reduce ? 0.4 : -t * 0.65); c.rotation.z = (reduce ? 0.6 : t * 0.3); }
          if (c.userData.core) { c.rotation.y = t * 0.4; c.rotation.x = t * 0.2; }
        });
        obj.position.y = reduce ? 0 : Math.sin(t * 1.0) * 0.05;
      } else if (variant === "shield") {
        obj.rotation.y = baseRot.y + (reduce ? 0 : Math.sin(t * 0.5) * 0.35) + mouse.x * 0.5;
        obj.rotation.x = baseRot.x + mouse.y * 0.2;
        obj.position.y = reduce ? 0 : Math.sin(t * 1.1) * 0.06;
      } else if (variant === "candles") {
        obj.rotation.set(baseRot.x + mouse.y * 0.12, baseRot.y + mouse.x * 0.5 + (reduce ? 0 : Math.sin(t * 0.35) * 0.2), 0);
        obj.children.forEach((c) => { if (c.userData.bob !== undefined && !reduce) c.position.y += Math.sin(t * 1.4 + c.userData.bob) * 0.0015; });
      } else {
        obj.rotation.set(baseRot.x + mouse.y * 0.15, baseRot.y + mouse.x * 0.5 + (reduce ? 0 : Math.sin(t * 0.4) * 0.25) + scrollTurn, baseRot.z);
        obj.position.y = (variant === "stack" ? -0.3 : 0) + (reduce ? 0 : Math.sin(t * 1.1) * 0.05);
      }
      renderer.render(scene, camera);
      if (visible) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }
    });
    io.observe(el);

    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      removeEventListener("pointermove", onMove);
      cv.removeEventListener("pointerdown", onDown); cv.removeEventListener("pointermove", onDrag);
      cv.removeEventListener("pointerup", onUp); cv.removeEventListener("pointercancel", onUp);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mats = m.material ? (Array.isArray(m.material) ? m.material : [m.material]) : [];
        mats.forEach((mt) => {
          const mm = mt as THREE.MeshPhysicalMaterial;
          mm.map?.dispose(); mm.bumpMap?.dispose(); mm.roughnessMap?.dispose(); mt.dispose();
        });
      });
      pmrem.dispose(); renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, [variant]);

  return <div ref={host} aria-hidden className="h-full w-full select-none" />;
}
