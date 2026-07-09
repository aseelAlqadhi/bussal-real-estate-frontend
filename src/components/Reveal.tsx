import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;

  // Direction
  direction?: 'up' | 'down' | 'left' | 'right';

  // Distance
  distance?: number;

  // Scale animation
  scale?: boolean;

  // Animate only once
  once?: boolean;
}

export function Reveal({
  children,
  delay = 0,
  className,
  direction = 'up',
  distance = 40,
  scale = true,
  once = false,}:RevealProps){

  const getInitial = () => {
    switch (direction) {
      case 'left':
        return {
          opacity: 0,
          x: -distance,
          scale: scale ? 0.96 : 1,
        };

      case 'right':
        return {
          opacity: 0,
          x: distance,
          scale: scale ? 0.96 : 1,
        };

      case 'down':
        return {
          opacity: 0,
          y: -distance,
          scale: scale ? 0.96 : 1,
        };

      default:
        return {
          opacity: 0,
          y: distance,
          scale: scale ? 0.96 : 1,
        };
    }
  };
  return (
    <motion.div
      initial={getInitial()}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
      }}
      viewport={{
        once,
        amount: 0.25,
        margin: '-100px',
      }}
      transition={{
        delay,
        duration: 0.8,
        type: 'spring',
        stiffness: 90,
        damping: 18,
        mass: 0.8,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
export const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};
export const staggerItem = {
  hidden: {
    opacity: 0,
    y: 35,
    scale: 0.96,
  },

  show: {
    opacity: 1,
    y: 0,
    scale: 1,

    transition: {
      type: 'spring' as const,
      stiffness: 90,
      damping: 18,
      mass: 0.8,
    },
  },
};