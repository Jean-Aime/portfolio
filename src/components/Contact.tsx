"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Phone, ArrowUpRight, Send } from 'lucide-react';
import SectionHeading from './SectionHeading';

const Contact = () => {
  const contactMethods = [
    {
      icon: <Mail className="text-primary" size={20} />,
      label: "Email",
      value: "baraime450@gmail.com",
      href: "mailto:baraime450@gmail.com",
      description: "For professional inquiries and project proposals."
    },
    {
      icon: <Linkedin className="text-primary" size={20} />,
      label: "LinkedIn",
      value: "Jean Aimé BARIHUJE",
      href: "https://linkedin.com/in/jean-aimé-8827b51b4",
      description: "Let's connect and share industry insights."
    },
    {
      icon: <Phone className="text-primary" size={20} />,
      label: "Phone",
      value: "+250 788 712 679",
      href: "tel:+250788712679",
      description: "Direct line for urgent matters and calls."
    }
  ];

  return (
    <section id="contact" className="relative overflow-hidden border-t border-border/60 py-16 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-primary/[0.06] blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Get In Touch"
          title={
            <>
              Let's Build the <span className="text-primary">Future</span> Together
            </>
          }
          description="Kigali, Rwanda • +250 788 712 679 • baraime450@gmail.com"
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {contactMethods.map((method, index) => (
            <motion.a
              key={index}
              href={method.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.07, ease: 'easeOut' }}
              className="group flex flex-col rounded-xl border border-border bg-card/40 p-6 transition-colors duration-300 hover:border-primary/40 hover:bg-card"
            >
              <div className="flex items-start justify-between">
                <div className="flex size-11 items-center justify-center rounded-lg border border-border bg-white/[0.03]">
                  {method.icon}
                </div>
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="text-muted-foreground transition-colors group-hover:text-primary"
                />
              </div>

              <h3 className="mt-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
                {method.label}
              </h3>
              <p className="mt-2 break-words text-base font-semibold text-foreground">
                {method.value}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {method.description}
              </p>

              <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground transition-colors group-hover:text-primary">
                Connect Now
                <Send size={12} aria-hidden="true" />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
