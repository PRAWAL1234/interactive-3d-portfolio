import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const EXPERIENCES = [
  {
    id: "skillheed",
    role: "Web Developer",
    company: "Marcadors",
    period: "2024",
    description:
      "Delivered real-time chat/notifications using Socket.io and WebRTC, sustaining 1000+ concurrency with sub-second delivery under load. Live Stream Chat App — Node.js, Socket.io, Kafka, WebRTC: Group/private chat, presence, typing, receipts; 1000+ users; 1:1 video calling; resilient reconnection strategies.",
  },
  {
    id: "edurom",
    role: "SDE - 1 Frontend",
    company: "Mynx softwares",
    period: "2026",
    description:
      "Accelerated clinical workflows across 25+ EMR modules, reducing clinician task completion time by 32%, by architecting modular patient intake, scheduling, and documentation features in React.js, React Native, and TypeScrip",
  },
];

export const ExperienceSection = () => {
  const containerRef = useRef(null);

  // Scroll tracking for the timeline line fill
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 75%"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.2, 1], [0.3, 0.9, 1]);

  return (
    <section
      ref={containerRef}
      id="experience"
      className="relative w-full pt-16 pb-24 sm:pt-20 sm:pb-32 flex flex-col justify-center select-none overflow-hidden bg-[#08090d]/90 backdrop-blur-md z-10"
    >
      {/* 1. Atmospheric Ambient Radial Lighting matching reference */}
      <div className="absolute top-1/4 -left-32 w-[420px] h-[420px] bg-teal-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-1/3 -right-32 w-[450px] h-[450px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-[520px] h-[280px] bg-teal-500/5 rounded-full blur-[140px] pointer-events-none" />

      {/* 2. Top Title Section */}
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 text-center mb-16 sm:mb-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center justify-center gap-1 sm:gap-2"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-200 leading-tight">
            My career &
          </h2>
          <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#38e1b2] drop-shadow-[0_0_35px_rgba(56,225,178,0.4)] leading-tight">
            experience
          </span>
        </motion.div>
      </div>

      {/* 3. Main Timeline Layout: 2 Columns split by glowing vertical line */}
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
        <div className="relative flex flex-col gap-16 sm:gap-24 lg:gap-28">
          {/* Vertical Dividing Timeline Line (Centered on Desktop) */}
          <div className="hidden lg:block absolute left-1/2 top-4 bottom-4 -translate-x-1/2 w-[1.5px] bg-slate-800 pointer-events-none">
            {/* Animated glowing fill line based on scroll */}
            <motion.div
              style={{ height: lineHeight, opacity: glowOpacity }}
              className="w-full bg-gradient-to-b from-[#38e1b2] via-[#2dd4bf] to-[#38e1b2] shadow-[0_0_12px_#38e1b2]"
            />
          </div>

          {/* Experience Items */}
          {EXPERIENCES.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-14"
            >
              {/* LEFT SIDE: Role, Company & Year */}
              <div className="w-full lg:w-1/2 flex items-baseline justify-between lg:pr-14">
                <div className="flex flex-col items-start pr-4">
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-snug group-hover:text-white transition-colors">
                    {item.role}
                  </h3>
                  <span className="text-base sm:text-lg md:text-xl font-semibold text-[#38e1b2] tracking-wide mt-1.5 transition-colors">
                    {item.company}
                  </span>
                </div>

                <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-300 tracking-tight shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:text-white">
                  {item.period}
                </div>
              </div>

              {/* TIMELINE NODE DOT (Desktop only, positioned at center line) */}
              <div className="hidden lg:flex absolute left-1/2 top-3 -translate-x-1/2 items-center justify-center pointer-events-none z-20">
                <div className="w-3.5 h-3.5 rounded-full bg-[#09090b] border-2 border-[#38e1b2] shadow-[0_0_10px_#38e1b2] transition-transform duration-300 group-hover:scale-125" />
              </div>

              {/* RIGHT SIDE: Detailed Description */}
              <div className="w-full lg:w-1/2 lg:pl-14">
                <p className="text-sm sm:text-base md:text-lg text-slate-300 font-normal leading-relaxed tracking-normal transition-colors duration-300 group-hover:text-slate-100">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
