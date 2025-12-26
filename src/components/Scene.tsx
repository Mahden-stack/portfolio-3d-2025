'use client'

import { Canvas, useFrame } from '@react-three/fiber'
// 1. AJOUTE Suspense ICI dans l'import react
import { useRef, Suspense } from 'react' 
import { OrbitControls, Stars, Icosahedron, Environment } from '@react-three/drei'
import * as THREE from 'three'

interface SceneProps {
  section: number
}

// ... (Garde ton composant ArchitecturalCore tel quel, ne change rien)
function ArchitecturalCore({ section }: { section: number }) {
    // ... ton code existant ...
    const groupRef = useRef<THREE.Group>(null!)
    const meshRef = useRef<THREE.Mesh>(null!)
    const wireframeRef = useRef<THREE.Mesh>(null!)
  
    useFrame((state, delta) => {
      meshRef.current.rotation.x += delta * 0.2
      meshRef.current.rotation.y += delta * 0.2
      wireframeRef.current.rotation.x -= delta * 0.1
      wireframeRef.current.rotation.y -= delta * 0.1
  
      let targetX = 0
    
      if (section === 0) targetX = 0      // Home : Centre
      if (section === 1) targetX = 2.5    // Projets : Droite
      if (section === 2) targetX = -2.5   // Stack : Gauche
      if (section === 3) targetX = 0      // Contact : Retour au Centre (derrière le formulaire)

      // Optionnel : Tu peux aussi changer l'échelle (zoom)
      const targetScale = section === 3 ? 0.8 : 1.5 // Plus petit sur contact
      groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1)

      const targetPosition = new THREE.Vector3(targetX, 0, 0)
      groupRef.current.position.lerp(targetPosition, 0.1)
    })
  
    return (
      <group ref={groupRef} scale={1.5}>
        <Icosahedron ref={meshRef} args={[1, 0]}>
          <meshPhysicalMaterial color="#1f1f1f" roughness={0.2} metalness={0.8} clearcoat={1} clearcoatRoughness={0.1} />
        </Icosahedron>
        <Icosahedron ref={wireframeRef} args={[1.05, 0]}>
          <meshStandardMaterial color="#00ff41" emissive="#00ff41" emissiveIntensity={0.5} wireframe={true} transparent opacity={0.3} />
        </Icosahedron>
      </group>
    )
}

// 2. MODIFIE le composant principal Scene
export default function Scene({ section }: SceneProps) {
  return (
    <div className="h-screen w-full bg-[radial-gradient(circle_at_center,_#1a1a1a_0%,_#000000_100%)]">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={0.2} />
        <directionalLight position={[5, 5, 5]} intensity={1} color="#ffffff" />
        <pointLight position={[-5, -5, -5]} intensity={5} color="#10b981" />
        
        {/* 3. ENTOURE les éléments lourds (Environment) avec Suspense */}
        {/* fallback={null} veut dire : "n'affiche rien tant que ça charge, mais ne bloque pas le site" */}
        <Suspense fallback={null}>
            <Environment files="/studio.hdr" />
            <ArchitecturalCore section={section} />
        </Suspense>

        <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  )
}