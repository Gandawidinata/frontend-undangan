import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

export default function Section({ children }) {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: false
  });

  return (
    <div ref={ref} className="min-h-screen flex items-center justify-center relative">

      <motion.div
        initial={{ opacity: 0, y: 100, scale: 0.98, filter: "blur(12px)" }}
        animate={
          inView
            ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
            : { opacity: 0.2, y: 40, scale: 0.98, filter: "blur(8px)" }
        }
        transition={{
          duration: 1.4,
          ease: [0.25, 0.1, 0.25, 1]
        }}
        className="w-full will-change-transform"
      >
        {children}
      </motion.div>

    </div>
  );
}