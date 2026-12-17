import { useEffect, useRef, memo } from 'react';
import * as THREE from 'three';

const PurpleCrystal3D = memo(() => {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = 96;
    const height = 96;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 4.2);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xe9d5ff, 3.0);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const purpleLight = new THREE.DirectionalLight(0x7c3aed, 2.5);
    purpleLight.position.set(-5, -3, 4);
    scene.add(purpleLight);

    const rimLight = new THREE.PointLight(0xd946ef, 2.2, 15);
    rimLight.position.set(2, -4, 3);
    scene.add(rimLight);

    const gemGeo = new THREE.IcosahedronGeometry(1.18, 0);
    const gemMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x9333ea),
      emissive: new THREE.Color(0x581c87),
      emissiveIntensity: 0.2,
      roughness: 0.08,
      metalness: 0.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      flatShading: true,
      transparent: true,
      opacity: 0.92,
    });
    const gem = new THREE.Mesh(gemGeo, gemMat);
    scene.add(gem);

    const edgeGeo = new THREE.EdgesGeometry(gemGeo);
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0xf3e8ff,
      transparent: true,
      opacity: 0.55,
    });
    const edges = new THREE.LineSegments(edgeGeo, edgeMat);
    gem.add(edges);

    let frameId;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      gem.rotation.y = t * 0.65;
      gem.rotation.x = Math.sin(t * 0.5) * 0.35 + 0.25;
      gem.position.y = Math.sin(t * 1.6) * 0.08;
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      gemGeo.dispose();
      gemMat.dispose();
      edgeGeo.dispose();
      edgeMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="w-24 h-24 mx-auto drop-shadow-[0_14px_24px_rgba(124,58,237,0.35)]"
      aria-hidden="true"
    />
  );
});

PurpleCrystal3D.displayName = 'PurpleCrystal3D';
export default PurpleCrystal3D;
