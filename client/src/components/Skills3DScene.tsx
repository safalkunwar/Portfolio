import { Html, OrbitControls } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

type SkillNode = {
  label: string;
  color: string;
  position: [number, number, number];
};

const skillNodes: SkillNode[] = [
  { label: 'React', color: '#8bc9ff', position: [-1.9, 1.25, 0.2] },
  { label: 'TypeScript', color: '#7e9fff', position: [-0.55, 1.85, -0.1] },
  { label: 'Next.js', color: '#b4c2db', position: [0.95, 1.5, 0.15] },
  { label: 'Tailwind CSS', color: '#83d2d0', position: [2.05, 0.8, -0.25] },
  { label: 'Vite', color: '#9a8dff', position: [2.05, -0.45, 0.25] },
  { label: 'Framer Motion', color: '#91aaff', position: [1.35, -1.5, -0.15] },
  { label: 'Node.js', color: '#99c97b', position: [0.0, -1.85, 0.15] },
  { label: 'Express', color: '#c0c7d2', position: [-1.45, -1.4, -0.15] },
  { label: 'Firebase', color: '#ffd47a', position: [-2.1, -0.3, 0.2] },
  { label: 'MySQL', color: '#82badb', position: [-1.75, 0.42, 1.26] },
  { label: 'Leaflet', color: '#a5ce86', position: [0.32, 0.24, 2.08] },
  { label: 'GitHub Actions', color: '#9fb7ff', position: [1.89, 0.13, 1.11] },
];

function SkillOrb({ node, reducedMotion }: { node: SkillNode; reducedMotion: boolean }) {
  const mesh = useRef<THREE.Mesh | null>(null);

  useFrame((state) => {
    if (mesh.current && !reducedMotion) {
      mesh.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.45 + node.position[0]) * 0.22;
      mesh.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.35 + node.position[1]) * 0.16;
    }
  });

  return (
    <group position={node.position}>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[0.1, 1]} />
        <meshStandardMaterial
          color={node.color}
          emissive={node.color}
          emissiveIntensity={0.32}
          roughness={0.34}
          metalness={0.28}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.17, 18, 18]} />
        <meshBasicMaterial color={node.color} transparent opacity={0.075} />
      </mesh>
      <Html center distanceFactor={7.4} position={[0, -0.22, 0]}>
        <span className="skill-map-label">{node.label}</span>
      </Html>
    </group>
  );
}

function SkillNetwork({ reducedMotion }: { reducedMotion: boolean }) {
  const network = useRef<THREE.Group | null>(null);
  const connectorGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const vertices = skillNodes.flatMap(({ position }) => [0, 0, 0, ...position]);
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    return geometry;
  }, []);

  useFrame((_, delta) => {
    if (network.current && !reducedMotion) network.current.rotation.y += delta * 0.035;
  });

  return (
    <group ref={network}>
      <lineSegments geometry={connectorGeometry}>
        <lineBasicMaterial color="#7898d6" transparent opacity={0.3} />
      </lineSegments>
      <mesh>
        <icosahedronGeometry args={[0.38, 1]} />
        <meshStandardMaterial
          color="#2563eb"
          emissive="#2563eb"
          emissiveIntensity={0.62}
          wireframe
          transparent
          opacity={0.78}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.18, 24, 24]} />
        <meshStandardMaterial color="#bcd1ff" emissive="#2563eb" emissiveIntensity={0.65} />
      </mesh>
      {skillNodes.map((node) => (
        <SkillOrb key={node.label} node={node} reducedMotion={reducedMotion} />
      ))}
    </group>
  );
}

export default function Skills3DScene({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6.6], fov: 48 }}
      dpr={[1, 1.35]}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      fallback={<div className="skill-map-fallback">The skill groups beside this map list every technology.</div>}
    >
      <ambientLight intensity={0.75} />
      <pointLight position={[0, 0, 4]} intensity={20} color="#6f9aff" />
      <pointLight position={[-3, 2, -1]} intensity={12} color="#70c3d3" />
      <SkillNetwork reducedMotion={reducedMotion} />
      <OrbitControls
        enableDamping={!reducedMotion}
        enablePan={false}
        enableZoom={false}
        dampingFactor={0.08}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={(2 * Math.PI) / 3}
      />
    </Canvas>
  );
}
