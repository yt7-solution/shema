'use client';

import type {ReactNode} from 'react';
import {motion} from 'motion/react';

type ElementTag = 'div' | 'section' | 'header' | 'p' | 'h1' | 'h2' | 'article';

interface FadeInProps {
  children: ReactNode;
  as?: ElementTag;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
  immediate?: boolean;
}

const MOTION_ELEMENTS = {
  div: motion.create('div'),
  section: motion.create('section'),
  header: motion.create('header'),
  p: motion.create('p'),
  h1: motion.create('h1'),
  h2: motion.create('h2'),
  article: motion.create('article'),
} as const;

export default function FadeIn({
  children,
  as = 'div',
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className,
  immediate = false,
}: FadeInProps) {
  const Component = MOTION_ELEMENTS[as];
  const transition = {
    duration,
    delay,
    ease: [0.25, 0.1, 0.25, 1] as const,
  };

  if (immediate) {
    return (
      <Component
        initial={{opacity: 0, x, y}}
        animate={{opacity: 1, x: 0, y: 0}}
        transition={transition}
        className={className}
      >
        {children}
      </Component>
    );
  }

  return (
    <Component
      initial={{opacity: 0, x, y}}
      whileInView={{opacity: 1, x: 0, y: 0}}
      viewport={{once: true, margin: '50px', amount: 0}}
      transition={transition}
      className={className}
    >
      {children}
    </Component>
  );
}
