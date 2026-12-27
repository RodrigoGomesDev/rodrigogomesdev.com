import {
  AmbientLight,
  CanvasTexture,
  Color,
  CylinderGeometry,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  PointLight,
  Scene,
  Shape,
  ShapeGeometry,
  SRGBColorSpace,
  TextureLoader,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { Quad } from "./geometry";

/**
 * The laptop as a solid thing: a base with the keyboard of the mockup on top, a lid with its own thickness on a hinge,
 * and the black desk under it, all seen by one camera so their lines agree. Ten units is the width of the machine.
 */

export type Pose = {
  /** The lid: 0 shut, 90 upright. */
  angle: number;
  /** 0 is the opening shot, turned to show the laptop's side; 1 is square to the screen. */
  open: number;
  /** 0 to 1 while the projects go by: a slow push in. */
  close: number;
};

const LID_H = 6.77;
const DEPTH = 6.8;
const MID = DEPTH / 2;
/** How far the camera stands from the hinge. */
const FAR = 39;
const GLASS = { x: 4.833, top: 6.6, bottom: 0.345 };

/** A rectangle from y = 0 up to `tall`, `wide` across, with its two pairs of corners rounded. */
function slab(wide: number, tall: number, low: number, high: number) {
  const x = wide / 2;
  const s = new Shape();
  s.moveTo(-x + low, 0);
  s.lineTo(x - low, 0);
  s.quadraticCurveTo(x, 0, x, low);
  s.lineTo(x, tall - high);
  s.quadraticCurveTo(x, tall, x - high, tall);
  s.lineTo(-x + high, tall);
  s.quadraticCurveTo(-x, tall, -x, tall - high);
  s.lineTo(-x, low);
  s.quadraticCurveTo(-x, 0, -x + low, 0);
  return s;
}

const solid = (shape: Shape, depth: number) => new ExtrudeGeometry(shape, { depth, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 4, curveSegments: 20 });

/** The soft dark a heavy thing leaves on the desk around it. */
function shade() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(128, 128, 40, 128, 128, 128);
  g.addColorStop(0, "rgba(0,0,0,0.9)");
  g.addColorStop(0.65, "rgba(0,0,0,0.55)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  return new CanvasTexture(c);
}

export function createLaptop(host: HTMLElement, onChange: () => void) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  host.append(renderer.domElement);

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  pmrem.dispose();

  const sun = new DirectionalLight(0xffffff, 1.3);
  sun.position.set(-9, 16, 12);
  const rim = new DirectionalLight(0xbfd0ff, 1.1);
  rim.position.set(12, 8, -10);
  scene.add(sun, rim, new AmbientLight(0xffffff, 0.15));

  const metal = new MeshStandardMaterial({ color: 0x3a3b41, metalness: 0.9, roughness: 0.36 });
  const black = new MeshStandardMaterial({ color: 0x030304, metalness: 0, roughness: 0.18, envMapIntensity: 0.35 });
  const dark = new MeshStandardMaterial({ color: 0x151518, metalness: 0.5, roughness: 0.5 });

  const laptop = new Group();
  laptop.position.z = MID;
  const body = new Group();
  body.position.z = -MID;
  laptop.add(body);
  scene.add(laptop);

  // the base, its top at y = 0
  const base = new Mesh(solid(slab(9.94, DEPTH - 0.06, 0.2, 0.36), 0.24), metal);
  base.rotation.x = Math.PI / 2;
  base.position.set(0, -0.03, 0.03);
  const map = new TextureLoader().load("/hobby/laptop/deck.webp", onChange);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const deck = new Mesh(new PlaneGeometry(9.9, DEPTH - 0.08), new MeshLambertMaterial({
    // the picture keeps its own tones; the little colour left is what the screen's light falls on. Matte, so the
    // black keys stay black
    map,
    color: 0x3a3a3c,
    emissive: 0xffffff,
    emissiveMap: map,
    emissiveIntensity: 0.92,
    alphaTest: 0.5,
    reflectivity: 0,
  }));
  deck.rotation.x = -Math.PI / 2;
  deck.position.set(0, 0.003, MID);
  const groove = new Mesh(solid(slab(1.6, 0.08, 0.04, 0.01), 0.03), dark);
  groove.position.set(0, -0.09, DEPTH - 0.03);
  const hinge = new Mesh(new CylinderGeometry(0.09, 0.09, 8.4, 24), dark);
  hinge.rotation.z = Math.PI / 2;
  hinge.position.set(0, 0, 0.02);
  body.add(base, deck, groove, hinge);

  // the lid turns around the hinge; its glass is at z = 0 and its thickness goes back from there
  const lid = new Group();
  lid.position.set(0, 0.04, 0);
  const shell = new Mesh(solid(slab(9.94, LID_H - 0.03, 0.08, 0.36), 0.13), metal);
  shell.position.z = -0.162;
  const bezel = new Mesh(new ShapeGeometry(slab(9.88, LID_H - 0.09, 0.05, 0.33), 20), black);
  bezel.position.set(0, 0.03, 0.002);
  lid.add(shell, bezel);
  body.add(lid);

  const shadow = new Mesh(new PlaneGeometry(13.5, 9.5), new MeshBasicMaterial({ map: shade(), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(0, -0.318, MID);
  body.add(shadow);

  // the screen's own light, on the keys and the desk
  const glow = new PointLight(0xffffff, 0, 12, 1.8);
  glow.position.set(0, 2.8, 1.3);
  body.add(glow);

  // the desk stays put while the laptop turns on it
  const top = new Mesh(new PlaneGeometry(200, 14), new MeshBasicMaterial({ color: 0x111113 }));
  top.rotation.x = -Math.PI / 2;
  top.position.set(0, -0.325, 6);
  const front = new Mesh(new PlaneGeometry(200, 9), new MeshBasicMaterial({ color: 0x060607 }));
  front.position.set(0, -4.825, 13);
  const line = new MeshBasicMaterial({ color: 0x29292e });
  const edges = [-1, 13].map((z) => {
    const e = new Mesh(new PlaneGeometry(200, 0.035), line);
    e.rotation.x = -Math.PI / 2;
    e.position.set(0, -0.322, z);
    return e;
  });
  scene.add(top, front, ...edges);

  const camera = new PerspectiveCamera();
  let width = 1, height = 1;
  const corner = new Vector3();

  /** Puts everything where the pose says, and returns where the screen's corners fall, in the scene's pixels. */
  function place({ angle, open, close }: Pose): Quad {
    const upright = height > width;
    const full = Math.min(width / (upright ? 10.25 : 12.8), height / 10.25);
    // turned, it is wider and reaches nearer: held upright it has to start smaller still
    const from = upright ? 0.74 : 0.8;
    const s = full * (from + (1 - from) * open) * (1 + (upright ? 0 : 0.08) * close);
    const eye = 13 + 4.5 * (1 - open);
    const focal = s * FAR;
    const cx = width / 2;
    // on a wide window the lid's top stays near the top when open and the base sits at the bottom when shut
    const margin = Math.max(10, (height - 9.93 * full) / 2);
    laptop.rotation.y = -0.56 * (1 - open);
    lid.rotation.x = ((90 - angle) * Math.PI) / 180;
    scene.updateMatrixWorld();
    // the corner of the base that shows lowest, however it is turned
    const lowest = Math.max(
      ...[-5, 5].flatMap((x) =>
        [0, DEPTH].map((z) => {
          body.localToWorld(corner.set(x, -0.32, z));
          return (eye - corner.y) / (FAR - corner.z);
        }),
      ),
    );
    const shut = height * 0.94 - focal * lowest;
    const opened = margin - s * (13 - LID_H - 0.04);
    const middle = height * 0.56 - s * (eye - 3.4);
    const cy = upright ? Math.min(middle, shut) + (middle - Math.min(middle, shut)) * open : shut + (opened - shut) * open;

    camera.position.set(0, eye, FAR);
    const near = 1;
    camera.projectionMatrix.makePerspective((-cx * near) / focal, ((width - cx) * near) / focal, (cy * near) / focal, (-(height - cy) * near) / focal, near, 200);
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();

    return [
      [-GLASS.x, GLASS.top],
      [GLASS.x, GLASS.top],
      [GLASS.x, GLASS.bottom],
      [-GLASS.x, GLASS.bottom],
    ].map(([x, y]) => {
      lid.localToWorld(corner.set(x, y, 0.006));
      const depth = FAR - corner.z;
      return [cx + (focal * corner.x) / depth, cy + (focal * (eye - corner.y)) / depth];
    }) as Quad;
  }

  return {
    resize(w: number, h: number) {
      width = w;
      height = h;
      renderer.setSize(w, h, false);
    },
    place,
    draw(pose: Pose, light: string, lit: number) {
      const quad = place(pose);
      glow.color.copy(new Color(light));
      glow.intensity = 11 * lit;
      renderer.render(scene, camera);
      return quad;
    },
    dispose() {
      scene.traverse((o) => {
        if (o instanceof Mesh) {
          o.geometry.dispose();
          for (const m of [o.material].flat()) {
            (m as MeshBasicMaterial).map?.dispose();
            m.dispose();
          }
        }
      });
      scene.environment?.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    },
  };
}
