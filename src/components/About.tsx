import KenJourney from "./KenJourney";
import { useAbout } from "../hooks/usePortfolio";
import { urlFor } from "../sanity/image";

export default function About() {
  const { about } = useAbout();
  return (
    <section id="about" className="pt-20 bg-slate-900">
      <div className="container mx-auto px-6 max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
          {about?.title ?? "About Me"}
        </h2>

        <div className="h-1 w-24 bg-gradient-to-r from-orange-400 to-cyan-400 mx-auto rounded-full mb-8" />

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* About Me */}
          <div className="space-y-5 text-lg text-slate-300 leading-relaxed">
            {about?.paragraphs?.length ? (
              about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))
            ) : (
              <>
                <p>
                  Hi, I'm Kean, If you dont see any About Me here, it means
                  sanity server is down, and the data is not being fetched from
                  the sanity server. Please check back later. Thank you..
                </p>
              </>
            )}
          </div>

          {/* Profile Avatar */}
          <div className="flex justify-center">
            <img
              src={
                about?.avatar?.asset?._ref
                  ? urlFor(about.avatar)
                      .width(600)
                      .height(600)
                      .fit("crop")
                      .url()
                  : `${import.meta.env.BASE_URL}keanCoder_ed.png`
              }
              alt={about?.avatarAlt ?? "Kean Coder avatar"}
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
