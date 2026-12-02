"use client";

import { useCallback, useEffect, useRef } from "react";

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

const smoothstep = (edge0, edge1, x) => {
  const t = clamp((x - edge0) / (edge1 - edge0 || 1e-6), 0, 1);
  return t * t * (3 - 2 * t);
};

const ScrollExpand = ({
  src = "",
  mediaType = "image",
  poster = "",
  alt = "",
  title = "",
  scrollHint = "Scroll to expand",
  startWidth = 78,
  startHeight = 78,
  startRadius = 32,
  endRadius = 0,
  mediaZoom = 1.0,
  scrollDistance = 0.9,
  holdDistance = 0.45,
  smoothing = 0.08,
  overlayScrim = 0,
  useWindowScroll = true,
  enabled = true,
  children,
  className = "",
  style,
  ...rest
}) => {
  const rootRef = useRef(null);
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const frameRef = useRef(null);
  const mediaRef = useRef(null);
  const titleRef = useRef(null);
  const overlayRef = useRef(null);
  const scrimRef = useRef(null);
  const hintRef = useRef(null);
  const borderRef = useRef(null);

  const propsRef = useRef({});
  propsRef.current = {
    startWidth,
    startHeight,
    startRadius,
    endRadius,
    mediaZoom,
    scrollDistance,
    holdDistance,
    smoothing,
    overlayScrim,
    useWindowScroll,
    enabled,
  };

  const applyProgress = useCallback((p) => {
    const frame = frameRef.current;
    const media = mediaRef.current;
    if (!frame) return;
    const c = propsRef.current;

    const e = smoothstep(0, 1, p);

    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    const effStartWidth = isMobile ? Math.max(c.startWidth, 90) : c.startWidth;
    const effStartHeight = isMobile
      ? Math.max(c.startHeight, 82)
      : c.startHeight;

    const w = effStartWidth + (100 - effStartWidth) * e;
    const h = effStartHeight + (100 - effStartHeight) * e;
    const ix = Math.max(0, (100 - w) / 2);
    const iy = Math.max(0, (100 - h) / 2);
    const r = c.startRadius + (c.endRadius - c.startRadius) * e;

    frame.style.clipPath = `inset(${iy}% ${ix}% ${iy}% ${ix}% round ${r}px)`;

    if (borderRef.current) {
      borderRef.current.style.top = `${iy}%`;
      borderRef.current.style.left = `${ix}%`;
      borderRef.current.style.width = `${w}%`;
      borderRef.current.style.height = `${h}%`;
      borderRef.current.style.borderRadius = `${r}px`;
      borderRef.current.style.opacity = `${Math.max(0, 1 - e * 1.15)}`;
    }

    if (media) {
      media.style.transform = `scale(${c.mediaZoom + (1 - c.mediaZoom) * e})`;
    }

    if (scrimRef.current) {
      scrimRef.current.style.opacity = `${c.overlayScrim * e}`;
    }

    if (titleRef.current) {
      const out = smoothstep(0.4, 0.88, p);
      titleRef.current.style.opacity = `${1 - out}`;
      titleRef.current.style.transform = `translate3d(0, ${-28 * out}px, 0) scale(${1 + 0.06 * out})`;
    }

    if (hintRef.current) {
      const gone = smoothstep(0, 0.15, p);
      hintRef.current.style.opacity = `${1 - gone}`;
      hintRef.current.style.transform = `translate3d(0, ${-14 * gone}px, 0)`;
      hintRef.current.style.pointerEvents = gone > 0.8 ? "none" : "auto";
    }

    if (overlayRef.current) {
      const baseScale = isMobile
        ? 0.9
        : Math.min(effStartWidth, effStartHeight) / 100;
      const scale = baseScale + (1 - baseScale) * e;
      overlayRef.current.style.transform = `scale(${scale})`;
      overlayRef.current.style.transformOrigin = "center center";
      overlayRef.current.style.opacity = "1";
    }
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!root || !track || !stage) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let raf = 0;
    let current = 0;
    let target = 0;
    let stageH = 0;
    let running = false;

    const measure = () => {
      const c = propsRef.current;
      stageH = c.useWindowScroll ? window.innerHeight : root.clientHeight;
      if (stageH <= 0) return;
      stage.style.height = `${stageH}px`;
      track.style.height = `${stageH * (1 + Math.max(0, c.scrollDistance) + Math.max(0, c.holdDistance))}px`;

      const w = root.clientWidth || stageH;
      stage.style.setProperty(
        "--se-title-size",
        `${clamp(w * 0.075, 20, 84)}px`,
      );
    };

    const readProgress = () => {
      const c = propsRef.current;
      if (!c.enabled) return 1;
      const currentH =
        stageH || (c.useWindowScroll ? window.innerHeight : root.clientHeight);
      const span = currentH * Math.max(0.01, c.scrollDistance);
      if (c.useWindowScroll) {
        const top = track.getBoundingClientRect().top;
        return clamp(-top / span, 0, 1);
      }
      return clamp(root.scrollTop / span, 0, 1);
    };

    const tick = () => {
      const c = propsRef.current;
      const k = c.smoothing <= 0 ? 1 : 1 - Math.exp(-1 / (60 * c.smoothing));
      current += (target - current) * k;
      if (Math.abs(target - current) < 0.0004) {
        current = target;
        running = false;
      }
      applyProgress(current);
      raf = running ? requestAnimationFrame(tick) : 0;
    };

    const kick = () => {
      if (running) return;
      running = true;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      target = readProgress();
      if (propsRef.current.smoothing <= 0 || reduceMotion) {
        current = target;
        applyProgress(current);
        return;
      }
      kick();
    };

    const onResize = () => {
      measure();
      target = readProgress();
      current = target;
      applyProgress(current);
    };

    measure();
    target = readProgress();
    current = target;
    applyProgress(current);

    const scroller = useWindowScroll ? window : root;
    scroller.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    const ro = new ResizeObserver(onResize);
    ro.observe(root);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      scroller.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      ro.disconnect();
    };
  }, [applyProgress, useWindowScroll]);

  return (
    <div
      ref={rootRef}
      className={`relative w-full ${useWindowScroll ? "" : "overflow-y-auto overflow-x-hidden"} ${className}`.trim()}
      style={style}
      {...rest}
    >
      <div
        ref={trackRef}
        className="relative w-full"
        style={{ minHeight: `${(1 + scrollDistance + holdDistance) * 100}vh` }}
      >
        <div
          ref={stageRef}
          className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center [--se-title-size:4rem]"
        >
          {/* Animated card border & shadow matching clipPath when contracted */}
          <div
            ref={borderRef}
            className="absolute pointer-events-none border border-white/20 shadow-[0_25px_60px_rgba(0,0,0,0.95)] ring-1 ring-white/10 z-20"
            style={{
              willChange: "top, left, width, height, border-radius, opacity",
            }}
          />

          <div
            ref={frameRef}
            className="absolute inset-0 w-full h-full [will-change:clip-path] flex items-center justify-center bg-[#07080b]/90 backdrop-blur-md overflow-hidden"
          >
            {src ? (
              mediaType === "video" ? (
                <video
                  ref={mediaRef}
                  className="absolute inset-0 w-full h-full object-cover origin-center select-none"
                  src={src}
                  poster={poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                />
              ) : (
                <img
                  ref={mediaRef}
                  className="absolute inset-0 w-full h-full object-cover origin-center select-none"
                  src={src}
                  alt={alt}
                  draggable={false}
                />
              )
            ) : null}

            {children ? (
              <div
                ref={overlayRef}
                className="w-full h-full flex items-center justify-center"
              >
                {children}
              </div>
            ) : null}
          </div>

          {title ? (
            <div
              ref={titleRef}
              className="absolute inset-0 flex items-center justify-center m-0 px-[6%] text-center font-bold leading-none tracking-[-0.03em] text-white [font-size:var(--se-title-size)] [text-shadow:0_2px_24px_rgba(0,0,0,0.45)] pointer-events-none [will-change:opacity,transform]"
            >
              {title}
            </div>
          ) : null}

          {scrollHint ? (
            <div
              ref={hintRef}
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.scrollBy({
                    top: window.innerHeight * 0.35,
                    behavior: "smooth",
                  });
                }
              }}
              className="absolute inset-x-0 top-6 sm:top-8 flex items-center justify-center pointer-events-auto z-30 cursor-pointer [will-change:opacity,transform] group"
            >
              <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0a0d14]/90 border border-teal-400/50 text-teal-300 text-xs font-bold tracking-[0.25em] uppercase shadow-[0_0_24px_rgba(45,212,191,0.35)] backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:border-teal-400 group-hover:shadow-[0_0_32px_rgba(45,212,191,0.6)]">
                <span>{scrollHint}</span>
                <span className="text-sm transition-transform duration-300 group-hover:translate-y-0.5">
                  ↓
                </span>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default ScrollExpand;
