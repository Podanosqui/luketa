'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Mode = 'video' | 'music';
type Language = 'pt' | 'en';

const translations = {
  en: {
    // Navigation
    videoMode: 'Video Editing',
    musicMode: 'Music Production',
    lightMode: 'Light',
    darkMode: 'Dark',
    
    // Hero
    videoEditorSubtitle: 'Video Editor',
    musicProducerSubtitle: 'Music Producer',
    videoDescription: '> Creating stunning visual content with cinematic precision_',
    musicDescription: '> Producing high-quality beats and mastering professional tracks_',
    viewProjects: 'View Projects',
    contact: 'Contact',
    
    // Projects
    projectsSection: 'Projects',
    videoEditingProjects: 'Video Edits',
    reels: 'Reels',
    motionDesign: 'Motion Design',
    beats: 'Beats',
    mixingMastering: 'Mixing & Mastering',
    soundDesign: 'Sound Design',
    
    // About
    aboutSection: 'About',
    videoAbout: 'Creative video editor with a passion for cinematic storytelling. I specialize in crafting visually stunning content that captivates audiences.',
    musicAbout: 'Music producer dedicated to creating high-quality beats and mastering tracks. My focus is on delivering professional-grade sound design.',
    videoSpecialization: '[ Cinematic Narratives, Visual Storytelling, Motion Graphics ]',
    musicSpecialization: '[ Beat Production, Audio Engineering, Sound Design ]',
    
    // Contact
    contactSection: 'Contact',
    contactEmail: 'lucketacontactme@gmail.com',
    videoContactMessage: '> Ready to collaborate on your next video project?',
    musicContactMessage: '> Ready to create your next track?',
    copyEmail: 'Copy Email',
    sendEmail: 'Send Email',
    emailCopied: 'Email copied!',
    copyright: '2024 Lucas Carvalho. All rights reserved.',
  },
  pt: {
    // Navigation
    videoMode: 'Edição de Vídeo',
    musicMode: 'Produção Musical',
    lightMode: 'Claro',
    darkMode: 'Escuro',
    
    // Hero
    videoEditorSubtitle: 'Editor de Vídeo',
    musicProducerSubtitle: 'Produtor Musical',
    videoDescription: '> Criando conteúdo visual deslumbrante com precisão cinematográfica_',
    musicDescription: '> Produzindo beats de alta qualidade e masterizando faixas profissionais_',
    viewProjects: 'Ver Projetos',
    contact: 'Contato',
    
    // Projects
    projectsSection: 'Projetos',
    videoEditingProjects: 'Edições de Vídeo',
    reels: 'Reels',
    motionDesign: 'Motion Design',
    beats: 'Beats',
    mixingMastering: 'Mix & Mastering',
    soundDesign: 'Design de Som',
    
    // About
    aboutSection: 'Sobre',
    videoAbout: 'Editor de vídeo criativo apaixonado por narrativas cinematográficas. Sou especialista em criar conteúdo visualmente deslumbrante que cativa o público.',
    musicAbout: 'Produtor musical dedicado a criar beats de alta qualidade e masterizar faixas. Meu foco é entregar design de som em nível profissional.',
    videoSpecialization: '[ Narrativas Cinematográficas, Narrativa Visual, Motion Graphics ]',
    musicSpecialization: '[ Produção de Beats, Engenharia de Áudio, Design de Som ]',
    
    // Contact
    contactSection: 'Contato',
    contactEmail: 'lucketacontactme@gmail.com',
    videoContactMessage: '> Pronto para colaborar no seu próximo projeto de vídeo?',
    musicContactMessage: '> Pronto para criar sua próxima faixa?',
    copyEmail: 'Copiar Email',
    sendEmail: 'Enviar Email',
    emailCopied: 'Email copiado!',
    copyright: '2024 Lucas Carvalho. Todos os direitos reservados.',
  },
};

interface AppContextType {
  mode: Mode;
  setMode: (mode: Mode) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  isDark: boolean;
  setIsDark: (dark: boolean) => void;
  t: (key: keyof typeof translations.en) => string;
  currentlyPlaying: string | null;
  setCurrentlyPlaying: (id: string | null) => void;
  stopAllMedia: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<Mode>('video');
  const [language, setLanguage] = useState<Language>('en');
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null);

  const stopAllMedia = () => {
    setCurrentlyPlaying(null);
  };

  const setMode = (newMode: Mode) => {
    if (newMode !== mode) {
      stopAllMedia();
    }
    setModeState(newMode);
  };

  useEffect(() => {
    // Load from localStorage
    const savedMode = localStorage.getItem('mode') as Mode || 'video';
    const savedLang = localStorage.getItem('language') as Language || 'en';
    const savedDark = localStorage.getItem('isDark') === 'true';
    
    setMode(savedMode);
    setLanguage(savedLang);
    setIsDark(savedDark);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem('mode', mode);
  }, [mode, mounted]);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem('language', language);
  }, [language, mounted]);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem('isDark', isDark ? 'true' : 'false');
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark, mounted]);

  useEffect(() => {
    // Apply mode class to body for CSS variables
    document.body.classList.remove('mode-video', 'mode-music');
    document.body.classList.add(`mode-${mode}`);
  }, [mode]);

  const t = (key: keyof typeof translations.en): string => {
    return translations[language][key] || key;
  };

  return (
    <AppContext.Provider value={{ 
      mode, 
      setMode, 
      language, 
      setLanguage, 
      isDark, 
      setIsDark, 
      t, 
      currentlyPlaying, 
      setCurrentlyPlaying, 
      stopAllMedia 
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
