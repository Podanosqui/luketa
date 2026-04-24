'use client';

import { useApp } from '@/contexts/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, ExternalLink } from 'lucide-react';
import { useState, useEffect, useCallback } from 'react';

interface Video {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
  embedUrl: string;
  type: 'youtube' | 'vimeo';
}

interface VideoCardProps {
  video: Video;
}

export function VideoCard({ video }: VideoCardProps) {
  const { currentlyPlaying, setCurrentlyPlaying, t } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const isActive = currentlyPlaying === video.id;

  const openModal = useCallback(() => {
    setCurrentlyPlaying(video.id);
    setIsModalOpen(true);
  }, [setCurrentlyPlaying, video.id]);

  const closeModal = useCallback(() => {
    setCurrentlyPlaying(null);
    setIsModalOpen(false);
  }, [setCurrentlyPlaying]);

  // Close on ESC key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isModalOpen) {
        closeModal();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isModalOpen, closeModal]);

  // Stop video when switching mode
  useEffect(() => {
    if (!isActive && isModalOpen) {
      setIsModalOpen(false);
    }
  }, [isActive, isModalOpen]);

  return (
    <>
      {/* Video Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.02, y: -5 }}
        onClick={openModal}
        className={`group relative overflow-hidden rounded-xl h-72 cursor-pointer glass-light border transition-all duration-500 ${
          isActive 
            ? 'border-neon-cyan glow-cyan' 
            : 'border-neon-cyan/20 hover:border-neon-cyan/60'
        }`}
      >
        {/* Thumbnail */}
        <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-neon-blue/5">
          <img 
            src={video.thumbnail} 
            alt={video.title}
            className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-110 transition-all duration-700"
          />
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

        {/* Scanline effect on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 scanlines" />

        {/* Play Button */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0.7 }}
          whileHover={{ opacity: 1 }}
        >
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className={`w-20 h-20 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
              isActive
                ? 'bg-neon-cyan text-black border-neon-cyan shadow-[0_0_30px_rgba(0,240,255,0.6)]'
                : 'border-neon-cyan/70 text-neon-cyan bg-black/50 group-hover:bg-neon-cyan/20 group-hover:shadow-[0_0_20px_rgba(0,240,255,0.4)]'
            }`}
          >
            <Play size={32} className="ml-1" />
          </motion.div>
        </motion.div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <p className="text-xs font-mono uppercase tracking-wider text-neon-cyan/80 mb-2">
            {t(video.category as any)}
          </p>
          <h3 className="text-xl font-bold text-white">{video.title}</h3>
        </div>

        {/* Corner decorations */}
        <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 rounded-tl-xl transition-colors duration-300 border-neon-cyan/30 group-hover:border-neon-cyan" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 rounded-br-xl transition-colors duration-300 border-neon-cyan/30 group-hover:border-neon-cyan" />
      </motion.div>

      {/* Video Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md"
            onClick={closeModal}
          >
            {/* Close Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={closeModal}
              className="absolute top-6 right-6 z-50 w-12 h-12 rounded-full border-2 border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-black transition-all duration-300 flex items-center justify-center"
            >
              <X size={24} />
            </motion.button>

            {/* Video Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl aspect-video rounded-xl overflow-hidden border-2 border-neon-cyan shadow-[0_0_40px_rgba(0,240,255,0.3)]"
            >
              <iframe
                src={`${video.embedUrl}?autoplay=1`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </motion.div>

            {/* Video Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.1 }}
              className="absolute bottom-6 left-6 right-6 flex items-center justify-between"
            >
              <div>
                <p className="text-sm font-mono text-neon-cyan mb-1">{t(video.category as any)}</p>
                <h3 className="text-xl font-bold text-white">{video.title}</h3>
              </div>
              <a
                href={video.embedUrl.replace('/embed/', '/watch?v=')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-neon-cyan/50 text-neon-cyan hover:bg-neon-cyan/20 transition-colors font-mono text-sm"
              >
                <ExternalLink size={16} />
                Open in {video.type === 'youtube' ? 'YouTube' : 'Vimeo'}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
