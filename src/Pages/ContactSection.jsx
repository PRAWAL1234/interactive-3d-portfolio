import { useRef, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { Mail, ArrowUp, Send, Copy, Check, Sparkles, X } from "lucide-react";
import DeveloperModel from "../components/DeveloperModel";
import { GithubIcon, LinkedinIcon, XIcon } from "../components/SocialSidebar";

const EMAIL = "prawalkardam029@gmail.com";

const CONTACT_LINKS = [
  {
    name: "Email",
    href: `mailto:${EMAIL}`,
    icon: Mail,
    external: false,
  },
  {
    name: "GitHub",
    href: "https://github.com/PRAWAL1234",
    icon: GithubIcon,
    external: true,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/prawal-a369b0233/",
    icon: LinkedinIcon,
    external: true,
  },
  {
    name: "X",
    href: "https://x.com/Prawal29",
    icon: XIcon,
    external: true,
  },
];

export const ContactSection = () => {
  const sectionRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen]);

  // Lightweight GPU-only scroll parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  const modelY = useTransform(scrollYProgress, [0, 1], [45, 0]);
  const modelScale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);

  const handleCopyEmail = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(EMAIL).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendMailto = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formState.name || "Visitor"}`,
    );
    const body = encodeURIComponent(
      `${formState.message}\n\nFrom: ${formState.name}\nEmail: ${formState.email}`,
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setModalOpen(false);
    setFormState({ name: "", email: "", message: "" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={sectionRef}
      id="contact"
      className="relative w-full min-h-screen flex flex-col justify-end pt-24 sm:pt-28 pb-6 px-6 sm:px-14 lg:px-20 z-10 overflow-hidden select-none"
    >
      {/* Main Rounded Stage Card inspired by minimal showcase layout in dark portfolio theme */}
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-6xl mx-auto rounded-[2rem] bg-[#0a0d14]/85 backdrop-blur-md border border-white/10 shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden px-6 sm:px-10 lg:px-12 pt-6 pb-2 md:pt-8 md:pb-3"
      >
        {/* Subtle Ambient Radial Glows matching portfolio theme */}
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-teal-500/12 rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-purple-500/12 rounded-full blur-[140px] pointer-events-none" />

        {/* Subtle HUD Corner Brackets */}
        <span className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-[#38e1b2]/50 rounded-tl-md pointer-events-none" />
        <span className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-[#38e1b2]/50 rounded-tr-md pointer-events-none" />
        <span className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-[#38e1b2]/50 rounded-bl-md pointer-events-none" />
        <span className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-[#38e1b2]/50 rounded-br-md pointer-events-none" />

        {/* Top Row: Brand Title on Left + Pill CTA on Right */}
        <div className="relative z-20 flex flex-col sm:flex-row sm:items-start justify-between gap-6">
          {/* LEFT: Bold Heading + Circular Social Buttons */}
          <div className="flex flex-col items-start gap-5">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#38e1b2]/10 border border-[#38e1b2]/30 text-[#38e1b2] text-[11px] font-bold tracking-[0.2em] uppercase mb-3">
                <span className="w-2 h-2 rounded-full bg-[#38e1b2] animate-pulse" />
                <span>Available for work</span>
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[0.95]">
                Let&apos;s build{" "}
                <span className="block text-[#38e1b2] drop-shadow-[0_0_28px_rgba(56,225,178,0.35)]">
                  together!
                </span>
              </h2>
            </div>

            {/* Circular Contact & Social Buttons (matching reference concept) */}
            <div className="flex flex-wrap items-center gap-3">
              {CONTACT_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    aria-label={item.name}
                    className="w-11 h-11 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-slate-300 hover:text-[#38e1b2] hover:border-[#38e1b2]/60 hover:bg-[#38e1b2]/10 hover:-translate-y-1 transition-all duration-300 shadow-lg"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}

              {/* Quick Copy Email Chip */}
              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex items-center gap-2 h-11 px-4 rounded-full bg-white/5 border border-white/15 text-xs font-medium text-slate-300 hover:text-white hover:border-[#38e1b2]/50 transition-all duration-300"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#38e1b2]" />
                    <span className="text-[#38e1b2] font-semibold">
                      Copied!
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                    <span className="hidden sm:inline">{EMAIL}</span>
                    <span className="sm:hidden">Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* TOP-RIGHT: GET IN TOUCH Pill CTA */}
          <div className="flex items-center gap-3 self-start">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="group flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#38e1b2] hover:bg-[#2dd4bf] text-black font-extrabold text-xs sm:text-sm tracking-wider uppercase shadow-[0_0_25px_rgba(56,225,178,0.4)] hover:shadow-[0_0_35px_rgba(56,225,178,0.65)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
            >
              <span>GET IN TOUCH</span>
              <Send className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Centerpiece Row: Left Note + Center Standing DeveloperModel + Right 3D Boxes */}
        <div className="relative mt-2 lg:-mt-8 grid grid-cols-1 lg:grid-cols-12 items-end gap-4">
          {/* Left Short Note on Desktop */}
          <div className="hidden lg:flex lg:col-span-3 flex-col gap-3 pb-6 z-20">
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#38e1b2] mb-1.5 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Next Project</span>
              </p>
              <p className="text-sm text-slate-300 leading-relaxed">
                Got an idea in{" "}
                <span className="text-white font-medium">React</span>,{" "}
                <span className="text-white font-medium">Next.js</span> or{" "}
                <span className="text-white font-medium">3D Web</span>? Drop a
                message and let&apos;s ship it cleanly.
              </p>
            </div>
          </div>

          {/* CENTER + RIGHT: Standing DeveloperModel (arms crossed + cursor tracking) + 3D Stacked Boxes */}
          <motion.div
            style={{ y: modelY, scale: modelScale }}
            className="lg:col-span-9 flex items-center justify-center relative z-10 -mt-2 lg:-mt-10 -mb-2"
          >
            <DeveloperModel
              pose="standing"
              showBoxes
              className="!h-[320px] sm:!h-[360px] md:!h-[380px] lg:!h-[400px]"
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Footer Strip (matching clean bottom bar with center Scroll-to-Top button) */}
      <div className="w-full max-w-6xl mx-auto mt-6 px-2 sm:px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <p className="text-center sm:text-left">
          © {new Date().getFullYear()}{" "}
          <span className="text-slate-200 font-semibold">Prawal Kardam</span> •
          Built with React & Three.js
        </p>

        {/* Scroll-to-Top Circular Button */}
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="w-10 h-10 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-slate-300 hover:text-[#38e1b2] hover:border-[#38e1b2] hover:-translate-y-1 transition-all duration-300 shadow-md"
        >
          <ArrowUp className="w-4 h-4" />
        </button>

        {/* Quick Section Links */}
        <div className="flex items-center gap-5 font-medium tracking-wide">
          <a href="#about" className="hover:text-white transition-colors">
            About
          </a>
          <a href="#experience" className="hover:text-white transition-colors">
            Experience
          </a>
          <a href="#work" className="hover:text-white transition-colors">
            Work
          </a>
        </div>
      </div>

      {/* Lightweight Quick Contact Composer Modal (Portal) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {modalOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setModalOpen(false)}
                className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-[#04060c]/75 backdrop-blur-md"
              >
                <motion.form
                  initial={{ opacity: 0, scale: 0.92, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 10 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  onSubmit={handleSendMailto}
                  className="relative w-full max-w-md rounded-2xl bg-[#0a0d16]/95 border border-white/20 p-6 shadow-2xl flex flex-col gap-4"
                >
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    aria-label="Close contact dialog"
                    className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div>
                    <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#38e1b2]">
                      Start a conversation
                    </span>
                    <h3 className="text-xl font-extrabold text-white mt-1">
                      Send a Message
                    </h3>
                  </div>

                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#38e1b2]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your Email"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#38e1b2]"
                  />
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell me about your project or role..."
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#38e1b2] resize-none"
                  />

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-[#38e1b2] hover:bg-[#2dd4bf] text-black font-bold text-sm tracking-wide flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(56,225,178,0.35)] transition-all"
                  >
                    <span>Open in Mail Client</span>
                    <Send className="w-4 h-4" />
                  </button>
                </motion.form>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </footer>
  );
};

export default ContactSection;
