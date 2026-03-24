import { motion } from "framer-motion";

const VertebraeSection = () => {
  return (
    <section className="py-24 sm:py-[6.25rem]">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-[45rem] text-center"
        >
          <h2 className="text-4xl leading-[1.2] text-foreground sm:text-[2.25rem]">
            We are new.
            <br />
            Our experience is not.
          </h2>
          <p className="body-copy mt-8 text-[hsl(var(--subtle))]">
            MachineDX is a new company. We will not pretend otherwise. What we bring is ten years of direct manufacturing experience — PPAP cycles, OEM audits, vendor registration, and the daily reality of B2B sales in the auto component industry.
          </p>
          <p className="body-copy mt-6 text-[hsl(var(--subtle))]">
            We take on a small number of clients each quarter. Not as a marketing tactic — because serious work requires serious focus. If you want deep execution over a full system build, we want to hear from you.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default VertebraeSection;
