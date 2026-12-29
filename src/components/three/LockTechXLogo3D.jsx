import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, RoundedBox, Sphere, Torus } from '@react-three/drei';
import { useReducedMotion } from 'framer-motion';

function LockTechXEmblemMesh({ accent = '#00C4E2', locked = false, animated = true }) {
  const groupRef = useRef(null);
  const shackleRef = useRef(null);
  const haloRef = useRef(null);
  const nodePulseRef = useRef(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (animated && groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.55) * 0.35;
      groupRef.current.rotation.x = Math.cos(t * 0.4) * 0.1;
    }

    if (shackleRef.current) {
      const targetY = locked ? 0.34 : 0.44;
      shackleRef.current.position.y += (targetY - shackleRef.current.position.y) * Math.min(1, delta * 6);
    }

    if (animated && haloRef.current) {
      haloRef.current.rotation.z += delta * 0.28;
    }

    if (animated && nodePulseRef.current) {
      const scale = 1 + Math.sin(t * 2.4) * 0.14;
      nodePulseRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={animated ? 1.5 : 0} rotationIntensity={0.14} floatIntensity={0.28}>
        {/* Violet Diagonal Arm of the X */}
        <RoundedBox
          args={[0.58, 3.05, 0.24]}
          radius={0.1}
          smoothness={4}
          rotation={[0, 0, Math.PI / 4]}
          position={[0, 0, -0.04]}
        >
          <meshStandardMaterial
            color="#5E2CE8"
            emissive="#471EC4"
            emissiveIntensity={0.28}
            metalness={0.35}
            roughness={0.25}
          />
        </RoundedBox>

        {/* Cyan Diagonal Arm of the X */}
        <RoundedBox
          args={[0.58, 3.05, 0.24]}
          radius={0.1}
          smoothness={4}
          rotation={[0, 0, -Math.PI / 4]}
          position={[0, 0, 0.04]}
        >
          <meshStandardMaterial
            color="#00C4E2"
            emissive="#0099B8"
            emissiveIntensity={0.25}
            metalness={0.35}
            roughness={0.22}
          />
        </RoundedBox>

        {/* Circuit Trace Lines & Glowing Nodes along Cyan Arm (matching logo) */}
        <group rotation={[0, 0, -Math.PI / 4]} position={[0, 0, 0.17]}>
          {/* Top-right trace */}
          <RoundedBox args={[0.045, 0.72, 0.02]} radius={0.01} position={[-0.1, 0.85, 0]}>
            <meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={0.5} />
          </RoundedBox>
          <RoundedBox args={[0.045, 0.54, 0.02]} radius={0.01} position={[0.1, 0.74, 0]}>
            <meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={0.5} />
          </RoundedBox>
          {/* Bottom-left trace */}
          <RoundedBox args={[0.045, 0.72, 0.02]} radius={0.01} position={[0.1, -0.85, 0]}>
            <meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={0.5} />
          </RoundedBox>
          <RoundedBox args={[0.045, 0.54, 0.02]} radius={0.01} position={[-0.1, -0.74, 0]}>
            <meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={0.5} />
          </RoundedBox>

          {/* Circuit Nodes */}
          <group ref={nodePulseRef}>
            <Sphere args={[0.065, 16, 16]} position={[-0.1, 1.24, 0]}>
              <meshStandardMaterial color="#FFFFFF" emissive={accent} emissiveIntensity={0.7} />
            </Sphere>
            <Sphere args={[0.065, 16, 16]} position={[0.1, 1.04, 0]}>
              <meshStandardMaterial color="#FFFFFF" emissive={accent} emissiveIntensity={0.7} />
            </Sphere>
            <Sphere args={[0.065, 16, 16]} position={[0.1, -1.24, 0]}>
              <meshStandardMaterial color="#FFFFFF" emissive={accent} emissiveIntensity={0.7} />
            </Sphere>
            <Sphere args={[0.065, 16, 16]} position={[-0.1, -1.04, 0]}>
              <meshStandardMaterial color="#FFFFFF" emissive={accent} emissiveIntensity={0.7} />
            </Sphere>
          </group>
        </group>

        {/* Center White 3D Padlock */}
        <group position={[0, -0.06, 0.34]}>
          {/* Padlock Body */}
          <RoundedBox args={[0.78, 0.68, 0.24]} radius={0.14} smoothness={4} position={[0, -0.04, 0]}>
            <meshStandardMaterial color="#FFFFFF" metalness={0.15} roughness={0.18} />
          </RoundedBox>

          {/* Padlock Shackle (subtly lowers when policy-locked, lifts when active/restored) */}
          <Torus
            ref={shackleRef}
            args={[0.23, 0.065, 16, 36, Math.PI]}
            position={[0, locked ? 0.34 : 0.44, 0]}
          >
            <meshStandardMaterial color="#FFFFFF" metalness={0.25} roughness={0.18} />
          </Torus>

          {/* Navy Keyhole */}
          <Sphere args={[0.08, 16, 16]} position={[0, 0.01, 0.12]}>
            <meshStandardMaterial color="#161930" />
          </Sphere>
          <RoundedBox args={[0.06, 0.17, 0.04]} radius={0.02} position={[0, -0.09, 0.12]}>
            <meshStandardMaterial color="#161930" />
          </RoundedBox>
        </group>

        {/* Subtle Orbital Halo Ring Reacting to State Accent */}
        <Torus ref={haloRef} args={[2.05, 0.022, 16, 90]} rotation={[Math.PI / 3.1, 0.25, 0]}>
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.45} />
        </Torus>
      </Float>
    </group>
  );
}

export default function LockTechXLogo3D({
  accent = '#00C4E2',
  locked = false,
  animated = true,
  className = 'h-[300px] w-full sm:h-[330px]',
}) {
  const prefersReduced = useReducedMotion();
  const runMotion = animated && !prefersReduced;

  if (prefersReduced) {
    return (
      <div className={`${className} flex items-center justify-center rounded-2xl border border-brand-border bg-brand-surface`}>
        <div className="text-center">
          <div className="mx-auto h-12 w-12 rounded-2xl bg-brand-gradient" />
          <p className="mt-3 text-sm font-semibold text-brand-navy">LockTechX 3D Emblem</p>
          <p className="text-xs text-brand-muted">Reduced-motion mode enabled</p>
        </div>
      </div>
    );
  }

  return (
    <div className={className} aria-label="Interactive 3D LockTechX logo animation">
      <Suspense
        fallback={
          <div className="flex h-full w-full items-center justify-center rounded-2xl bg-white/70 text-sm text-brand-muted">
            Loading 3D emblem...
          </div>
        }
      >
        <Canvas camera={{ position: [0, 0, 5.1], fov: 40 }} dpr={[1, 1.5]}>
          <ambientLight intensity={1.05} />
          <directionalLight position={[4, 6, 5]} intensity={1.35} color="#ffffff" />
          <pointLight position={[-4, 3, 4]} intensity={1.1} color="#5E2CE8" />
          <pointLight position={[4, -3, 4]} intensity={1.1} color="#00C4E2" />
          <LockTechXEmblemMesh accent={accent} locked={locked} animated={runMotion} />
          <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.55} />
        </Canvas>
      </Suspense>
    </div>
  );
}
