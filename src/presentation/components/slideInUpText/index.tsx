import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SlideInUpTextProps } from './types';
import { container } from './styles';

export function SlideInUpText({
  children,
  staggerChildren = 0.35,
  duration = 0.36,
  type = [0.645, 0.045, 0.355, 1],
  delay = 0,
}: SlideInUpTextProps) {
  const [isDelayed, setIsDelayed] = useState(delay > 0);

  useEffect(() => {
    if (delay > 0) {
      const timer = setTimeout(() => {
        setIsDelayed(false);
      }, delay * 1000);
      return () => clearTimeout(timer);
    }
  }, [delay]);

  const parentVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren },
    },
  };

  const childVariants = {
    hidden: { translateY: '100%' },
    visible: {
      translateY: '0%',
      transition: { type, duration },
    },
  };

  if (isDelayed) return <></>;

  return (
    <motion.div
      variants={parentVariants}
      initial="hidden"
      animate="visible"
      className={container}
    >
      {React.Children.map(children, (child) => (
        <motion.div variants={childVariants}>{child}</motion.div>
      ))}
    </motion.div>
  );
}
