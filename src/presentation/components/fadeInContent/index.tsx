import { motion } from 'framer-motion';

export function FadeInContent({
  children,
}: {
  children: React.ReactNode | React.ReactNode[];
}): React.ReactNode {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        type: [0.645, 0.045, 0.355, 1],
        duration: 0.275,
        delay: 0.9,
      }}
    >
      {children}
    </motion.div>
  );
}
