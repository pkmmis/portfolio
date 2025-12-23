import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const StarryBackground = () => {
  const starsRef = useRef();
  const planetsRef = useRef();

  // Create stars
  const starsGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const vertices = [];
    const colors = [];
    
    // Reduced stars count for better performance on mobile
    const starCount = window.innerWidth < 768 ? 2000 : 5000;
    
    for (let i = 0; i < starCount; i++) {
      const x = (Math.random() - 0.5) * 2000;
      const y = (Math.random() - 0.5) * 2000;
      const z = (Math.random() - 0.5) * 2000;
      vertices.push(x, y, z);
      
      // Colorful stars
      const color = new THREE.Color();
      const hue = Math.random();
      color.setHSL(hue, 0.7, 0.8);
      colors.push(color.r, color.g, color.b);
    }
    
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    
    return geometry;
  }, []);

  // Animate stars
  useFrame(() => {
    if (starsRef.current) {
      starsRef.current.rotation.y += 0.0005;
    }
    if (planetsRef.current) {
      planetsRef.current.rotation.y += 0.001;
    }
  });

  return (
    <>
      {/* Stars */}
      <points ref={starsRef} geometry={starsGeometry}>
        <pointsMaterial
          size={window.innerWidth < 768 ? 1.5 : 2}
          vertexColors
          transparent
          opacity={0.8}
          sizeAttenuation={true}
        />
      </points>

      {/* Planets */}
      <group ref={planetsRef}>
        {/* Planet 1 - Blue */}
        <mesh position={[300, 200, -500]}>
          <sphereGeometry args={[30, 32, 32]} />
          <meshStandardMaterial
            color="#4A90E2"
            emissive="#1E3A8A"
            emissiveIntensity={0.5}
          />
        </mesh>

        {/* Planet 2 - Purple */}
        <mesh position={[-400, -150, -600]}>
          <sphereGeometry args={[40, 32, 32]} />
          <meshStandardMaterial
            color="#9B59B6"
            emissive="#6B2C91"
            emissiveIntensity={0.5}
          />
        </mesh>

        {/* Planet 3 - Orange */}
        <mesh position={[500, 100, -700]}>
          <sphereGeometry args={[25, 32, 32]} />
          <meshStandardMaterial
            color="#E67E22"
            emissive="#D35400"
            emissiveIntensity={0.5}
          />
        </mesh>

        {/* Planet 4 - Pink */}
        <mesh position={[-300, 300, -400]}>
          <sphereGeometry args={[35, 32, 32]} />
          <meshStandardMaterial
            color="#E91E63"
            emissive="#AD1457"
            emissiveIntensity={0.5}
          />
        </mesh>
      </group>

      {/* Ambient light */}
      <ambientLight intensity={0.3} />
      <pointLight position={[100, 100, 100]} intensity={0.5} color="#ffffff" />
    </>
  );
};

export default StarryBackground;
