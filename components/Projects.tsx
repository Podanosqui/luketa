'use client';

import { useApp } from '@/contexts/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { MusicPlayer } from './MusicPlayer';
import { VideoCard } from './VideoPlayer';

// Sample video projects with YouTube embeds
const videoProjects = [
  { 
    id: 'video-1', 
    title: 'Cinematic Showreel 2024', 
    category: 'videoEditingProjects',
    thumbnail: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=800&auto=format',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    type: 'youtube' as const
  },
  { 
    id: 'video-2', 
    title: 'Instagram Reels Collection', 
    category: 'reels',
    thumbnail: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&auto=format',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    type: 'youtube' as const
  },
  { 
    id: 'video-3', 
    title: 'Motion Graphics Demo', 
    category: 'motionDesign',
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    type: 'youtube' as const
  },
  { 
    id: 'video-4', 
    title: 'Commercial Project', 
    category: 'videoEditingProjects',
    thumbnail: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&auto=format',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    type: 'youtube' as const
  },
];

// Sample music tracks - using royalty free audio URLs
const musicTracks = [
  { 
    id: 'track-1', 
    title: 'Midnight Dreams', 
    artist: 'Lucas Carvalho',
    duration: '3:24',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
  },
  { 
    id: 'track-2', 
    title: 'Neon Pulse', 
    artist: 'Lucas Carvalho',
    duration: '4:12',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
  },
  { 
    id: 'track-3', 
    title: 'Electric Sunset', 
    artist: 'Lucas Carvalho',
    duration: '3:45',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
  },
  { 
    id: 'track-4', 
    title: 'Urban Vibes', 
    artist: 'Lucas Carvalho',
    duration: '4:30',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3'
  },
];

export function Projects() {
  const { mode, t } = useApp();
  const isVideo = mode === 'video';

  return (
    <section id="projects" className={`py-24 px-4 ${isVideo ? 'cyber-grid' : 'cyber-grid-orange'}`}>
      <div className="max-w-6xl mx-auto">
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
            {'// PORTFOLIO'}
          </motion.p>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">{t('projectsSection')}</h2>
          <motion.div 
            className="h-px w-32 mx-auto bg-primary shadow-glow"
          />
        </motion.div>

        {/* Projects Content */}
        <AnimatePresence mode="wait">
          {isVideo ? (
            // Video Grid
            <motion.div
              key="video-projects"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="grid md:grid-cols-2 gap-6"
            >
              {videoProjects.map((video, index) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  <VideoCard video={video} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            // Music Tracks
            <motion.div
              key="music-projects"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="grid md:grid-cols-2 gap-6"
            >
              {musicTracks.map((track, index) => (
                <motion.div
                  key={track.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  <MusicPlayer track={track} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mode indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-sm font-mono text-primary/60">
            {'>'} {isVideo ? 'Click to watch videos' : 'Click play to listen to tracks'}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
