"use client";

import React, { useEffect, useState } from 'react';
import { Terminal, ExternalLink, X, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Experience', id: 'experience' },
  { name: 'Projects', id: 'projects' },
  { name: 'Contact', id: 'contact' },
];

const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setScrolled(window.scrollY > 16);
      setProgress(max > 0 ? Math.min(100, (doc.scrollTop / max) * 100) : 0);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[100] transition-all duration-300 ${
          scrolled
            ? 'border-b border-border/70 bg-background/85 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div
            className={`flex items-center justify-between transition-[height] duration-300 ${
              scrolled ? 'h-16' : 'h-20'
            }`}
          >
            <a
              href="#home"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection('home');
              }}
              className="group flex items-center gap-3"
              aria-label="Jean Aimé BARIHUJE — back to top"
            >
              <span className="flex size-9 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary transition-colors group-hover:border-primary/50">
                <Terminal size={16} />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-[13px] font-semibold tracking-tight text-foreground">
                  Jean Aimé
                </span>
                <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.3em] text-primary">
                  BARIHUJE
                </span>
              </span>
            </a>

            <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection(link.id);
                  }}
                  aria-current={active === link.id ? 'true' : undefined}
                  className={`relative rounded-md px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                    active === link.id
                      ? 'text-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {link.name}
                  {active === link.id && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-4 -bottom-0.5 h-px bg-primary"
                    />
                  )}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Button
                asChild
                size="sm"
                className="hidden h-9 gap-2 rounded-lg px-4 text-[11px] font-semibold uppercase tracking-[0.14em] sm:inline-flex"
              >
                <a href="/Barihuje_Resume.pdf" target="_blank" rel="noopener noreferrer">
                  Resume
                  <ExternalLink size={11} />
                </a>
              </Button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="flex size-10 items-center justify-center rounded-lg border border-border bg-card/60 text-foreground transition-colors hover:border-primary/50 hover:text-primary md:hidden"
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation"
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>

        <div aria-hidden="true" className="h-px w-full">
          <div
            className="h-px bg-primary/70 transition-[width] duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[90] md:hidden"
          >
            <div className="absolute inset-0 bg-background/95 backdrop-blur-2xl" />

            <div className="relative flex h-full flex-col justify-center px-8 pb-10 pt-24">
              <nav aria-label="Mobile">
                <ul className="space-y-1">
                  {navLinks.map((link, index) => (
                    <motion.li
                      key={link.id}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ delay: index * 0.04, duration: 0.25 }}
                    >
                      <a
                        href={`#${link.id}`}
                        onClick={(event) => {
                          event.preventDefault();
                          scrollToSection(link.id);
                        }}
                        className="group flex items-baseline gap-4 border-b border-border/60 py-4"
                      >
                        <span className="font-mono text-[11px] text-primary/60">
                          0{index + 1}
                        </span>
                        <span className="font-display text-2xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                          {link.name}
                        </span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ delay: 0.2, duration: 0.3 }}
                className="mt-10"
              >
                <div className="mb-6 flex flex-wrap gap-x-6 gap-y-3">
                  <a
                    href="https://linkedin.com/in/jean-aimé-8827b51b4"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-primary"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="https://github.com/Jean-Aime"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-primary"
                  >
                    GitHub
                  </a>
                </div>

                <Button asChild className="h-12 w-full rounded-lg text-[11px] font-semibold uppercase tracking-[0.18em]">
                  <a href="/Barihuje_Resume.pdf" target="_blank" rel="noopener noreferrer">
                    Download Resume
                  </a>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
