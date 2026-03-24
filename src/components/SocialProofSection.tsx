import { motion } from "framer-motion";

const SocialProofSection = () => {
  return (
    <section className="py-24 sm:py-[6.25rem]">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl"
        >
          <h2 className="text-[1.75rem] leading-[1.2] text-foreground sm:text-[2.5rem] lg:text-5xl">
            We spent a decade on the shop floor
            <br />
            before we wrote a single line of code.
          </h2>
          <p className="body-copy mt-8 text-[hsl(var(--subtle))]">
            We know what a PPAP cycle looks like at 11pm before a customer audit. We know the pressure of OEM vendor registration. We know what it feels like to lose an order because your competitor&apos;s website looked more credible than yours — even though your product was better.
          </p>
          <p className="body-copy mt-5 text-[hsl(var(--subtle))]">
            That is why we built MachineDX. Not as a marketing agency. As a systems company that happens to know your world from the inside.
          </p>
          <div className="mt-10 border-l-[3px] border-primary pl-6">
            <p className="text-xl italic leading-[1.6] text-foreground sm:text-[1.375rem]">
              Your buyer searched for a vendor yesterday.
              <br />
              They found your competitor — not you.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SocialProofSection;
