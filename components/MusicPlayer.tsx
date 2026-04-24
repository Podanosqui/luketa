'use client';

import { useApp } from '@/contexts/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { useRef, useState, useEffect, useCallback } from 'react';

interface Track {
  id: string;
  title: string;
  artist: string;
  duration: string;
  src: string;
}

interface MusicPlayerProps {
  track: Track;
}

export function MusicPlayer({ track }: MusicPlayerProps) {
  const { currentlyPlaying, setCurrentlyPlaying } = useApp();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [waveformBars, setWaveformBars] = useState<number[]>([]);
  
  const isActive = currentlyPlaying === track.id;

  // Generate random waveform bars on mount
  useEffect(() => {
    const bars = Array.from({ length: 40 }, () => Math.random() * 0.8 + 0.2);
    setWaveformBars(bars);
  }, []);

  // Sync with global playing state
  useEffect(() => {
    if (!isActive && isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
    }
  }, [isActive, isPlaying]);

  const togglePlay = useCallback(() => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      setCurrentlyPlaying(null);
    } else {
      // Stop any other playing media
      setCurrentlyPlaying(track.id);
      audioRef.current.play().catch(() => {
        // Handle autoplay restrictions
        setIsPlaying(false);
      });
      setIsPlaying(true);
    }
  }, [isPlaying, setCurrentlyPlaying, track.id]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setCurrentlyPlaying(null);
    setCurrentTime(0);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    const newTime = percentage * duration;
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
    if (newVolume === 0) {
      setIsMuted(true);
    } else if (isMuted) {
      setIsMuted(false);
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`relative overflow-hidden rounded-xl p-6 glass-light border transition-all duration-500 ${
        isActive 
          ? 'border-neon-orange glow-orange' 
          : 'border-neon-orange/20 hover:border-neon-orange/50'
      }`}
    >
      {/* Hidden audio element */}
      <audio
        ref={audioRef}
        src={track.src}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
        preload="metadata"
      />

      {/* Glow effect when playing */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-gradient-to-br from-neon-orange/10 via-neon-red/5 to-transparent pointer-events-none"
          />
        )}
      </AnimatePresence>

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className={`text-lg font-bold mb-1 transition-colors ${
              isActive ? 'text-neon-orange' : 'text-foreground'
            }`}>
              {track.title}
            </h3>
            <p className="text-sm text-muted-foreground font-mono">{track.artist}</p>
          </div>
          
          {/* Play Button */}
          <motion.button
            onClick={togglePlay}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className={`w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
              isActive
                ? 'bg-neon-orange text-black border-neon-orange shadow-[0_0_20px_rgba(255,102,0,0.5)]'
                : 'border-neon-orange/50 text-neon-orange hover:bg-neon-orange/20'
            }`}
          >
            {isPlaying && isActive ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
          </motion.button>
        </div>

        {/* Waveform Visualization */}
        <div 
          className="h-16 flex items-center gap-[2px] cursor-pointer mb-4"
          onClick={handleSeek}
        >
          {waveformBars.map((height, i) => {
            const barProgress = (i / waveformBars.length) * 100;
            const isPast = barProgress <= progress;
            const isCurrent = Math.abs(barProgress - progress) < 3;
            
            return (
              <motion.div
                key={i}
                className={`flex-1 rounded-full transition-all duration-150 ${
                  isPast 
                    ? 'bg-neon-orange' 
                    : 'bg-neon-orange/30'
                } ${isCurrent && isPlaying ? 'animate-pulse' : ''}`}
                style={{ 
                  height: `${height * 100}%`,
                  boxShadow: isPast && isActive ? '0 0 8px rgba(255, 102, 0, 0.5)' : 'none'
                }}
                animate={isPlaying && isActive ? {
                  scaleY: [1, 1 + Math.random() * 0.3, 1],
                } : {}}
                transition={{
                  duration: 0.3,
                  repeat: isPlaying && isActive ? Infinity : 0,
                  delay: i * 0.02,
                }}
              />
            );
          })}
        </div>

        {/* Progress Bar */}
        <div 
          className="h-1 bg-neon-orange/20 rounded-full mb-3 cursor-pointer overflow-hidden"
          onClick={handleSeek}
        >
          <motion.div 
            className="h-full bg-neon-orange rounded-full"
            style={{ width: `${progress}%` }}
            animate={isActive ? {
              boxShadow: ['0 0 10px rgba(255,102,0,0.5)', '0 0 20px rgba(255,102,0,0.8)', '0 0 10px rgba(255,102,0,0.5)']
            } : {}}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>

        {/* Time & Volume */}
        <div className="flex items-center justify-between">
          <div className="text-xs font-mono text-muted-foreground">
            <span className={isActive ? 'text-neon-orange' : ''}>{formatTime(currentTime)}</span>
            <span className="mx-2">/</span>
            <span>{track.duration}</span>
          </div>

          {/* Volume Control */}
          <div className="flex items-center gap-2">
            <button onClick={toggleMute} className="text-muted-foreground hover:text-neon-orange transition-colors">
              {isMuted || volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={volume}
              onChange={handleVolumeChange}
              className="w-16 h-1 bg-neon-orange/20 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-neon-orange [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
