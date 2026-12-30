import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

function CrimsonParticles({ count = 420 }) {
  const pointsRef = useRef(null);
  const { pointer } = useThree();

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const crimson = new THREE.Color('#e11d48');
    const silver = new THREE.Color('#a1a1aa');

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const radius = 3.2 + Math.random() * 6.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
      pos[i3 + 2] = radius * Math.cos(phi) - 1.5;

      const mix = Math.random() < 0.32 ? crimson : silver;
      col[i3] = mix.r;
      col[i3 + 1] = mix.g;
      col[i3 + 2] = mix.b;
    }

    return { positions: pos, colors: col };
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y += delta * 0.04;
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      pointer.y * 0.14 + Math.sin(t * 0.2) * 0.05,
      0.04
    );
    pointsRef.current.rotation.z = THREE.MathUtils.lerp(
      pointsRef.current.rotation.z,
      -pointer.x * 0.08,
      0.04
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.032}
        vertexColors
        transparent
        opacity={0.72}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function WireframeSculpture() {
  const meshRef = useRef(null);
  const { pointer } = useThree();

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.y += delta * 0.14;
    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      0.35 + pointer.y * 0.25 + Math.sin(t * 0.45) * 0.08,
      0.05
    );
    meshRef.current.position.x = THREE.MathUtils.lerp(
      meshRef.current.position.x,
      2.1 + pointer.x * 0.35,
      0.04
    );
    meshRef.current.position.y = THREE.MathUtils.lerp(
      meshRef.current.position.y,
      Math.sin(t * 0.6) * 0.18 + pointer.y * 0.2,
      0.04
    );
  });

  return (
    <group ref={meshRef} position={[2.1, 0, -2.4]}>
      <mesh>
        <torusKnotGeometry args={[1.35, 0.34, 140, 22]} />
        <meshStandardMaterial
          color="#18181b"
          emissive="#e11d48"
          emissiveIntensity={0.28}
          wireframe
          transparent
          opacity={0.28}
        />
      </mesh>
      <mesh scale={0.74}>
        <icosahedronGeometry args={[1.3, 1]} />
        <meshBasicMaterial color="#e11d48" wireframe transparent opacity={0.14} />
      </mesh>
    </group>
  );
}

export function HeroScene() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 opacity-90">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6.2], fov: 48 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[4, 2, 4]} intensity={1.8} color="#e11d48" />
        <pointLight position={[-4, -2, 2]} intensity={0.6} color="#ffffff" />
        <CrimsonParticles />
        <WireframeSculpture />
      </Canvas>
    </div>
  );
}
