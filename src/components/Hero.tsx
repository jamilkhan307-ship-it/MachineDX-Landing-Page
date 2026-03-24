import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden px-4 pt-20 sm:pt-24">
      <div
        className="absolute left-1/2 top-1/2 h-[20rem] w-[20rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-10 blur-[120px] sm:h-[28rem] sm:w-[28rem]"
        style={{ background: "radial-gradient(circle, hsl(var(--primary) / 0.6), transparent 72%)" }}
      />
      
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)`,
          backgroundSize: '4rem 4rem',
          maskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)'
        }}
      />

      <div className="section-container relative z-10 flex w-full justify-center">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="section-label text-primary">Manufacturing Growth Systems</p>
          <h1 className="mt-4 text-[1.75rem] leading-[1.15] text-foreground sm:mt-6 sm:text-6xl lg:text-[4rem]">
            Most manufacturers have
            <br />
            a great product.
            <br />
            And a broken pipeline.
          </h1>
          <p className="section-subtext mx-auto mt-4 max-w-[32.5rem] text-[0.95rem] sm:mt-6 sm:text-[1.125rem]">
            We build the digital infrastructure that connects your manufacturing capability to the buyers actively looking for it. No guesswork. No generic marketing. Just systems that work.
          </p>
          <div className="mt-8 flex flex-col items-center sm:mt-10">
            <button
              onClick={() => scrollTo("contact")}
              className="btn-spine w-full cursor-pointer px-6 py-3.5 text-sm sm:w-auto sm:px-8 sm:py-4 sm:text-base"
            >
              Get Your Free System Audit
              <ArrowRight size={16} />
            </button>
            <p className="mt-3 text-xs text-[hsl(var(--faint))]" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
              45 minutes. Written report. No commitment.
            </p>
          </div>
        </motion.div>
      </div>

    </section>
  );
};

export default Hero;
