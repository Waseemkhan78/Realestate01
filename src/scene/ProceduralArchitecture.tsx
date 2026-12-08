'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { ProceduralBlueprintConfig } from '@/types';

interface ProceduralArchitectureProps {
  blueprint: ProceduralBlueprintConfig;
  explodeFactor?: number;
  wireframeOverlay?: boolean;
  autoRotateSpeed?: number;
  reducedMotion?: boolean;
  isMobile?: boolean;
}

interface TierSpec {
  id: string;
  width: number;
  depth: number;
  height: number;
  baseY: number;
  offsetX: number;
  offsetZ: number;
  hasGlowCore: boolean;
}

export function ProceduralArchitecture({
  blueprint,
  explodeFactor = 0,
  wireframeOverlay = false,
  autoRotateSpeed = 0.25,
  reducedMotion = false,
  isMobile = false,
}: ProceduralArchitectureProps) {
  const rootRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const tiers = useMemo<TierSpec[]>(() => {
    const items: TierSpec[] = [];
    const {
      archetype,
      tiers: tierCount,
      baseWidth,
      baseDepth,
      tierHeight,
      cantileverOffset,
      secondaryTowers = 0,
    } = blueprint;

    for (let i = 0; i < tierCount; i++) {
      const progress = i / Math.max(tierCount, 1);
      const taper = archetype === 'tower' ? 1 - progress * 0.26 : 1 - progress * 0.12;
      const w = baseWidth * taper;
      const d = baseDepth * taper;
      const offsetX =
        archetype === 'villa'
          ? (i % 2 === 0 ? -1 : 1) * cantileverOffset * (i * 0.55)
          : Math.sin(i * 0.9) * cantileverOffset;
      const offsetZ =
        archetype === 'villa'
          ? (i % 2 === 0 ? 0.2 : -0.25) * cantileverOffset
          : Math.cos(i * 0.9) * cantileverOffset * 0.6;

      items.push({
        id: `main-${i}`,
        width: w,
        depth: d,
        height: tierHeight,
        baseY: i * (tierHeight + 0.06) + tierHeight / 2 + 0.12,
        offsetX,
        offsetZ,
        hasGlowCore: i % 2 === 0 || i === tierCount - 1,
      });
    }

    if (secondaryTowers >= 1) {
      const subTiers = Math.max(2, Math.floor(tierCount * 0.62));
      for (let i = 0; i < subTiers; i++) {
        items.push({
          id: `sub1-${i}`,
          width: baseWidth * 0.58,
          depth: baseDepth * 0.58,
          height: tierHeight * 0.92,
          baseY: i * (tierHeight * 0.92 + 0.05) + (tierHeight * 0.92) / 2 + 0.12,
          offsetX: baseWidth * 0.78,
          offsetZ: -baseDepth * 0.45,
          hasGlowCore: i % 2 === 1,
        });
      }
    }

    if (secondaryTowers >= 2) {
      const subTiers2 = Math.max(2, Math.floor(tierCount * 0.5));
      for (let i = 0; i < subTiers2; i++) {
        items.push({
          id: `sub2-${i}`,
          width: baseWidth * 0.52,
          depth: baseDepth * 0.65,
          height: tierHeight * 0.88,
          baseY: i * (tierHeight * 0.88 + 0.05) + (tierHeight * 0.88) / 2 + 0.12,
          offsetX: -baseWidth * 0.78,
          offsetZ: baseDepth * 0.4,
          hasGlowCore: i % 2 === 0,
        });
      }
    }

    return items;
  }, [blueprint]);

  const materials = useMemo(() => {
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(blueprint.glassTint),
      metalness: 0.25,
      roughness: 0.14,
      transmission: 0.35,
      transparent: true,
      opacity: 0.84,
      reflectivity: 0.9,
    });

    const slabMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#1e293b'),
      metalness: 0.72,
      roughness: 0.28,
    });

    const coreGlowMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(blueprint.interiorGlow),
      emissive: new THREE.Color(blueprint.interiorGlow),
      emissiveIntensity: 1.45,
      roughness: 0.3,
    });

    const accentEdgeMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(blueprint.accentColor),
      transparent: true,
      opacity: wireframeOverlay ? 0.95 : 0.45,
    });

    const plinthMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#090d1a'),
      metalness: 0.6,
      roughness: 0.4,
    });

    const waterMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#0ea5e9'),
      emissive: new THREE.Color(blueprint.accentColor),
      emissiveIntensity: 0.22,
      metalness: 0.9,
      roughness: 0.1,
    });

    return { glassMat, slabMat, coreGlowMat, accentEdgeMat, plinthMat, waterMat };
  }, [blueprint.glassTint, blueprint.interiorGlow, blueprint.accentColor, wireframeOverlay]);

  const particleGeo = useMemo(() => {
    const count = isMobile ? 45 : 110;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = Math.random() * 7 + 0.2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [isMobile]);

  const particleMat = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: new THREE.Color(blueprint.accentColor),
        size: 0.055,
        transparent: true,
        opacity: 0.65,
      }),
    [blueprint.accentColor]
  );

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  useEffect(() => {
    return () => {
      particleGeo.dispose();
      particleMat.dispose();
    };
  }, [particleGeo, particleMat]);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    const clampedDelta = Math.min(delta, 0.05);
    if (rootRef.current && autoRotateSpeed !== 0) {
      rootRef.current.rotation.y += clampedDelta * autoRotateSpeed * 0.35;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y -= clampedDelta * 0.04;
    }
  });

  return (
    <group ref={rootRef}>
      <mesh position={[0, 0.04, 0]} receiveShadow material={materials.plinthMat}>
        <boxGeometry args={[9.2, 0.08, 9.2]} />
      </mesh>

      {(blueprint.archetype === 'villa' || blueprint.archetype === 'campus') && (
        <mesh position={[1.4, 0.09, 1.5]} receiveShadow material={materials.waterMat}>
          <boxGeometry args={[2.8, 0.02, 1.5]} />
        </mesh>
      )}

      {tiers.map((tier, idx) => {
        const explodedY = tier.baseY + idx * explodeFactor * 0.42;
        return (
          <group key={tier.id} position={[tier.offsetX, explodedY, tier.offsetZ]}>
            <mesh castShadow receiveShadow material={materials.glassMat}>
              <boxGeometry args={[tier.width, tier.height, tier.depth]} />
            </mesh>

            {tier.hasGlowCore && (
              <mesh material={materials.coreGlowMat}>
                <boxGeometry
                  args={[tier.width * 0.64, tier.height * 0.66, tier.depth * 0.64]}
                />
              </mesh>
            )}

            <mesh
              position={[0, tier.height / 2 + 0.02, 0]}
              castShadow
              receiveShadow
              material={materials.slabMat}
            >
              <boxGeometry args={[tier.width + 0.16, 0.045, tier.depth + 0.16]} />
            </mesh>

            <lineSegments material={materials.accentEdgeMat}>
              <edgesGeometry
                args={[
                  new THREE.BoxGeometry(
                    tier.width + 0.02,
                    tier.height + 0.02,
                    tier.depth + 0.02
                  ),
                ]}
              />
            </lineSegments>
          </group>
        );
      })}

      <points ref={particlesRef} geometry={particleGeo} material={particleMat} />
    </group>
  );
}
