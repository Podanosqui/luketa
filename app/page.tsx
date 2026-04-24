'use client';

import { AppProvider } from '@/contexts/AppContext';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Projects } from '@/components/Projects';
import { About } from '@/components/About';
import { Contact } from '@/components/Contact';

export default function Home() {
  return (
    <AppProvider>
      <main className="min-h-screen bg-background text-foreground">
        <Header />
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
    </AppProvider>
  );
}
