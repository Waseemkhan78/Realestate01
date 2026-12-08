'use client';

import React, { useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { Grid, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { Property } from '@/types';
import { ProceduralArchitecture } from './ProceduralArchitecture';

interface FovControllerProps {
  fov: number;
}

function FovController({ fov }: FovControllerProps) {
  const { camera } = useThree();
  useEffect(() => {
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
  }, [camera, fov]);
  return null;
}

interface PropertyInspectorSceneProps {
  property: Property;
  autoRotateSpeed: number;
  explodeFactor: number;
  fov: number;
  lightingMode: 'twilight' | 'day';
  wireframeOverlay: boolean;
}

export default function PropertyInspectorScene({
  property,
  autoRotateSpeed,
  explodeFactor,
  fov,
  lightingMode,
  wireframeOverlay,
}: PropertyInspectorSceneProps) {
  const bgColor = lightingMode === 'twilight' ? '#060913' : '#111827';
  const keyColor = lightingMode === 'twilight' ? property.blueprint.accentColor : '#fef3c7';
  const ambient = lightingMode === 'twilight' ? 0.55 : 1.15;

  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [6.4, 4.6, 6.8], fov, near: 0.1, far: 100 }}
      gl={{ antialias: true }}
      className="h-full w-full"
    >
      <color attach="background" args={[bgColor]} />
      <fog attach="fog" args={[bgColor, 14, 32]} />

      <FovController fov={fov} />

      <ambientLight intensity={ambient} />
      <directionalLight position={[8, 12, 7]} intensity={2.2} color={keyColor} />
      <pointLight
        position={[-7, 5, -6]}
        intensity={1.6}
        color={property.blueprint.interiorGlow}
      />

      <ProceduralArchitecture
        blueprint={property.blueprint}
        explodeFactor={explodeFactor}
        wireframeOverlay={wireframeOverlay}
        autoRotateSpeed={autoRotateSpeed}
      />

      <Grid
        position={[0, 0, 0]}
        args={[28, 28]}
        cellSize={0.75}
        cellThickness={0.65}
        cellColor="#1e293b"
        sectionSize={3}
        sectionThickness={1}
        sectionColor={property.blueprint.accentColor}
        fadeDistance={20}
        infiniteGrid
      />

      <OrbitControls
        enableDamping
        dampingFactor={0.07}
        minDistance={3.5}
        maxDistance={15}
        maxPolarAngle={Math.PI / 2.08}
      />
    </Canvas>
  );
}
