'use client';

import { useApp } from '@/contexts/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Clock, FolderOpen, Zap } from 'lucide-react';

const stats = [
  { key: 'age', value: '20', icon: User },
  { key: 'projects', value: '50+', icon: FolderOpen },
  { key: 'years', value: '3+', icon: Clock },
  { key: 'dedication', value: '100%', icon: Zap },
];

const statLabels: Record<'en' | 'pt', Record<string, string>> = {
  en: { age: 'Age', projects: 'Projects', years: 'Years', dedication: 'Dedicated' },
  pt: { age: 'Idade', projects: 'Projetos', years: 'Anos', dedication: 'Dedicação' },
};

export function About() {
  const { mode, language, t } = useApp();
  const isVideo = mode === 'video';
  const labels = statLabels[language];

  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* Background effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[color:var(--neon-primary)]/5 to-transparent" />

      <div className="max-w-5xl mx-auto relative">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.p 
            className="text-sm font-mono uppercase tracking-widest mb-4 text-primary"
          >
            {'// ABOUT ME'}
          </motion.p>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">{t('aboutSection')}</h2>
          <motion.div 
            className="h-px w-32 mx-auto bg-primary shadow-glow"
          />
        </motion.div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Bio */}
          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              {/* Terminal-style bio */}
              <div className="p-6 rounded-xl glass-light border border-primary/30 transition-colors duration-500">
                {/* Terminal header */}
                <div className="flex items-center gap-2 mb-4 pb-4 border-b border-white/10">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="ml-4 text-xs font-mono text-muted-foreground">lucas@portfolio:~</span>
                </div>

                {/* Content */}
                <div className="font-mono text-sm space-y-3">
                  <p className="text-primary">
                    {'> whoami'}
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    {isVideo ? t('videoAbout') : t('musicAbout')}
                  </p>
                  <p className="text-primary">
                    {'> specialization'}
                  </p>
                  <p className="text-muted-foreground">
                    {t(isVideo ? 'videoSpecialization' : 'musicSpecialization' as any)}
                  </p>
                  <motion.span 
                    className="inline-block w-2 h-4 bg-primary"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Right - Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.key}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="p-6 rounded-xl glass-light border border-primary/20 hover:border-primary/60 transition-all duration-500 group cursor-default text-center"
                  style={{
                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05)'
                  }}
                >
                  {/* Icon */}
                  <Icon 
                    size={24} 
                    className="mx-auto mb-3 transition-colors duration-300 text-primary/50 group-hover:text-primary"
                  />

                  {/* Value */}
                  <p className="text-4xl font-bold font-mono transition-all duration-300 text-primary group-hover:text-primary-glow">
                    {stat.value}
                  </p>

                  {/* Label */}
                  <p className="text-sm text-muted-foreground mt-2 font-mono uppercase tracking-wider">
                    {labels[stat.key as keyof typeof labels]}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
