import { ChevronsDown, Github, Linkedin, Mail } from "lucide-react";
import HeroBackground from "./HeroBackground";

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
    >
      {/* Animated background */}
      <HeroBackground />

      {/* Hero content */}
      <div className="container mx-auto px-6 py-24 relative z-10 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Creative tagline */}
          <div className="mb-6 animate-fade-in">
            <p className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-wider text-white">
              Think. <span className="text-orange-400">Code.</span>{" "}
              <span className="text-emerald-400">Create.</span>
            </p>
          </div>

          {/* Name */}
          <div className="mb-8 animate-fade-in">
            <h1 className="text-5xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 ">
              <span className="text-emerald-400">
                <span className="text-orange-400 drop-shadow-[0_0_12px_orange]">
                  K
                </span>
                ean
                <span className="text-orange-400 drop-shadow-[0_0_12px_orange]">
                  D
                </span>
                uque
              </span>
            </h1>

            <div className="h-1 w-32 bg-gradient-to-r from-orange-400 to-cyan-400 mx-auto rounded-full mb-10" />
          </div>

          {/* Professional title */}
          <p className="text-xl sm:text-2xl md:text-3xl text-slate-300 mb-6 animate-slide-up">
            Frontend Developer <span className="text-orange-400">|</span>{" "}
            Software Engineer
          </p>

          {/* Short introduction */}
          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed animate-slide-up-delay">
            Turning ideas into accessible, interactive and meaningful web
            applications.
          </p>

          {/* Social links */}
          <div className="flex justify-center gap-6 mb-12">
            <a
              href="https://github.com/keanduque"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my GitHub profile"
              className="p-3 rounded-full bg-slate-800 text-orange-400 hover:bg-orange-400 hover:text-slate-950 transition-all duration-300 hover:scale-110 drop-shadow-[0_0_10px_orange]"
            >
              <Github size={24} />
            </a>

            <a
              href="https://www.linkedin.com/in/keanduque/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my LinkedIn profile"
              className="p-3 rounded-full bg-slate-800 text-orange-400 hover:bg-orange-400 hover:text-slate-950 transition-all duration-300 hover:scale-110 drop-shadow-[0_0_10px_orange]"
            >
              <Linkedin size={24} />
            </a>

            <a
              href="mailto:kean_duque@yahoo.com"
              aria-label="Send me an email"
              className="p-3 rounded-full bg-slate-800 text-orange-400 hover:bg-orange-400 hover:text-slate-950 transition-all duration-300 hover:scale-110 drop-shadow-[0_0_10px_orange]"
            >
              <Mail size={24} />
            </a>
          </div>

          {/* Main call to action */}
          <button
            onClick={() => scrollToSection("projects")}
            className="inline-flex items-center justify-center px-8 py-4 bg-orange-400 text-slate-950 rounded-full font-semibold hover:bg-orange-500 transition-all duration-300 hover:scale-105"
          >
            Explore My Work
          </button>
        </div>

        {/* Scroll to About */}
        <div className="flex justify-center mt-8">
          <button
            onClick={() => scrollToSection("about")}
            aria-label="Scroll to About Me"
            className="animate-bounce motion-reduce:animate-none text-orange-400 hover:text-orange-300 transition-colors"
          >
            <ChevronsDown size={32} />
          </button>
        </div>
      </div>
    </section>
  );
}
