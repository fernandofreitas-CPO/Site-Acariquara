import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const crownPalette = ['#7fd35b', '#57b848', '#3f9842', '#2d7f3a', '#1d5b2f'];
const barkPalette = ['#7d4a25', '#5f361d', '#3d2518'];

const branches = [
  { points: [[-0.08, -0.72, 0], [-0.03, -0.22, 0.02], [0.08, 0.28, -0.02], [0.0, 0.72, 0]], r1: 0.21, r2: 0.13, color: 0 },
  { points: [[0.0, 0.45, 0], [-0.18, 0.65, 0.02], [-0.48, 0.9, 0.06], [-0.86, 1.2, 0.07]], r1: 0.11, r2: 0.052, color: 1 },
  { points: [[0.04, 0.56, 0], [0.22, 0.72, -0.02], [0.52, 0.96, -0.05], [0.86, 1.22, -0.04]], r1: 0.11, r2: 0.052, color: 1 },
  { points: [[-0.02, 0.78, 0], [-0.14, 1.02, -0.04], [-0.28, 1.28, -0.08], [-0.48, 1.58, -0.09]], r1: 0.08, r2: 0.038, color: 2 },
  { points: [[0.08, 0.82, 0], [0.2, 1.06, 0.04], [0.32, 1.34, 0.08], [0.48, 1.62, 0.09]], r1: 0.08, r2: 0.038, color: 2 },
  { points: [[0.02, 0.82, 0], [-0.04, 1.14, 0.02], [0.06, 1.46, -0.02], [0.02, 1.82, 0]], r1: 0.075, r2: 0.034, color: 2 },
  { points: [[-0.56, 1.02, 0.04], [-0.72, 1.16, 0.06], [-0.92, 1.3, 0.06], [-1.12, 1.45, 0.05]], r1: 0.05, r2: 0.024, color: 2 },
  { points: [[0.58, 1.04, -0.02], [0.74, 1.18, -0.04], [0.92, 1.32, -0.05], [1.12, 1.48, -0.04]], r1: 0.05, r2: 0.024, color: 2 },
  { points: [[-0.34, 1.38, -0.05], [-0.46, 1.54, -0.07], [-0.62, 1.7, -0.09], [-0.8, 1.88, -0.1]], r1: 0.04, r2: 0.019, color: 1 },
  { points: [[0.34, 1.4, 0.05], [0.48, 1.56, 0.07], [0.64, 1.72, 0.09], [0.84, 1.9, 0.1]], r1: 0.04, r2: 0.019, color: 1 },
];

const branchJoints = [
  { position: [0.04, 0.46, 0], scale: [0.2, 0.16, 0.16], color: 0 },
  { position: [0.06, 0.7, 0], scale: [0.17, 0.14, 0.14], color: 0 },
  { position: [0.02, 0.86, 0], scale: [0.13, 0.11, 0.11], color: 1 },
  { position: [-0.58, 1.08, 0.05], scale: [0.08, 0.065, 0.065], color: 1 },
  { position: [0.58, 1.1, -0.03], scale: [0.08, 0.065, 0.065], color: 1 },
  { position: [-0.34, 1.4, -0.05], scale: [0.06, 0.05, 0.05], color: 2 },
  { position: [0.34, 1.42, 0.05], scale: [0.06, 0.05, 0.05], color: 2 },
];

const crowns = [
  { position: [-1.1, 1.58, 0.03], scale: [0.62, 0.5, 0.48], color: 0 },
  { position: [-0.72, 1.82, -0.06], scale: [0.62, 0.55, 0.5], color: 1 },
  { position: [-0.35, 1.72, 0.08], scale: [0.58, 0.52, 0.46], color: 2 },
  { position: [0.02, 2.02, 0.02], scale: [0.72, 0.62, 0.56], color: 0 },
  { position: [0.44, 1.76, -0.06], scale: [0.58, 0.52, 0.46], color: 1 },
  { position: [0.82, 1.86, 0.08], scale: [0.62, 0.55, 0.5], color: 2 },
  { position: [1.16, 1.6, -0.02], scale: [0.64, 0.5, 0.48], color: 0 },
  { position: [-0.9, 1.22, 0.08], scale: [0.48, 0.42, 0.38], color: 3 },
  { position: [-0.32, 1.28, -0.08], scale: [0.48, 0.42, 0.38], color: 4 },
  { position: [0.34, 1.32, 0.08], scale: [0.5, 0.42, 0.38], color: 3 },
  { position: [0.96, 1.24, -0.06], scale: [0.48, 0.42, 0.38], color: 4 },
  { position: [0.0, 1.48, 0.14], scale: [0.58, 0.46, 0.42], color: 1 },
];

function createBranch({ points, r1, r2, color }, materials) {
  const curve = new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(...point)));
  const group = new THREE.Group();
  const segments = 7;

  for (let i = 0; i < segments; i += 1) {
    const t1 = i / segments;
    const t2 = (i + 1) / segments;
    const start = curve.getPoint(t1);
    const end = curve.getPoint(t2);
    const direction = end.clone().sub(start);
    const length = direction.length() * 1.1;
    const radiusStart = THREE.MathUtils.lerp(r1, r2, t1);
    const radiusEnd = THREE.MathUtils.lerp(r1, r2, t2);
    const geometry = new THREE.CylinderGeometry(radiusEnd, radiusStart, length, 7, 1, false);
    const mesh = new THREE.Mesh(geometry, materials[color]);

    mesh.position.copy(start).add(end).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  }

  return group;
}

function createBranchJoint({ position, scale, color }, materials, index) {
  const geometry = new THREE.DodecahedronGeometry(1, 0);
  const mesh = new THREE.Mesh(geometry, materials[color]);

  mesh.position.set(...position);
  mesh.scale.set(...scale);
  mesh.rotation.set(index * 0.4, index * 0.7, index * 0.25);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function createCrown({ position, scale, color }, materials, index) {
  const geometry = index % 2 === 0
    ? new THREE.DodecahedronGeometry(1, 0)
    : new THREE.IcosahedronGeometry(1, 0);
  const mesh = new THREE.Mesh(geometry, materials[color]);

  mesh.position.set(...position);
  mesh.scale.set(...scale);
  mesh.rotation.set(index * 0.37, index * 0.61, index * 0.23);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function createLogoPlaque(texture) {
  texture.colorSpace = THREE.SRGBColorSpace;
  const group = new THREE.Group();
  const backing = new THREE.Mesh(
    new THREE.BoxGeometry(0.34, 0.34, 0.025),
    new THREE.MeshStandardMaterial({
      color: '#162725',
      roughness: 0.75,
      metalness: 0.05,
    })
  );
  const mark = new THREE.Mesh(
    new THREE.PlaneGeometry(0.3, 0.3),
    new THREE.MeshStandardMaterial({
      map: texture,
      transparent: true,
      roughness: 0.68,
      metalness: 0.04,
      emissive: '#001a22',
      emissiveIntensity: 0.18,
    })
  );

  mark.position.z = 0.014;
  group.add(backing, mark);
  group.position.set(0.02, -0.28, 0.218);
  group.rotation.x = -0.04;
  return group;
}

export default function DigitalTree({ logoUrl }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    const scene = new THREE.Scene();
    let renderer;
    const compactMedia = window.matchMedia('(max-width: 767px)');
    const compact = compactMedia.matches;

    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !compact, powerPreference: 'high-performance' });
    } catch {
      return undefined;
    }

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    const tree = new THREE.Group();
    const clock = new THREE.Clock();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const barkMaterials = barkPalette.map((color) => new THREE.MeshStandardMaterial({
      color,
      roughness: 0.88,
      metalness: 0,
      flatShading: true,
    }));
    const crownMaterials = crownPalette.map((color) => new THREE.MeshStandardMaterial({
      color,
      roughness: 0.72,
      metalness: 0,
      flatShading: true,
    }));

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, compact ? 1.15 : 1.6));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.95;
    renderer.shadowMap.enabled = !compact;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.appendChild(renderer.domElement);

    camera.position.set(0.12, 0.78, 5.8);
    camera.lookAt(0.18, 0.9, 0);

    scene.add(new THREE.AmbientLight('#dfffdc', 0.9));

    const keyLight = new THREE.DirectionalLight('#fff0cf', 2.7);
    keyLight.position.set(-3.6, 4.8, 4.2);
    keyLight.castShadow = !compact;
    keyLight.shadow.mapSize.width = compact ? 512 : 1024;
    keyLight.shadow.mapSize.height = compact ? 512 : 1024;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#4fe7ff', 0.55);
    rimLight.position.set(3.6, 2.4, 2.8);
    scene.add(rimLight);

    branches.forEach((branch) => {
      tree.add(createBranch(branch, barkMaterials));
    });

    branchJoints.forEach((joint, index) => {
      tree.add(createBranchJoint(joint, barkMaterials, index));
    });

    crowns.forEach((crown, index) => {
      tree.add(createCrown(crown, crownMaterials, index));
    });

    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(1.55, 9),
      new THREE.MeshStandardMaterial({
        color: '#173321',
        roughness: 0.9,
        transparent: true,
        opacity: 0.42,
        flatShading: true,
      })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.73;
    ground.receiveShadow = true;
    tree.add(ground);

    if (logoUrl) {
      new THREE.TextureLoader().load(logoUrl, (texture) => {
        tree.add(createLogoPlaque(texture));
      });
    }

    tree.position.set(1.58, -0.28, 0);
    tree.scale.setScalar(1.15);
    tree.rotation.y = -0.18;
    scene.add(tree);

    const resize = () => {
      const { clientWidth, clientHeight } = mount;
      renderer.setSize(clientWidth, clientHeight, false);
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();

      const mobile = clientWidth < 768;
      tree.position.x = mobile ? 0.28 : 1.58;
      tree.position.y = mobile ? -0.38 : -0.28;
      tree.scale.setScalar(mobile ? 0.82 : 1.15);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.15 : 1.6));
    };

    let lastRender = 0;
    const animate = () => {
      const elapsed = clock.getElapsedTime();
      if (compact && elapsed - lastRender < 1 / 30) return;
      lastRender = elapsed;
      if (!reduceMotion) {
        tree.rotation.y = -0.18 + Math.sin(elapsed * 0.35) * 0.035;
      }
      renderer.render(scene, camera);
    };

    resize();
    window.addEventListener('resize', resize);
    renderer.setAnimationLoop(animate);

    return () => {
      window.removeEventListener('resize', resize);
      renderer.setAnimationLoop(null);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          if (Array.isArray(object.material)) {
            object.material.forEach((material) => material.dispose());
          } else {
            object.material.dispose();
          }
        }
      });
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, [logoUrl]);

  return <div ref={mountRef} className="absolute inset-0 h-full w-full pointer-events-none" />;
}
