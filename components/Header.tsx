'use client';

import { useApp } from '@/contexts/AppContext';
import { Film, Music, Sun, Moon, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

export function Header() {
  const { mode, setMode, isDark, setIsDark, language, setLanguage, t } = useApp();
  const isVideo = mode === 'video';

  return (
    <header className="sticky top-0 z-40 glass">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <motion.div
            className="flex-1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-2xl font-bold font-mono tracking-wider text-primary-glow">
              LUCAS
            </h1>
          </motion.div>

          {/* Mode Toggle - Segmented Control */}
          <motion.div
            className="flex items-center p-1 rounded-lg bg-black/50 border border-white/10"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <motion.button
              onClick={() => setMode('video')}
              className={`relative flex items-center gap-2 px-4 py-2 rounded-md transition-all duration-300 ${mode === 'video'
                ? 'text-primary'
                : 'text-muted-foreground hover:text-foreground'
                }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {mode === 'video' && (
                <motion.div
                  layoutId="activeMode"
                  className="absolute inset-0 rounded-md border border-primary/50 bg-primary/10"
                  style={{ boxShadow: 'var(--glow) 0 0 15px' }}
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
              <Film size={18} className="relative z-10" />
              <span className="text-sm font-medium font-mono relative z-10 hidden sm:inline">{t('videoMode')}</span>
            </motion.button>

            <motion.button
              onClick={() => setMode('music')}
              className={`relative flex items-center gap-2 px-4 py-2 rounded-md transition-all duration-300 ${mode === 'music'
                ? 'text-primary'
                : 'text-muted-foreground hover:text-foreground'
                }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {mode === 'music' && (
                <motion.div
                  layoutId="activeMode"
                  className="absolute inset-0 rounded-md border border-primary/50 bg-primary/10"
                  style={{ boxShadow: 'var(--glow) 0 0 15px' }}
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
              <Music size={18} className="relative z-10" />
              <span className="text-sm font-medium font-mono relative z-10 hidden sm:inline">{t('musicMode')}</span>
            </motion.button>
          </motion.div>

          {/* Right Controls */}
          <motion.div
            className="flex items-center gap-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {/* Language Toggle */}
            <motion.button
              onClick={() => setLanguage(language === 'en' ? 'pt' : 'en')}
              className="p-2 rounded-lg border border-primary/30 hover:border-primary hover:bg-primary/10 transition-all duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              title={language === 'en' ? 'Portugues' : 'English'}
            >
              <Globe size={18} className="text-primary" />
            </motion.button>

            {/* Theme Toggle */}
            {/* <motion.button
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-lg border border-primary/30 hover:border-primary hover:bg-primary/10 transition-all duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {isDark ? (
                <Sun size={18} className="text-primary" />
              ) : (
                <Moon size={18} className="text-primary" />
              )}
            </motion.button> */}
          </motion.div>
        </div>
      </div>
    </header>
  );
}
