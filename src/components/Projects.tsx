"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SectionHeading from './SectionHeading';

const Projects = () => {
  const deployments = [
    {
      id: 'jascome',
      name: 'JAS.COME',
      client: 'JAS.COME Consulting',
      sector: 'Consulting & Innovation',
      description: "A technology-driven consulting firm specializing in computer consultancy, digital transformation, management advisory, systems integration, and engineering advisory.",
      domain: 'jascome.com',
      href: 'https://www.jascome.com/',
      image: '/images/projects/jascome.jpg',
      alt: 'Homepage of JAS.COME Consulting & Innovation Solutions',
    },
    {
      id: 'gira-institute',
      name: 'GLOBAL Institute',
      client: 'GLOBAL Institute',
      sector: 'Research & Advisory',
      description: "A global institute of research and advisory offering professional education, evidence-led research and institutional advisory services in Kigali, Rwanda and internationally.",
      domain: 'gira-institute.com',
      href: 'https://gira-institute.com/',
      image: '/images/projects/gira-institute.jpg',
      alt: 'Homepage of the GLOBAL Institute of Research & Advisory',
    },
    {
      id: 'iwacu',
      name: 'Iwacu Recovery Centre',
      client: 'Iwacu Recovery Centre',
      sector: 'Counselling & Recovery',
      description: "Professional addiction counselling and recovery services. Hope. Healing. Renewal. Individual, group, and family counselling sessions available.",
      domain: 'iwacurecoverycentre.com',
      href: 'https://iwacurecoverycentre.com/',
      image: '/images/projects/iwacu-recovery.jpg',
      alt: 'Homepage of Iwacu Recovery Centre',
    },
    {
      id: 'zetalent',
      name: 'ZETALENT MEDIA',
      client: 'ZETALENT MEDIA',
      sector: "Women's Sports Media",
      description: "The leading digital platform for women's sports coverage in Rwanda and East Africa — football, basketball, volleyball, handball, athletics and more.",
      domain: 'zetalent-media.com',
      href: 'https://zetalent-media.com/',
      image: '/images/projects/zetalent-media.jpg',
      alt: "Homepage of ZETALENT MEDIA women's sports platform",
    },
    {
      id: 'kinyamupira',
      name: 'Kinyamupira',
      client: 'Kinyamupira',
      sector: 'News & Media',
      description: "A sports news destination delivering the latest stories, match reports and updates across Rwandan and international football.",
      domain: 'kinyamupira.com',
      href: 'https://www.kinyamupira.com/',
      image: '/images/projects/kinyamupira.jpg',
      alt: 'Homepage of Kinyamupira sports news',
    },
  ];

  const total = String(deployments.length).padStart(2, '0');

  return (
    <section id="projects" className="border-t border-border/60 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title={
            <>
              Featured <span className="text-primary">Deployments</span>
            </>
          }
        />

        <ol className="mt-10 lg:mt-12">
          {deployments.map((project, index) => (
            <li
              key={project.id}
              className="lg:sticky"
              style={{ top: `calc(6rem + ${index * 1.25}rem)` }}
            >
              <article className="mb-5 overflow-hidden rounded-2xl border border-border bg-card shadow-[0_-14px_44px_-16px_rgba(0,0,0,0.75)] lg:mb-6">
                <div className="grid gap-6 p-4 sm:p-6 lg:grid-cols-[1.08fr_1fr] lg:items-center lg:gap-10 lg:p-8">
                  <figure className="overflow-hidden rounded-xl border border-border/80 bg-secondary/40">
                    <div className="flex items-center gap-2 border-b border-border/70 px-4 py-2.5">
                      <span aria-hidden="true" className="flex gap-1.5">
                        <span className="size-2 rounded-full bg-border" />
                        <span className="size-2 rounded-full bg-border" />
                        <span className="size-2 rounded-full bg-border" />
                      </span>
                      <span className="ml-2 truncate font-mono text-[10px] tracking-wide text-muted-foreground">
                        {project.domain}
                      </span>
                    </div>
                    <img
                      src={project.image}
                      alt={project.alt}
                      width={1280}
                      height={800}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </figure>

                  <div className="lg:py-2">
                    <div className="flex items-center gap-4">
                      <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                        <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
                        {index === 0 ? 'Latest' : 'Live'}
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground">
                        {String(index + 1).padStart(2, '0')} / {total}
                      </span>
                    </div>

                    <p className="mt-6 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                      <span aria-hidden="true" className="h-3 w-px bg-primary/60" />
                      {project.sector}
                    </p>

                    <h3 className="mt-3 font-display text-[1.6rem] font-semibold leading-[1.15] tracking-tight text-foreground text-balance sm:text-3xl lg:text-[2rem]">
                      {project.name}
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                      {project.description}
                    </p>

                    <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-border/70 pt-5">
                      <div>
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground/70">
                          Client
                        </dt>
                        <dd className="mt-2 font-display text-sm font-semibold text-foreground">
                          {project.client}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground/70">
                          Live
                        </dt>
                        <dd className="mt-2">
                          <a
                            href={project.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-1.5 font-display text-sm font-semibold text-foreground underline decoration-primary/50 underline-offset-4 transition-colors duration-200 hover:text-primary hover:decoration-primary"
                          >
                            {project.domain}
                            <ArrowUpRight
                              size={14}
                              aria-hidden="true"
                              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                          </a>
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mt-10 flex justify-center"
        >
          <Button
            asChild
            variant="outline"
            size="lg"
            className="group h-12 gap-3 rounded-lg border-primary/30 bg-transparent px-6 text-sm font-semibold text-primary hover:bg-primary/[0.07] hover:text-primary"
          >
            <a href="https://github.com/Jean-Aime" target="_blank" rel="noopener noreferrer">
              Explore More on GitHub
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
