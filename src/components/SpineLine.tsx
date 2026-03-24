import { motion, useScroll, useTransform } from "framer-motion";

const SpineLine = () => {
  const { scrollYProgress } = useScroll();
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 0.3]);

  return (
    <div className="spine-line hidden lg:block">
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 w-1 rounded-full"
        style={{
          opacity: glowOpacity,
          background: "hsl(217 100% 58%)",
          height: "120px",
          top: "50vh",
          boxShadow: "0 0 20px rgba(var(--spine-glow-rgb), 0.6), 0 0 60px rgba(var(--spine-glow-rgb), 0.2)",
          filter: "blur(1px)",
        }}
      />
    </div>
  );
};

export default SpineLine;
