"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Code, Lock, Briefcase } from 'lucide-react';
import SectionHeading from './SectionHeading';

const Skills = () => {
  const categories = [
    {
      title: "Technical Skills",
      icon: <Code size={20} />,
      skills: ["React.js", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "PHP", "Web Application Development", "Responsive Web Design"]
    },
    {
      title: "Infrastructure & Security",
      icon: <Lock size={20} />,
      skills: ["Cybersecurity", "Network Security", "System Admin", "IT Infrastructure", "Network Automation", "Cloud Systems", "Incident Response", "Risk Management"]
    },
    {
      title: "Business & Leadership",
      icon: <Briefcase size={20} />,
      skills: ["Startup Company Structuring", "Corporate Governance Design", "Enterprise Organizational Architecture", "Operational Division Management", "Strategic Partnerships Development", "Business Leveraging", "Ecosystem Strategy", "Innovation Management"]
    }
  ];

  return (
    <section id="skills" className="border-t border-border/60 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,19rem)_1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              title="Core Competencies"
              description="A comprehensive overview of my technical expertise and strategic leadership capabilities as outlined in my professional profile."
            />
            <div
              aria-hidden="true"
              className="mt-9 h-px w-full bg-gradient-to-r from-primary/60 via-border to-transparent"
            />
          </div>

          <ol className="border-t border-border/60">
            {categories.map((category, index) => (
              <motion.li
                key={category.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.07, ease: 'easeOut' }}
                className="group border-b border-border/60"
              >
                <div className="grid gap-5 py-8 sm:grid-cols-[auto_1fr] sm:gap-8 lg:py-10">
                  <div className="flex items-center gap-3 sm:w-12 sm:flex-col sm:items-start sm:gap-4">
                    <span className="font-mono text-[11px] tracking-[0.22em] text-primary/70 transition-colors duration-300 group-hover:text-primary">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="flex size-10 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary transition-colors duration-300 group-hover:border-primary/45 group-hover:bg-primary/15">
                      {category.icon}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                      {category.title}
                    </h3>

                    <ul className="mt-5 grid gap-x-10 gap-y-2.5 sm:grid-cols-2">
                      {category.skills.map((skill) => (
                        <li
                          key={skill}
                          className="flex items-start gap-3 font-mono text-[11.5px] leading-relaxed text-muted-foreground transition-colors duration-300 group-hover:text-foreground/80"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[0.6em] h-px w-3 shrink-0 bg-border transition-colors duration-300 group-hover:bg-primary/50"
                          />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Skills;
