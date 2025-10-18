import React, { Suspense, useMemo, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";

function Model({ glbPath, color = "#ffffff", frontUrl, backUrl, scale = 1 }) {
  const gltf = useGLTF(glbPath);
  const scene = useMemo(() => gltf.scene.clone(), [gltf]);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    let frontTex = null,
      backTex = null;

    if (frontUrl) {
      frontTex = loader.load(frontUrl, (t) => {
        t.flipY = false;
        t.colorSpace = THREE.SRGBColorSpace; // ✅ FIXED
      });
    }
    if (backUrl) {
      backTex = loader.load(backUrl, (t) => {
        t.flipY = false;
        t.colorSpace = THREE.SRGBColorSpace; // ✅ FIXED
      });
    }

    scene.traverse((node) => {
      if (!node.isMesh) return;
      const name = (node.name || "").toLowerCase();

      if (name.includes("front") && frontTex) {
        node.material.map = frontTex;
        node.material.color = new THREE.Color("#ffffff");
      } else if (name.includes("back") && backTex) {
        node.material.map = backTex;
        node.material.color = new THREE.Color("#ffffff");
      } else {
        if (frontTex) {
          node.material.map = frontTex;
          node.material.color = new THREE.Color("#ffffff");
        } else {
          node.material.map = null;
          node.material.color = new THREE.Color(color || "#ffffff");
        }
      }

      node.material.needsUpdate = true;
      node.material.side = THREE.DoubleSide;
    });

    return () => {
      if (frontTex) frontTex.dispose();
      if (backTex) backTex.dispose();
    };
  }, [frontUrl, backUrl, color, scene]);

  return <primitive object={scene} scale={scale} />;
}

export default function TShirt360Viewer({
  modelUrl = "/models/tshirt.glb",
  color,
  frontUrl,
  backUrl,
  scale = 1,
}) {
  return (
    <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
      <div
        style={{
          width: 480,
          height: 520,
          borderRadius: 12,
          overflow: "hidden",
          boxShadow: "0 8px 24px rgba(0,0,0,0.6)",
          background: "linear-gradient(145deg, #0d1b2a, #1b263b)", // ✅ stylish dark blue background
        }}
      >
        <Canvas camera={{ position: [0, 1.6, 2.4], fov: 45 }}>
  <ambientLight intensity={0.9} />
  <directionalLight position={[5, 5, 5]} intensity={1} />
  <Suspense fallback={null}>
    <Model
      glbPath={modelUrl}
      color={color}
      frontUrl={frontUrl}
      backUrl={backUrl}
      scale={scale}
    />
  </Suspense>
  <OrbitControls enablePan={false} target={[0, 1, 0]} />
</Canvas>

      </div>
    </div>
  );
}
