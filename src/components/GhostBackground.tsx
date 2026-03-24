import { motion, useScroll, useTransform } from "framer-motion";
import ghostFactory from "@/assets/ghost-factory.png";

const GhostBackground = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.03, 0.06, 0.06, 0.03]);

  return (
    <motion.div
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ y, opacity }}
    >
      <img
        src={ghostFactory}
        alt=""
        className="w-full h-full object-cover"
        style={{ filter: "blur(2px) saturate(0.3)" }}
      />
    </motion.div>
  );
};

export default GhostBackground;
