import React, { useRef, useEffect } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import { Stars, CameraControls, Environment } from '@react-three/drei';
import { Planet } from './Planet';
import { ResumeHologram } from './ResumeHologram';
import { PROJECTS } from '../constants';
import { useStore } from '../store';
import * as THREE from 'three';

export const Scene: React.FC = () => {
  const cameraControlsRef = useRef<CameraControls>(null);
  const { activeProject, showResume, resumeConfig } = useStore();
  const { scene } = useThree();

  // Handle Camera Movement when active project changes or Resume is shown
  useFrame(({ clock }) => {
    if (!cameraControlsRef.current) return;

    if (showResume) {
        // Focus on the Resume Hologram using the configured position
        const [rx, ry, rz] = resumeConfig.position;
        // Position camera to view the full hologram (distance 10 fits the 1000px height better at FOV 45)
        cameraControlsRef.current.setLookAt(
            rx, ry, rz + 10, // Increased distance slightly to prevent vertical cropping
            rx, ry, rz,      // Target Position (center of hologram)
            true             // Transition
        );
    } else if (activeProject) {
        // Find the mesh in the scene that matches the active project logic
        let targetPos = new THREE.Vector3(...activeProject.position);

        if (activeProject.id !== 'home') {
            const t = clock.getElapsedTime() * activeProject.orbitSpeed * 0.5;
            targetPos.x = Math.cos(t) * activeProject.orbitRadius;
            targetPos.z = Math.sin(t) * activeProject.orbitRadius;
            targetPos.y = 0;
        }

        // Smoothly fit the object
        cameraControlsRef.current.setLookAt(
            targetPos.x + activeProject.size * 4, // Camera X
            targetPos.y + activeProject.size * 2, // Camera Y
            targetPos.z + activeProject.size * 4, // Camera Z
            targetPos.x, // Target X
            targetPos.y, // Target Y
            targetPos.z, // Target Z
            true // transition
        );
    } 
  });

  // Initial reset or return to overview
  useEffect(() => {
    if (!activeProject && !showResume && cameraControlsRef.current) {
        cameraControlsRef.current.setLookAt(0, 40, 60, 0, 0, 0, true);
    }
  }, [activeProject, showResume]);

  return (
    <>
      <color attach="background" args={['#050505']} />
      
      {/* Lighting */}
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 0, 0]} intensity={2} color="#ffaa00" distance={50} decay={2} />
      <pointLight position={[20, 20, 20]} intensity={0.5} color="#ffffff" />

      {/* Background */}
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

      {/* Objects - Hide planets when Resume is shown to prevent obstruction */}
      {!showResume && PROJECTS.map((project) => (
        <Planet key={project.id} project={project} />
      ))}

      {/* Holographic Resume (only renders if enabled) */}
      {showResume && resumeConfig.enabled && <ResumeHologram />}

      {/* Controls */}
      <CameraControls 
        ref={cameraControlsRef} 
        minDistance={5} 
        maxDistance={120} 
        dollySpeed={0.5}
        smoothTime={0.8}
      />
      
      {/* Subtle Env Map for reflections */}
      <Environment preset="city" />
    </>
  );
};