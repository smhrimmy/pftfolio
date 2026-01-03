import React, { useState, useRef, useEffect } from 'react';
import { Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useStore } from '../store';
import { RESUME_DATA } from '../constants';
import { X, Download, ShieldCheck, Cpu, Briefcase, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';
import * as THREE from 'three';

export const ResumeHologram: React.FC = () => {
  const { setShowResume, resumeConfig } = useStore();
  const [animState, setAnimState] = useState("hidden");
  const glowRef = useRef<THREE.Mesh>(null);

  // Trigger entrance animation on mount
  useEffect(() => {
    setAnimState("visible");
  }, []);

  // Animate the 3D glow plane behind the resume
  useFrame(({ clock }) => {
    if (glowRef.current) {
      // Complex flickering pulse for the 3D plane
      const t = clock.getElapsedTime();
      glowRef.current.material.opacity = 0.05 + Math.sin(t * 1.5) * 0.02 + Math.sin(t * 10) * 0.01;
    }
  });

  const containerVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.9, 
      scaleY: 0.02, // Thin beam start
      y: 0,
      filter: "blur(15px) brightness(2)",
      boxShadow: "0 0 0px rgba(6,182,212,0)",
      border: "1px solid rgba(6,182,212,0)"
    },
    visible: { 
      opacity: 1, 
      scale: 1, 
      scaleY: 1,
      y: 0,
      filter: "blur(0px) brightness(1)",
      boxShadow: "0 0 30px rgba(6,182,212,0.3)",
      border: "1px solid rgba(6,182,212,0.5)",
      transition: { 
        duration: 0.6, 
        ease: [0.23, 1, 0.32, 1], // "Expo" ease for snap
        filter: { duration: 0.8 },
      }
    },
    pulse: {
      boxShadow: [
        "0 0 30px rgba(6,182,212,0.2)",
        "0 0 60px rgba(6,182,212,0.4)",
        "0 0 30px rgba(6,182,212,0.2)"
      ],
      border: [
        "1px solid rgba(6,182,212,0.4)",
        "1px solid rgba(6,182,212,0.7)",
        "1px solid rgba(6,182,212,0.4)"
      ],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const initialBeamVariants = {
    hidden: { top: "50%", height: "2px", opacity: 1, width: "0%" },
    visible: { 
      top: ["50%", "0%", "100%"], 
      height: ["2px", "100%", "2px"],
      width: ["0%", "100%", "100%"],
      opacity: [1, 1, 0],
      transition: { 
        duration: 0.8, 
        ease: "easeInOut",
        times: [0, 0.2, 1]
      } 
    }
  };

  const contentVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { delay: 0.4, duration: 0.5 } 
    }
  };

  return (
    <group position={resumeConfig.position} rotation={[0, 0, 0]}>
      {/* 3D Glow Effect Behind */}
      <mesh ref={glowRef} position={[0, 0, -1]}>
        <planeGeometry args={[16, 20]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.05} side={THREE.DoubleSide} />
      </mesh>

      {/* Holographic Base/Projector (Visual Grounding) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -11, 0]}>
         <ringGeometry args={[1, 5, 32]} />
         <meshBasicMaterial color="#06b6d4" transparent opacity={0.1} side={THREE.DoubleSide} />
      </mesh>

      <Html
        transform
        position={[0, 0, 0]}
        distanceFactor={10} // Increased so it looks consistent at distance 10
        occlude={false} // Ensure it is never hidden by scene objects
        zIndexRange={[100, 0]}
        style={{
          width: '800px', // Slightly narrower for better screen fit
          height: '1000px', // Tall to fit content
          transformStyle: 'preserve-3d',
          pointerEvents: 'none' // Parent wrapper shouldn't block, children will re-enable
        }}
      >
        <div style={{ pointerEvents: 'auto', width: '100%', height: '100%' }}>
            <motion.div
            initial="hidden"
            animate={animState}
            variants={containerVariants}
            onAnimationComplete={(definition) => {
                if (definition === "visible") {
                setAnimState("pulse");
                }
            }}
            className="w-full h-full bg-black/90 backdrop-blur-xl rounded-lg overflow-hidden flex flex-col relative origin-center"
            >
            {/* Initial Expansion Beam */}
            <motion.div 
                variants={initialBeamVariants}
                initial="hidden"
                animate="visible"
                className="absolute left-0 right-0 bg-cyan-400 blur-sm z-50 pointer-events-none shadow-[0_0_50px_#22d3ee]" 
            />

            {/* Continuous Scanline Loop */}
            <motion.div 
                initial={{ top: "-10%" }}
                animate={{ top: "110%" }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: 1 }}
                className="absolute left-0 w-full h-32 bg-gradient-to-b from-transparent via-cyan-400/5 to-transparent z-40 pointer-events-none"
            />

            {/* Static Grid/Scanline Overlay */}
            <div className="absolute inset-0 bg-scanline pointer-events-none z-10 opacity-20" />
            
            {/* Content Wrapper */}
            <motion.div variants={contentVariants} className="flex flex-col h-full relative z-20">
                {/* Header */}
                <div className="p-8 border-b border-cyan-500/30 bg-cyan-950/30 flex justify-between items-start relative overflow-hidden flex-shrink-0">
                    <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                    <ShieldCheck size={120} className="text-cyan-400" />
                    </div>
                    
                    <div className="z-10">
                    <h1 className="text-5xl font-[Rajdhani] font-bold text-white mb-2 tracking-wider drop-shadow-lg flex items-center gap-3">
                        {RESUME_DATA.personal.name}
                        <span className="text-xs bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded border border-cyan-500/30 animate-pulse">LIVE</span>
                    </h1>
                    <div className="text-cyan-400 font-mono text-sm space-y-1">
                        <p>ID: 810-556-1638 | LOC: MANGALORE, KA</p>
                        <p>{RESUME_DATA.personal.contact} | {RESUME_DATA.personal.portfolio}</p>
                    </div>
                    </div>

                    <button 
                    onClick={() => setShowResume(false)}
                    className="z-20 p-2 hover:bg-red-500/20 text-red-400 rounded-full transition-colors border border-transparent hover:border-red-500/50 cursor-pointer pointer-events-auto"
                    >
                    <X size={32} />
                    </button>
                </div>

                {/* Body Content */}
                <div 
                    className="flex-1 overflow-y-auto p-8 scrollbar-hide space-y-8 relative pointer-events-auto"
                    onWheel={(e) => {
                        e.stopPropagation();
                        // Optional: Manually scroll if native scroll is fighting with OrbitControls, 
                        // but stopPropagation usually suffices for Html overlays in Drei.
                    }}
                    onPointerDown={(e) => e.stopPropagation()} 
                >
                    
                    {/* Summary */}
                    <section className="bg-cyan-900/10 p-6 rounded border border-cyan-500/20 hover:border-cyan-500/50 transition-colors group">
                    <h3 className="text-cyan-300 font-[Rajdhani] text-xl font-bold mb-2 flex items-center gap-2 group-hover:text-cyan-200 transition-colors">
                        <Cpu size={20} /> SYSTEM SUMMARY
                    </h3>
                    <p className="text-gray-300 font-light leading-relaxed">
                        {RESUME_DATA.personal.summary}
                    </p>
                    </section>

                    {/* Skills */}
                    <section>
                    <h3 className="text-cyan-300 font-[Rajdhani] text-xl font-bold mb-4 flex items-center gap-2">
                        <ShieldCheck size={20} /> CORE PROTOCOLS (SKILLS)
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                        {RESUME_DATA.skills.map((skill, i) => (
                        <div key={i} className="flex items-center gap-2 text-cyan-100 bg-cyan-950/40 p-2 rounded border border-cyan-900/50 hover:bg-cyan-900/40 transition-colors">
                            <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-[0_0_5px_#22d3ee]" />
                            <span className="font-mono text-sm">{skill}</span>
                        </div>
                        ))}
                    </div>
                    </section>

                    {/* Experience */}
                    <section>
                    <h3 className="text-cyan-300 font-[Rajdhani] text-xl font-bold mb-4 flex items-center gap-2">
                        <Briefcase size={20} /> MISSION LOGS (EXPERIENCE)
                    </h3>
                    <div className="space-y-6">
                        {RESUME_DATA.experience.map((exp, i) => (
                        <div key={i} className="relative pl-6 border-l-2 border-cyan-500/30 hover:border-cyan-400 transition-colors group">
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-cyan-900 border-2 border-cyan-500 group-hover:bg-cyan-500 group-hover:shadow-[0_0_10px_#22d3ee] transition-all" />
                            <div className="flex justify-between items-baseline mb-1">
                            <h4 className="text-white font-bold text-lg group-hover:text-cyan-100">{exp.role}</h4>
                            <span className="text-cyan-400 font-mono text-xs">{exp.duration}</span>
                            </div>
                            <p className="text-cyan-200/80 text-sm mb-2">{exp.company} | {exp.location}</p>
                            <ul className="list-disc list-inside space-y-1 text-gray-400 text-sm">
                            {exp.details.map((detail, j) => (
                                <li key={j}>{detail}</li>
                            ))}
                            </ul>
                        </div>
                        ))}
                    </div>
                    </section>

                    {/* Education */}
                    <section>
                    <h3 className="text-cyan-300 font-[Rajdhani] text-xl font-bold mb-4 flex items-center gap-2">
                        <GraduationCap size={20} /> DATA UPLOADS (EDUCATION)
                    </h3>
                    <div className="grid grid-cols-1 gap-4">
                        {RESUME_DATA.education.map((edu, i) => (
                        <div key={i} className="bg-black/40 p-4 rounded border border-cyan-900 flex justify-between items-center hover:border-cyan-500/40 transition-colors">
                            <div>
                            <h4 className="text-white font-bold">{edu.degree}</h4>
                            <p className="text-cyan-500/80 text-sm">{edu.school}</p>
                            </div>
                            <span className="text-gray-500 font-mono text-xs">{edu.year}</span>
                        </div>
                        ))}
                    </div>
                    </section>
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-cyan-500/30 bg-cyan-950/50 flex justify-between items-center z-30 flex-shrink-0">
                    <motion.span 
                    animate={{ opacity: [0.5, 1, 0.5] }} 
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="text-cyan-600 font-mono text-xs tracking-wider flex items-center gap-2"
                    >
                    <span className="w-2 h-2 bg-cyan-600 rounded-full animate-pulse"/>
                    SECURE CONNECTION ESTABLISHED
                    </motion.span>
                    <button className="flex items-center gap-2 px-4 py-2 bg-cyan-600/80 hover:bg-cyan-500 text-white font-bold rounded text-sm transition-all shadow-[0_0_15px_rgba(6,182,212,0.4)] hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] cursor-pointer pointer-events-auto">
                    <Download size={16} /> DOWNLOAD PDF
                    </button>
                </div>
            </motion.div>
            </div>
      </Html>
    </group>
  );
};