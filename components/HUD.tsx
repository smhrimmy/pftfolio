import React, { useEffect, useState } from 'react';
import { Activity, Target, Layers, User, Volume2, VolumeX, Maximize2, Settings } from 'lucide-react';
import { useStore } from '../store';
import { SKILLS } from '../constants';
import { motion } from 'framer-motion';

export const HUD: React.FC = () => {
  const { playAudio, toggleAudio, activeProject, toggleAdmin, isAdminOpen } = useStore();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Track mouse for parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse position from -1 to 1
      setMousePos({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Constants for tilt intensity
  const TILT_AMOUNT = 5; // degrees

  return (
    <motion.div 
        className="fixed inset-0 pointer-events-none select-none z-10 overflow-hidden"
        style={{ perspective: 1000 }}
    >
        {/* Container for 3D Transform */}
        <motion.div
            className="w-full h-full relative"
            animate={{
                rotateX: -mousePos.y * TILT_AMOUNT * 0.5, // Subtle tilt
                rotateY: mousePos.x * TILT_AMOUNT * 0.5,
            }}
            transition={{ type: "spring", stiffness: 50, damping: 20 }}
            style={{ transformStyle: "preserve-3d" }}
        >
            {/* Top Left: Branding */}
            <motion.div 
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="absolute top-6 left-6 flex items-center gap-3"
                style={{ transform: "translateZ(20px)" }} // Pop out in 3D
            >
                <div className="w-10 h-10 border-2 border-cyan-500 rounded-full flex items-center justify-center bg-cyan-900/20 animate-pulse shadow-[0_0_15px_rgba(6,182,212,0.5)]">
                    <Target className="w-6 h-6 text-cyan-400" />
                </div>
                <div className="flex flex-col">
                    <h1 className="text-2xl font-bold text-white tracking-widest font-[Rajdhani] drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]">PRAJWAL DL</h1>
                    <span className="text-xs text-cyan-500/80 font-mono tracking-widest">FULL STACK DEV // ONLINE</span>
                </div>
            </motion.div>

            {/* Top Right: Status Indicators & Admin */}
            <motion.div 
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="absolute top-6 right-6 flex flex-col items-end gap-2"
                style={{ transform: "translateZ(20px)" }}
            >
                <div className="flex gap-2 pointer-events-auto">
                    <button 
                        onClick={toggleAdmin} 
                        className={`p-2 border rounded transition-all transform hover:scale-110 ${isAdminOpen ? 'bg-cyan-900/50 border-cyan-400 text-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]' : 'bg-black/40 border-cyan-900/50 text-gray-400 hover:text-cyan-300'}`}
                        title="Open CMS / Admin"
                    >
                        <Settings size={18} />
                    </button>
                    <button onClick={toggleAudio} className="p-2 border border-cyan-900/50 bg-black/40 text-cyan-400 hover:bg-cyan-900/30 transition-all transform hover:scale-110 rounded hover:shadow-[0_0_10px_rgba(34,211,238,0.3)]">
                        {playAudio ? <Volume2 size={18} /> : <VolumeX size={18} />}
                    </button>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-cyan-500/60 mt-2 bg-black/40 px-2 py-1 rounded border border-cyan-900/30">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
                    SERVER CONNECTION: STABLE
                </div>
            </motion.div>

            {/* Bottom Left: Skill Matrix (Mini-map style) */}
            <motion.div 
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="absolute bottom-6 left-6 max-w-[250px] w-full"
                style={{ transform: "translateZ(30px)" }}
            >
                <div className="bg-black/60 backdrop-blur-md border border-cyan-500/30 p-4 rounded-lg relative overflow-hidden shadow-[0_0_20px_rgba(0,0,0,0.5)] group hover:border-cyan-500/60 transition-colors">
                    <div className="absolute top-0 left-0 w-full h-1 bg-cyan-500/20" />
                    {/* Background Grid for UI Element */}
                    <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
                    
                    <h3 className="text-cyan-400 font-mono text-xs mb-3 flex items-center gap-2 relative z-10">
                        <Activity size={14} /> SYSTEM PROFICIENCY
                    </h3>
                    <div className="space-y-2 relative z-10">
                        {SKILLS.slice(0, 4).map((skill, index) => (
                            <div key={skill.name}>
                                <div className="flex justify-between text-[10px] text-cyan-200/70 mb-1">
                                    <span>{skill.name.toUpperCase()}</span>
                                    <span>{skill.level}%</span>
                                </div>
                                <div className="h-1 w-full bg-cyan-900/30 overflow-hidden rounded-full">
                                    <motion.div 
                                        initial={{ width: 0 }}
                                        animate={{ width: `${skill.level}%` }}
                                        transition={{ delay: 1 + (index * 0.1), duration: 1, ease: "easeOut" }}
                                        className="h-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)] relative" 
                                    >
                                        <div className="absolute top-0 right-0 h-full w-2 bg-white/50 blur-[2px]" />
                                    </motion.div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* Bottom Right: Hints */}
            <motion.div 
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="absolute bottom-6 right-6 text-right"
                style={{ transform: "translateZ(10px)" }}
            >
                <div className="bg-black/60 backdrop-blur border-r-4 border-cyan-500 p-4 pr-6 transform skew-x-[-10deg] hover:skew-x-0 transition-transform duration-300 shadow-lg">
                    <div className="transform skew-x-[10deg]">
                        <p className="text-cyan-400 font-mono text-xs mb-2 border-b border-cyan-900/50 pb-1 inline-block">NAVIGATION CONTROLS</p>
                        <div className="space-y-1">
                            <p className="text-gray-400 text-[10px] flex justify-end gap-2 items-center">
                                <span className="text-cyan-700">::</span> LEFT CLICK : SELECT SYSTEM
                            </p>
                            <p className="text-gray-400 text-[10px] flex justify-end gap-2 items-center">
                                <span className="text-cyan-700">::</span> DRAG : ROTATE VIEW
                            </p>
                            <p className="text-gray-400 text-[10px] flex justify-end gap-2 items-center">
                                <span className="text-cyan-700">::</span> SCROLL : ZOOM WARP
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>

        {/* Decorative Grid Lines - Static overlay on HUD container */}
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
        <div className="absolute inset-x-0 bottom-12 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent opacity-50 shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
        <div className="absolute inset-y-0 left-12 w-px bg-gradient-to-b from-transparent via-cyan-500/50 to-transparent opacity-50 shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
    </motion.div>
  );
};