import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, useGLTF } from '@react-three/drei';
import { KTX2Loader } from 'three-stdlib';
import * as THREE from 'three';
import { drawJourneyScreen } from './journeyScreens';

const CYAN = '#1EB6FF';
const VIOLET = '#7C5CFF';

let ktx2Loader;

function useDeviceModel(url) {
  const gl = useThree((state) => state.gl);
  const extendLoader = useMemo(
    () => (loader) => {
      if (!ktx2Loader) {
        ktx2Loader = new KTX2Loader().setTranscoderPath('/basis/');
      }
      ktx2Loader.detectSupport(gl);
      loader.setKTX2Loader(ktx2Loader);
    },
    [gl]
  );

  return useGLTF(url, false, true, extendLoader);
}

const STORE_IMAGE = '/journey/sitio.jpg';
const textureCache = new Map();
let storeImagePromise;
let fontsPromise;

function loadFonts() {
  if (!fontsPromise) {
    fontsPromise = document.fonts
      ? Promise.all([
          document.fonts.load('700 64px Inter'),
          document.fonts.load('600 48px Inter'),
          document.fonts.load('500 40px Inter'),
          document.fonts.load('400 36px Inter'),
        ]).catch(() => undefined)
      : Promise.resolve();
  }
  return fontsPromise;
}

function loadStoreImage() {
  if (!storeImagePromise) {
    storeImagePromise = new Promise((resolve) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => resolve(null);
      image.src = STORE_IMAGE;
    });
  }
  return storeImagePromise;
}

function createScreenTexture(sceneId, kind, image) {
  const key = `${sceneId}:${kind}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const [width, height] = SCREEN_CANVAS[kind] || SCREEN_CANVAS.laptop;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  drawJourneyScreen(ctx, width, height, sceneId, image);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  textureCache.set(key, texture);
  return texture;
}

function sharpenMaterials(root, anisotropy) {
  root.traverse((object) => {
    if (!object.isMesh || !object.material) return;
    const materials = Array.isArray(object.material) ? object.material : [object.material];
    materials.forEach((material) => {
      ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap', 'emissiveMap'].forEach((key) => {
        const texture = material[key];
        if (!texture) return;
        texture.anisotropy = anisotropy;
        texture.magFilter = THREE.LinearFilter;
        if (texture.isCompressedTexture) {
          texture.minFilter = THREE.LinearFilter;
          texture.generateMipmaps = false;
        } else {
          texture.minFilter = THREE.LinearMipmapLinearFilter;
          texture.generateMipmaps = true;
        }
        texture.needsUpdate = true;
      });
    });
  });
}

const SCREEN_CANVAS = {
  laptop: [2560, 1600],
  monitor: [2560, 1440],
  phone: [1290, 2796],
};

const SCREEN_UV = {
  laptop: { uAxis: 'x', vAxis: 'z', flipV: false },
  monitor: { uAxis: 'x', vAxis: 'y', flipV: false },
  phone: { uAxis: 'x', vAxis: 'y', flipV: false },
};

function useScreenTexture(sceneId, kind) {
  const [texture, setTexture] = useState(null);

  useEffect(() => {
    let active = true;
    const prepare = async () => {
      await loadFonts();
      const image = sceneId === 'tienda' ? await loadStoreImage() : null;
      if (!active) return;
      setTexture(createScreenTexture(sceneId, kind, image));
    };
    prepare();
    return () => {
      active = false;
    };
  }, [sceneId, kind]);

  return texture;
}

function paintScreen(mesh, texture, kind) {
  const geometry = mesh.geometry.clone();
  const position = geometry.attributes.position;
  geometry.computeBoundingBox();
  const box = geometry.boundingBox;
  const size = new THREE.Vector3();
  box.getSize(size);
  const layout = SCREEN_UV[kind] || SCREEN_UV.monitor;
  const uvs = new Float32Array(position.count * 2);
  const read = (index, axis) => (axis === 'x' ? position.getX(index) : axis === 'y' ? position.getY(index) : position.getZ(index));

  for (let i = 0; i < position.count; i += 1) {
    const u = size[layout.uAxis] ? (read(i, layout.uAxis) - box.min[layout.uAxis]) / size[layout.uAxis] : 0;
    const v = size[layout.vAxis] ? (read(i, layout.vAxis) - box.min[layout.vAxis]) / size[layout.vAxis] : 0;
    uvs[i * 2] = u;
    uvs[i * 2 + 1] = layout.flipV ? 1 - v : v;
  }

  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  mesh.geometry = geometry;
  mesh.material = new THREE.MeshBasicMaterial({
    map: texture,
    toneMapped: false,
    side: THREE.DoubleSide,
  });
}

function Device({ url, scale = 1, sceneId, kind = 'laptop' }) {
  const { scene } = useDeviceModel(url);
  const gl = useThree((state) => state.gl);
  const texture = useScreenTexture(sceneId, kind);
  const model = useMemo(() => {
    const root = scene.clone(true);
    sharpenMaterials(root, gl.capabilities.getMaxAnisotropy());
    root.traverse((object) => {
      if (!object.isMesh) return;
      object.castShadow = true;
      object.receiveShadow = true;
    });
    return root;
  }, [scene, gl]);

  useEffect(() => {
    if (!texture) return undefined;
    model.traverse((object) => {
      if (object.isMesh && object.name === 'screen') paintScreen(object, texture, kind);
    });
    return undefined;
  }, [model, texture, kind]);

  return <primitive object={model} scale={scale} />;
}

const POSES = [
  {
    camera: [0, 0.02, 1.88],
    laptop: { position: [-0.26, -0.04, 0], rotation: [0.08, -0.06, 0], scale: 1 },
    monitor: { position: [-2.2, -0.1, -0.8], rotation: [0, 0.4, 0], scale: 0.01 },
    phone: { position: [0.32, 0.02, 0.18], rotation: [0.02, -0.04, 0], scale: 0.88 },
  },
  {
    camera: [0, 0.02, 2.28],
    laptop: { position: [2.2, -0.15, -0.5], rotation: [0, -0.6, 0], scale: 0.01 },
    monitor: { position: [-0.2, -0.02, 0], rotation: [0.01, 0.06, 0], scale: 0.82 },
    phone: { position: [0.34, 0.02, 0.16], rotation: [0.02, -0.08, 0], scale: 0.9 },
  },
  {
    camera: [0, 0.04, 2.38],
    laptop: { position: [0.3, -0.02, 0.12], rotation: [0.03, -0.22, 0], scale: 0.9 },
    monitor: { position: [-0.2, 0.05, -0.08], rotation: [0, 0.08, 0], scale: 0.76 },
    phone: { position: [-0.02, -0.26, 0.32], rotation: [0.02, -0.04, 0], scale: 0.78 },
  },
  {
    camera: [0, 0.02, 2.02],
    laptop: { position: [-0.18, -0.06, -0.02], rotation: [0.06, 0.12, 0], scale: 0.96 },
    monitor: { position: [-2.2, -0.1, -0.9], rotation: [0, 0.4, 0], scale: 0.01 },
    phone: { position: [0.34, 0.05, 0.12], rotation: [0.01, -0.04, 0], scale: 1.02 },
  },
];

function damp(current, target, lambda, dt) {
  return THREE.MathUtils.damp(current, target, lambda, dt);
}

function applyPose(object, pose, dt) {
  if (!object) return;
  object.position.x = damp(object.position.x, pose.position[0], 4.2, dt);
  object.position.y = damp(object.position.y, pose.position[1], 4.2, dt);
  object.position.z = damp(object.position.z, pose.position[2], 4.2, dt);
  object.rotation.x = damp(object.rotation.x, pose.rotation[0], 4.2, dt);
  object.rotation.y = damp(object.rotation.y, pose.rotation[1], 4.2, dt);
  object.rotation.z = damp(object.rotation.z, pose.rotation[2], 4.2, dt);
  const nextScale = damp(object.scale.x, pose.scale, 4.2, dt);
  object.scale.setScalar(Math.max(0.001, nextScale));
}

function Rig({ progressRef, sceneId, compact, calm }) {
  const laptop = useRef();
  const monitor = useRef();
  const phone = useRef();
  const { camera, size } = useThree();

  useFrame((state, dt) => {
    const progress = THREE.MathUtils.clamp(progressRef.current, 0, 0.999);
    const index = Math.min(3, Math.floor(progress * 4));
    const next = Math.min(3, index + 1);
    const local = progress * 4 - index;
    const blend = THREE.MathUtils.smoothstep(local, 0.7, 1);
    const drift = local;
    const bob = calm ? 0 : Math.sin(state.clock.elapsedTime * 1.15) * 0.014;
    const sway = (calm ? 0 : Math.sin(state.clock.elapsedTime * 0.72) * 0.018) + (drift - 0.5) * 0.08;
    const from = POSES[index];
    const to = POSES[next];
    const mixPose = (key, lift = 0) => ({
      position: from[key].position.map((value, axis) => {
        const nextValue = THREE.MathUtils.lerp(value, to[key].position[axis], blend);
        if (axis === 1) return nextValue + bob * (1 + lift) + Math.sin(drift * Math.PI) * 0.02;
        if (axis === 0) return nextValue + (drift - 0.5) * 0.03;
        return nextValue;
      }),
      rotation: from[key].rotation.map((value, axis) => {
        const nextValue = THREE.MathUtils.lerp(value, to[key].rotation[axis], blend);
        return axis === 1 ? nextValue + sway : nextValue;
      }),
      scale: THREE.MathUtils.lerp(from[key].scale, to[key].scale, blend),
    });

    applyPose(laptop.current, mixPose('laptop'), dt);
    applyPose(monitor.current, mixPose('monitor', 0.15), dt);
    applyPose(phone.current, mixPose('phone', 0.35), dt);

    const cam = from.camera.map((value, axis) => THREE.MathUtils.lerp(value, to.camera[axis], blend));
    camera.position.x = damp(camera.position.x, cam[0] + state.pointer.x * 0.06 + (drift - 0.5) * 0.04, 5.2, dt);
    camera.position.y = damp(camera.position.y, cam[1] - state.pointer.y * 0.03 + bob * 0.4, 5.2, dt);
    const aspect = size.width / Math.max(size.height, 1);
    const fit = compact ? Math.min(1.45, Math.max(1.02, 0.92 / Math.max(aspect, 0.55))) : 1;
    camera.position.z = damp(camera.position.z, cam[2] * fit + (drift - 0.5) * 0.05, 5.2, dt);
    camera.lookAt(0, 0.02, 0);
  });

  return (
    <group>
      <group ref={laptop} position={[0, -0.02, 0]} rotation={[0.02, -0.22, 0]}>
        <Device url="/models/tevy/laptop.glb" scale={2.05} sceneId={sceneId} kind="laptop" />
      </group>
      <group ref={monitor} position={[-2.2, -0.1, -0.8]} scale={0.01}>
        <Device url="/models/tevy/monitor.glb" scale={1.62} sceneId={sceneId} kind="monitor" />
      </group>
      <group ref={phone} position={[2.1, -0.2, -0.4]} scale={0.01}>
        <Device url="/models/tevy/smartphone.glb" scale={3.05} sceneId={sceneId} kind="phone" />
      </group>
      <ContactShadows position={[0, -0.55, 0]} opacity={0.5} scale={7} blur={2.2} far={1.6} resolution={256} />
    </group>
  );
}

function SceneReady({ onReady }) {
  const done = useRef(false);

  useFrame(() => {
    if (done.current || !onReady) return;
    done.current = true;
    onReady();
  });

  return null;
}

export default function JourneyScene({ progressRef, sceneId = 'sitio', compact = false, calm = false, onReady }) {
  useEffect(() => {
    loadFonts();
    loadStoreImage();
  }, []);

  return (
    <>
      <color attach="background" args={['#05060A']} />
      <SceneReady onReady={onReady} />
      <ambientLight intensity={1.15} />
      <directionalLight position={[1.6, 2.4, 2.2]} intensity={3.4} color="#F4FBFF" />
      <pointLight position={[-1.4, 0.8, 1.4]} intensity={0.7} color={CYAN} distance={5} />
      <pointLight position={[1.5, 0.3, 1.1]} intensity={0.45} color={VIOLET} distance={5} />
      <Environment resolution={128}>
        <Lightformer intensity={2.2} position={[0, 1.5, 1.2]} scale={[3, 1.2, 1]} />
        <Lightformer intensity={1.1} color={CYAN} position={[-1.8, 0.4, 0.6]} scale={[1.2, 2, 1]} />
        <Lightformer intensity={0.8} color={VIOLET} position={[1.8, 0.2, 0.4]} scale={[1.2, 1.6, 1]} />
      </Environment>
      <Rig progressRef={progressRef} sceneId={sceneId} compact={compact} calm={calm} />
    </>
  );
}
