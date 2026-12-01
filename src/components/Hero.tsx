"use client";

import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Github, Mail, Linkedin, ArrowRight, Terminal } from 'lucide-react';
import Scene3D from './Scene3D';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const socials = [
  { icon: <Github size={18} />, href: 'https://github.com/Jean-Aime', label: 'GitHub' },
  { icon: <Linkedin size={18} />, href: 'https://linkedin.com/in/jean-aimé-8827b51b4', label: 'LinkedIn' },
  { icon: <Mail size={18} />, href: 'mailto:baraime450@gmail.com', label: 'Email' },
];

const Hero = () => {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24"
    >
      <Scene3D />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_25%_0%,rgba(14,165,233,0.12),transparent_55%)]"
      />

      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-3 rounded-full border border-primary/25 bg-primary/[0.07] px-4 py-2"
            >
              <span aria-hidden="true" className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-primary/60" />
                <span className="relative size-2 rounded-full bg-primary" />
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary sm:text-[11px]">
                Chief Digital Assets &amp; Innovation Officer
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="mt-8 font-display text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.03em] text-foreground sm:text-6xl lg:text-7xl xl:text-[4.75rem]"
            >
              <span className="block">Jean Aimé</span>
              <span className="block text-primary">BARIHUJE</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-8 max-w-xl border-l-2 border-primary/30 pl-5 text-base font-light leading-relaxed text-muted-foreground sm:text-lg"
            >
              Web Developer and Technology Operations Professional specializing in{' '}
              <span className="font-semibold text-foreground">Full-Stack Engineering</span>,{' '}
              <span className="font-semibold text-foreground">Cybersecurity</span>, and{' '}
              <span className="font-semibold text-foreground">Digital Transformation</span>.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Button asChild size="lg" className="h-12 gap-2 rounded-lg px-7 text-sm font-semibold">
                <a href="#projects">
                  View Projects
                  <ArrowRight size={16} />
                </a>
              </Button>

              <div className="flex items-center gap-2">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex size-11 items-center justify-center rounded-lg border border-border bg-card/40 text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          <motion.figure
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
            className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:ml-auto lg:max-w-none"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-6 -z-10 rounded-[2rem] bg-primary/[0.08] blur-3xl"
            />

            <div className="overflow-hidden rounded-2xl border border-border bg-card">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src="/images/profile.JPG"
                  alt="Jean Aimé BARIHUJE"
                  width={800}
                  height={1000}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent"
                />
              </div>

              <figcaption className="flex items-center justify-between gap-4 border-t border-border px-5 py-4">
                <div>
                  <div className="flex items-center gap-2 text-primary">
                    <Terminal size={12} />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">
                      System Status
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                    Innovation Lead: Active
                  </p>
                </div>
                <span aria-hidden="true" className="relative flex size-2.5">
                  <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/70" />
                  <span className="relative size-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
                </span>
              </figcaption>
            </div>
          </motion.figure>
        </div>
      </div>
    </section>
  );
};

export default Hero;
