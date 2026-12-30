import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

function OrbitalRing({ radius, speed, tilt, color, opacity }) {
  const ref = useRef(null);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.z += delta * speed;
  });

  return (
    <group rotation={tilt}>
      <mesh ref={ref}>
        <torusGeometry args={[radius, 0.014, 16, 128]} />
        <meshBasicMaterial color={color} transparent opacity={opacity} />
      </mesh>
    </group>
  );
}

function ContactCore() {
  const coreRef = useRef(null);

  useFrame((state, delta) => {
    if (!coreRef.current) return;
    const t = state.clock.getElapsedTime();
    coreRef.current.rotation.y += delta * 0.18;
    coreRef.current.rotation.x = Math.sin(t * 0.35) * 0.25;
  });

  return (
    <group position={[0, 0, -1.2]}>
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshBasicMaterial color="#e11d48" wireframe transparent opacity={0.22} />
      </mesh>
      <OrbitalRing radius={1.95} speed={0.14} tilt={[1.1, 0.25, 0]} color="#e11d48" opacity={0.35} />
      <OrbitalRing radius={2.45} speed={-0.1} tilt={[0.9, -0.45, 0.2]} color="#f5f5f7" opacity={0.14} />
      <OrbitalRing radius={2.95} speed={0.07} tilt={[1.25, 0.1, -0.25]} color="#e11d48" opacity={0.18} />
    </group>
  );
}

export function ContactScene() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 opacity-75">
      <Canvas
        dpr={[1, 1.4]}
        camera={{ position: [0, 0, 5.8], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ContactCore />
      </Canvas>
    </div>
  );
}
