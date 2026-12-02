import { useState, useEffect, useMemo, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import OrbitImages from "../components/OrbitImages";
import {
  Star,
  GitFork,
  Sparkles,
  ArrowUpRight,
  X,
  CheckCircle2,
} from "lucide-react";
import { GithubIcon } from "../components/SocialSidebar";

const INITIAL_PROJECTS = [
  {
    id: "ai-chatbot",
    title: "Next.js AI Chatbot & Studio",
    category: "Next.js",
    badge: "Next.js 15 App",
    description:
      "Full-featured AI platform built with Next.js App Router and the Vercel AI SDK. Features real-time streaming tokens, generative UI cards, multi-model switching, and auth persistence.",
    highlights: [
      "Real-time token streaming & generative UI",
      "Multi-provider LLM switching (OpenAI & Anthropic)",
      "Session history persistence with PostgreSQL",
    ],
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80",
    stars: "12.8k",
    forks: "3.4k",
    tags: ["Next.js 15", "React 19", "Vercel AI SDK", "TypeScript", "Tailwind"],
    githubUrl: "https://github.com/vercel/ai-chatbot",
    liveUrl: "https://chat.vercel.ai",
    accent: "#38e1b2",
  },
  {
    id: "commerce",
    title: "Next.js High-Perf Commerce",
    category: "Next.js",
    badge: "Next.js 15 Store",
    description:
      "Headless enterprise modern e-commerce storefront powered by Shopify API and React Server Components. Sub-50ms instant page navigations, predictive search, and cart drawers.",
    highlights: [
      "Instant edge navigation & optimistic UI",
      "Shopify GraphQL engine integration",
      "Dynamic responsive drawer cart & checkout",
    ],
    image:
      "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&auto=format&fit=crop&q=80",
    stars: "16.4k",
    forks: "4.8k",
    tags: ["Next.js 15", "React 19", "Shopify API", "TypeScript", "Tailwind"],
    githubUrl: "https://github.com/vercel/commerce",
    liveUrl: "https://demo.vercel.store",
    accent: "#38bdf8",
  },
  {
    id: "r3f-canvas",
    title: "React Three Fiber 3D Studio",
    category: "React",
    badge: "React 19 3D WebGL",
    description:
      "Interactive 3D web experience with spatial audio, dynamic shaders, and real-time physics. Builds declarative Three.js scene graphs with GPU post-processing and GLTF asset pipelines.",
    highlights: [
      "60 FPS WebGL rendering with R3F & Drei",
      "Custom GLSL lighting and bloom post-effects",
      "Interactive physics & camera raycasting",
    ],
    image:
      "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=800&auto=format&fit=crop&q=80",
    stars: "26.7k",
    forks: "2.1k",
    tags: ["React 19", "Three.js", "R3F", "GLSL Shaders", "GLTF"],
    githubUrl: "https://github.com/pmndrs/react-three-fiber",
    liveUrl: "https://docs.pmnd.rs/react-three-fiber",
    accent: "#c084fc",
  },
  {
    id: "tremor-analytics",
    title: "Modern Analytics Dashboard",
    category: "Next.js",
    badge: "Next.js BI Dashboard",
    description:
      "Composable React & Next.js dashboard framework for data visualization. Features interactive conversion funnel charts, KPI metric cards, workspace filtering, and dark mode.",
    highlights: [
      "Interactive time-series charts & metrics",
      "Multi-tenant workspace analytics filtering",
      "Composable UI cards with dark theme engine",
    ],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80",
    stars: "15.5k",
    forks: "980",
    tags: ["Next.js", "React 19", "Tremor UI", "Recharts", "Tailwind"],
    githubUrl: "https://github.com/tremorlabs/tremor",
    liveUrl: "https://tremor.so",
    accent: "#60a5fa",
  },
  {
    id: "shadcn-ui-studio",
    title: "Next.js Design System UI",
    category: "Next.js",
    badge: "Next.js Design System",
    description:
      "Customizable accessible design system built on Radix UI primitives. Features 100% WAI-ARIA compliance, keyboard navigation, animated popovers, and zero-runtime styling.",
    highlights: [
      "100% WAI-ARIA accessibility compliance",
      "Radix UI primitives & fluid micro-interactions",
      "Dynamic color palettes & CSS variable tokens",
    ],
    image:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80",
    stars: "78.2k",
    forks: "7.1k",
    tags: ["Next.js 15", "Radix UI", "Tailwind", "TypeScript", "Motion"],
    githubUrl: "https://github.com/shadcn-ui/ui",
    liveUrl: "https://ui.shadcn.com",
    accent: "#34d399",
  },
  {
    id: "uniswap-interface",
    title: "React Web3 Crypto Swap Interface",
    category: "React",
    badge: "React 19 Web3 DEX",
    description:
      "Decentralized liquidity and multi-chain crypto token swap interface. Built with React, Web3 provider hooks, automated token routing math, and adaptive wallet drawer.",
    highlights: [
      "Multi-chain decentralized token routing",
      "Automated slippage guard & gas estimator",
      "Ethers.js & Wagmi reactive wallet hooks",
    ],
    image:
      "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&auto=format&fit=crop&q=80",
    stars: "5.8k",
    forks: "3.6k",
    tags: ["React 19", "TypeScript", "Ethers.js", "Wagmi", "Web3"],
    githubUrl: "https://github.com/Uniswap/interface",
    liveUrl: "https://app.uniswap.org",
    accent: "#f472b6",
  },
];

export const WorkSection = () => {
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter] = useState("ALL");
  const sectionRef = useRef(null);

  // Fetch live GitHub stars and forks from GitHub API
  useEffect(() => {
    let isMounted = true;
    async function fetchLiveRepoStats() {
      try {
        const res = await fetch(
          "https://api.github.com/search/repositories?q=topic:react+topic:nextjs+stars:>6000&sort=stars&order=desc&per_page=6",
        );
        if (!res.ok) return;
        const data = await res.json();
        if (data?.items?.length && isMounted) {
          setProjects((prev) =>
            prev.map((proj, i) => {
              const live = data.items[i];
              if (!live) return proj;
              return {
                ...proj,
                stars:
                  live.stargazers_count > 1000
                    ? `${(live.stargazers_count / 1000).toFixed(1)}k`
                    : String(live.stargazers_count),
                forks:
                  live.forks_count > 1000
                    ? `${(live.forks_count / 1000).toFixed(1)}k`
                    : String(live.forks_count),
              };
            }),
          );
        }
      } catch {
        // Fallback remains INITIAL_PROJECTS
      }
    }

    fetchLiveRepoStats();
    return () => {
      isMounted = false;
    };
  }, []);

  // Close modal on Escape key
  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "ALL") return projects;
    return projects.filter((p) => p.category === activeFilter);
  }, [projects, activeFilter]);

  // Images formatted for OrbitImages
  const orbitImages = useMemo(() => {
    return filteredProjects.map((p) => ({
      src: p.image,
      alt: p.title,
    }));
  }, [filteredProjects]);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative w-full pt-20 pb-28 sm:pt-24 sm:pb-36 flex flex-col justify-center select-none overflow-hidden bg-[#08090d]/95 backdrop-blur-md z-10"
    >
      {/* 1. Atmospheric Radial Glows matching reference aesthetic */}
      <div className="absolute top-1/6 -left-36 w-[450px] h-[450px] bg-teal-500/10 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute top-1/2 -right-36 w-[480px] h-[480px] bg-cyan-500/10 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[580px] h-[300px] bg-purple-500/5 rounded-full blur-[160px] pointer-events-none" />

      {/* 2. Section Header with smooth entrance */}
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 text-center mb-8 sm:mb-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center justify-center gap-3"
        >
          {/* Subtle Category Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-bold tracking-[0.22em] uppercase shadow-[0_0_20px_rgba(45,212,191,0.2)]">
            <Sparkles className="w-3.5 h-3.5 text-teal-400" />
            <span>FEATURED PROJECTS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Projects &{" "}
            <span className="text-[#38e1b2] drop-shadow-[0_0_35px_rgba(56,225,178,0.45)]">
              Repositories
            </span>
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-slate-400 max-w-2xl font-normal leading-relaxed">
            Curated production-grade Full stack applications built with{" "}
            <span className="text-white font-medium">React</span> and{" "}
            <span className="text-white font-medium">Next.js</span>. Click any
            orbiting image to inspect detailed project architecture.
          </p>
        </motion.div>
      </div>

      {/* 3. OrbitImages Interactive 3D Showcase */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full flex flex-col items-center justify-center min-h-[480px] sm:min-h-[540px] md:min-h-[600px]"
        >
          {/* ORBIT IMAGES CONTAINER */}
          <div className="w-full max-w-[960px] h-[360px] sm:h-[420px] md:h-[480px] relative flex items-center justify-center">
            <OrbitImages
              images={orbitImages}
              shape="ellipse"
              radiusX={340}
              radiusY={125}
              rotation={-12}
              duration={34}
              itemSize={135}
              depth={0.85}
              showPath={true}
              pathColor="rgba(56, 225, 178, 0.3)"
              pathWidth={1.5}
              pathDash={5}
              itemRadius={16}
              hoverScale={1.22}
              hoverSpeed={0.2}
              draggable={true}
              clickToFront={true}
              paused={!!selectedProject}
              onItemClick={(index) => {
                setSelectedProject(filteredProjects[index]);
              }}
              centerContent={
                /* RADAR TARGET CENTERPIECE inside Orbit */
                <motion.div
                  key="radar-prompt"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="relative flex flex-col items-center justify-center p-6 text-center select-none pointer-events-auto cursor-pointer group"
                >
                  {/* Futuristic pulsing orbital circle */}
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center border border-[#38e1b2]/30 bg-[#38e1b2]/5 shadow-[0_0_35px_rgba(56,225,178,0.15)] group-hover:scale-110 group-hover:border-[#38e1b2]/60 group-hover:shadow-[0_0_45px_rgba(56,225,178,0.35)] transition-all duration-300">
                    <div className="absolute inset-2 rounded-full border border-dashed border-[#38e1b2]/40 animate-[spin_14s_linear_infinite]" />
                    <Sparkles className="w-7 h-7 sm:w-8 sm:h-8 text-[#38e1b2] animate-pulse" />
                  </div>

                  <div className="mt-3.5 flex flex-col items-center gap-1">
                    <span className="text-xs sm:text-sm font-bold tracking-widest text-[#38e1b2] uppercase drop-shadow-[0_0_10px_rgba(56,225,178,0.5)]">
                      Click Any Project
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">
                      to inspect live architecture & details ✦
                    </span>
                  </div>
                </motion.div>
              }
            />
          </div>
        </motion.div>
      </div>

      {/* 4. High-Priority Project Details Modal with Blurred Backdrop (Portal) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <motion.div
                key="project-modal-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setSelectedProject(null)}
                className="fixed inset-0 z-[999] flex items-center justify-center p-4 sm:p-6 bg-[#04060c]/75 backdrop-blur-md"
              >
                <motion.div
                  key={selectedProject.id}
                  initial={{ opacity: 0, scale: 0.9, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: 12 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-[460px] max-h-[88vh] overflow-y-auto p-6 sm:p-7 rounded-2xl bg-[#0a0d16]/95 border border-white/20 backdrop-blur-2xl shadow-[0_25px_80px_rgba(0,0,0,0.95)] text-left flex flex-col gap-3.5 select-none"
                >
                  {/* Cyberpunk corner bracket accents */}
                  <span className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#38e1b2] rounded-tl-2xl pointer-events-none" />
                  <span className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#38e1b2] rounded-tr-2xl pointer-events-none" />
                  <span className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#38e1b2] rounded-bl-2xl pointer-events-none" />
                  <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#38e1b2] rounded-br-2xl pointer-events-none" />

                  {/* Close button at top right */}
                  <button
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                    className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-all z-30"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  {/* Header row: Category Pill + Stars & Forks */}
                  <div className="flex items-center justify-between pr-9 text-xs">
                    <span className="px-2.5 py-0.5 rounded-full bg-teal-500/15 border border-teal-500/40 text-teal-300 font-bold tracking-wider text-[11px]">
                      {selectedProject.badge || selectedProject.category}
                    </span>
                    <div className="flex items-center gap-3 text-slate-300 font-semibold text-xs">
                      <span className="flex items-center gap-1 text-amber-300">
                        <Star className="w-3.5 h-3.5 fill-amber-300" />
                        {selectedProject.stars}
                      </span>
                      <span className="flex items-center gap-1 text-slate-400">
                        <GitFork className="w-3.5 h-3.5" />
                        {selectedProject.forks}
                      </span>
                    </div>
                  </div>

                  {/* Project Title */}
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-snug">
                    {selectedProject.title}
                  </h3>

                  {/* Detailed Description */}
                  <p className="text-xs sm:text-sm text-slate-300 font-normal leading-relaxed">
                    {selectedProject.description}
                  </p>

                  {/* Key Architecture Highlights */}
                  {selectedProject.highlights?.length ? (
                    <div className="flex flex-col gap-2 my-0.5">
                      {selectedProject.highlights.map((highlight, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 text-xs sm:text-[13px] text-slate-200"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#38e1b2] shrink-0" />
                          <span className="leading-snug">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-2.5 border-t border-white/10">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-[11px] font-medium text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Links: GitHub & Live Demo */}
                  <div className="flex items-center gap-3 pt-2 w-full">
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold tracking-wide border border-white/10 transition-all duration-200 hover:scale-[1.02]"
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>View Code</span>
                    </a>
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#38e1b2] hover:bg-[#2dd4bf] text-black text-xs sm:text-sm font-bold tracking-wide transition-all duration-200 hover:scale-[1.02] shadow-[0_0_15px_rgba(56,225,178,0.35)]"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
};

export default WorkSection;
