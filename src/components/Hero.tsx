import { ChevronsDown, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import HeroBackground from "./HeroBackground";
import { useHero, useContact } from "../hooks/usePortfolio";
import DOMPurify from "dompurify";

export default function Hero() {
  const { hero } = useHero();
  const { contact } = useContact();

  const firstName = hero?.firstName || "Kean";
  const lastName = hero?.lastName || "Duque";
  const heroIntro =
    hero?.intro ||
    `Imagine.<span class="text-orange-400">Build.</span><span class="text-emerald-400">Innovate</span>`;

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
            <p
              className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-wider text-white"
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(heroIntro, {
                  ALLOWED_TAGS: ["span", "strong", "em", "br"],
                  ALLOWED_ATTR: ["class"],
                }),
              }}
            />
          </div>

          {/* Name */}
          <div className="mb-8 animate-fade-in">
            <h1 className="text-5xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 ">
              <span className="text-emerald-400">
                <span className="text-orange-400 drop-shadow-[0_0_12px_orange]">
                  {firstName.charAt(0)}
                </span>
                {firstName.slice(1)}

                <span className="text-orange-400 drop-shadow-[0_0_12px_orange]">
                  {lastName.charAt(0)}
                </span>
                {lastName.slice(1)}
              </span>
            </h1>

            <div className="h-1 w-32 bg-gradient-to-r from-orange-400 to-cyan-400 mx-auto rounded-full mb-10" />
          </div>

          {/* Professional title */}
          <p className="text-xl sm:text-2xl md:text-3xl text-slate-300 mb-6 animate-slide-up">
            {hero?.role ?? "Web Developer | Fullstack Engineer"}
          </p>

          {/* Short introduction */}
          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed animate-slide-up-delay">
            {hero?.description ??
              "My Mind Your Mind - Sanity Server-Side Rendering"}
          </p>

          {/* Social links */}
          <div className="flex justify-center gap-6 mb-12">
            <a
              href={contact?.github ?? "https://github.com/keanduque"}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my GitHub profile"
              className="p-3 rounded-full bg-slate-800 text-orange-400 hover:bg-orange-400 hover:text-slate-950 transition-all duration-300 hover:scale-110 drop-shadow-[0_0_10px_orange]"
            >
              <FaGithub size={24} />
            </a>

            <a
              href={
                contact?.linkedin ?? "https://www.linkedin.com/in/keanduque/"
              }
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my LinkedIn profile"
              className="p-3 rounded-full bg-slate-800 text-orange-400 hover:bg-orange-400 hover:text-slate-950 transition-all duration-300 hover:scale-110 drop-shadow-[0_0_10px_orange]"
            >
              <FaLinkedinIn size={24} />
            </a>

            <a
              href={`mailto:${contact?.email ?? "kean_duque@yahoo.com"}`}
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
            {hero?.buttonText ?? "View My Work"}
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
