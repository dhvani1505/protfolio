import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";

function GoldSphere() {
  return (
    <Float
      speed={2}
      rotationIntensity={1.5}
      floatIntensity={2}
    >
      <mesh rotation={[0.4, 0.5, 0]}>
        <icosahedronGeometry args={[1.4, 2]} />
      <meshStandardMaterial
  color="#e6b9c4"
  metalness={0.45}
  roughness={0.3}
/>
      </mesh>
    </Float>
  );
}

const Scene = () => {
  return (
    <div className="three-scene">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[3, 3, 5]} intensity={3} />

        <Suspense fallback={null}>
          <GoldSphere />
          <Environment preset="studio" />
        </Suspense>
      </Canvas>
    </div>
  );
};


export default Scene;