import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, Cpu, Calendar, User, FileText, ChevronRight } from 'lucide-react';
import { useStore } from '../store';

export const ProjectDetail: React.FC = () => {
  const { activeProject, setActiveProject, setShowResume, resumeConfig } = useStore();

  if (!activeProject) return null;

  const isHome = activeProject.id === 'home';

  // 3D Door/Fold Effect Variants
  const panelVariants = {
    hidden: { 
      x: '100%', 
      opacity: 0,
      rotateY: -25, // Start slightly rotated
      scale: 0.95
    },
    visible: { 
      x: 0, 
      opacity: 1,
      rotateY: 0,
      scale: 1,
      transition: { 
        type: 'spring', 
        damping: 25, 
        stiffness: 120,
        mass: 0.8
      }
    },
    exit: { 
      x: '120%', 
      opacity: 0,
      rotateY: -15,
      transition: { duration: 0.4, ease: "anticipate" }
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-20 pointer-events-none perspective-[2000px] flex justify-end">
        <motion.div
          key="project-panel"
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={panelVariants}
          className="h-full w-full md:w-[500px] bg-space-900/95 backdrop-blur-2xl border-l border-cyan-500/30 shadow-[-50px_0_100px_rgba(0,0,0,0.5)] flex flex-col pointer-events-auto origin-right"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Holographic Background Grid */}
          <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none z-0" />
          
          {/* Glowing Edge Line */}
          <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-cyan-400 to-transparent opacity-80 shadow-[0_0_15px_#22d3ee]" />

          {/* Header */}
          <div className="p-8 border-b border-cyan-900/50 flex justify-between items-start bg-black/40 relative z-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse shadow-[0_0_8px_#22d3ee]" />
                <span className="text-cyan-500 font-mono text-xs tracking-[0.2em] block">SECURE RECORD ACCESSED</span>
              </div>
              <h2 className="text-4xl font-[Rajdhani] font-bold text-white uppercase tracking-wide drop-shadow-lg">{activeProject.title}</h2>
            </div>
            <button 
              onClick={() => setActiveProject(null)}
              className="group p-2 bg-transparent hover:bg-red-500/10 rounded-full transition-all duration-300 border border-transparent hover:border-red-500/50"
            >
              <X size={24} className="text-gray-500 group-hover:text-red-400 transition-colors" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide relative z-10">
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-cyan-900/20 to-transparent p-4 border border-cyan-900/30 rounded hover:border-cyan-500/30 transition-colors group">
                  <div className="flex items-center gap-2 text-cyan-400 mb-2 group-hover:text-cyan-300">
                      <User size={16} />
                      <span className="text-xs font-mono">ROLE</span>
                  </div>
                  <p className="text-gray-200 font-semibold tracking-wide">{activeProject.role}</p>
              </div>
              <div className="bg-gradient-to-br from-cyan-900/20 to-transparent p-4 border border-cyan-900/30 rounded hover:border-cyan-500/30 transition-colors group">
                  <div className="flex items-center gap-2 text-cyan-400 mb-2 group-hover:text-cyan-300">
                      <Calendar size={16} />
                      <span className="text-xs font-mono">YEAR</span>
                  </div>
                  <p className="text-gray-200 font-semibold tracking-wide">{activeProject.year}</p>
              </div>
            </div>

            {/* Description */}
            <div className="relative">
              <div className="absolute -left-4 top-0 bottom-0 w-[2px] bg-cyan-900/30" />
              <h3 className="text-cyan-500 font-mono text-sm mb-3 border-b border-cyan-900/50 pb-1 w-fit flex items-center gap-2">
                 <ChevronRight size={14} /> MISSION BRIEF
              </h3>
              <p className="text-gray-300 leading-relaxed text-lg font-light">
                {activeProject.description}
              </p>
            </div>

            {/* Tech Stack */}
            <div>
              <h3 className="text-cyan-500 font-mono text-sm mb-3 flex items-center gap-2">
                  <Cpu size={14} /> TECHNOLOGY MATRIX
              </h3>
              <div className="flex flex-wrap gap-2">
                {activeProject.techStack.map((tech, i) => (
                  <motion.span 
                    key={tech} 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 + (i * 0.05) }}
                    className="px-3 py-1 bg-cyan-950/50 text-cyan-300 border border-cyan-800 rounded text-sm font-mono hover:bg-cyan-900 hover:border-cyan-500 transition-all cursor-default shadow-[0_0_10px_rgba(6,182,212,0.1)] hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Special Home Section: Resume Trigger */}
            {isHome && resumeConfig.enabled && (
               <motion.div 
                 whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(6,182,212,0.2)" }}
                 whileTap={{ scale: 0.98 }}
                 className="mt-8 p-6 border border-cyan-500/50 bg-gradient-to-r from-cyan-900/40 to-black rounded-lg relative overflow-hidden group cursor-pointer" 
                 onClick={() => setShowResume(true)}
               >
                  <div className="absolute inset-0 bg-scanline opacity-20" />
                  <div className="absolute right-0 bottom-0 p-10 bg-cyan-500/20 blur-3xl rounded-full" />
                  
                  <div className="relative z-10 flex items-center justify-between">
                      <div>
                          <h4 className="text-white font-bold text-xl mb-1 group-hover:text-cyan-400 transition-colors font-[Rajdhani]">ACCESS HOLOGRAPHIC RESUME</h4>
                          <p className="text-cyan-500/70 text-xs font-mono flex items-center gap-2">
                             <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                             INITIATE 3D DATA VISUALIZATION
                          </p>
                      </div>
                      <div className="p-3 bg-cyan-500/20 rounded-full border border-cyan-500/50 group-hover:bg-cyan-500 group-hover:text-black transition-all duration-300">
                        <FileText size={28} className="text-cyan-400 group-hover:text-black" />
                      </div>
                  </div>
               </motion.div>
            )}

          </div>

          {/* Footer Actions */}
          {!isHome && (
            <div className="p-6 border-t border-cyan-900/50 bg-black/60 flex gap-4 backdrop-blur relative z-10">
              <button className="flex-1 bg-cyan-600 hover:bg-cyan-500 text-white font-[Rajdhani] font-bold py-3 px-4 rounded flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)]">
                <ExternalLink size={18} />
                LAUNCH DEMO
              </button>
              <button className="flex-1 border border-cyan-600 text-cyan-400 hover:bg-cyan-900/30 font-[Rajdhani] font-bold py-3 px-4 rounded flex items-center justify-center gap-2 transition-all hover:shadow-[0_0_20px_rgba(6,182,212,0.2)]">
                <Github size={18} />
                SOURCE CODE
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};