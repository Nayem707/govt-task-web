import { motion, useReducedMotion } from "motion/react";

export default function FadeIn({
  children,
  className,
  delay = 0,
  hover = false,
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
      whileHover={
        hover && !shouldReduceMotion
          ? {
              y: -3,
              scale: 1.015,
              transition: { duration: 0.2, ease: "easeOut" },
            }
          : undefined
      }
    >
      {children}
    </motion.div>
  );
}
