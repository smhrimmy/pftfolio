import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh, Vector3 } from 'three';
import { Html } from '@react-three/drei';
import { Project } from '../types';
import { useStore } from '../store';

interface PlanetProps {
  project: Project;
}

export const Planet: React.FC<PlanetProps> = ({ project }) => {
  const meshRef = useRef<Mesh>(null);
  const orbitRef = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const setActiveProject = useStore((state) => state.setActiveProject);
  const activeProject = useStore((state) => state.activeProject);

  const isSelected = activeProject?.id === project.id;

  // Orbit logic
  useFrame(({ clock }) => {
    if (meshRef.current && project.id !== 'home') {
      const t = clock.getElapsedTime() * project.orbitSpeed * 0.5;
      // Parametric equation for orbit (simple circle/ellipse on XZ plane)
      const x = Math.cos(t) * project.orbitRadius;
      const z = Math.sin(t) * project.orbitRadius;
      
      meshRef.current.position.set(x, 0, z);
      
      // Self rotation
      meshRef.current.rotation.y += 0.005;
    } else if (meshRef.current && project.id === 'home') {
        meshRef.current.rotation.y += 0.002;
    }
  });

  const handleClick = (e: any) => {
    e.stopPropagation();
    setActiveProject(project);
  };

  const getTextureColor = () => {
    // In a real app, we would load textures here. 
    // For this blueprint, we use procedural standard materials.
    return project.color;
  };

  return (
    <group>
      {/* Orbit Ring Visualization */}
      {project.orbitRadius > 0 && (
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[project.orbitRadius - 0.05, project.orbitRadius + 0.05, 64]} />
          <meshBasicMaterial color="#ffffff" opacity={0.1} transparent side={2} />
        </mesh>
      )}

      {/* The Planet */}
      <mesh
        ref={meshRef}
        onClick={handleClick}
        onPointerOver={() => { document.body.style.cursor = 'pointer'; setHovered(true); }}
        onPointerOut={() => { document.body.style.cursor = 'auto'; setHovered(false); }}
        position={new Vector3(...project.position)}
      >
        <sphereGeometry args={[project.size, 32, 32]} />
        <meshStandardMaterial
          color={getTextureColor()}
          emissive={project.id === 'home' ? '#ffaa00' : getTextureColor()}
          emissiveIntensity={project.id === 'home' ? 0.5 : (hovered || isSelected) ? 0.8 : 0.1}
          metalness={0.4}
          roughness={0.7}
          wireframe={project.textureType === 'gas'} // Stylistic choice for "gas" giants
        />
        
        {/* Selection Ring */}
        {isSelected && (
           <mesh rotation={[Math.PI / 2, 0, 0]}>
             <torusGeometry args={[project.size * 1.5, 0.05, 16, 100]} />
             <meshBasicMaterial color="#00f0ff" />
           </mesh>
        )}

        {/* Hover/Interaction Label */}
        {(hovered || isSelected) && (
          <Html distanceFactor={15}>
            <div className="pointer-events-none select-none bg-black/70 border border-cyan-500/50 backdrop-blur-sm px-3 py-1 rounded text-cyan-400 font-mono text-sm whitespace-nowrap">
              {project.title}
            </div>
          </Html>
        )}
      </mesh>
    </group>
  );
};
