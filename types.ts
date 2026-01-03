export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  role: string;
  year: string;
  position: [number, number, number]; // x, y, z coordinates
  color: string;
  size: number;
  orbitRadius: number;
  orbitSpeed: number;
  textureType: 'gas' | 'terrestrial' | 'ice' | 'sun';
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'frontend' | 'backend' | 'design' | 'tools';
}

export interface CameraTarget {
  position: [number, number, number];
  target: [number, number, number];
}
