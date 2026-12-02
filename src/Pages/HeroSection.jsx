import HalftoneReveal from "../components/HalftoneReveal";
import RotatingText from "../components/RotatingText";

export const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative w-full h-screen overflow-hidden flex items-center justify-center select-none bg-transparent"
    >
      {/* 1. ATMOSPHERIC AMBIENT RADIAL LIGHTING (Teal & Purple Glow matching aesthetic) */}
      <div className="absolute -left-32 top-1/4 w-[380px] h-[380px] bg-teal-500/10 rounded-full blur-[130px] pointer-events-none z-[1]" />
      <div className="absolute -right-32 top-1/3 w-[380px] h-[380px] bg-purple-500/10 rounded-full blur-[130px] pointer-events-none z-[1]" />
      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[500px] h-[350px] bg-teal-500/10 rounded-full blur-[140px] pointer-events-none z-[1]" />

      {/* 3. CENTER 3D CHARACTER (Anchored directly in the middle, rising from bottom) */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 z-10 w-[92vw] sm:w-[480px] md:w-[560px] lg:w-[640px] xl:w-[720px] h-[55vh] sm:h-[62vh] md:h-[80vh] lg:h-[86vh] flex items-end justify-center mix-blend-screen overflow-hidden pointer-events-auto">
        <div className="w-full h-full flex items-end justify-center">
          <HalftoneReveal
            src="/hero-portrait.jpg"
            mode="mono"
            shape="dot"
            cellSize={4}
            angle={45}
            inkColor="#a855f7"
            paperColor="transparent"
            revealRadius={220}
            dotScale={1}
            contrast={1.6}
            brightness={0}
            invert={false}
            roughness={0}
            misregistration={0}
            fit="contain"
            accentColor="#a855f7"
            softness={0.6}
            linger={1.2}
            reverse={false}
            wander={false}
            clickBurst
            intro
          />
        </div>
      </div>

      {/* 4. LEFT SIDE CONTENT: Name ("Hello! I'm PRAWAL") */}
      {/* On desktop (md:): Placed on the left of the center character */}
      {/* On mobile: Placed at top-left/top-center */}
      <div className="absolute z-20 left-6 sm:left-12 md:left-20 lg:left-28 xl:left-36 top-[20%] sm:top-[22%] md:top-1/2 md:-translate-y-1/2 flex flex-col items-start text-left pointer-events-auto">
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-teal-400 tracking-wider mb-1 sm:mb-2">
          Hello! I'm
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black uppercase tracking-tight text-white leading-[0.95] drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]">
          PRAWAL
        </h1>
      </div>

      {/* 5. RIGHT SIDE CONTENT: Role ("A Full Stack DEVELOPER / ENGINEER" with RotatingText) */}
      <div className="absolute z-20 right-6 sm:right-12 md:right-20 lg:right-24 xl:right-28 top-[72%] sm:top-[70%] md:top-1/2 md:-translate-y-1/2 flex flex-col items-start text-left pointer-events-auto">
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-teal-400 tracking-wider mb-1">
          A Full Stack
        </p>

        <div className="relative flex flex-col">
          {/* Layered Outlined text effect behind like Vicky Gaur's "ENGINEER" */}
          <div
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black uppercase tracking-tight select-none opacity-40 text-transparent"
            style={{
              WebkitTextStroke: "1.5px #2dd4bf",
              letterSpacing: "-0.02em",
            }}
          >
            ENGINEER
          </div>

          {/* Foreground text with RotatingText (Solid White Bold like Vicky Gaur's DEVELOPER) */}
          <div className="-mt-6 sm:-mt-8 md:-mt-10 lg:-mt-12 xl:-mt-14 text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white tracking-tight uppercase drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] flex items-center">
            <RotatingText
              texts={["DEVELOPER", "ENGINEER"]}
              effect="slide"
              direction="up"
              staggerFrom="last"
              staggerDuration={0.025}
              animatePresenceInitial={true}
              rotationInterval={2600}
              splitBy="characters"
              auto
              loop
              pauseOnHover={false}
            />
          </div>
        </div>
      </div>

      <p className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 text-[11px] sm:text-xs font-medium tracking-[0.25em] text-[#94a3b8]/75 uppercase animate-pulse whitespace-nowrap z-30 pointer-events-none">
        Scroll your cursor
      </p>
    </section>
  );
};
