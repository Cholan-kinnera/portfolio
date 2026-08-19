import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ObsidianArtifact } from './ObsidianArtifact';
import { ParticleField } from './ParticleField';

interface Scene3DProps {
  scrollProgress: number;
  mouse: { x: number; y: number };
  isIntroComplete: boolean;
}

export const Scene3D: React.FC<Scene3DProps> = ({ scrollProgress, mouse, isIntroComplete }) => {
  return (
    <div
      className={`fixed inset-0 pointer-events-none z-0 transition-opacity duration-1000 ${
        isIntroComplete ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 4.8], fov: 42, near: 0.1, far: 30 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['#000000']} />
        <fog attach="fog" args={['#000000', 2.8, 11]} />

        {/* Cinematic Gallery Lighting */}
        <ambientLight intensity={0.2} color="#ffffff" />

        {/* Soft Key Directional Light for Architectural Edge Definition */}
        <directionalLight position={[4, 6, 3]} intensity={1.8} color="#f8fafc" />

        {/* Soft Rim Light */}
        <directionalLight position={[-4, -3, -2]} intensity={0.9} color="#cbd5e1" />

        {/* Top Glint Light */}
        <directionalLight position={[0, 5, 1]} intensity={0.7} color="#ffffff" />

        <Suspense fallback={null}>
          <ParticleField />
          <ObsidianArtifact scrollProgress={scrollProgress} mouse={mouse} />
        </Suspense>
      </Canvas>
    </div>
  );
};
