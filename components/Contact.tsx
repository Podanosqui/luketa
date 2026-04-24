'use client';

import { useApp } from '@/contexts/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Copy, Check, Send, Terminal } from 'lucide-react';
import { useState } from 'react';

export function Contact() {
  const { mode, t } = useApp();
  const [copied, setCopied] = useState(false);
  const isVideo = mode === 'video';

  // ✅ EMAIL FIXO (não depende de tradução)
  const email = "lucketacontactme@gmail.com";

  // ✅ COPY FUNCIONANDO COM TRY/CATCH
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  // ✅ OPEN MAIL MAIS CONFIÁVEL
  const handleSendEmail = () => {
    window.open(`mailto:${email}`, '_blank');
  };

  return (
    <section id="contact" className={`py-24 px-4 ${isVideo ? 'cyber-grid' : 'cyber-grid-orange'}`}>
      <div className="max-w-4xl mx-auto">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm font-mono uppercase tracking-widest mb-4 text-primary">
            {'// TRANSMISSION'}
          </p>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            {t('contactSection')}
          </h2>
          <div className="h-px w-32 mx-auto bg-primary shadow-glow" />
        </motion.div>

        {/* CARD */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative rounded-2xl overflow-hidden glass border border-primary/30"
        >
          <div className="absolute inset-0 scanlines opacity-30 pointer-events-none" />

          {/* HEADER */}
          <div className="px-6 py-4 border-b border-primary/20 flex items-center gap-4">
            <Terminal size={20} className="text-primary" />
            <span className="font-mono text-sm text-muted-foreground">
              secure_transmission.exe
            </span>
          </div>

          {/* CONTENT */}
          <div className="p-8 md:p-12 text-center space-y-8">

            {/* ICON */}
            <div className="inline-flex p-6 rounded-full border-2 border-primary/50 bg-[color:var(--neon-primary)]/5 shadow-glow">
              <Mail className="w-12 h-12 text-primary" />
            </div>

            {/* TEXTO DINÂMICO */}
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                <p className="text-lg text-muted-foreground font-mono">
                  {t(isVideo ? 'videoContactMessage' : 'musicContactMessage')}
                </p>

                <p className="text-2xl md:text-3xl font-bold font-mono break-all text-primary-glow">
                  {email}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* BOTÕES */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">

              {/* COPY */}
              <motion.button
                onClick={handleCopyEmail}
                className={`inline-flex items-center justify-center gap-3 px-8 py-4 rounded-lg font-mono font-semibold border-2 transition-all ${copied
                  ? 'border-green-500 bg-green-500/10 text-green-400'
                  : 'border-primary/50 text-primary hover:border-primary hover:bg-primary/10'
                  }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {copied ? (
                  <>
                    <Check size={20} />
                    {t('emailCopied')}
                  </>
                ) : (
                  <>
                    <Copy size={20} />
                    {t('copyEmail')}
                  </>
                )}
              </motion.button>

              {/* SEND */}
              <motion.button
                onClick={handleSendEmail}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-lg font-mono font-semibold bg-primary text-black hover:shadow-glow"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Send size={20} />
                {t('sendEmail')}
              </motion.button>

            </div>
          </div>
        </motion.div>

        {/* COPYRIGHT */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground font-mono text-sm">
            <span className="text-primary">{'>'}</span>{' '}
            © {new Date().getFullYear()} Lucas Carvalho de Santos. All rights reserved.
          </p>
        </div>

      </div>
    </section>
  );
}