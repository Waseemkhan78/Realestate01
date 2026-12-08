'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Grid, OrbitControls } from '@react-three/drei';
import { ScenePreset } from '@/types';
import { ProceduralArchitecture } from './ProceduralArchitecture';
import { useMotionPreference } from '@/context/MotionContext';

interface CameraRigProps {
  preset: ScenePreset;
  reducedMotion: boolean;
}

function CameraChoreographyRig({ preset, reducedMotion }: CameraRigProps) {
  const { camera, pointer } = useThree();
  const targetVec = useRef(new THREE.Vector3(...preset.cameraTarget));
  const posVec = useRef(new THREE.Vector3(...preset.cameraPosition));

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const lerpSpeed = reducedMotion ? 1 : dt * 2.4;

    const parallaxX = reducedMotion ? 0 : pointer.x * 0.85;
    const parallaxY = reducedMotion ? 0 : pointer.y * 0.45;

    posVec.current.set(
      preset.cameraPosition[0] + parallaxX,
      preset.cameraPosition[1] + parallaxY,
      preset.cameraPosition[2]
    );
    targetVec.current.set(...preset.cameraTarget);

    camera.position.lerp(posVec.current, lerpSpeed);
    camera.lookAt(targetVec.current);
  });

  return null;
}

interface HeroArchitecturalSceneProps {
  preset: ScenePreset;
}

export default function HeroArchitecturalScene({ preset }: HeroArchitecturalSceneProps) {
  const { reducedMotion } = useMotionPreference();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <Canvas
      dpr={[1, 2]}
      shadows={!isMobile}
      camera={{ position: preset.cameraPosition, fov: 42, near: 0.1, far: 100 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <color attach="background" args={[preset.fogColor]} />
      <fog attach="fog" args={[preset.fogColor, 12, 34]} />

      <ambientLight intensity={preset.ambientIntensity} />
      <directionalLight
        position={preset.keyLightPosition}
        intensity={2.1}
        color={preset.keyLightColor}
        castShadow={!isMobile}
      />
      <pointLight
        position={preset.rimLightPosition}
        intensity={1.8}
        distance={24}
        color={preset.rimLightColor}
      />

      <CameraChoreographyRig preset={preset} reducedMotion={reducedMotion} />

      <ProceduralArchitecture
        blueprint={preset.blueprint}
        autoRotateSpeed={reducedMotion ? 0 : 0.22}
        reducedMotion={reducedMotion}
        isMobile={isMobile}
      />

      <Grid
        position={[0, 0, 0]}
        args={[36, 36]}
        cellSize={0.75}
        cellThickness={0.6}
        cellColor={preset.gridColor}
        sectionSize={3}
        sectionThickness={1.1}
        sectionColor={preset.blueprint.accentColor}
        fadeDistance={24}
        fadeStrength={1.2}
        infiniteGrid
      />

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        maxPolarAngle={Math.PI / 2.15}
        minPolarAngle={Math.PI / 6}
      />
    </Canvas>
  );
}
