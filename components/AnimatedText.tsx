'use client';

import {useRef} from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';

interface TokenProps {
  token: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function AnimatedToken({token, progress, range}: TokenProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline">
      <span className="opacity-20" aria-hidden="true">
        {token}
      </span>
      <motion.span
        style={{opacity}}
        className="absolute inset-0"
      >
        {token}
      </motion.span>
    </span>
  );
}

interface AnimatedTextProps {
  text: string;
  dir?: 'ltr' | 'rtl';
  className?: string;
}

export default function AnimatedText({
  text,
  dir = 'ltr',
  className = '',
}: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const {scrollYProgress} = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  if (prefersReducedMotion) {
    return (
      <p ref={containerRef} className={className}>
        {text}
      </p>
    );
  }

  // Split by word for RTL scripts so cursive ligatures stay connected,
  // and character-by-character for LTR scripts as specified.
  const tokens =
    dir === 'rtl' ? text.split(/(\s+)/) : Array.from(text);
  const total = tokens.length || 1;

  return (
    <p ref={containerRef} className={className}>
      {tokens.map((token, index) => {
        if (token.trim() === '') {
          return <span key={index}>{token}</span>;
        }
        const start = index / total;
        const end = start + 1 / total;
        return (
          <AnimatedToken
            key={index}
            token={token}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
}
