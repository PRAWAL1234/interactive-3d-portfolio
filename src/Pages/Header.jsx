import { useState } from "react";
import { Menu, X, Mail } from "lucide-react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "ABOUT", href: "#about" },
    { label: "EXPERIENCE", href: "#experience" },
    { label: "WORK", href: "#work" },
    { label: "CONTACT", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 z-50 w-full select-none transition-all duration-300">
      <div className="flex items-center justify-between px-6 sm:px-10 md:px-14 py-5 md:py-7 w-full max-w-7xl mx-auto">
        {/* LEFT: Brand Initials / Logo */}
        <div className="flex items-center">
          <a
            href="#home"
            className="group flex items-center text-xl sm:text-2xl font-black tracking-tight text-white transition-transform duration-300 hover:scale-105"
          >
            <span className="text-white">PW</span>
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 ml-0.5 group-hover:scale-150 transition-transform shadow-[0_0_8px_#2dd4bf]" />
          </a>
        </div>

        {/* CENTER: Email Address */}
        <div className="hidden sm:flex items-center justify-center">
          <a
            href="mailto:prawalkardam029@gmail.com"
            className="group flex items-center gap-2 text-xs md:text-sm font-medium tracking-wider text-slate-300/90 hover:text-white transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]"
          >
            <Mail className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:text-teal-400 transition-all" />
            <span>prawalkardam029@gmail.com</span>
          </a>
        </div>

        {/* RIGHT: Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="relative text-xs lg:text-sm font-semibold tracking-[0.2em] text-slate-300 hover:text-white transition-colors duration-200 py-1 group"
            >
              {link.label}
              {/* Subtle hover underline dot / bar */}
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-teal-400 group-hover:w-full transition-all duration-300 ease-out shadow-[0_0_8px_#2dd4bf]" />
            </a>
          ))}
        </nav>

        {/* MOBILE MENU BUTTON */}
        <div className="flex md:hidden items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors focus:outline-none"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#090a10]/95 backdrop-blur-xl border-b border-white/10 px-6 py-6 flex flex-col gap-5 animate-in slide-in-from-top-3 duration-200">
          <a
            href="mailto:prawalkardam029@gmail.com"
            className="flex items-center gap-2 text-sm text-teal-400 font-medium pb-2 border-b border-white/10"
          >
            <Mail className="w-4 h-4" />
            prawal9868@gmail.com
          </a>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold tracking-[0.2em] text-slate-200 hover:text-teal-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
