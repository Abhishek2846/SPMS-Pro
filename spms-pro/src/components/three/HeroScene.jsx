import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Sparkles } from '@react-three/drei';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

function ParticleNetwork({ colors }) {
  const pointsRef = useRef();
  const linesRef = useRef();

  const [particles, linePositions] = useMemo(() => {
    const count = 75;
    const positions = new Float32Array(count * 3);
    const pts = [];

    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 8;
      const y = (Math.random() - 0.5) * 8;
      const z = (Math.random() - 0.5) * 8;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      pts.push(new THREE.Vector3(x, y, z));
    }

    const lines = [];
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dist = pts[i].distanceTo(pts[j]);
        if (dist < 2.3) {
          lines.push(pts[i].x, pts[i].y, pts[i].z);
          lines.push(pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }

    return [positions, new Float32Array(lines)];
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const targetX = state.pointer.x * 0.8;
    const targetY = -state.pointer.y * 0.8;

    if (pointsRef.current) {
      pointsRef.current.rotation.y = THREE.MathUtils.lerp(pointsRef.current.rotation.y, targetX + time * 0.03, 0.05);
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(pointsRef.current.rotation.x, targetY + time * 0.015, 0.05);
    }
    if (linesRef.current) {
      linesRef.current.rotation.y = THREE.MathUtils.lerp(linesRef.current.rotation.y, targetX + time * 0.03, 0.05);
      linesRef.current.rotation.x = THREE.MathUtils.lerp(linesRef.current.rotation.x, targetY + time * 0.015, 0.05);
    }
  });

  return (
    <group>
      {}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particles, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.14}
          color={colors.nodes}
          transparent
          opacity={0.85}
          sizeAttenuation
        />
      </points>

      {}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color={colors.lines}
          transparent
          opacity={0.25}
          linewidth={1.5}
        />
      </lineSegments>
    </group>
  );
}

export default function HeroScene() {
  const colors = useMemo(() => ({
    nodes: '#C85A32',
    lines: '#4A7C59',
    sparkles: '#C85A32'
  }), []);

  return (
    <div style={{ position: 'absolute', width: '100%', height: '100%', top: 0, left: 0, zIndex: 0, overflow: 'hidden' }}>
      <Canvas camera={{ position: [0, 0, 6.5], fov: 55 }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1} />

        <ParticleNetwork colors={colors} />

        <Sparkles count={100} scale={11} size={2.5} speed={0.5} color={colors.sparkles} />

        <Float speed={3} rotationIntensity={0.8} floatIntensity={1.5}>
          <mesh position={[2.2, 1.3, -1.8]}>
            <icosahedronGeometry args={[0.35, 0]} />
            <meshBasicMaterial color={colors.nodes} wireframe transparent opacity={0.3} />
          </mesh>
        </Float>

        <Float speed={2} rotationIntensity={0.9} floatIntensity={1.2}>
          <mesh position={[-2.4, -1.6, -1]}>
            <octahedronGeometry args={[0.25, 0]} />
            <meshBasicMaterial color={colors.lines} wireframe transparent opacity={0.35} />
          </mesh>
        </Float>

        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}
