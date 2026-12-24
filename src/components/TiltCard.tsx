import React, { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  hoverLift?: number;
}

export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  hoverLift = -2,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={cardRef}
      whileHover={{ y: hoverLift, transition: { type: 'spring', stiffness: 320, damping: 18 } }}
      whileTap={{ scale: 0.98 }}
      className={`relative ${className}`}
    >
      {children}
    </motion.div>
  );
};
