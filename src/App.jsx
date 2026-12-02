import { lazy, Suspense } from "react";
import { Header } from "./Pages/Header";
import "./App.css";
import { HeroSection } from "./Pages/HeroSection";
import { SocialSidebar } from "./components/SocialSidebar";
import { ResumeButton } from "./components/ResumeButton";
import LetterGlitch from "./components/LetterGlitch";

const AboutUs = lazy(() =>
  import("./Pages/aboutUs").then((m) => ({ default: m.AboutUs })),
);
const ExperienceSection = lazy(() => import("./Pages/experinceSection"));
const WorkSection = lazy(() => import("./Pages/workSection"));
const ContactSection = lazy(() => import("./Pages/ContactSection"));

function App() {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#09090b",
        overflowX: "hidden",
      }}
    >
      {/* GLOBAL THEME BACKGROUND (Fixed across all sections) */}
      <div className="fixed inset-0 z-0 w-full h-full pointer-events-none">
        <LetterGlitch
          glitchColors={["#ffffff", "#61dca3", "#a855f7"]}
          glitchAmount={0.4}
          speed={1}
          flow={0.5}
          clickEffect="tear"
          baseColor="#ffffff"
          fontSize={14}
          spacing={0.6}
          density={0.9}
          baseOpacity={0.14}
          smooth
          edgeFade={0}
          centerFade={0}
          interactive
          cursorRadius={140}
          intro
          lightMode={false}
        />
      </div>

      <Header />
      <SocialSidebar />
      <ResumeButton />
      <main className="relative z-10 w-full">
        <HeroSection />
        <Suspense fallback={<div className="min-h-screen" />}>
          <AboutUs />
          <ExperienceSection />
          <WorkSection />
          <ContactSection />
        </Suspense>
      </main>
    </div>
  );
}

export default App;
