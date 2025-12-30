import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

function FlangeModel({ params }) {
  const {
    outerRadius,
    innerRadius,
    thickness,
    boltHoles,
    boltHoleRadius,
    pcd,
    type
  } = params;

  return (
    <>
      {/* Main Flange Body */}
      <mesh>
        <cylinderGeometry
          args={[outerRadius, outerRadius, thickness, 64]}
        />
        <meshStandardMaterial color="#4a90e2" metalness={0.4} roughness={0.3} />
      </mesh>

      {/* Inner bore for Slip-On flange */}
      {type === "slip-on" && (
        <mesh>
          <cylinderGeometry
            args={[innerRadius, innerRadius, thickness + 0.1, 64]}
          />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      )}

      {/* Bolt Holes */}
      {Array.from({ length: boltHoles }).map((_, i) => {
        const angle = (2 * Math.PI * i) / boltHoles;
        const x = Math.cos(angle) * (pcd / 2);
        const z = Math.sin(angle) * (pcd / 2);

        return (
          <mesh key={i} position={[x, 0, z]}>
            <cylinderGeometry
              args={[boltHoleRadius, boltHoleRadius, thickness + 0.2, 24]}
            />
            <meshStandardMaterial color="#222" />
          </mesh>
        );
      })}
    </>
  );
}

export default function Viewer3D({ params }) {
  return (
    <Canvas
      camera={{ position: [12, 10, 12], fov: 45 }}
      style={{ background: "#eef2f7" }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 10]} intensity={0.8} />
      <directionalLight position={[-10, -5, -5]} intensity={0.3} />

      <FlangeModel params={params} />

      <OrbitControls
        enablePan
        enableZoom
        enableRotate
        minDistance={5}
        maxDistance={40}
      />
    </Canvas>
  );
}
