// Color utility functions for mode-based styling
export const getModeColors = (mode: 'video' | 'music') => {
  return {
    primary: mode === 'video' ? '#00f0ff' : '#ff6600',
    secondary: mode === 'video' ? '#0066ff' : '#ff0040',
    className: {
      primary: mode === 'video' ? 'text-neon-cyan' : 'text-neon-orange',
      primaryGlow: mode === 'video' ? 'text-glow-cyan' : 'text-glow-orange',
      border: mode === 'video' ? 'border-neon-cyan' : 'border-neon-orange',
      borderGlow: mode === 'video' ? 'border-glow-cyan' : 'border-glow-orange',
      bgGlow: mode === 'video' ? 'glow-cyan' : 'glow-orange',
      borderOpacity: mode === 'video' ? 'border-neon-cyan/30' : 'border-neon-orange/30',
      borderHover: mode === 'video' ? 'hover:border-neon-cyan' : 'hover:border-neon-orange',
      bgOpacity: mode === 'video' ? 'bg-neon-cyan/10' : 'bg-neon-orange/10',
      bgHover: mode === 'video' ? 'hover:bg-neon-cyan/10' : 'hover:bg-neon-orange/10',
      grid: mode === 'video' ? 'cyber-grid' : 'cyber-grid-orange',
      textOpacity: mode === 'video' ? 'text-neon-cyan/60' : 'text-neon-orange/60',
      textHover: mode === 'video' ? 'group-hover:text-neon-cyan' : 'group-hover:text-neon-orange',
    },
    shadow: mode === 'video' 
      ? '0 0 20px rgba(0, 240, 255, 0.3)' 
      : '0 0 20px rgba(255, 102, 0, 0.3)',
    shadowHover: mode === 'video' 
      ? '0 0 30px rgba(0, 240, 255, 0.5)' 
      : '0 0 30px rgba(255, 102, 0, 0.5)',
    rgba: mode === 'video'
      ? 'rgba(0, 240, 255, 0.3)'
      : 'rgba(255, 102, 0, 0.3)',
    rgbaHover: mode === 'video'
      ? 'rgba(0, 240, 255, 0.5)'
      : 'rgba(255, 102, 0, 0.5)',
  };
};
