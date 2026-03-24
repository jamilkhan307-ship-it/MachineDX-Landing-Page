import BrandWordmark from "@/components/BrandWordmark";

const Footer = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[hsl(var(--line))] bg-background py-16">
      <div className="section-container">
        <div className="grid gap-10 md:grid-cols-3 md:items-start">
          <div>
            <BrandWordmark size="large" className="mb-3" />
            <p className="text-sm leading-[1.8] text-[hsl(var(--quiet))]" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
              Precision Architecture for the Modern Manufacturer
            </p>
          </div>

          <div className="flex flex-wrap gap-6 md:justify-center">
            {[
              { label: "Services", id: "services" },
              { label: "How It Works", id: "process" },
              { label: "Metrics", id: "results" },
              { label: "FAQ", id: "faq" },
              { label: "Privacy Policy", id: "#" },
            ].map((link) => (
              <button
                key={link.label}
                onClick={() => link.id !== "#" && scrollTo(link.id)}
                className="text-sm text-[hsl(var(--quiet))] transition-colors hover:text-foreground"
                style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="space-y-1 md:text-right">
            <p className="text-sm leading-[1.8] text-[hsl(var(--quiet))]" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
              Email: systems@machinedx.com
            </p>
            <p className="text-sm leading-[1.8] text-[hsl(var(--quiet))]" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
              WhatsApp: +91 8950015718
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-[hsl(var(--line))] pt-6 text-center">
          <p className="text-xs text-[hsl(var(--faint))]" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
            © 2026 MachineDX. All rights reserved. Built for manufacturers, by manufacturers.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
