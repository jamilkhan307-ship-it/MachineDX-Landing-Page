import { motion } from "framer-motion";

const systems = [
  {
    number: "01",
    title: "Sales Engine",
    body: "Your website, ads, and enquiry forms connected into one automated pipeline. Every lead captured, qualified, and delivered to your team — in real time.",
  },
  {
    number: "02",
    title: "CRM Command",
    body: "Your complete sales pipeline — built, configured, and running. Custom stages, automated follow-ups, and full visibility into every deal from first contact to purchase order.",
  },
  {
    number: "03",
    title: "Operational Flow",
    body: "Quotations, delivery alerts, supplier communication — automated. Your team focuses on the work. The system handles the coordination.",
  },
  {
    number: "04",
    title: "Virtual Presence",
    body: "Everything a buyer sees before they call you — built to the standard of the companies you want to supply. This includes your website, company profile, product presentations, capability statements, and manufacturing videos. Because in B2B, you are evaluated before the first conversation even happens.",
  },
];

const audience = [
  "Auto Component Manufacturers",
  "Tractor & Agri Equipment",
  "OEM Tier-1 & Tier-2 Suppliers",
  "Export Manufacturers",
  "Sheet Metal & Fabrication Units",
  "Precision Engineering Shops",
  "Industrial Equipment Makers",
];

const FaceSection = () => {
  return (
    <>
      <section id="services" className="bg-[hsl(var(--surface))] py-24 sm:py-[6.25rem]">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="section-label">What we build</p>
            <h2 className="mt-4 text-4xl leading-[1.1] text-foreground sm:text-[2.25rem]">
              Four systems.
              <br />
              One connected engine.
            </h2>
            <p className="body-copy mx-auto mt-4 max-w-[30rem] text-[hsl(var(--quiet))]">
              Every MachineDX engagement deploys all four. Not à la carte. They work because they work together.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {systems.map((system, index) => (
              <motion.div
                key={system.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.06 }}
                className="border border-[hsl(var(--line))] bg-card p-6 transition-colors duration-300 hover:border-primary sm:p-10"
              >
                <p className="text-5xl font-bold text-foreground/40">{system.number}</p>
                <h3 className="mt-4 text-[1.25rem] leading-[1.2] text-foreground">{system.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-[1.8] text-[hsl(var(--quiet))]">{system.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="section-container text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-5xl"
          >
            <p className="section-label">Who we build for</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {audience.map((item) => (
                <span
                  key={item}
                  className="border border-[hsl(var(--line))] px-5 py-2.5 text-sm text-[hsl(var(--subtle))] transition-colors duration-200 hover:border-primary hover:text-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
            <p className="mt-10 text-sm italic text-[hsl(var(--faint))]">
              If you manufacture and sell B2B — this was built for you.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default FaceSection;
