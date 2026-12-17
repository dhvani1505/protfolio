import React, { useMemo } from "react";
import { Points, PointMaterial } from "@react-three/drei";
import { random } from "maath";

function ParticleCloud() {
  const particles = useMemo(() => {
    const points = new Float32Array(900);
    random.inSphere(points, { radius: 5 });
    return points;
  }, []);

  return (
    <Points positions={particles} stride={3}>
      <PointMaterial
        transparent
        color="#color#c58d9c"
        size={0.018}
        sizeAttenuation
        depthWrite={false}
      />
    </Points>
  );
}

export default ParticleCloud;