'use client';

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {useReducedMotion} from 'motion/react';

interface MagnetProps {
  children: ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
  className?: string;
}

export default function Magnet({
  children,
  padding = 150,
  strength = 3,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.6s ease-in-out',
  className = '',
}: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isActive, setIsActive] = useState(false);
  const [position, setPosition] = useState({x: 0, y: 0});

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      const node = ref.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distX = Math.abs(e.clientX - centerX);
      const distY = Math.abs(e.clientY - centerY);

      if (
        distX < rect.width / 2 + padding &&
        distY < rect.height / 2 + padding
      ) {
        setIsActive(true);
        const offsetX = (e.clientX - centerX) / strength;
        const offsetY = (e.clientY - centerY) / strength;
        setPosition({x: offsetX, y: offsetY});
      } else {
        setIsActive(false);
        setPosition({x: 0, y: 0});
      }
    };

    window.addEventListener('mousemove', handleMouseMove, {passive: true});
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [padding, strength, prefersReducedMotion]);

  const effectivePosition = prefersReducedMotion ? {x: 0, y: 0} : position;
  const effectiveActive = prefersReducedMotion ? false : isActive;

  return (
    <div ref={ref} className={className}>
      <div
        style={{
          transform: `translate3d(${effectivePosition.x}px, ${effectivePosition.y}px, 0)`,
          transition: effectiveActive ? activeTransition : inactiveTransition,
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </div>
  );
}
