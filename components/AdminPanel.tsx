import React from 'react';
import { useStore } from '../store';
import { X, Move3d, Power, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const AdminPanel: React.FC = () => {
  const { isAdminOpen, toggleAdmin, resumeConfig, setResumeConfig } = useStore();

  const handlePosChange = (index: number, value: string) => {
    const newPos = [...resumeConfig.position] as [number, number, number];
    newPos[index] = parseFloat(value) || 0;
    setResumeConfig({ position: newPos });
  };

  return (
    <AnimatePresence>
      {isAdminOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20, rotateX: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="fixed top-24 right-6 w-80 bg-black/80 border border-cyan-500/50 backdrop-blur-2xl p-6 rounded-lg shadow-[0_0_50px_rgba(0,0,0,0.8)] z-50 text-white font-[Rajdhani]"
          style={{ transformOrigin: "top right" }}
        >
          {/* Glass Reflection Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-lg pointer-events-none" />

          <div className="flex justify-between items-center mb-6 border-b border-cyan-900 pb-2 relative z-10">
            <div className="flex items-center gap-2 text-cyan-400">
                <Settings size={20} className="animate-spin-slow" />
                <h2 className="text-xl font-bold tracking-wider">ADMIN CMS</h2>
            </div>
            <button onClick={toggleAdmin} className="text-gray-400 hover:text-white hover:bg-white/10 rounded-full p-1 transition-colors">
                <X size={20}/>
            </button>
          </div>

          <div className="space-y-6 relative z-10">
            {/* Hologram Toggle */}
            <div className="space-y-2">
                <h3 className="text-xs font-mono text-cyan-500/70 uppercase tracking-widest">Feature Modules</h3>
                <div className="flex justify-between items-center p-3 bg-cyan-900/10 rounded border border-cyan-900/50 hover:border-cyan-500/30 transition-colors">
                <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full transition-colors duration-500 ${resumeConfig.enabled ? 'bg-cyan-500/20 text-cyan-400 shadow-[0_0_10px_#22d3ee]' : 'bg-gray-800 text-gray-500'}`}>
                        <Power size={18} />
                    </div>
                    <div>
                        <span className="text-sm font-bold block text-gray-200">Resume Hologram</span>
                        <span className="text-[10px] text-gray-500 font-mono">{resumeConfig.enabled ? 'ONLINE' : 'OFFLINE'}</span>
                    </div>
                </div>
                <button 
                    onClick={() => setResumeConfig({ enabled: !resumeConfig.enabled })}
                    className={`px-3 py-1 rounded text-xs font-bold transition-all ${
                        resumeConfig.enabled 
                        ? 'bg-green-500/20 text-green-400 border border-green-500/50 hover:bg-green-500/30 shadow-[0_0_10px_rgba(74,222,128,0.2)]' 
                        : 'bg-red-500/20 text-red-400 border border-red-500/50 hover:bg-red-500/30'
                    }`}
                >
                    {resumeConfig.enabled ? 'ENABLED' : 'DISABLED'}
                </button>
                </div>
            </div>

            {/* Position Controls */}
            <div className={`space-y-3 transition-opacity duration-300 ${resumeConfig.enabled ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}>
              <h3 className="text-xs font-mono text-cyan-500/70 uppercase tracking-widest flex items-center gap-2">
                <Move3d size={14} /> Hologram Transform
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {['X', 'Y', 'Z'].map((axis, i) => (
                  <div key={axis} className="bg-black/50 p-2 rounded border border-gray-800 focus-within:border-cyan-500/50 transition-colors">
                    <label className="text-[10px] text-gray-500 font-mono block mb-1">POS_{axis}</label>
                    <input 
                      type="number" 
                      step="0.5"
                      value={resumeConfig.position[i]}
                      onChange={(e) => handlePosChange(i, e.target.value)}
                      className="w-full bg-transparent text-sm font-mono focus:outline-none text-cyan-300 placeholder-gray-700"
                    />
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-gray-500 italic mt-2">Adjusting these coordinates moves the holographic projection in the 3D scene.</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};