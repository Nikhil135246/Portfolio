import { Environment, Float, OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect } from "react";
import * as THREE from "three";
const Logo = ({ model }) => {
  const scene = useGLTF(model.modelPath);

  useEffect(() => {
    if (model.name === "Interactive Developer") {
      scene.scene.traverse((child) => {
        if (child.isMesh && child.name === "Object_5") {
          child.material = new THREE.MeshStandardMaterial({ color: "white" });
        }
      });
    }
  }, [scene, model.name]);
  return (
    <Float speed={5.5} rotationIntensity={0.5} floatIntensity={0.9}>
      <group scale={model.scale} rotation={model.rotation}>
        {/*  <primitive /> lets you render raw Three.js objects, 
        like:THREE.Mesh,THREE.Group,THREE.Scene*/}
        <primitive object={scene.scene} />
      </group>
    </Float>
  );
};

const TechIcon = ({ model, frameloop }) => {
  return (
    <Canvas dpr={[1, 1.5]} frameloop={frameloop}>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={1} />

      {/* orbital controls so u can move it */}
      <OrbitControls enableZoom={false} />

      <Suspense fallback={null}>
        {/* lighting and reflections: 512px copy of drei's "city" preset, self-hosted (the CDN one is 1.5MB) */}
        <Environment files="/models/city-512.hdr" />
        <Logo model={model} />
      </Suspense>
    </Canvas>
  );
};

export default TechIcon;
