import KenJourney from "./KenJourney";

export default function About() {
  return (
    <section id="about" className="pt-20 bg-slate-900">
      <div className="container mx-auto px-6 max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
          About Me
        </h2>

        <div className="h-1 w-24 bg-gradient-to-r from-orange-400 to-cyan-400 mx-auto rounded-full mb-8" />

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* About Me */}
          <div className="space-y-5 text-lg text-slate-300 leading-relaxed">
            <p>
              I'm Kean, a Frontend Developer with a background in software
              engineering and over{" "}
              <span className="text-orange-400 font-semibold">
                10 years of experience
              </span>{" "}
              building websites, e-commerce shop, and web applications.
            </p>

            <p>
              What I enjoy most about software development is finding ways to
              make things work better. Whether it's building an application,
              connecting different systems or automating a business process, I
              enjoy understanding the problem and finding the right technical
              approach rather than limiting myself to a particular technology.
            </p>

            <p>
              I'm always want to stay updated about new technologies and use
              AI-assisted development tools to explore ideas, improve my
              workflow and continuously develop my skills. Outside of work, I
              love running, gaming, watching Japanese animation and bringing
              ideas to life through personal projects.
            </p>

            {/* <div className="flex flex-wrap gap-3 pt-2">
              <span className="px-4 py-2 rounded-full bg-slate-800 border border-slate-700 text-sm text-slate-300">
                Kilkenny, Ireland
              </span>

              <span className="px-4 py-2 rounded-full bg-slate-800 border border-orange-400/40 text-sm text-orange-400">
                Stamp 4 – Full Work Authorisation
              </span>
            </div> */}
          </div>

          {/* Profile Avatar */}
          <div className="flex justify-center">
            <img
              src={`${import.meta.env.BASE_URL}keanCoder_ed.png`}
              alt="Kean Duque – Frontend Developer avatar"
              loading="lazy"
              className="w-72 md:w-96 aspect-square rounded-full object-cover border-4 border-orange-400"
            />
          </div>
        </div>
      </div>

      {/* Full-width interactive journey */}
      <KenJourney />
    </section>
  );
}
