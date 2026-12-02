import { FileText } from "lucide-react";

export const ResumeButton = () => {
  return (
    <div className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 md:bottom-10 md:right-12 z-40 select-none pointer-events-auto">
      <a
        href="https://drive.google.com/file/d/1tf1Ghj1BLCClCRSYohE8GlzG1aMUhXgk/view?usp=drive_link"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="View Resume"
        className="group flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-slate-400 hover:text-white transition-all duration-300 tracking-[0.24em] text-xs sm:text-sm font-bold uppercase backdrop-blur-sm hover:bg-white/5 hover:drop-shadow-[0_0_12px_rgba(56,225,178,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
      >
        <span>RESUME</span>
        <FileText className="w-4 h-4 text-slate-400 group-hover:text-[#38e1b2] transition-all duration-300 group-hover:scale-110" />
      </a>
    </div>
  );
};

export default ResumeButton;
