import { motion, useScroll } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import BrandWordmark from "@/components/BrandWordmark";

const navItems = [
  { label: "Services", id: "services" },
  { label: "How It Works", id: "process" },
  { label: "Metrics", id: "results" },
  { label: "FAQ", id: "faq" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <motion.div
        className="h-0.5 origin-left bg-primary"
        style={{ scaleX: scrollYProgress }}
      />

      <div className="border-b border-[hsl(var(--line))] bg-background">
        <div className="section-container flex h-16 items-center justify-between">
          <BrandWordmark size="large" className="h-8 sm:h-12" />

          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="nav-link cursor-pointer"
                style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            onClick={() => scrollTo("contact")}
            className="btn-spine hidden cursor-pointer md:inline-flex"
          >
            Book Free Audit
            <ArrowUpRight size={14} />
          </button>

          <button
            className="text-foreground md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-0 top-[4.125rem] z-40 flex min-h-[calc(100vh-4.125rem)] flex-col bg-background px-6 py-8 md:hidden"
        >
          <div className="flex flex-1 flex-col justify-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="text-left text-3xl text-[hsl(var(--subtle))] transition-colors hover:text-foreground"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {item.label}
              </button>
            ))}
          </div>
          <button
            onClick={() => scrollTo("contact")}
            className="btn-spine w-full cursor-pointer justify-center py-3 text-base"
          >
            Book Free Audit
            <ArrowUpRight size={14} />
          </button>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Header;
