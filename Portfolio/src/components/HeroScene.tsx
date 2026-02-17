import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import { useIsMobile } from '@/hooks/use-mobile';

const FloatingGeometry = () => {
  return (
    <Float speed={1.5} rotationIntensity={1.2} floatIntensity={2}>
      <mesh>
        <icosahedronGeometry args={[2, 1]} />
        <MeshDistortMaterial
          color="#8b5cf6"
          emissive="#6366f1"
          emissiveIntensity={0.3}
          roughness={0.3}
          metalness={0.8}
          distort={0.25}
          speed={1.5}
          wireframe
        />
      </mesh>
    </Float>
  );
};

const HeroScene = () => {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/3 right-1/4 w-64 h-64 rounded-full bg-gradient-primary blur-3xl animate-float" />
        <div className="absolute bottom-1/3 left-1/4 w-48 h-48 rounded-full bg-gradient-neon blur-3xl animate-float" style={{ animationDelay: '3s' }} />
      </div>
    );
  }

  return (
    <div className="absolute right-0 top-0 w-1/2 h-full opacity-70">
      <Suspense fallback={null}>
        <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
          <ambientLight intensity={0.2} />
          <pointLight position={[10, 10, 10]} color="#8b5cf6" intensity={1.5} />
          <pointLight position={[-10, -10, -5]} color="#06b6d4" intensity={0.8} />
          <FloatingGeometry />
        </Canvas>
      </Suspense>
    </div>
  );
};

export default HeroScene;
