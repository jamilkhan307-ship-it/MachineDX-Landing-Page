import { motion } from "framer-motion";

const phases = [
  {
    phase: "PHASE 01",
    title: "We find where revenue is leaking.",
    description:
      "We audit your current digital presence, lead sources, CRM state, and sales process. We map exactly where opportunities are being lost. You receive a written audit report — regardless of whether you work with us.",
  },
  {
    phase: "PHASE 02",
    title: "We build the system and your virtual presence.",
    description:
      "CRM pipeline, lead capture flows, automation — and your complete virtual presence. Website, company profile, product presentations, capability statements, and manufacturing videos. Everything is built specifically for your business. No templates. No shortcuts.",
  },
  {
    phase: "PHASE 03",
    title: "The system runs. You manufacture.",
    description:
      "Weekly reporting, pipeline health monitoring, and continuous optimization. Your job is to fulfill the orders. Our job is to keep them coming.",
  },
];

const ProcessSection = () => {
  return (
    <section id="process" className="bg-[hsl(var(--surface))] py-24 sm:py-[6.25rem]">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="section-label">How we work</p>
          <h2 className="mt-4 text-4xl leading-[1.1] text-foreground sm:text-[2.25rem]">
            Three phases.
            <br />
            Zero guesswork.
          </h2>
        </motion.div>

        <div className="mx-auto max-w-4xl">
          {phases.map((phase, index) => (
            <motion.div
              key={phase.phase}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: index * 0.06 }}
              className="grid grid-cols-[56px_1fr] gap-6 pb-12 md:grid-cols-[120px_1fr] md:gap-10"
            >
              <div className="relative flex justify-center">
                <div className="text-xl text-foreground md:text-2xl">{String(index + 1).padStart(2, "0")}</div>
                {index < phases.length - 1 && (
                  <div className="absolute top-10 h-[calc(100%+1rem)] w-px bg-primary/30" />
                )}
              </div>
              <div className="border-b border-[hsl(var(--line))] pb-12 last:border-b-0 last:pb-0">
                <p className="section-label text-primary">{phase.phase}</p>
                <h3 className="mt-3 text-[1.75rem] leading-[1.2] text-foreground sm:text-4xl">{phase.title}</h3>
                <p className="mt-4 max-w-[32.5rem] text-[0.9375rem] leading-[1.8] text-[hsl(var(--quiet))]">{phase.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
