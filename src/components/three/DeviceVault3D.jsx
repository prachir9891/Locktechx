import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, RoundedBox, Torus } from '@react-three/drei';
import { useReducedMotion } from 'framer-motion';

function SmartphoneVaultMesh({ accent = '#00C4E2', locked = false, animated = true }) {
  const groupRef = useRef(null);
  const ringOneRef = useRef(null);
  const ringTwoRef = useRef(null);

  useFrame((state, delta) => {
    if (!animated) return;
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.45) * 0.32;
      groupRef.current.rotation.x = Math.cos(t * 0.35) * 0.08;
    }
    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += delta * 0.35;
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= delta * 0.25;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={animated ? 1.5 : 0} rotationIntensity={0.15} floatIntensity={0.3}>
        {/* Phone Chassis */}
        <RoundedBox args={[1.48, 2.95, 0.16]} radius={0.14} smoothness={4}>
          <meshStandardMaterial color="#161930" metalness={0.62} roughness={0.22} />
        </RoundedBox>

        {/* Glass Screen */}
        <RoundedBox args={[1.32, 2.72, 0.02]} radius={0.1} smoothness={4} position={[0, 0, 0.085]}>
          <meshStandardMaterial
            color={locked ? '#231D46' : '#0E2438'}
            emissive={accent}
            emissiveIntensity={0.2}
            roughness={0.18}
          />
        </RoundedBox>

        {/* Top Dynamic Status Pill */}
        <RoundedBox args={[0.7, 0.14, 0.03]} radius={0.05} smoothness={4} position={[0, 1.05, 0.105]}>
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.45} />
        </RoundedBox>

        {/* Floating Security Vault Core */}
        <RoundedBox args={[0.58, 0.58, 0.14]} radius={0.11} smoothness={4} position={[0, 0.08, 0.28]}>
          <meshStandardMaterial
            color={accent}
            emissive={accent}
            emissiveIntensity={0.35}
            metalness={0.25}
            roughness={0.2}
          />
        </RoundedBox>

        {/* Lock Shackle Accent */}
        <Torus args={[0.16, 0.032, 12, 32, Math.PI]} position={[0, 0.38, 0.28]}>
          <meshStandardMaterial color="#FFFFFF" metalness={0.4} roughness={0.2} />
        </Torus>

        {/* Orbital Security Rings */}
        <Torus ref={ringOneRef} args={[1.6, 0.024, 16, 80]} rotation={[Math.PI / 2.5, 0.3, 0]}>
          <meshStandardMaterial color="#5E2CE8" emissive="#5E2CE8" emissiveIntensity={0.42} />
        </Torus>
        <Torus ref={ringTwoRef} args={[1.94, 0.018, 16, 80]} rotation={[-Math.PI / 3, -0.4, 0.2]}>
          <meshStandardMaterial color="#00C4E2" emissive="#00C4E2" emissiveIntensity={0.45} />
        </Torus>
      </Float>
    </group>
  );
}

export default function DeviceVault3D({
  accent = '#00C4E2',
  locked = false,
  animated = true,
  interactive = true,
  className = 'h-80 w-full',
}) {
  const prefersReduced = useReducedMotion();
  const runMotion = animated && !prefersReduced;

  if (prefersReduced) {
    return (
      <div className={`${className} flex items-center justify-center rounded-2xl border border-brand-border bg-brand-navy/5`}>
        <div className="rounded-2xl bg-white p-6 text-center shadow-card">
          <div className="mx-auto h-12 w-12 rounded-xl bg-brand-gradient" />
          <p className="mt-3 text-sm font-semibold text-brand-navy">3D Device Vault Preview</p>
          <p className="text-xs text-brand-muted">Reduced-motion mode active</p>
        </div>
      </div>
    );
  }

  return (
    <div className={className} aria-label="Interactive 3D smartphone device security visualization">
      <Suspense
        fallback={
          <div className="flex h-full w-full items-center justify-center rounded-2xl bg-white/70 text-sm text-brand-muted">
            Loading 3D device view...
          </div>
        }
      >
        <Canvas camera={{ position: [0, 0, 5.2], fov: 40 }} dpr={[1, 1.5]}>
          <ambientLight intensity={0.95} />
          <directionalLight position={[4, 6, 5]} intensity={1.45} color="#ffffff" />
          <pointLight position={[-4, -3, 3]} intensity={1.1} color="#00C4E2" />
          <pointLight position={[4, 3, 2]} intensity={1.1} color="#5E2CE8" />
          <SmartphoneVaultMesh accent={accent} locked={locked} animated={runMotion} />
          {interactive && (
            <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.55} />
          )}
        </Canvas>
      </Suspense>
    </div>
  );
}
