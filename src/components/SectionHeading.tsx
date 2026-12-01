"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: 'left' | 'center';
  size?: 'default' | 'sm';
  className?: string;
}

const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = 'left',
  size = 'default',
  className,
}: SectionHeadingProps) => {
  const centered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={cn('max-w-2xl', centered && 'mx-auto text-center', className)}
    >
      {eyebrow && (
        <div className={cn('mb-5 flex items-center gap-3', centered && 'justify-center')}>
          <span aria-hidden="true" className="h-px w-8 bg-primary" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-primary">
            {eyebrow}
          </span>
        </div>
      )}

      <h2
        className={cn(
          'font-display font-semibold tracking-tight text-foreground text-balance',
          size === 'default'
            ? 'text-3xl leading-[1.1] sm:text-4xl lg:text-[2.75rem]'
            : 'text-2xl leading-tight sm:text-[1.75rem]',
        )}
      >
        {title}
      </h2>

      {description && (
        <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeading;
