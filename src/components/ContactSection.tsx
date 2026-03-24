import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-28 sm:py-[7.5rem]">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-[40rem] text-center"
        >
          <h2 className="text-[1.75rem] leading-[1.15] text-foreground sm:text-[2.75rem]">
            We work with manufacturers
            <br />
            who are serious about growth.
          </h2>
          <p className="mt-6 text-[1.0625rem] leading-[1.8] text-[hsl(var(--quiet))]" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
            We take on a limited number of engagements each quarter — not as a gimmick, but because deep work requires focus. If you are ready to build a real sales system, let us talk.
          </p>
          <a
            href="https://wa.me/918950015718?text=Hi%20MachineDX%2C%20I%27d%20like%20to%20book%20a%20free%20system%20audit."
            target="_blank"
            rel="noreferrer"
            className="btn-spine mt-10 w-full cursor-pointer justify-center px-10 py-4 text-base sm:w-auto"
          >
            Book Your Free System Audit
            <ArrowRight size={16} />
          </a>
          <p className="mt-4 text-[0.8125rem] text-[hsl(var(--faint))]" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
            Free. 45 minutes. Written audit report included.
          </p>
          <p className="mt-8 text-sm text-[hsl(var(--faint))]" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
            Prefer WhatsApp? <a href="https://wa.me/918950015718" className="text-primary hover-underline">Message us directly →</a>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
