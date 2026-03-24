import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "We are a small-scale manufacturing unit. Do we really need a website or these systems?",
    a: "Most of the business your buyers give to someone else was decided before they ever called you. Today, a procurement manager at an OEM or a Tier-1 company will search online, check your website, review your capability, and shortlist vendors — all before picking up the phone. If you are not visible at that stage, you are not in the running.\n\nA small-scale unit does not need a large marketing budget. It needs the right presence in the right place. A clean website, a clear company profile, and a basic CRM costs a fraction of what one lost order is worth. The question is not whether you can afford to build this. It is whether you can afford not to.",
  },
  {
    q: "How quickly will we see results?",
    a: "CRM and pipeline improvements are visible within the first two weeks. Most clients see measurable lead growth within 45 to 60 days of full system deployment.",
  },
  {
    q: "Do you work with smaller manufacturers?",
    a: "Yes. We work with manufacturers from ₹2 Crore to ₹200 Crore in annual revenue. If you supply to OEMs, Tier-1s, or export markets — this system was designed for your stage of business.",
  },
  {
    q: "What exactly happens in the free audit?",
    a: "A 45-minute session where we review your digital presence, CRM state, and lead pipeline. You receive a written report with specific findings — at no cost, with no obligation to continue.",
  },
  {
    q: "You are a new company. Why should we trust you?",
    a: "That is a fair question and we respect it. Our company is new. Our experience in manufacturing is not. We back every engagement with a free written audit so you can evaluate our thinking before spending a single rupee. That is the only proof we can offer right now — and we think it is the right one.",
  },
  {
    q: "Do we need any technical knowledge?",
    a: "None. We build, configure, and operate everything. You point to the problem. We handle the engineering.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="bg-[hsl(var(--surface))] py-24 sm:py-[6.25rem]">
      <div className="section-container max-w-[42.5rem]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <p className="section-label">Common questions</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <Accordion type="single" collapsible>
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="border-t border-[hsl(var(--line))]"
              >
                <AccordionTrigger className="py-6 text-left text-[1.0625rem] text-foreground hover:no-underline" style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 500 }}>
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 pt-0 text-[0.9375rem] leading-[1.8] text-[hsl(var(--quiet))]" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
                  {faq.a.split("\n\n").map((paragraph) => (
                    <p key={paragraph} className="mb-5 last:mb-0">
                      {paragraph}
                    </p>
                  ))}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
