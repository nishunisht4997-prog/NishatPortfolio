import { useEffect, useRef, memo } from 'react';
import * as THREE from 'three';

const ThreeBackground = memo(() => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 1.5, 22);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isMobile,
      powerPreference: 'high-performance',
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Soft studio lighting for translucent glass ribbons
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.6);
    scene.add(ambientLight);

    const topLight = new THREE.DirectionalLight(0xc084fc, 2.4);
    topLight.position.set(5, 14, 12);
    scene.add(topLight);

    const sideLight = new THREE.DirectionalLight(0x7c3aed, 2.0);
    sideLight.position.set(-12, -4, 10);
    scene.add(sideLight);

    const highlightLight = new THREE.PointLight(0xe879f9, 1.8, 45);
    highlightLight.position.set(8, 4, 10);
    scene.add(highlightLight);

    // ==========================================
    // Silky Translucent 3D Purple Glass Ribbons (Option 1 + Option 3)
    // ==========================================
    const segX = isMobile ? 55 : 95;
    const segY = isMobile ? 16 : 26;

    const ribbon1Geo = new THREE.PlaneGeometry(46, 9.5, segX, segY);
    const ribbon1Mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x9333ea),
      emissive: new THREE.Color(0x7c3aed),
      emissiveIntensity: 0.12,
      roughness: 0.15,
      metalness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
    });
    const ribbon1 = new THREE.Mesh(ribbon1Geo, ribbon1Mat);
    ribbon1.rotation.x = -0.38;
    ribbon1.position.set(0, 0.2, -2);
    scene.add(ribbon1);

    const ribbon2Geo = new THREE.PlaneGeometry(48, 7.5, segX, segY);
    const ribbon2Mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xa855f7),
      emissive: new THREE.Color(0x6d28d9),
      emissiveIntensity: 0.1,
      roughness: 0.2,
      metalness: 0.05,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide,
    });
    const ribbon2 = new THREE.Mesh(ribbon2Geo, ribbon2Mat);
    ribbon2.rotation.x = -0.28;
    ribbon2.rotation.z = 0.06;
    ribbon2.position.set(0, -0.4, -3.5);
    scene.add(ribbon2);

    // Subtle glowing edge wireframe along primary ribbon for crisp glass sheen
    const wireGeo = new THREE.PlaneGeometry(46, 9.5, isMobile ? 24 : 40, 8);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      wireframe: true,
      transparent: true,
      opacity: 0.06,
    });
    const ribbonWire = new THREE.Mesh(wireGeo, wireMat);
    ribbonWire.rotation.x = -0.38;
    ribbonWire.position.set(0, 0.2, -1.9);
    scene.add(ribbonWire);

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 0.8;
      mouseY = (event.clientY / window.innerHeight - 0.5) * 0.8;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.1 }
    );
    observer.observe(container);

    const animateWave = (geometry, time, amp, freq, phaseOffset) => {
      const pos = geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z =
          Math.sin(x * freq + time * 0.9 + phaseOffset) * amp +
          Math.cos(y * 0.45 + time * 0.7 + phaseOffset) * (amp * 0.55) +
          Math.sin((x + y) * 0.16 + time * 0.6) * (amp * 0.4);
        pos.setZ(i, z);
      }
      pos.needsUpdate = true;
      geometry.computeVertexNormals();
    };

    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      targetX += (mouseX - targetX) * 0.04;
      targetY += (mouseY - targetY) * 0.04;

      animateWave(ribbon1Geo, t, 1.45, 0.22, 0);
      animateWave(ribbon2Geo, t, 1.25, 0.19, 1.8);
      animateWave(wireGeo, t, 1.45, 0.22, 0);

      camera.position.x = targetX * 1.4;
      camera.position.y = 1.5 - targetY * 0.9;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      observer.disconnect();

      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }

      ribbon1Geo.dispose();
      ribbon1Mat.dispose();
      ribbon2Geo.dispose();
      ribbon2Mat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
      style={{
        maskImage: 'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
      }}
    />
  );
});

ThreeBackground.displayName = 'ThreeBackground';
export default ThreeBackground;
