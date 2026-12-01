"use client";

import React from 'react';
import { Terminal, Github, Linkedin, Mail, Globe, Cpu } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const links = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const socials = [
    { icon: <Github size={18} />, href: 'https://github.com/Jean-Aime', label: 'GitHub' },
    { icon: <Linkedin size={18} />, href: 'https://linkedin.com/in/jean-aimé-8827b51b4', label: 'LinkedIn' },
    { icon: <Mail size={18} />, href: 'mailto:baraime450@gmail.com', label: 'Email' },
  ];

  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="space-y-6 md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary">
                <Terminal size={16} />
              </span>
              <span className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-foreground">
                JEAN AIMÉ BARIHUJE
              </span>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Driving digital transformation through strategic innovation and technical excellence.
              Building secure, scalable, and future-ready digital ecosystems.
            </p>

            <div className="flex items-center gap-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex size-10 items-center justify-center rounded-lg border border-border bg-card/50 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground">
              Navigation
            </h4>
            <ul className="mt-5 space-y-3">
              {links.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground">
              System Info
            </h4>
            <div className="mt-5 space-y-3 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              <div className="flex items-center gap-3">
                <Cpu size={14} className="shrink-0 text-primary" aria-hidden="true" />
                <span>CORE_VERSION: 6.0.3</span>
              </div>
              <div className="flex items-center gap-3">
                <Globe size={14} className="shrink-0 text-primary" aria-hidden="true" />
                <span>LOC: KIGALI, RWANDA</span>
              </div>
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-emerald-400" />
                <span className="text-emerald-400/90">SYNC: ACTIVE</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-border/60 pt-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              &copy; {currentYear} JEAN AIMÉ BARIHUJE. ALL RIGHTS RESERVED.
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground/70">
              v1.0.4-stable
            </p>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            DESIGNED &amp; DEVELOPED WITH PRECISION
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
