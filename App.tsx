import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Scene } from './components/Scene';
import { HUD } from './components/HUD';
import { ProjectDetail } from './components/ProjectDetail';
import { AdminPanel } from './components/AdminPanel';
import { Loader } from '@react-three/drei';

const App: React.FC = () => {
  return (
    <div className="relative w-full h-screen bg-space-900 text-white overflow-hidden selection:bg-cyan-500 selection:text-black">
      
      {/* Cinematic Vignette Overlay */}
      <div className="absolute inset-0 z-[5] pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] mix-blend-multiply" />
      
      {/* CRT Scanline/Noise Overlay */}
      <div className="absolute inset-0 z-[5] pointer-events-none opacity-[0.03] animate-crt-flicker bg-white mix-blend-overlay" />
      <div className="absolute inset-0 z-[5] pointer-events-none bg-scanline opacity-10" />

      {/* 3D Canvas Layer */}
      <div className="absolute inset-0 z-0">
        <Canvas 
            camera={{ position: [0, 40, 60], fov: 45 }}
            gl={{ antialias: true, alpha: false }}
            dpr={[1, 2]} // Optimizes for varied pixel densities
        >
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>

      {/* Built-in Loader from Drei for asset loading */}
      <Loader 
        containerStyles={{ background: '#050505' }}
        innerStyles={{ width: '400px', height: '10px', background: '#111' }}
        barStyles={{ height: '10px', background: '#06b6d4' }}
        dataStyles={{ fontFamily: 'Space Mono', fontSize: '12px', color: '#06b6d4' }}
      />

      {/* 2D UI Layer - Wrapped in a container to ensure proper stacking above canvas but below dev tools if any */}
      <div className="relative z-10 w-full h-full pointer-events-none">
        <HUD />
        <ProjectDetail />
        <AdminPanel />
      </div>
      
    </div>
  );
};

export default App;