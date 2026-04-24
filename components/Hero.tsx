'use client';

import { useApp } from '@/contexts/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Play, Disc } from 'lucide-react';

export function Hero() {
  const { mode, t } = useApp();
  const isVideo = mode === 'video';

  return (
    <section className={`relative min-h-[600px] lg:min-h-[700px] flex items-center justify-center px-4 py-20 overflow-hidden ${
      isVideo ? 'cyber-grid' : 'cyber-grid-orange'
    }`}>
      {/* Animated gradient background */}
      <div className="absolute inset-0 -z-10">
        <motion.div 
          className="absolute inset-0 opacity-30 animate-gradient bg-gradient-to-br from-[color:var(--neon-primary)]/20 via-[color:var(--neon-secondary)]/10 to-transparent"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 1 }}
        />
        
        {/* Floating orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full blur-3xl bg-[color:var(--neon-primary)]/10"
          animate={{ 
            x: [0, 50, 0], 
            y: [0, 30, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl bg-[color:var(--neon-secondary)]/10"
          animate={{ 
            x: [0, -30, 0], 
            y: [0, -50, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              {/* Title */}
              <div className="space-y-2">
                <motion.p 
                  className="text-sm font-mono uppercase tracking-widest text-primary"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {isVideo ? '// VIDEO EDITOR' : '// MUSIC PRODUCER'}
                </motion.p>
                
                <motion.h1 
                  className="text-5xl md:text-7xl lg:text-8xl font-bold text-balance"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                >
                  <span className="text-foreground">LUCAS</span>
                  <br />
                  <span className="text-primary-glow animate-flicker">CARVALHO</span>
                </motion.h1>
              </div>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-muted-foreground text-lg md:text-xl max-w-lg font-mono"
              >
                {t(isVideo ? 'videoDescription' : 'musicDescription' as any)}
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <motion.a
                  href="#projects"
                  className="group inline-flex items-center gap-3 px-8 py-4 rounded-lg font-mono font-semibold transition-all duration-300 bg-[color:var(--neon-primary)]/10 border-2 border-primary text-primary hover:bg-primary hover:text-black shadow-glow hover-glow"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {t('viewProjects')}
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </motion.a>

                <motion.a
                  href="#contact"
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-lg font-mono font-semibold border-2 border-white/20 text-foreground hover:border-white/50 hover:bg-white/5 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {t('contact')}
                  <ArrowRight size={20} />
                </motion.a>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Right - Animated Icon */}
          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotate: 10 }}
              transition={{ duration: 0.6, type: 'spring' }}
              className="hidden lg:flex items-center justify-center"
            >
              <div className="relative">
                {/* Rotating ring */}
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-[color:var(--neon-primary)]/30"
                  style={{ width: 300, height: 300 }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                />
                
                {/* Inner ring */}
                <motion.div
                  className="absolute rounded-full border border-[color:var(--neon-primary)]/20"
                  style={{ 
                    width: 250, 
                    height: 250,
                    top: 25,
                    left: 25
                  }}
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                />

                {/* Center icon */}
                <motion.div
                  className="relative w-[300px] h-[300px] flex items-center justify-center rounded-full bg-[color:var(--neon-primary)]/5 shadow-glow"
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  {isVideo ? (
                    <Play 
                      size={80} 
                      className="text-primary animate-pulse-glow" 
                      strokeWidth={1.5}
                    />
                  ) : (
                    <Disc 
                      size={80} 
                      className="text-primary animate-pulse-glow" 
                      strokeWidth={1.5}
                    />
                  )}
                </motion.div>

                {/* Orbiting dots */}
                {[0, 1, 2, 3].map((i) => (
                  <motion.div
                    key={i}
                    className="absolute w-3 h-3 rounded-full bg-primary"
                    style={{
                      top: '50%',
                      left: '50%',
                      marginTop: -6,
                      marginLeft: -6,
                    }}
                    animate={{
                      x: [0, Math.cos(i * Math.PI / 2) * 170, 0],
                      y: [0, Math.sin(i * Math.PI / 2) * 170, 0],
                      opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      delay: i * 0.5,
                      ease: 'easeInOut',
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
