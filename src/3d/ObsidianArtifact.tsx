import React, { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface ObsidianArtifactProps {
  scrollProgress: number; // 0 to 1
  mouse: { x: number; y: number };
}

export const ObsidianArtifact: React.FC<ObsidianArtifactProps> = ({ scrollProgress, mouse }) => {
  const groupRef = useRef<THREE.Group>(null);
  const mainMeshRef = useRef<THREE.Mesh>(null);
  const secondaryMeshRef = useRef<THREE.Mesh>(null);
  const mouseLightRef = useRef<THREE.PointLight>(null);

  const { viewport } = useThree();
  const isMobile = viewport.width < 5;

  // Custom sculpted geometry: smooth, asymmetrical architectural monolithic curves
  const mainGeometry = useMemo(() => {
    // Elegant, complex organic-architectural curved form (torus knot with smooth radial proportions)
    const geom = new THREE.TorusKnotGeometry(1.0, 0.38, 200, 32, 2, 3);
    geom.computeVertexNormals();
    return geom;
  }, []);

  const secondaryGeometry = useMemo(() => {
    // Complementary sculpted monolithic shell providing architectural depth
    const geom = new THREE.TorusGeometry(1.5, 0.12, 32, 120);
    geom.computeVertexNormals();
    return geom;
  }, []);

  // Premium Obsidian Glass & Liquid Metal Material
  const obsidianMaterial = useMemo(() => {
    return new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#050508'),
      emissive: new THREE.Color('#000000'),
      roughness: 0.12,
      metalness: 0.82,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 0.95,
      ior: 1.58, // Obsidian refractive index
      transmission: 0.08, // Subtle sub-surface depth
      thickness: 0.8,
      specularIntensity: 1.0,
      specularColor: new THREE.Color('#ffffff'),
    });
  }, []);

  const satinMetalMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: new THREE.Color('#0a0a0f'),
      roughness: 0.35,
      metalness: 0.9,
    });
  }, []);

  useFrame((state, delta) => {
    const safeDelta = Math.min(delta, 0.1);
    const time = state.clock.getElapsedTime();

    // Mouse-following cursor light to create dynamic specular reflections along the contours
    if (mouseLightRef.current) {
      const targetLightX = mouse.x * 4.5;
      const targetLightY = mouse.y * 4.5;
      mouseLightRef.current.position.x = THREE.MathUtils.damp(
        mouseLightRef.current.position.x,
        targetLightX,
        4.0,
        safeDelta
      );
      mouseLightRef.current.position.y = THREE.MathUtils.damp(
        mouseLightRef.current.position.y,
        targetLightY,
        4.0,
        safeDelta
      );
    }

    if (groupRef.current) {
      // Gentle inertia response to mouse
      const targetRotX = mouse.y * 0.35 + scrollProgress * Math.PI * 1.8 + Math.sin(time * 0.15) * 0.05;
      const targetRotY = mouse.x * 0.45 + scrollProgress * Math.PI * 2.4 + time * 0.04;

      groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, targetRotX, 2.5, safeDelta);
      groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetRotY, 2.5, safeDelta);

      // Camera parallax & scale modulation across chapters
      const targetScale = isMobile ? 1.0 : 1.5 + Math.sin(scrollProgress * Math.PI) * 0.25;
      const targetZ = -scrollProgress * 1.5;
      const targetY = (scrollProgress - 0.3) * (isMobile ? -0.4 : -0.8);

      groupRef.current.position.z = THREE.MathUtils.damp(groupRef.current.position.z, targetZ, 2.0, safeDelta);
      groupRef.current.position.y = THREE.MathUtils.damp(groupRef.current.position.y, targetY, 2.0, safeDelta);
      groupRef.current.scale.setScalar(
        THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 2.0, safeDelta)
      );
    }

    // Secondary architectural element counter-rotation
    if (secondaryMeshRef.current) {
      secondaryMeshRef.current.rotation.x = time * 0.08 + scrollProgress * Math.PI;
      secondaryMeshRef.current.rotation.z = -time * 0.06;
    }
  });

  const baseScale = isMobile ? 1.0 : 1.45;

  return (
    <group ref={groupRef} scale={[baseScale, baseScale, baseScale]} position={[0, 0, 0]}>
      {/* Dynamic Cursor Reflection Point Light */}
      <pointLight
        ref={mouseLightRef}
        position={[0, 0, 2.8]}
        intensity={3.2}
        distance={8}
        color="#ffffff"
      />

      {/* Main Obsidian Monolith */}
      <mesh
        ref={mainMeshRef}
        geometry={mainGeometry}
        material={obsidianMaterial}
        castShadow
        receiveShadow
      />

      {/* Secondary Outer Obsidian Arch */}
      <mesh
        ref={secondaryMeshRef}
        geometry={secondaryGeometry}
        material={satinMetalMaterial}
        rotation={[Math.PI / 4, 0, 0]}
      />
    </group>
  );
};
