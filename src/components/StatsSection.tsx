import { motion } from "framer-motion";

const stats = [
  { value: "10+", label: "Years Inside Manufacturing" },
  { value: "3X", label: "Average Lead Growth in 90 Days" },
  { value: "04", label: "Core Systems" },
  { value: "45 Min", label: "Free System Audit" },
];

const StatsSection = () => {
  return (
    <section id="results" className="py-24 sm:py-[6.25rem]">
      <div className="section-container">
        <div className="grid grid-cols-2 gap-px border border-[hsl(var(--line))] bg-[hsl(var(--line))] md:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.06 }}
              className="flex flex-col justify-center bg-background px-5 py-8 text-center md:px-8 md:py-10"
            >
              <p className="text-3xl leading-none text-foreground sm:text-5xl">{stat.value}</p>
              <p className="mt-2 text-[0.6875rem] uppercase tracking-[0.15em] text-[hsl(var(--quiet))] sm:mt-3 sm:text-[0.8125rem] sm:tracking-[0.2em]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
