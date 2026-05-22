import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

function createGround(scene: THREE.Scene) {
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 12),
    new THREE.MeshStandardMaterial({ color: '#F4EFEA', roughness: 1, metalness: 0 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.3;
  ground.receiveShadow = true;
  scene.add(ground);

  const grid = new THREE.GridHelper(8, 16, '#CCB3A5', '#CCB3A5');
  grid.position.y = -0.28;
  (grid.material as THREE.Material).transparent = true;
  (grid.material as THREE.Material).opacity = 0.12;
  scene.add(grid);
}

function createParticles(scene: THREE.Scene): THREE.Points {
  const count = 400;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count * 3; i++) positions[i] = (Math.random() - 0.5) * 12;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: '#5A7B55',
    size: 0.03,
    transparent: true,
    opacity: 0.25,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
  });
  const p = new THREE.Points(geo, mat);
  scene.add(p);
  return p;
}

function setupLights(scene: THREE.Scene) {
  scene.add(new THREE.AmbientLight('#FAF7F2', 0.8));
  scene.add(new THREE.HemisphereLight('#5A7B55', '#CCB3A5', 0.8));

  const key = new THREE.DirectionalLight('#FFFEF7', 3);
  key.position.set(3, 6, 4);
  key.castShadow = true;
  key.shadow.mapSize.width = 512;
  key.shadow.mapSize.height = 512;
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = 12;
  key.shadow.radius = 4;
  scene.add(key);

  const fill = new THREE.DirectionalLight('#CCB3A5', 1.2);
  fill.position.set(-2, 2, 3);
  scene.add(fill);

  const rim = new THREE.DirectionalLight('#FAF7F2', 1.5);
  rim.position.set(-2, 3, -5);
  scene.add(rim);
}

function generateEnvMap(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const scene = new THREE.Scene();
  const gradient = new THREE.Mesh(
    new THREE.SphereGeometry(2, 16, 16),
    new THREE.MeshBasicMaterial({ side: THREE.BackSide })
  );
  const colors = new Float32Array(gradient.geometry.attributes.position.count * 3);
  for (let i = 0; i < gradient.geometry.attributes.position.count; i++) {
    const y = gradient.geometry.attributes.position.getY(i);
    const t = (y / 2 + 1) / 2;
    const c = new THREE.Color().setHSL(0.08, 0.06, 0.9 - t * 0.25);
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  gradient.geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  (gradient.material as THREE.MeshBasicMaterial).vertexColors = true;
  scene.add(gradient);
  const envMap = pmrem.fromScene(scene).texture;
  pmrem.dispose();
  return envMap;
}

export default function Interactive3DScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const floatPhase = useRef(0);

  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#FAF7F2');

    const camera = new THREE.PerspectiveCamera(35, canvas.clientWidth / canvas.clientHeight, 0.1, 20);
    camera.position.set(0, 1.5, 4);
    camera.lookAt(0, 0.4, 0);

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    // Environment map for PBR materials
    const envMap = generateEnvMap(renderer);
    scene.environment = envMap;

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 2;
    controls.minDistance = 2;
    controls.maxDistance = 8;
    controls.maxPolarAngle = Math.PI / 2.1;
    controls.minPolarAngle = 0.1;
    controls.target.set(0, 0.5, 0);
    controls.update();

    let idleTimeout: ReturnType<typeof setTimeout>;
    controls.addEventListener('start', () => { controls.autoRotate = false; clearTimeout(idleTimeout); });
    controls.addEventListener('end', () => {
      clearTimeout(idleTimeout);
      idleTimeout = setTimeout(() => { controls.autoRotate = true; }, 4000);
    });

    setupLights(scene);
    createGround(scene);
    const particles = createParticles(scene);

    // GLB Model
    const loader = new GLTFLoader();
    let bot: THREE.Group | null = null;
    let headBone: THREE.Object3D | null = null;

    loader.load(
      '/genkub_greeting_robot.glb',
      (gltf) => {
        bot = gltf.scene;
        bot.position.y = 0.3;
        bot.traverse((child) => {
          const mesh = child as THREE.Mesh;
          if (mesh.isMesh) {
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            if (mesh.material) {
              const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
              mats.forEach((mat) => {
                if (mat instanceof THREE.MeshStandardMaterial || mat instanceof THREE.MeshPhysicalMaterial) {
                  mat.envMap = envMap;
                  mat.envMapIntensity = 0.6;
                  mat.needsUpdate = true;
                }
              });
            }
          }
          const name = child.name.toLowerCase();
          if (name.includes('head') || name.includes('neck') || name.includes('cabeza')) {
            headBone = child;
          }
        });
        // Center model
        const box = new THREE.Box3().setFromObject(bot);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        bot.position.x -= center.x;
        bot.position.z -= center.z;
        // Scale to fit if needed
        const maxDim = Math.max(size.x, size.y, size.z);
        if (maxDim > 2 || maxDim < 0.3) {
          bot.scale.setScalar(1 / maxDim);
        }
        scene.add(bot);
      },
      undefined,
      (err) => console.error('GLB load error:', err)
    );

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0) return;
      mouseRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseRef.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handleResize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);
    const resizeObserver = new ResizeObserver(() => handleResize());
    if (canvas.parentElement) resizeObserver.observe(canvas.parentElement);

    let frameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      floatPhase.current += dt;

      if (bot) {
        const floatY = Math.sin(floatPhase.current * 1.2) * 0.08;
        const floatX = Math.sin(floatPhase.current * 0.7) * 0.03;
        bot.position.y = 0.3 + floatY;
        bot.position.x = floatX;
        bot.rotation.z = Math.sin(floatPhase.current * 0.5) * 0.015;

        const swayTarget = mouseRef.current.x * 0.08;
        bot.rotation.y += (swayTarget - bot.rotation.y) * 1.5 * dt;

        if (headBone) {
          headBone.rotation.y += (mouseRef.current.x * 0.06 - headBone.rotation.y) * 2.5 * dt;
          headBone.rotation.x += (-mouseRef.current.y * 0.04 - headBone.rotation.x) * 2.5 * dt;
        }
      }

      const pos = particles.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < pos.length; i += 3) {
        pos[i + 1] += Math.sin(floatPhase.current + i) * 0.0004;
        pos[i] += Math.cos(floatPhase.current * 0.5 + i * 0.1) * 0.0002;
      }
      particles.geometry.attributes.position.needsUpdate = true;

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      resizeObserver.disconnect();
      envMap.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full block touch-none outline-none select-none cursor-grab active:cursor-grabbing"
    />
  );
}
