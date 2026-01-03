import { create } from 'zustand';
import { Project } from './types';

interface ResumeConfig {
  enabled: boolean;
  position: [number, number, number];
}

interface AppState {
  activeProject: Project | null;
  isZoomed: boolean;
  setActiveProject: (project: Project | null) => void;
  // Controls specific to the "game" aspect
  gameMode: 'orbit' | 'free';
  toggleGameMode: () => void;
  playAudio: boolean;
  toggleAudio: () => void;
  // Resume Hologram State
  showResume: boolean;
  setShowResume: (show: boolean) => void;
  // Admin & Config
  isAdminOpen: boolean;
  toggleAdmin: () => void;
  resumeConfig: ResumeConfig;
  setResumeConfig: (config: Partial<ResumeConfig>) => void;
}

export const useStore = create<AppState>((set) => ({
  activeProject: null,
  isZoomed: false,
  gameMode: 'orbit',
  playAudio: false,
  showResume: false,
  // Admin Defaults
  isAdminOpen: false,
  resumeConfig: {
    enabled: true,
    position: [0, 2, 0]
  },

  setActiveProject: (project) => set({ 
    activeProject: project, 
    isZoomed: !!project,
    // Close resume if a project is selected
    showResume: false 
  }),
  toggleGameMode: () => set((state) => ({ 
    gameMode: state.gameMode === 'orbit' ? 'free' : 'orbit' 
  })),
  toggleAudio: () => set((state) => ({ playAudio: !state.playAudio })),
  setShowResume: (show) => set({ 
    showResume: show,
    // Deselect project if resume is opened
    activeProject: show ? null : null,
    isZoomed: show
  }),
  toggleAdmin: () => set((state) => ({ isAdminOpen: !state.isAdminOpen })),
  setResumeConfig: (config) => set((state) => ({
    resumeConfig: { ...state.resumeConfig, ...config }
  }))
}));