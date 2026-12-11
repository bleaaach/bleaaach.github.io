/**
 * hero-jetson3d.js — procedural Jetson kit for the homepage hero.
 * Reworked per local Three.js library standards (Threejs-Awesome-Graphics):
 *  - RoundedBoxGeometry everywhere (no razor edges)
 *  - PBR identities: PCB with silkscreen texture, brushed-aluminum fins
 *    (anisotropy), plated mounting holes, chamfered connectors
 *  - Orbit animation decomposed: radial frame + separate self-spin quaternion,
 *    delta-time based (THREE.Clock), reduced-motion static pose
 * Loaded via dynamic import from an is:inline module script (index.astro).
 * Expects importmap { "three": "/vendor/three.module.js" } on the page.
 * Exposes init(hostEl).
 */
import * as THREE from '/vendor/three.module.js';
import { RoundedBoxGeometry } from '/vendor/addons/RoundedBoxGeometry.js';

/* ---------- deterministic RNG (stable hero across reloads) ---------- */
let _seed = 20261209;
const rand = () => ((_seed = (_seed * 16807) % 2147483647) / 2147483647);

export function init(host) {
  if (!host || host.dataset.j3d) return;
  host.dataset.j3d = '1';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const w = host.clientWidth || 560;
  const h = host.clientHeight || 420;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(w, h);
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, w / h, 0.1, 60);
  camera.position.set(4.8, 3.5, 7.0);
  camera.lookAt(0, 0.05, 0);

  /* ---------- lights ---------- */
  scene.add(new THREE.HemisphereLight(0xffffff, 0xc9d4c2, 1.1));
  const key = new THREE.DirectionalLight(0xffffff, 3.0);
  key.position.set(5, 7, 4);
  scene.add(key);
  // sharp 45° accent spot for crisp geometry shadows
  const spotTop = new THREE.SpotLight(0xffffff, 30, 0, Math.PI / 7, 0.5, 1);
  spotTop.position.set(3.2, 5.5, 4.6);
  spotTop.target.position.set(0, 0, 0.1);
  scene.add(spotTop);
  scene.add(spotTop.target);
  const fill = new THREE.DirectionalLight(0xfff1d4, 0.9);
  fill.position.set(-4, 2, -3);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xa8d8f0, 1.1);
  rim.position.set(-2, 3.5, -5);
  scene.add(rim);

  /* ---------- PMREM light box (metals need real environment) ---------- */
  (() => {
    const es = new THREE.Scene();
    const mk = (color, pos) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(24, 24),
        new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })
      );
      m.position.copy(pos);
      m.lookAt(0, 0, 0);
      return m;
    };
    es.add(mk(0xffffff, new THREE.Vector3(0, 12, 0)));
    es.add(mk(0xe8eee4, new THREE.Vector3(0, -12, 0)));
    es.add(mk(0xdce8f4, new THREE.Vector3(-12, 2, 0)));
    es.add(mk(0xfff3dc, new THREE.Vector3(12, 2, 0)));
    es.add(mk(0xf2f5f8, new THREE.Vector3(0, 2, -12)));
    es.add(mk(0xffffff, new THREE.Vector3(0, 2, 12)));
    const gen = new THREE.PMREMGenerator(renderer);
    scene.environment = gen.fromScene(es, 0.04).texture;
  })();

  /* ---------- material helpers ---------- */
  function mat(color, roughness = 0.42, metalness = 0.15) {
    return new THREE.MeshStandardMaterial({ color, roughness, metalness });
  }
  function rbox(w2, h2, d, m, radius = 0.05, seg = 4) {
    const mesh = new THREE.Mesh(new RoundedBoxGeometry(w2, h2, d, seg, radius), m);
    return mesh;
  }

  /* ---------- PCB silkscreen texture ---------- */
  const pcbTex = (() => {
    const c = document.createElement('canvas');
    c.width = 640; c.height = 424;
    const ctx = c.getContext('2d');
    const S = 2; // scale: canvas px ~ scene units
    // solder mask base
    const g = ctx.createLinearGradient(0, 0, 640, 424);
    g.addColorStop(0, '#0e5c2e');
    g.addColorStop(0.5, '#136b36');
    g.addColorStop(1, '#0d5429');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 424);
    // fine mask noise
    for (let i = 0; i < 1400; i++) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.03)';
      ctx.fillRect(rand() * 640, rand() * 424, 2, 2);
    }
// copper traces (inclined short runs, silkscreen-light green)
  ctx.strokeStyle = 'rgba(190,225,170,0.5)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 26; i++) {
    const x0 = 30 + rand() * 580, y0 = 20 + rand() * 380;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    for (let k = 0; k < 4 + Math.floor(rand() * 4); k++) {
      ctx.lineTo(x0 + (rand() - 0.5) * 90, y0 + (rand() - 0.5) * 90);
    }
    ctx.stroke();
  }
  // dense short traces + pads
  ctx.strokeStyle = 'rgba(160,200,140,0.32)';
  ctx.lineWidth = 0.9;
  for (let i = 0; i < 90; i++) {
    const x0 = 26 + rand() * 588, y0 = 20 + rand() * 384;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x0 + (rand() - 0.5) * 34, y0 + (rand() - 0.5) * 34);
    ctx.stroke();
  }
  // plated vias
  for (let i = 0; i < 40; i++) {
    const x = 26 + rand() * 586, y = 20 + rand() * 380;
    ctx.beginPath(); ctx.arc(x, y, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = '#c8b97c'; ctx.fill();
    ctx.beginPath(); ctx.arc(x, y, 1.4, 0, Math.PI * 2);
    ctx.fillStyle = '#0a3a1d'; ctx.fill();
  }
  // silkscreen reference designators (R1 C4 U2 …)
  ctx.fillStyle = 'rgba(244,250,240,0.55)';
  ctx.font = '11px monospace';
  const refs = ['R1', 'R2', 'R4', 'C1', 'C4', 'C7', 'U2', 'U5', 'J4', 'J7', 'TP5', 'SW1', 'D2', 'L1', 'L3', 'Q2'];
  for (let i = 0; i < refs.length; i++) {
    ctx.fillText(refs[i], 40 + rand() * 560, 210 + rand() * 190);
  }
    // silkscreen text
    ctx.fillStyle = 'rgba(244,250,240,0.88)';
    ctx.font = 'bold 22px monospace';
    ctx.fillText('reComputer J501', 46, 70);
    ctx.font = '17px monospace';
    ctx.fillText('Jetson AGX Orin · 64GB', 46, 100);
    ctx.fillStyle = 'rgba(244,250,240,0.62)';
    ctx.font = '13px monospace';
    ctx.fillText('U1  U2  U3        J1  J2  J3', 46, 150);
    ctx.fillText('TP1  TP2  TP3      +5V  GND', 46, 176);
    // white reference border
    ctx.strokeStyle = 'rgba(244,250,240,0.28)';
    ctx.lineWidth = 2;
    ctx.strokeRect(16, 14, 608, 396);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  })();

  /* ---------- brushed aluminum texture (fins) ---------- */
  const brushTex = (() => {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 64;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, 64);
    g.addColorStop(0, '#e8edf2');
    g.addColorStop(0.5, '#c7d0d8');
    g.addColorStop(1, '#dde4ea');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 64);
    for (let i = 0; i < 700; i++) {
      const y = rand() * 64;
      ctx.strokeStyle = rand() > 0.5 ? 'rgba(255,255,255,0.28)' : 'rgba(90,105,120,0.2)';
      ctx.lineWidth = 0.6 + rand();
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y + (rand() - 0.5) * 2); ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  })();

  /* ============ the kit ============ */
  const kit = new THREE.Group();

  /* PCB — rounded, silkscreen texture, plated mounting holes */
  const pcb = rbox(3.1, 0.1, 2.05, new THREE.MeshStandardMaterial({
    map: pcbTex, roughness: 0.34, metalness: 0.12,
  }), 0.09, 5);
  kit.add(pcb);

  // mounting holes: copper-plated through-holes at 4 corners
  const holeMat = new THREE.MeshStandardMaterial({ color: 0xd9c47e, roughness: 0.25, metalness: 0.9 });
  [[1.38, 0.9], [-1.38, 0.9], [1.38, -0.9], [-1.38, -0.9]].forEach(([x, z]) => {
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.13, 18), holeMat);
    ring.rotation.x = Math.PI / 2;
    ring.scale.z = 1.6; // squash into a plated ring look? no — keep barrel
    ring.scale.z = 1;
    ring.position.set(x, 0.0, z);
    kit.add(ring);
  });

  /* lime accent strip along front edge */
  const accent = rbox(2.9, 0.035, 0.14, mat(0x8FC31F, 0.45, 0.06), 0.04, 3);
  accent.position.set(0, 0.055, 1.0);
  kit.add(accent);

  /* SoM module — charcoal slab with chamfer + silver edge highlight */
  const som = rbox(1.5, 0.36, 1.05, mat(0x2b2e35, 0.42, 0.3), 0.08, 4);
  som.position.set(-0.15, 0.08, 0.15);
  kit.add(som);
  const somBand = rbox(1.5, 0.06, 1.05, mat(0xc7d0d8, 0.26, 0.9), 0.08, 4);
  somBand.position.set(-0.15, 0.035, 0.15);
  kit.add(somBand);

  /* heatsink — brushed aluminum base + rounded fins, stronger specular */
  const finMat = new THREE.MeshPhysicalMaterial({
    map: brushTex, roughness: 0.22, metalness: 0.9, anisotropy: 1.0,
  });
  const hbase = rbox(1.42, 0.07, 1.02, finMat, 0.08, 4);
  hbase.position.set(-0.15, 0.24, 0.15);
  kit.add(hbase);
  for (let i = -2; i <= 2; i++) {
    const fin = rbox(0.075, 0.17, 0.98, finMat, 0.045, 4);
    fin.position.set(-0.15 + i * 0.29, 0.36, 0.15);
    kit.add(fin);
  }
  // fins sharp-edge highlight strip along top of the block
  const finGlint = rbox(0.5, 0.012, 0.9, mat(0xf2f6fa, 0.15, 0.95), 0.01, 3);
  finGlint.position.set(-0.15, 0.462, 0.15);
  kit.add(finGlint);

  /* carrier board — navy, rounded, slightly larger than PCB */
  const carrier = rbox(3.3, 0.1, 2.25, mat(0x27415f, 0.32, 0.3), 0.1, 5);
  carrier.position.set(0, -0.1, 0);
  kit.add(carrier);
  const trace = rbox(3.0, 0.025, 2.0, mat(0xd2a92e, 0.28, 0.6), 0.06, 4);
  trace.position.set(0, -0.05, 0);
  kit.add(trace);

  /* connectors — rounded, plated, with darker plug apertures */
  const usbM = mat(0x2563eb, 0.3, 0.15);
  [[-0.66, 1.12], [0, 1.12], [0.66, 1.12]].forEach(([x, z]) => {
    const usb = rbox(0.22, 0.09, 0.16, usbM, 0.025, 3);
    usb.position.set(x, -0.02, z);
    kit.add(usb);
    // aperture
    const ap = rbox(0.14, 0.05, 0.05, mat(0x0f1b2e, 0.5, 0.2), 0.02, 3);
    ap.position.set(x, -0.01, z + 0.095);
    kit.add(ap);
  });
  const ethMat = mat(0xc9a227, 0.26, 0.65);
  [[-1.22, 1.13], [-0.28, 1.13]].forEach(([x, z]) => {
    const eth = rbox(0.34, 0.1, 0.16, ethMat, 0.03, 3);
    eth.position.set(x, -0.02, z);
    kit.add(eth);
    const ap = rbox(0.24, 0.06, 0.05, mat(0x1a1406, 0.5, 0.2), 0.02, 3);
    ap.position.set(x, -0.01, z + 0.095);
    kit.add(ap);
  });
  const hdmi = rbox(0.46, 0.07, 0.18, mat(0x8a94a0, 0.26, 0.75), 0.03, 3);
  hdmi.position.set(0.9, -0.04, -1.13);
  kit.add(hdmi);
  const pwr = rbox(0.2, 0.06, 0.18, mat(0x5b6470, 0.26, 0.75), 0.03, 3);
  pwr.position.set(-1.3, -0.04, -1.13);
  kit.add(pwr);

  /* on-board chips — small rounded packages with silver tops */
  const chipM = mat(0x3b8f5e, 0.36, 0.2);
  const chipA = rbox(0.52, 0.05, 0.52, chipM, 0.03, 3);
  chipA.position.set(1.05, 0.055, 0.85);
  kit.add(chipA);
  const chipB = rbox(0.32, 0.045, 0.32, mat(0x5b6470, 0.34, 0.3), 0.03, 3);
  chipB.position.set(0.42, 0.052, -0.72);
  kit.add(chipB);
  const chipC = rbox(0.2, 0.04, 0.2, mat(0x374151, 0.4, 0.25), 0.02, 3);
  chipC.position.set(1.32, 0.05, -0.5);
  kit.add(chipC);

  kit.rotation.x = 0.02;
  scene.add(kit);

  /* ---------- orbiting modules (rounded, grain texture, fewer = cleaner) ---------- */
  function grainTex() {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#3a3d45'; ctx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 500; i++) {
      ctx.globalAlpha = 0.2 + rand() * 0.5;
      ctx.fillStyle = rand() > 0.7 ? '#ffffff' : (rand() > 0.5 ? '#8ba08d' : '#aeb9c2');
      const s = 1 + rand() * 3;
      ctx.fillRect(rand() * 128, rand() * 128, s, s);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }
  const orbiters = [];
  function orbiter(rad, height, size, phase) {
    const m = new THREE.MeshStandardMaterial({
      map: grainTex(), roughness: 0.45, metalness: 0.25,
    });
    const cube = rbox(size, size, size, m, size * 0.18, 3);
    cube.position.set(rad, height, 0);
    cube.userData = { rad, height, phase };
    scene.add(cube);
    orbiters.push(cube);
  }
  orbiter(2.6, 0.9, 0.3, 0.0);
  orbiter(2.75, -0.9, 0.24, 2.1);

  /* ---------- ground shadow (two-layer contact + ambient) ---------- */
  function softShadow(canvasSize, coreA, midA, radiusPct) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(128, 128, 4, 128, 128, 128 * radiusPct);
    g.addColorStop(0, coreA);
    g.addColorStop(0.55, midA);
    g.addColorStop(1, 'rgba(24,34,79,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return new THREE.Mesh(
      new THREE.PlaneGeometry(3.8, 2.4),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })
    );
  }
  const shadowA = softShadow(256, 'rgba(24,34,79,0.32)', 'rgba(24,34,79,0.14)', 0.52);
  shadowA.rotation.x = -Math.PI / 2;
  shadowA.position.set(0.1, -0.28, 0);
  scene.add(shadowA);
  const shadowB = softShadow(256, 'rgba(24,34,79,0.28)', 'rgba(24,34,79,0.06)', 0.72);
  shadowB.rotation.x = -Math.PI / 2;
  shadowB.position.set(0.1, -0.27, 0);
  scene.add(shadowB);

  /* ---------- animate: delta-based, orbital frame + self-spin separated ---------- */
  const clock = new THREE.Clock();
  function frame() {
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.getElapsedTime();
    if (!reduced) {
      kit.rotation.y += dt * 0.5;
      kit.position.y = Math.sin(t * 0.8) * 0.05;
      [shadowA, shadowB].forEach((s, i) => {
        const sc = 1 + Math.sin(t * 0.8) * (0.1 - i * 0.03);
        s.scale.set(sc, sc, 1);
        s.material.opacity = 0.55 + Math.sin(t * 0.8 + i) * 0.2;
      });
      orbiters.forEach(o => {
        const { rad, height, phase } = o.userData;
        const a = t * 0.5 + phase;
        // orbital frame first, then self-spin as separate quaternion
        o.position.set(Math.cos(a) * rad, height + Math.sin(t * 1.1 + phase) * 0.15, Math.sin(a) * rad);
        o.rotation.set(t * 0.85 + phase, t * 0.6 - phase, 0);
      });
    } else {
      kit.rotation.y = 0.6;
      kit.position.y = 0;
      orbiters.forEach(o => { o.visible = false; });
    }
    renderer.render(scene, camera);
  }
  renderer.setAnimationLoop(frame);
  host.classList.add('j3d-ready');

  /* ---------- resize ---------- */
  const onResize = () => {
    const w2 = host.clientWidth, h2 = host.clientHeight;
    if (!w2 || !h2) return;
    renderer.setSize(w2, h2);
    camera.aspect = w2 / h2;
    camera.updateProjectionMatrix();
  };
  window.addEventListener('resize', onResize);
  host._j3dCleanup = () => {
    window.removeEventListener('resize', onResize);
    renderer.setAnimationLoop(null);
    renderer.dispose();
    host.querySelectorAll('canvas').forEach(c => c.remove());
    delete host.dataset.j3d;
  };
}