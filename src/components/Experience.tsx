"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Code, Briefcase, Rocket } from 'lucide-react';
import SectionHeading from './SectionHeading';

const Experience = () => {
  const jobs = [
    {
      title: "Chief Digital Assets & Innovation Officer",
      company: "Oderson Holdings Ltd",
      date: "2025 – 2026",
      desc: "Led digital strategy and technology management across a multi-company ecosystem, overseeing digital platforms, innovation initiatives, and digital asset governance.",
      icon: <Rocket size={18} />,
      tags: ["Digital Strategy", "Innovation", "Asset Governance"]
    },
    {
      title: "Chief Operations Officer",
      company: "Technology Subsidiary – Oderson Holdings",
      date: "2024 – 2025",
      desc: "Oversaw operational management across multiple divisions including Marketing, Production, Customer Relations, and Certification. Implemented organizational structures for scalability.",
      icon: <Briefcase size={18} />,
      tags: ["Operations", "Leadership", "Scalability"]
    },
    {
      title: "IT Support & System Administrator",
      company: "IWACU Recovery Centre – Kigali",
      date: "2019 – 2024",
      desc: "Managed network infrastructure and cybersecurity systems. Implemented firewall protection, antivirus systems, and security protocols. Provided technical support and maintained backup systems.",
      icon: <Shield size={18} />,
      tags: ["Cybersecurity", "SysAdmin", "Network Security"]
    },
    {
      title: "Web Developer",
      company: "Primates Africa – Musanze",
      date: "2023 – 2024",
      desc: "Designed and developed secure web applications and digital platforms. Improved website functionality, user experience, and implemented security updates.",
      icon: <Code size={18} />,
      tags: ["Web Dev", "Security Optimization", "UX Design"]
    }
  ];

  return (
    <section id="experience" className="border-t border-border/60 bg-secondary/20 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading title="Professional Experience" />
            </div>
          </div>

          <div className="lg:col-span-8">
            <ol className="space-y-0">
              {jobs.map((job, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: index * 0.05, ease: 'easeOut' }}
                  className="relative border-l border-border pb-12 pl-8 last:pb-0"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[21px] top-0 flex size-10 items-center justify-center rounded-full border border-primary/25 bg-background text-primary"
                  >
                    {job.icon}
                  </span>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                      {job.date}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-foreground sm:text-2xl">
                    {job.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-foreground/70">{job.company}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {job.desc}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {job.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-border px-3 py-1 font-mono text-[11px] text-muted-foreground"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
