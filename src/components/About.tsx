"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Terminal as TerminalIcon, Cpu, Lock, Zap } from 'lucide-react';
import Terminal from './Terminal';
import SectionHeading from './SectionHeading';

const About = () => {
  const stats = [
    { label: 'Experience', value: '6+ Years', icon: <TerminalIcon size={18} /> },
    { label: 'Projects', value: '25+', icon: <Cpu size={18} /> },
    { label: 'Security', value: 'Expert', icon: <Shield size={18} /> },
  ];

  return (
    <section id="about" className="relative border-t border-border/60 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Professional Summary"
              title={
                <>
                  Bridging <span className="text-primary">Technical Expertise</span> with Strategic
                  Innovation.
                </>
              }
            />

            <div className="mt-8 space-y-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                Web Developer and Technology Operations Professional with experience in designing
                and developing modern web applications, managing IT infrastructure, and supporting
                digital transformation initiatives. Skilled in full-stack web development, system
                administration, and cybersecurity, with the ability to build scalable digital
                platforms and solve complex technical challenges.
              </p>
              <p>
                Experienced in working within technology-driven environments where software
                development, operational systems, and innovation intersect. Adept at combining
                technical expertise with strategic thinking to support organizational growth,
                digital innovation, and efficient technology operations.
              </p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <Terminal />

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-card/50 p-5 transition-colors hover:border-primary/40">
                <Lock className="text-primary" size={20} />
                <h4 className="mt-4 font-display text-base font-semibold text-foreground">
                  Tech Ops
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Managing digital assets and securing multi-company ecosystems.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card/50 p-5 transition-colors hover:border-primary/40">
                <Zap className="text-primary" size={20} />
                <h4 className="mt-4 font-display text-base font-semibold text-foreground">
                  Innovation
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Implementing organizational structures for scalability and growth.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <dl className="mt-16 grid gap-8 border-t border-border pt-10 sm:grid-cols-3 sm:gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-start gap-4 sm:border-l sm:border-border sm:pl-6 sm:first:border-l-0 sm:first:pl-0">
              <div className="mt-1 text-primary" aria-hidden="true">
                {stat.icon}
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                  {stat.label}
                </dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-foreground sm:text-3xl">
                  {stat.value}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default About;
