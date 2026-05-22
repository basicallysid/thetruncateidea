import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroOrb() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Torus Knot
    const geometry = new THREE.TorusKnotGeometry(1.2, 0.38, 180, 24);
    const material = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#5A7B55'),
      metalness: 0.15,
      roughness: 0.35,
      wireframe: true,
      transparent: true,
      opacity: 0.7,
      emissive: new THREE.Color('#5A7B55'),
      emissiveIntensity: 0.08,
    });
    const knot = new THREE.Mesh(geometry, material);
    scene.add(knot);

    // Inner glow core
    const coreGeo = new THREE.IcosahedronGeometry(0.4, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#5A7B55'),
      metalness: 0.0,
      roughness: 0.9,
      transparent: true,
      opacity: 0.12,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    scene.add(core);

    // Particles
    const particleCount = 180;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const particleSizes = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.4 + Math.random() * 1.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
      particleSizes[i] = 0.02 + Math.random() * 0.04;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('size', new THREE.BufferAttribute(particleSizes, 1));

    const particleMat = new THREE.PointsMaterial({
      color: new THREE.Color('#7BA276'),
      size: 0.035,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Mouse tracking for tilt
    let mouseX = 0;
    let mouseY = 0;
    let targetRotX = 0;
    let targetRotY = 0;

    const handleMouse = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMouse);

    // Resize
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation loop
    let time = 0;
    function animate() {
      requestAnimationFrame(animate);
      time += 0.005;

      targetRotX += (mouseY * 0.3 - targetRotX) * 0.05;
      targetRotY += (mouseX * 0.3 - targetRotY) * 0.05;

      knot.rotation.x = time * 0.4 + targetRotX;
      knot.rotation.y = time * 0.6 + targetRotY;

      core.rotation.x = -time * 0.3;
      core.rotation.y = -time * 0.5;

      particles.rotation.x = time * 0.08;
      particles.rotation.y = time * 0.12;

      // Color cycle
      const hue = 0.28 + Math.sin(time * 0.15) * 0.04;
      const color = new THREE.Color().setHSL(hue, 0.25, 0.35);
      (knot.material as THREE.MeshPhysicalMaterial).color = color;
      (knot.material as THREE.MeshPhysicalMaterial).emissive = color;
      (coreMat as THREE.MeshPhysicalMaterial).color = color;

      renderer.render(scene, camera);
    }
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouse);
      window.removeEventListener('resize', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[300px] lg:min-h-[500px]"
    />
  );
}
