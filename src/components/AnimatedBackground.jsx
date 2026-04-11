import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, Icosahedron, Torus, Octahedron } from '@react-three/drei';

function FloatingShape({ geometry, color, position, speed = 1 }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.003 * speed;
      meshRef.current.rotation.y += 0.002 * speed;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={2}>
      <mesh ref={meshRef} position={position}>
        {geometry}
        <meshStandardMaterial
          color={color}
          wireframe
          transparent
          opacity={0.6}
        />
      </mesh>
    </Float>
  );
}

function MorphingSphere() {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -5]}>
      <icosahedronGeometry args={[3, 1]} />
      <meshStandardMaterial
        color="#6366f1"
        wireframe
        transparent
        opacity={0.15}
      />
    </mesh>
  );
}

export default function AnimatedBackground() {
  return (
    <div className="animated-bg">
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#6366f1" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#22d3ee" />
        <pointLight position={[0, 0, 5]} intensity={0.3} color="#f472b6" />

        <MorphingSphere />

        <FloatingShape geometry={<icosahedronGeometry args={[1.5, 0]} />} color="#6366f1" position={[-4, 2, -2]} speed={1.2} />
        <FloatingShape geometry={<torusGeometry args={[1, 0.3, 16, 32]} />} color="#22d3ee" position={[4, -2, -1]} speed={0.8} />
        <FloatingShape geometry={<octahedronGeometry args={[1.2, 0]} />} color="#f472b6" position={[-3, -3, -3]} speed={1} />
        <FloatingShape geometry={<sphereGeometry args={[0.8, 16, 16]} />} color="#a855f7" position={[3, 3, -2]} speed={1.5} />
        <FloatingShape geometry={<torusGeometry args={[0.8, 0.2, 16, 32]} />} color="#22d3ee" position={[-5, 0, -4]} speed={0.6} />
        <FloatingShape geometry={<icosahedronGeometry args={[0.6, 0]} />} color="#6366f1" position={[5, 1, -3]} speed={1.3} />
      </Canvas>
    </div>
  );
}
