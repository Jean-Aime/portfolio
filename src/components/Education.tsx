"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BrainCircuit } from 'lucide-react';
import SectionHeading from './SectionHeading';

const Education = () => {
  const education = [
    {
      degree: "A0 Industrial Information Technology",
      school: "INES Ruhengeri – Musanze",
      year: "2022 – 2024",
      description: "Advanced studies in industrial systems and information technology management."
    },
    {
      degree: "A2 Software Development",
      school: "BULINGA TVT School – Muhanga",
      year: "2018 – 2021",
      description: "Foundational training in programming and software engineering principles."
    }
  ];

  const certifications = [
    { title: "Artificial Intelligence Ethics" },
    { title: "Machine Learning & Deep Learning" },
    { title: "Natural Language Processing & Computer Vision" },
    { title: "IBM Watson AI Model Deployment" },
    { title: "Mastering the Art of Prompt Engineering" },
    { title: "ALX Professional Foundations" }
  ];

  return (
    <section id="education" className="border-t border-border/60 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading size="sm" title="Education" />

            <ol className="mt-10 space-y-10">
              {education.map((edu, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: index * 0.06, ease: 'easeOut' }}
                  className="relative border-l border-border pl-7"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[7px] top-1.5 size-3 rounded-full border-2 border-background bg-primary"
                  />

                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                    <GraduationCap size={14} />
                    <span>{edu.year}</span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-foreground">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-foreground/70">{edu.school}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {edu.description}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>

          <div>
            <SectionHeading size="sm" title="Certifications" />

            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {certifications.map((cert, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: index * 0.04, ease: 'easeOut' }}
                  className="flex items-start gap-3 rounded-lg border border-border bg-card/50 p-4 transition-colors hover:border-primary/40"
                >
                  <BrainCircuit size={16} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                  <span className="text-sm font-medium leading-snug text-foreground">
                    {cert.title}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
