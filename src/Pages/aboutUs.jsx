import Lanyard from "../components/Lanyard";
import { TextGenerateEffect } from "../components/ui/text-generate-effect";
import React from "react";
import { AnimatePresence, motion } from "motion/react";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import DeveloperModel from "../components/DeveloperModel";
import { ChevronUp, ChevronDown } from "lucide-react";

export function CanvasRevealEffectDemo() {
  const [activeSection, setActiveSection] = React.useState("frontend");
  const [hoveredSection, setHoveredSection] = React.useState(null);

  // If hovering an item, show that one; otherwise default to active selection
  const current = hoveredSection || activeSection;
  const isFrontend = current === "frontend";
  const isBackend = current === "backend";

  return (
    <div
      id="what-i-do"
      className="relative w-full h-full min-h-screen flex flex-col justify-center overflow-hidden select-none"
    >
      {/* Atmospheric Ambient Radial Lighting matching reference */}
      <div className="absolute top-12 -left-24 w-[420px] h-[420px] bg-teal-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/4 -right-24 w-[450px] h-[450px] bg-purple-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-8 left-1/3 w-[360px] h-[360px] bg-pink-500/10 rounded-full blur-[130px] pointer-events-none" />

      {/* Main 3-Column Layout: Left (WHAT I DO) | Middle (3D Developer typing) | Right (HUD Box) */}
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-4 relative z-10">
        {/* 1. LEFT COLUMN: WHAT I DO (Large bold stacked typography matching screenshot) */}
        <div className="w-full lg:w-3/12 flex flex-col items-center lg:items-start text-center lg:text-left select-none z-20 pl-0 lg:pl-2">
          <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[6.5rem] font-black tracking-tight leading-[0.88] text-white">
            WHAT
            <div className="text-white mt-1">
              I <span className="text-[#38e1b2]">DO</span>
            </div>
          </h2>
        </div>

        {/* 2. MIDDLE COLUMN: 3D Typing Developer on Chair & Desk */}
        <div className="w-full lg:w-5/12 flex items-center justify-center z-10 my-4 lg:my-0">
          <DeveloperModel />
        </div>

        {/* 3. RIGHT COLUMN: Interactive HUD Box (Frontend & Backend) */}
        <div className="w-full lg:w-4/12 flex justify-center lg:justify-end z-20">
          <div className="relative w-full max-w-xl bg-[#0b0c10]/80 backdrop-blur-md border border-dashed border-white/20 p-5 sm:p-7 select-none transition-all shadow-2xl">
            {/* HUD Corner Brackets */}
            <span className="absolute -top-[3px] -left-[3px] w-4 h-4 border-t-2 border-l-2 border-white pointer-events-none" />
            <span className="absolute -top-[3px] -right-[3px] w-4 h-4 border-t-2 border-r-2 border-white pointer-events-none" />
            <span className="absolute -bottom-[3px] -left-[3px] w-4 h-4 border-b-2 border-l-2 border-white pointer-events-none" />
            <span className="absolute -bottom-[3px] -right-[3px] w-4 h-4 border-b-2 border-r-2 border-white pointer-events-none" />

            {/* HUD Side Ticks */}
            <span className="absolute top-1/2 -translate-y-1/2 -left-[6px] w-2.5 h-[2px] bg-white pointer-events-none" />
            <span className="absolute top-1/2 -translate-y-1/2 -right-[6px] w-2.5 h-[2px] bg-white pointer-events-none" />

            {/* FRONTEND Section */}
            <div
              onMouseEnter={() => setHoveredSection("frontend")}
              onMouseLeave={() => setHoveredSection(null)}
              onClick={() =>
                setActiveSection(activeSection === "frontend" ? "" : "frontend")
              }
              className="relative rounded-lg overflow-hidden p-5 sm:p-6 transition-all duration-300 cursor-pointer group"
            >
              {/* CanvasRevealEffect on hover */}
              <AnimatePresence>
                {hoveredSection === "frontend" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
                  >
                    <CanvasRevealEffect
                      animationSpeed={3.5}
                      containerClassName="bg-emerald-950/60"
                      colors={[
                        [16, 185, 129],
                        [52, 211, 153],
                        [110, 231, 183],
                      ]}
                      dotSize={2}
                    />
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-[0.5px]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/80" />
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="relative z-10">
                {/* Header row */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-wider">
                      FRONTEND
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-400 font-medium tracking-wide mt-1">
                      Building Interactive UIs
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    {/* Chevron button */}
                    <div className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center border border-white/20 rounded bg-white/5 text-neutral-300 group-hover:border-white/40 group-hover:text-white transition-colors">
                      {isFrontend ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Expandable Body */}
                <motion.div
                  initial={false}
                  animate={{
                    height: isFrontend ? "auto" : 0,
                    opacity: isFrontend ? 1 : 0,
                  }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="text-xs sm:text-sm text-neutral-300 font-normal leading-relaxed mt-3 max-w-xl">
                    Crafting performant, responsive interfaces with modern
                    frameworks. From SPAs to micro-frontends, I deliver
                    pixel-perfect experiences.
                  </p>

                  <div className="mt-4 pt-1">
                    <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-widest block mb-2">
                      Skillset &amp; tools
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "React.js",
                        "Next.js",
                        "TypeScript",
                        "JavaScript",
                        "HTML5",
                        "CSS3",
                      ].map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-neutral-900/90 border border-neutral-700/80 hover:border-neutral-500 rounded-full text-xs text-neutral-200 font-medium transition-colors shadow-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Divider Line */}
            <div className="border-t border-dashed border-white/15 my-2" />

            {/* BACKEND Section */}
            <div
              onMouseEnter={() => setHoveredSection("backend")}
              onMouseLeave={() => setHoveredSection(null)}
              onClick={() =>
                setActiveSection(activeSection === "backend" ? "" : "backend")
              }
              className="relative rounded-lg overflow-hidden p-5 sm:p-6 transition-all duration-300 cursor-pointer group"
            >
              {/* CanvasRevealEffect on hover */}
              <AnimatePresence>
                {hoveredSection === "backend" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
                  >
                    <CanvasRevealEffect
                      animationSpeed={3}
                      containerClassName="bg-purple-950/60"
                      colors={[
                        [236, 72, 153],
                        [232, 121, 249],
                      ]}
                      dotSize={2}
                    />
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-[0.5px]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/80" />
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="relative z-10">
                {/* Header row */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-wider">
                      BACKEND
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-400 font-medium tracking-wide mt-1">
                      Scalable Server Architecture
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    {/* Chevron button */}
                    <div className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center border border-white/20 rounded bg-white/5 text-neutral-300 group-hover:border-white/40 group-hover:text-white transition-colors">
                      {isBackend ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Expandable Body */}
                <motion.div
                  initial={false}
                  animate={{
                    height: isBackend ? "auto" : 0,
                    opacity: isBackend ? 1 : 0,
                  }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="text-xs sm:text-sm text-neutral-300 font-normal leading-relaxed mt-3 max-w-xl">
                    Designing robust APIs and microservices. From CMS platforms
                    to complex business logic, I build backends that scale.
                  </p>

                  <div className="mt-4 pt-1">
                    <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-widest block mb-2">
                      Skillset &amp; tools
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "Node.js",
                        "Express.js",
                        "MongoDB",
                        "PostgreSQL",
                        "REST APIs",
                        "Docker",
                      ].map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-neutral-900/90 border border-neutral-700/80 hover:border-neutral-500 rounded-full text-xs text-neutral-200 font-medium transition-colors shadow-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export const AboutUs = () => {
  const words = `I’m a software engineer with 2 years of experience building web and mobile applications from idea to production. I work across the full stack, creating responsive interfaces with React.js, Next.js, and TypeScript, cross-platform mobile apps with React Native, and scalable backends with Node.js, Express, and MongoDB. I enjoy learning new technologies quickly and turning ideas into clean, reliable products people love to use. Right now, I’m focused on AI agents and automation, building smarter apps that make everyday work simpler.`;

  return (
    <section
      id="about"
      className="bg-transparent flex flex-col w-full relative scroll-mt-20 md:scroll-mt-28"
    >
      {/* Hero / Intro with Lanyard & About Me */}
      <div className="flex flex-col md:flex-row relative w-full min-h-screen items-center justify-center px-6 sm:px-10 md:pl-24 md:pr-12 lg:pl-32 lg:pr-16 xl:pr-24 gap-8 md:gap-10 pt-24 sm:pt-28 pb-16 md:py-24 overflow-hidden">
        {/* Interactive 3D Lanyard Card */}
        <div className="w-full md:w-5/12 h-[340px] sm:h-[420px] md:h-[75vh] lg:h-[85vh] flex items-center justify-center relative z-10 shrink-0">
          <Lanyard
            frontImage="/lanyard-front.jpg"
            imageFit="cover"
            cardColor="#ffffff"
            orientation="portrait"
            finish="glossy"
            cornerRadius={0.3}
            size={0.5}
            anchor="center"
            strapLength={0.5}
            strapColor="#111111"
            strapWidth={0.65}
            metal="silver"
            gravity={1}
            damping={0.5}
            elasticity={0.5}
            breeze={0.5}
            interactive
            intro
          />
        </div>

        {/* Text Content */}
        <div className="w-full md:w-7/12 flex flex-col items-center md:items-start justify-center gap-3 sm:gap-4 z-20 text-center md:text-left px-2 sm:px-4 md:px-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#f8fafc] tracking-tight leading-none mb-1 sm:mb-2">
            About Me
          </h2>
          <div className="text-sm sm:text-base md:text-lg text-[#94a3b8] font-medium leading-relaxed max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl tracking-normal">
            <TextGenerateEffect words={words} />
          </div>
        </div>
      </div>

      {/* WHAT I DO 3D Section with React Bits ScrollExpand */}
      <div id="what-i-do-container" className="w-full relative mb-20">
        <CanvasRevealEffectDemo />
      </div>
    </section>
  );
};
