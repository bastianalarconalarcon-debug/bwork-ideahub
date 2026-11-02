// Escena 3D del IdeaHub, compartida por el generador de frames (scripts/render/) y por el
// modo `three` del hero. JavaScript plano para que el navegador lo cargue sin compilar.
//
// createIdeaHubScene(renderer, opciones) devuelve { scene, camera, update(p), setAspect(a) }.
// update(p) recibe el progreso del scroll (0 a 1) y deja la escena en esa pose.
// Modos, en orden de preferencia: fotos oficiales (front/rear/meta), un .glb (model) o el modelo procedural.

import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const INK = 0x0e0e10;

// IdeaHub B3 86": 1953 × 1180,6 × 91,8 mm (ficha técnica).
const W = 1.953;
const H = 1.1806;
const D = 0.0918;
const TOP = 0.075; // barra superior con cámara
const BOTTOM = 0.055; // barra inferior con parlantes
const SIDE = 0.016;
const CAM_Y = H / 2 - TOP / 2;
const FLOOR_Y = -1.45;

// Recorte de la interfaz dentro de la foto del Board 3 Pro (fracciones de la imagen).
const SCREEN_CROP = { x: 0.02, y: 0.048, w: 0.96, h: 0.898 };

/**
 * Pose de cámara y estado de la pantalla a lo largo del scroll.
 * `place` y `mplace` (escritorio / vertical) dicen dónde debe quedar el punto mirado en pantalla,
 * en fracciones desde el centro (x a la derecha, y hacia arriba), para dejar libre la zona del texto.
 */
const KEYS = [
  { p: 0.0, cam: [0.0, 0.35, 7.2], tgt: [0, 0, 0], place: [0, -0.24], mplace: [0, -0.2], yaw: -0.62, power: 0, board: 0, stroke: 0 },
  { p: 0.14, cam: [0.0, 0.2, 5.6], tgt: [0, 0, 0], place: [0, -0.14], mplace: [0, -0.1], yaw: -0.4, power: 0, board: 0, stroke: 0 },
  { p: 0.26, cam: [0.0, 0.02, 3.6], tgt: [0, 0, 0], place: [0.2, 0.1], mplace: [0, 0.2], yaw: 0, power: 1, board: 0, stroke: 0 },
  { p: 0.36, cam: [0.0, 0.02, 3.45], tgt: [0, 0, 0], place: [0.2, 0.1], mplace: [0, 0.2], yaw: 0, power: 1, board: 0, stroke: 0 },
  { p: 0.46, cam: [0.05, CAM_Y + 0.07, 1.05], tgt: [0, CAM_Y, 0], place: [0.12, 0.26], mplace: [0, 0.28], yaw: 0.08, power: 0.2, board: 0, stroke: 0 },
  { p: 0.54, cam: [0.0, CAM_Y + 0.05, 0.95], tgt: [0, CAM_Y, 0], place: [0.12, 0.26], mplace: [0, 0.28], yaw: 0.04, power: 0.2, board: 0, stroke: 0 },
  { p: 0.62, cam: [0.75, 0.05, 2.5], tgt: [0, 0, 0], place: [0.22, 0.1], mplace: [0, 0.2], yaw: -0.18, power: 1, board: 1, stroke: 0 },
  { p: 0.74, cam: [0.62, 0.0, 2.4], tgt: [0, 0, 0], place: [0.22, 0.1], mplace: [0, 0.2], yaw: -0.14, power: 1, board: 1, stroke: 1 },
  { p: 0.84, cam: [-1.2, 0.1, 3.8], tgt: [0, 0, 0], place: [0.22, 0.12], mplace: [0, 0.2], yaw: 0.42, power: 1, board: 0, stroke: 1 },
  { p: 1.0, cam: [0.0, -0.25, 6.4], tgt: [0, -0.35, 0], place: [0.24, 0.04], mplace: [0, 0.16], yaw: 0, power: 1, board: 0, stroke: 1 },
];

const smooth = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;

/** Pose del modelo procedural en el progreso `p` (0 a 1). */
export function poseAt(p) {
  return sampleKeys(KEYS, p);
}

function roundedRect(w, h, r) {
  const s = new THREE.Shape();
  s.moveTo(-w / 2 + r, -h / 2);
  s.lineTo(w / 2 - r, -h / 2);
  s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  s.lineTo(w / 2, h / 2 - r);
  s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  s.lineTo(-w / 2 + r, h / 2);
  s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  s.lineTo(-w / 2, -h / 2 + r);
  s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
  return s;
}

function slab(w, h, depth, r, material, hole) {
  const shape = roundedRect(w, h, r);
  if (hole) {
    const path = new THREE.Path();
    const { x, y, w: hw, h: hh } = hole;
    path.moveTo(x - hw / 2, y - hh / 2);
    path.lineTo(x - hw / 2, y + hh / 2);
    path.lineTo(x + hw / 2, y + hh / 2);
    path.lineTo(x + hw / 2, y - hh / 2);
    path.lineTo(x - hw / 2, y - hh / 2);
    shape.holes.push(path);
  }
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.004,
    bevelSegments: 3,
    curveSegments: 10,
  });
  geo.translate(0, 0, -depth / 2);
  return new THREE.Mesh(geo, material);
}

/** Trazo "a mano" para la pizarra: un recuadro, una flecha y un círculo. */
function strokePaths(cw, ch) {
  const pts = (arr) => arr.map(([x, y]) => [x * cw, y * ch]);
  const wobble = (n, fx, fy) =>
    Array.from({ length: n + 1 }, (_, i) => {
      const t = i / n;
      return [fx(t), fy(t)];
    });
  const box = pts([[0.14, 0.3], [0.38, 0.29], [0.385, 0.56], [0.15, 0.57], [0.142, 0.31]]);
  const arrow = pts(
    wobble(24, (t) => 0.42 + 0.2 * t, (t) => 0.44 - 0.05 * Math.sin(t * Math.PI)).concat([
      [0.6, 0.4],
      [0.62, 0.44],
      [0.6, 0.48],
    ]),
  );
  const circle = pts(wobble(48, (t) => 0.76 + 0.1 * Math.cos(t * Math.PI * 2.1 - 0.4), (t) => 0.44 + 0.15 * Math.sin(t * Math.PI * 2.1 - 0.4)));
  const underline = pts(wobble(16, (t) => 0.16 + 0.68 * t, (t) => 0.72 + 0.012 * Math.sin(t * 9)));
  return [
    { color: "#1D1D1F", width: 10, points: box },
    { color: "#1D1D1F", width: 10, points: arrow },
    { color: "#75603F", width: 12, points: circle },
    { color: "#75603F", width: 8, points: underline },
  ];
}

function drawStrokes(ctx, paths, progress) {
  const lengths = paths.map((p) =>
    p.points.reduce((acc, pt, i) => (i ? acc + Math.hypot(pt[0] - p.points[i - 1][0], pt[1] - p.points[i - 1][1]) : 0), 0),
  );
  let budget = lengths.reduce((a, b) => a + b, 0) * progress;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  paths.forEach((p) => {
    if (budget <= 0) return;
    ctx.strokeStyle = p.color;
    ctx.lineWidth = p.width;
    ctx.beginPath();
    ctx.moveTo(p.points[0][0], p.points[0][1]);
    for (let i = 1; i < p.points.length && budget > 0; i++) {
      const [x0, y0] = p.points[i - 1];
      const [x1, y1] = p.points[i];
      const seg = Math.hypot(x1 - x0, y1 - y0);
      const t = Math.min(1, budget / seg);
      ctx.lineTo(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t);
      budget -= seg;
    }
    ctx.stroke();
  });
}

function buildProcedural(screenMaterial) {
  const group = new THREE.Group();
  const frameMat = new THREE.MeshPhysicalMaterial({ color: 0xe4e4e6, metalness: 0.55, roughness: 0.32, clearcoat: 0.4 });
  const backMat = new THREE.MeshStandardMaterial({ color: 0x2b2c30, metalness: 0.3, roughness: 0.6 });
  const grillMat = new THREE.MeshStandardMaterial({ color: 0xbfc0c4, metalness: 0.4, roughness: 0.7 });
  const lensMat = new THREE.MeshPhysicalMaterial({ color: 0x050506, roughness: 0.05, clearcoat: 1, metalness: 0.2 });
  const legMat = new THREE.MeshStandardMaterial({ color: 0xd9dadc, metalness: 0.6, roughness: 0.35 });

  const sw = W - SIDE * 2;
  const sh = H - TOP - BOTTOM;
  const sy = (BOTTOM - TOP) / 2;

  // Marco frontal con abertura para la pantalla.
  const front = slab(W, H, 0.026, 0.012, frameMat, { x: 0, y: sy, w: sw, h: sh });
  group.add(front);

  const back = slab(W - 0.05, H - 0.05, D - 0.03, 0.02, backMat);
  back.position.z = -(D - 0.03) / 2 - 0.012;
  group.add(back);

  const screen = new THREE.Mesh(new THREE.PlaneGeometry(sw, sh), screenMaterial);
  screen.position.set(0, sy, 0.006);
  group.add(screen);

  const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.01, 40), lensMat);
  lens.rotation.x = Math.PI / 2;
  lens.position.set(0, CAM_Y, 0.017);
  group.add(lens);
  const glint = new THREE.Mesh(new THREE.CircleGeometry(0.006, 24), new THREE.MeshBasicMaterial({ color: 0x3a4a66 }));
  glint.position.set(0.004, CAM_Y + 0.004, 0.0226);
  group.add(glint);
  for (const dx of [-0.24, -0.16, 0.16, 0.24]) {
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.0035, 16), new THREE.MeshBasicMaterial({ color: 0x55565a }));
    hole.position.set(dx, CAM_Y, 0.0175);
    group.add(hole);
  }
  for (const dx of [-0.56, 0.56]) {
    const grill = slab(0.17, 0.016, 0.002, 0.008, grillMat);
    grill.position.set(dx, -H / 2 + BOTTOM / 2, 0.018);
    group.add(grill);
  }

  // Pedestal con ruedas (accesorio opcional de la ficha).
  const floorY = -1.45;
  for (const sx of [-0.62, 0.62]) {
    for (const sz of [-0.32, 0.32]) {
      const top = new THREE.Vector3(sx, -H / 2 + 0.02, -0.07);
      const bottom = new THREE.Vector3(sx * 1.05, floorY + 0.04, sz);
      const len = top.distanceTo(bottom);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, len, 20), legMat);
      leg.position.copy(top).add(bottom).multiplyScalar(0.5);
      leg.lookAt(bottom);
      leg.rotateX(Math.PI / 2);
      group.add(leg);
      const wheel = new THREE.Mesh(new THREE.SphereGeometry(0.03, 20, 12), backMat);
      wheel.position.copy(bottom).setY(floorY + 0.03);
      group.add(wheel);
    }
  }
  return group;
}

/**
 * Coreografía para el modelo con fotos reales: igual que KEYS, pero en el capítulo
 * "Compatible y seguro" el equipo gira y muestra la trasera (puertos), y termina de frente.
 */
function photoKeys(camY) {
  return [
    { p: 0.0, cam: [0.0, 0.35, 7.2], tgt: [0, 0, 0], place: [0, -0.24], mplace: [0, -0.2], yaw: -0.55, power: 0, board: 0, stroke: 0 },
    { p: 0.14, cam: [0.0, 0.2, 5.6], tgt: [0, 0, 0], place: [0, -0.14], mplace: [0, -0.1], yaw: -0.35, power: 0, board: 0, stroke: 0 },
    { p: 0.26, cam: [0.0, 0.02, 3.6], tgt: [0, 0, 0], place: [0.2, 0.1], mplace: [0, 0.2], yaw: 0, power: 1, board: 0, stroke: 0 },
    { p: 0.36, cam: [0.0, 0.02, 3.45], tgt: [0, 0, 0], place: [0.2, 0.1], mplace: [0, 0.2], yaw: 0, power: 1, board: 0, stroke: 0 },
    { p: 0.46, cam: [0.05, camY + 0.07, 1.05], tgt: [0, camY, 0], place: [0.12, 0.26], mplace: [0, 0.28], yaw: 0.08, power: 0.2, board: 0, stroke: 0 },
    { p: 0.54, cam: [0.0, camY + 0.05, 0.95], tgt: [0, camY, 0], place: [0.12, 0.26], mplace: [0, 0.28], yaw: 0.04, power: 0.2, board: 0, stroke: 0 },
    { p: 0.62, cam: [0.75, 0.05, 2.5], tgt: [0, 0, 0], place: [0.22, 0.1], mplace: [0, 0.2], yaw: -0.18, power: 1, board: 1, stroke: 0 },
    { p: 0.74, cam: [0.62, 0.0, 2.4], tgt: [0, 0, 0], place: [0.22, 0.1], mplace: [0, 0.2], yaw: -0.14, power: 1, board: 1, stroke: 1 },
    { p: 0.84, cam: [0.0, 0.1, 3.9], tgt: [0, 0, 0], place: [0.22, 0.12], mplace: [0, 0.2], yaw: Math.PI - 0.35, power: 1, board: 0, stroke: 1 },
    { p: 1.0, cam: [0.0, -0.25, 6.4], tgt: [0, -0.35, 0], place: [0.24, 0.04], mplace: [0, 0.16], yaw: Math.PI * 2 - 0.3, power: 1, board: 0, stroke: 1 },
  ];
}

function sampleKeys(keys, p) {
  const x = Math.min(1, Math.max(0, p));
  let i = 0;
  while (i < keys.length - 2 && x > keys[i + 1].p) i++;
  const a = keys[i];
  const b = keys[i + 1];
  const t = smooth((x - a.p) / (b.p - a.p || 1));
  const mix = (k) => a[k].map((v, j) => lerp(v, b[k][j], t));
  return {
    cam: mix("cam"),
    tgt: mix("tgt"),
    place: mix("place"),
    mplace: mix("mplace"),
    yaw: lerp(a.yaw, b.yaw, t),
    power: lerp(a.power, b.power, t),
    board: lerp(a.board, b.board, t),
    stroke: lerp(a.stroke, b.stroke, t),
  };
}

/** Pedestal con ruedas, colgando del borde inferior del panel (alto `h`). */
function buildStand(h) {
  const group = new THREE.Group();
  const legMat = new THREE.MeshStandardMaterial({ color: 0xdcdde0, metalness: 0.55, roughness: 0.32 });
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x3a3b3f, metalness: 0.2, roughness: 0.6 });
  for (const sx of [-0.62, 0.62]) {
    for (const sz of [-0.32, 0.32]) {
      const top = new THREE.Vector3(sx, -h / 2 + 0.02, -0.07);
      const bottom = new THREE.Vector3(sx * 1.05, FLOOR_Y + 0.04, sz);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, top.distanceTo(bottom), 20), legMat);
      leg.position.copy(top).add(bottom).multiplyScalar(0.5);
      leg.lookAt(bottom);
      leg.rotateX(Math.PI / 2);
      group.add(leg);
      const wheel = new THREE.Mesh(new THREE.SphereGeometry(0.03, 20, 12), wheelMat);
      wheel.position.copy(bottom).setY(FLOOR_Y + 0.03);
      group.add(wheel);
    }
  }
  return group;
}

/**
 * IdeaHub con las fotos oficiales: la foto frontal y la trasera van en las caras del equipo
 * (sin iluminación, para que se vean como la foto) y los cantos son de aluminio.
 */
function buildPhotoModel(renderer, front, rear, meta, screenMaterial) {
  const w = W;
  const h = W / (meta.front.width / meta.front.height);
  const d = D;
  const tex = (img) => {
    const t = new THREE.Texture(img);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    t.needsUpdate = true;
    return t;
  };
  const edge = new THREE.MeshStandardMaterial({ color: 0xd4d5d8, metalness: 0.5, roughness: 0.35 });
  const faceFront = new THREE.MeshBasicMaterial({ map: tex(front), toneMapped: false });
  const faceRear = new THREE.MeshBasicMaterial({ map: tex(rear), toneMapped: false });
  const group = new THREE.Group();
  // Orden de caras de BoxGeometry: +x, -x, +y, -y, +z (frente), -z (trasera).
  group.add(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [edge, edge, edge, edge, faceFront, faceRear]));

  // Capa de pantalla (encendido, pizarra) justo delante de la zona de pantalla de la foto.
  const sw = w * meta.screen.w;
  const sh = h * meta.screen.h;
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(sw, sh), screenMaterial);
  screen.position.set(0, h / 2 - h * (meta.screen.y + meta.screen.h / 2), d / 2 + 0.0008);
  group.add(screen);

  group.add(buildStand(h));
  return { group, h, screenSize: [sw, sh] };
}

/**
 * Crea la escena.
 * - `front`, `rear`, `meta`: fotos oficiales y medidas (src/lib/scene/b3-texture.json). Es el modo principal.
 * - `model`: un Object3D (public/models/ideahub.glb) que reemplaza al equipo.
 * - Sin ninguno de los dos: modelo procedural con `screenImage` en la pantalla.
 * - `background`: color de fondo; `light: true` cambia el piso a una sombra suave.
 */
export function createIdeaHubScene(renderer, { screenImage, model, front, rear, meta, background = INK, light = false } = {}) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(background);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = light ? 0.9 : 0.55;

  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(-3, 4, 5);
  scene.add(key);
  const rim = new THREE.DirectionalLight(light ? 0xffffff : 0xc9b38a, light ? 1.2 : 3.2);
  rim.position.set(3.5, 1.5, -3);
  scene.add(rim);

  const photo = Boolean(front && rear && meta);
  const panelH = photo ? W / (meta.front.width / meta.front.height) : H;
  const camY = photo ? panelH / 2 - meta.camera.y * panelH : CAM_Y;
  const keys = photo ? photoKeys(camY) : KEYS;
  const screenSize = photo ? [W * meta.screen.w, panelH * meta.screen.h] : [W - SIDE * 2, H - TOP - BOTTOM];
  // De dónde sale la imagen de la pantalla encendida: la foto frontal (con `meta`) o `screenImage`.
  const screenSource = photo ? front : screenImage;
  const crop = meta ? meta.screen : SCREEN_CROP;

  // Pantalla: canvas con la interfaz y la pizarra; se dibuja en cada update().
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = Math.round((2048 * screenSize[1]) / screenSize[0]);
  const ctx = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const screenMaterial = photo
    ? new THREE.MeshBasicMaterial({ map: texture, toneMapped: false })
    : new THREE.MeshPhysicalMaterial({
        color: 0x020203,
        roughness: 0.06,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.04,
        emissive: 0xffffff,
        emissiveMap: texture,
        emissiveIntensity: 0,
      });
  const paths = strokePaths(canvas.width, canvas.height);

  const hub = new THREE.Group();
  if (photo) {
    hub.add(buildPhotoModel(renderer, front, rear, meta, screenMaterial).group);
  } else if (model) {
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    model.scale.setScalar(W / size.x);
    box.setFromObject(model);
    model.position.sub(box.getCenter(new THREE.Vector3()));
    hub.add(model);
  } else {
    hub.add(buildProcedural(screenMaterial));
  }
  scene.add(hub);

  // Piso: en fondo claro, una sombra de contacto suave; en oscuro, un brillo champagne.
  const glow = document.createElement("canvas");
  glow.width = glow.height = 256;
  const g = glow.getContext("2d");
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, light ? "rgba(20,20,24,0.16)" : "rgba(201,179,138,0.22)");
  grad.addColorStop(light ? 0.55 : 0, light ? "rgba(20,20,24,0.05)" : "rgba(201,179,138,0.22)");
  grad.addColorStop(1, "rgba(20,20,24,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  const floorTex = new THREE.CanvasTexture(glow);
  floorTex.colorSpace = THREE.SRGBColorSpace;
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(light ? 3.4 : 6, light ? 1.6 : 6),
    new THREE.MeshBasicMaterial({ map: floorTex, transparent: true, depthWrite: false, toneMapped: false }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = FLOOR_Y + 0.001;
  scene.add(floor);

  const camera = new THREE.PerspectiveCamera(32, 16 / 9, 0.05, 50);
  let aspect = 16 / 9;

  function paintScreen(state) {
    // Apagada: negro con un reflejo diagonal tenue. Encendida: la interfaz real, con fundido.
    const off = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    off.addColorStop(0, "#16171a");
    off.addColorStop(0.45, "#050506");
    off.addColorStop(1, "#0b0b0d");
    ctx.fillStyle = off;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (screenSource && state.power > 0) {
      const iw = screenSource.naturalWidth || screenSource.width;
      const ih = screenSource.naturalHeight || screenSource.height;
      ctx.globalAlpha = photo ? state.power : 1;
      ctx.drawImage(screenSource, iw * crop.x, ih * crop.y, iw * crop.w, ih * crop.h, 0, 0, canvas.width, canvas.height);
      ctx.globalAlpha = 1;
    }
    if (state.board > 0) {
      ctx.globalAlpha = state.board;
      ctx.fillStyle = "#F4F4F2";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      drawStrokes(ctx, paths, state.stroke);
      ctx.globalAlpha = 1;
    }
    texture.needsUpdate = true;
  }

  function update(p) {
    const s = sampleKeys(keys, p);
    // En pantallas verticales la cámara se aleja para que el equipo quepa a lo ancho.
    const vertical = aspect < 1.2;
    const f = vertical ? Math.min(2.4, Math.pow(1.6 / aspect, 0.8)) : 1;
    const tgt = new THREE.Vector3(...s.tgt);
    const cam = new THREE.Vector3(...s.cam).sub(tgt).multiplyScalar(f).add(tgt);
    camera.position.copy(cam);
    camera.lookAt(tgt);
    // Desplaza cámara y objetivo en el plano de la imagen para ubicar el equipo según `place`.
    const [px, py] = vertical ? s.mplace : s.place;
    const visH = 2 * cam.distanceTo(tgt) * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0);
    const up = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1);
    const shift = right.multiplyScalar(-px * visH * aspect).add(up.multiplyScalar(-py * visH));
    camera.position.add(shift);
    hub.rotation.y = s.yaw;
    if (!photo) screenMaterial.emissiveIntensity = s.power;
    paintScreen(s);
  }

  function setAspect(a) {
    aspect = a;
    camera.aspect = a;
    camera.updateProjectionMatrix();
  }

  return { scene, camera, update, setAspect };
}
