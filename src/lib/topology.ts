// A schematic of the homelab GitOps topology: Git -> Argo CD -> four clusters
// on two providers. Loaded lazily; the page reads fine without it.
import {
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  EdgesGeometry,
  Group,
  Line,
  LineBasicMaterial,
  LineDashedMaterial,
  LineLoop,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  OctahedronGeometry,
  PerspectiveCamera,
  BoxGeometry,
  Scene,
  SphereGeometry,
  Vector3,
  WebGLRenderer,
} from "three";
import { CSS2DObject, CSS2DRenderer } from "three/addons/renderers/CSS2DRenderer.js";

type Palette = { text: string; muted: string; brass: string; signal: string; rule: string };

const readPalette = (): Palette => {
  const s = getComputedStyle(document.documentElement);
  const v = (name: string) => s.getPropertyValue(name).trim();
  return { text: v("--text"), muted: v("--muted"), brass: v("--brass"), signal: v("--signal"), rule: v("--muted") };
};

type ClusterSpec = { name: string; at: [number, number, number]; nodes: number };

const PROVIDERS = [
  {
    label: "Proxmox, at home",
    center: new Vector3(-2.6, 0, 0),
    clusters: [
      { name: "prod-platform-cluster", at: [-2.6, 0, -1.35], nodes: 4 },
      { name: "dev-app-cluster", at: [-2.6, 0, 1.3], nodes: 3 },
    ] as ClusterSpec[],
  },
  {
    label: "GKE, us-west1",
    center: new Vector3(2.6, 0, 0),
    clusters: [
      { name: "staging-app-cluster", at: [2.6, 0, -1.35], nodes: 3 },
      { name: "prod-app-cluster", at: [2.6, 0, 1.3], nodes: 3 },
    ] as ClusterSpec[],
  },
];

export function mountTopology(host: HTMLElement): () => void {
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let palette = readPalette();

  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 7.2, 11.5);
  camera.lookAt(0, 0.6, 0);

  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  host.appendChild(renderer.domElement);

  const labels = new CSS2DRenderer();
  labels.domElement.className = "topology-labels";
  host.appendChild(labels.domElement);

  const world = new Group();
  scene.add(world);

  // Materials are recolored in place when the theme changes.
  const mats = {
    plate: new LineBasicMaterial({ transparent: true, opacity: 0.35 }),
    ring: new LineDashedMaterial({ dashSize: 0.12, gapSize: 0.09, transparent: true, opacity: 0.7 }),
    node: new LineBasicMaterial(),
    nodeFill: new MeshBasicMaterial({ transparent: true, opacity: 0.18 }),
    sync: new LineBasicMaterial({ transparent: true, opacity: 0.55 }),
    argo: new MeshBasicMaterial({ wireframe: true }),
    git: new MeshBasicMaterial({ wireframe: true }),
    pulse: new MeshBasicMaterial(),
  };

  const label = (text: string, kind: string, at: Vector3) => {
    const el = document.createElement("span");
    el.className = `topology-label topology-label-${kind}`;
    el.textContent = text;
    const obj = new CSS2DObject(el);
    obj.position.copy(at);
    world.add(obj);
  };

  // Provider plates.
  for (const p of PROVIDERS) {
    const plate = new LineSegments(new EdgesGeometry(new BoxGeometry(3.6, 0.04, 5.4)), mats.plate);
    plate.position.copy(p.center).setY(-0.35);
    world.add(plate);
    label(p.label, "provider", p.center.clone().add(new Vector3(0, -0.35, 3.05)));
  }

  // Clusters: a dashed ring with nodes on it.
  const clusterCenters = new Map<string, Vector3>();
  for (const p of PROVIDERS) {
    for (const c of p.clusters) {
      const center = new Vector3(...c.at);
      clusterCenters.set(c.name, center);
      const ringPts: Vector3[] = [];
      for (let i = 0; i < 64; i++) {
        const a = (i / 64) * Math.PI * 2;
        ringPts.push(new Vector3(Math.cos(a) * 0.85, 0, Math.sin(a) * 0.85).add(center));
      }
      const ring = new LineLoop(new BufferGeometry().setFromPoints(ringPts), mats.ring);
      ring.computeLineDistances();
      world.add(ring);
      for (let i = 0; i < c.nodes; i++) {
        // Leave a gap at the front of the ring for the cluster's label.
        const a = (i / c.nodes) * Math.PI * 2 + Math.PI / 2 + Math.PI / c.nodes;
        const geo = new BoxGeometry(0.26, 0.26, 0.26);
        const pos = new Vector3(Math.cos(a) * 0.85, 0.13, Math.sin(a) * 0.85).add(center);
        const edges = new LineSegments(new EdgesGeometry(geo), mats.node);
        const fill = new Mesh(geo, mats.nodeFill);
        edges.position.copy(pos);
        fill.position.copy(pos);
        world.add(edges, fill);
      }
      label(c.name, "cluster", center.clone().add(new Vector3(0, 0, 1.08)));
    }
  }

  // Argo CD runs in the platform cluster and syncs every cluster, itself included.
  const platform = clusterCenters.get("prod-platform-cluster")!;
  const argoAt = platform.clone().add(new Vector3(0, 1.55, 0));
  const argo = new Mesh(new OctahedronGeometry(0.32, 0), mats.argo);
  argo.position.copy(argoAt);
  world.add(argo);
  label("Argo CD", "control", argoAt.clone().add(new Vector3(0, 0.55, 0)));

  const gitAt = new Vector3(0, 3.1, -1.9);
  const git = new Mesh(new SphereGeometry(0.28, 10, 6), mats.git);
  git.position.copy(gitAt);
  world.add(git);
  label("GitHub", "control", gitAt.clone().add(new Vector3(0, 0.55, 0)));

  const curves: CatmullRomCurve3[] = [];
  const addCurve = (from: Vector3, to: Vector3, lift: number) => {
    const mid = from.clone().lerp(to, 0.5);
    mid.y = Math.max(from.y, to.y) + lift;
    const curve = new CatmullRomCurve3([from, mid, to]);
    world.add(new Line(new BufferGeometry().setFromPoints(curve.getPoints(48)), mats.sync));
    curves.push(curve);
  };
  addCurve(gitAt, argoAt, 0.4);
  for (const center of clusterCenters.values()) {
    addCurve(argoAt, center.clone().setY(0.25), center === platform ? 0.1 : 0.9);
  }

  // Pulses travel each sync path, staggered.
  const pulses = curves.map((curve, i) => {
    const m = new Mesh(new SphereGeometry(0.06, 10, 8), mats.pulse);
    world.add(m);
    return { m, curve, t: (i * 0.23) % 1 };
  });

  const applyPalette = () => {
    palette = readPalette();
    mats.plate.color = new Color(palette.muted);
    mats.ring.color = new Color(palette.muted);
    mats.node.color = new Color(palette.text);
    mats.nodeFill.color = new Color(palette.signal);
    mats.sync.color = new Color(palette.brass);
    mats.argo.color = new Color(palette.brass);
    mats.git.color = new Color(palette.text);
    mats.pulse.color = new Color(palette.signal);
  };
  applyPalette();

  // Drag to turn; otherwise drift slowly.
  let yaw = -0.18;
  let target = yaw;
  let dragging = false;
  let lastX = 0;
  const canvas = renderer.domElement;
  canvas.style.touchAction = "pan-y";
  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastX = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    target += (e.clientX - lastX) * 0.008;
    lastX = e.clientX;
  });
  const stopDrag = () => (dragging = false);
  canvas.addEventListener("pointerup", stopDrag);
  canvas.addEventListener("pointercancel", stopDrag);

  const resize = () => {
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    labels.setSize(width, height);
    camera.aspect = width / height;
    // Pull back on narrow screens so both providers stay in frame.
    const fit = Math.max(1, 1.45 / camera.aspect);
    camera.position.set(0, 7.2 * fit, 11.5 * fit);
    camera.lookAt(0, 0.6, 0);
    camera.updateProjectionMatrix();
    render(0);
  };

  let visible = true;
  let frame = 0;
  let last = performance.now();
  let clock = 0;

  function render(dt: number) {
    clock += dt;
    if (!reduceMotion) {
      if (!dragging) target += dt * 0.05;
      yaw += (target - yaw) * Math.min(1, dt * 6);
      for (const p of pulses) p.t = (p.t + dt * 0.28) % 1;
      argo.rotation.y = clock * 0.6;
    } else {
      yaw = target;
    }
    world.rotation.y = Math.sin(yaw) * 0.45;
    for (const p of pulses) p.m.position.copy(p.curve.getPointAt(p.t));
    renderer.render(scene, camera);
    labels.render(scene, camera);
  }

  const loop = (now: number) => {
    // rAF timestamps can precede performance.now() at startup; never step backwards.
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    if (visible && !document.hidden) render(dt);
    frame = requestAnimationFrame(loop);
  };

  const ro = new ResizeObserver(resize);
  ro.observe(host);
  const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
  io.observe(host);
  const onTheme = () => {
    applyPalette();
    render(0);
  };
  window.addEventListener("themechange", onTheme);

  resize();
  if (reduceMotion) {
    // One still frame, re-rendered only when dragged or themed.
    canvas.addEventListener("pointermove", () => dragging && render(0));
  } else {
    frame = requestAnimationFrame(loop);
  }
  host.dataset.ready = "true";

  return () => {
    cancelAnimationFrame(frame);
    ro.disconnect();
    io.disconnect();
    window.removeEventListener("themechange", onTheme);
    renderer.dispose();
  };
}
