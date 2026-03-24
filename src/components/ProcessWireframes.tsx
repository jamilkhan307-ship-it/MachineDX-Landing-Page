import { motion } from "framer-motion";

/** Phase 01 — Scanning wireframe grid with pulsing red pain points */
export const WireframeIdentification = () => (
  <div className="relative w-full aspect-square flex items-center justify-center overflow-hidden rounded-2xl"
    style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)" }}>
    
    {/* Rotating wireframe cube */}
    <div className="relative" style={{ perspective: "600px" }}>
      <motion.div
        animate={{ rotateX: [15, 25, 15], rotateY: [0, 360] }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        className="relative"
        style={{ transformStyle: "preserve-3d", width: "140px", height: "140px" }}
      >
        {/* Cube faces */}
        {[
          { transform: "translateZ(70px)", opacity: 0.3 },
          { transform: "translateZ(-70px)", opacity: 0.15 },
          { transform: "rotateY(90deg) translateZ(70px)", opacity: 0.2 },
          { transform: "rotateY(-90deg) translateZ(70px)", opacity: 0.2 },
          { transform: "rotateX(90deg) translateZ(70px)", opacity: 0.15 },
          { transform: "rotateX(-90deg) translateZ(70px)", opacity: 0.25 },
        ].map((face, i) => (
          <div key={i} className="absolute inset-0" style={{
            transform: face.transform,
            border: `1px solid hsl(0 72% 51% / ${face.opacity})`,
            background: `hsl(0 72% 51% / 0.03)`,
          }}>
            {/* Grid lines inside each face */}
            <div className="absolute inset-0" style={{
              backgroundImage: `
                linear-gradient(hsl(0 72% 51% / 0.1) 1px, transparent 1px),
                linear-gradient(90deg, hsl(0 72% 51% / 0.1) 1px, transparent 1px)`,
              backgroundSize: "28px 28px",
            }} />
          </div>
        ))}
      </motion.div>
    </div>

    {/* Scanning line */}
    <motion.div
      className="absolute left-[15%] right-[15%] h-[1px]"
      style={{ background: "linear-gradient(90deg, transparent, hsl(0 72% 51% / 0.8), transparent)" }}
      animate={{ top: ["20%", "80%", "20%"] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    />

    {/* Pulsing pain points */}
    {[
      { top: "30%", left: "35%" },
      { top: "55%", left: "60%" },
      { top: "70%", left: "40%" },
    ].map((pos, i) => (
      <motion.div
        key={i}
        className="absolute w-2 h-2 rounded-full"
        style={{
          ...pos,
          background: "hsl(0 72% 51%)",
          boxShadow: "0 0 12px hsl(0 72% 51% / 0.8)",
        }}
        animate={{ scale: [1, 1.8, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.4 }}
      />
    ))}

    {/* Corner accents */}
    <div className="absolute top-3 left-3 w-4 h-4 border-t border-l" style={{ borderColor: "hsl(0 72% 51% / 0.3)" }} />
    <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r" style={{ borderColor: "hsl(0 72% 51% / 0.3)" }} />
    <span className="absolute bottom-3 left-3 mono-label !text-[8px]" style={{ color: "hsl(0 72% 51% / 0.5)" }}>SCAN ACTIVE</span>
  </div>
);

/** Phase 02 — Digital twin wireframe blueprint with flowing data */
export const WireframeArchitecture = () => (
  <div className="relative w-full aspect-square flex items-center justify-center overflow-hidden rounded-2xl"
    style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)" }}>
    
    {/* Rotating wireframe structure */}
    <div className="relative" style={{ perspective: "800px" }}>
      <motion.div
        animate={{ rotateY: [0, 360], rotateX: [10, 20, 10] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="relative"
        style={{ transformStyle: "preserve-3d", width: "160px", height: "120px" }}
      >
        {/* Wireframe factory floor planes */}
        {[0, 40, 80].map((z, i) => (
          <div key={i} className="absolute" style={{
            width: "160px", height: "120px",
            transform: `translateZ(${z - 40}px)`,
            border: "1px solid rgba(var(--spine-glow-rgb), 0.2)",
            background: `rgba(var(--spine-glow-rgb), 0.02)`,
          }}>
            <div className="absolute inset-0" style={{
              backgroundImage: `
                linear-gradient(rgba(var(--spine-glow-rgb), 0.08) 1px, transparent 1px),
                linear-gradient(90deg, rgba(var(--spine-glow-rgb), 0.08) 1px, transparent 1px)`,
              backgroundSize: "20px 20px",
            }} />
          </div>
        ))}

        {/* Vertical pillars connecting planes */}
        {[
          { left: 0, top: 0 },
          { left: "100%", top: 0 },
          { left: 0, top: "100%" },
          { left: "100%", top: "100%" },
        ].map((pos, i) => (
          <motion.div key={i} className="absolute" style={{
            left: pos.left, top: pos.top, width: "1px", height: "80px",
            background: `rgba(var(--spine-glow-rgb), 0.3)`,
            transform: "rotateX(90deg)",
            transformOrigin: "top",
          }} />
        ))}
      </motion.div>
    </div>

    {/* Data flow particles */}
    {[0, 1, 2, 3, 4].map((i) => (
      <motion.div
        key={i}
        className="absolute w-1 h-1 rounded-full bg-primary"
        style={{ boxShadow: "0 0 6px rgba(var(--spine-glow-rgb), 0.8)" }}
        animate={{
          x: ["-60px", "60px"],
          y: [`${-30 + i * 15}px`, `${-20 + i * 12}px`, `${-30 + i * 15}px`],
          opacity: [0, 1, 1, 0],
        }}
        transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.4, ease: "linear" }}
      />
    ))}

    {/* Connector lines radiating from center */}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
      <motion.div
        key={deg}
        className="absolute"
        style={{
          width: "50px", height: "1px",
          left: "50%", top: "50%",
          background: `linear-gradient(90deg, rgba(var(--spine-glow-rgb), 0.3), transparent)`,
          transform: `rotate(${deg}deg)`,
          transformOrigin: "left center",
        }}
        animate={{ opacity: [0.2, 0.6, 0.2] }}
        transition={{ duration: 2, repeat: Infinity, delay: deg / 360 }}
      />
    ))}

    <div className="absolute top-3 left-3 w-4 h-4 border-t border-l" style={{ borderColor: "var(--glass-highlight)" }} />
    <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r" style={{ borderColor: "var(--glass-highlight)" }} />
    <span className="absolute bottom-3 left-3 mono-label !text-[8px] text-primary/50">BLUEPRINT v2.4</span>
  </div>
);

/** Phase 03 — High-speed wireframe turbine/gauge spinning */
export const WireframePerformance = () => (
  <div className="relative w-full aspect-square flex items-center justify-center overflow-hidden rounded-2xl"
    style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)" }}>
    
    {/* Outer ring */}
    <motion.div
      animate={{ rotate: [0, 360] }}
      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      className="absolute"
      style={{ width: "180px", height: "180px" }}
    >
      <svg viewBox="0 0 180 180" className="w-full h-full">
        <circle cx="90" cy="90" r="85" fill="none" stroke="rgba(var(--spine-glow-rgb), 0.15)" strokeWidth="1" />
        <circle cx="90" cy="90" r="85" fill="none" stroke="rgba(var(--spine-glow-rgb), 0.5)" strokeWidth="1.5"
          strokeDasharray="20 15" />
        {/* Tick marks */}
        {Array.from({ length: 24 }).map((_, i) => {
          const angle = (i * 15 * Math.PI) / 180;
          const x1 = 90 + 78 * Math.cos(angle);
          const y1 = 90 + 78 * Math.sin(angle);
          const x2 = 90 + 85 * Math.cos(angle);
          const y2 = 90 + 85 * Math.sin(angle);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
            stroke={`rgba(var(--spine-glow-rgb), ${i % 3 === 0 ? 0.5 : 0.2})`} strokeWidth={i % 3 === 0 ? 1.5 : 0.5} />;
        })}
      </svg>
    </motion.div>

    {/* Inner wireframe turbine blades */}
    <motion.div
      animate={{ rotate: [0, -360] }}
      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      className="absolute"
      style={{ width: "120px", height: "120px" }}
    >
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <div key={deg} className="absolute inset-0" style={{ transform: `rotate(${deg}deg)` }}>
          <div className="mx-auto" style={{
            width: "2px", height: "50px",
            background: `linear-gradient(180deg, rgba(var(--spine-glow-rgb), 0.6), transparent)`,
            boxShadow: "0 0 4px rgba(var(--spine-glow-rgb), 0.3)",
          }} />
        </div>
      ))}
    </motion.div>

    {/* Center hub */}
    <div className="absolute w-8 h-8 rounded-full flex items-center justify-center" style={{
      border: "1.5px solid rgba(var(--spine-glow-rgb), 0.5)",
      background: "rgba(var(--spine-glow-rgb), 0.05)",
    }}>
      <motion.div
        className="w-3 h-3 rounded-full bg-primary"
        style={{ boxShadow: "0 0 15px rgba(var(--spine-glow-rgb), 0.8)" }}
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
    </div>

    {/* Speed arc */}
    <motion.div className="absolute" style={{ width: "200px", height: "200px" }}>
      <svg viewBox="0 0 200 200" className="w-full h-full">
        <motion.circle cx="100" cy="100" r="95" fill="none"
          stroke="rgba(var(--spine-glow-rgb), 0.4)" strokeWidth="2"
          strokeDasharray="150 450"
          strokeLinecap="round"
          animate={{ strokeDashoffset: [0, -600] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
      </svg>
    </motion.div>

    <div className="absolute top-3 left-3 w-4 h-4 border-t border-l" style={{ borderColor: "var(--glass-highlight)" }} />
    <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r" style={{ borderColor: "var(--glass-highlight)" }} />
    <span className="absolute bottom-3 left-3 mono-label !text-[8px] text-primary/50">RPM OPTIMAL</span>
  </div>
);
