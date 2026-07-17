import { ArrowRight, Mail, ExternalLink, ShieldCheck, Cpu, Code, Paintbrush } from "lucide-react";
import { professionalSummary, skillCategories, certifications } from "../data";
import ExperienceTimeline from "./ExperienceTimeline";
import FadeInWhenVisible from "./FadeInWhenVisible";
import LogoLottieHero from "./LogoLottieHero";

interface OverviewProps {
  onNavigate: (page: string) => void;
}

export default function OverviewPage({ onNavigate }: OverviewProps) {


  const handlePageTransition = (page: string) => {
    onNavigate(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="space-y-24">

      {/* 1. Hero Section with spacious minimalist layout */}
      <section className="relative min-h-[75vh] flex items-center justify-center pt-20">
        <div className="max-w-4xl mx-auto text-center px-4 space-y-8">
          <FadeInWhenVisible delay={0.02}>
            <LogoLottieHero />
          </FadeInWhenVisible>

          <FadeInWhenVisible delay={0.05}>
            <span className="inline-block text-xs font-mono tracking-widest text-zinc-500 uppercase">
              Your Next Creative Partner
            </span>
          </FadeInWhenVisible>

          <FadeInWhenVisible delay={0.15}>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tighter text-zinc-900 leading-none">
              MIGUEL ALFONSO SABATER
            </h1>
          </FadeInWhenVisible>

          <FadeInWhenVisible delay={0.25}>
            <p className="font-display text-lg sm:text-2xl text-zinc-600 font-light max-w-2xl mx-auto tracking-normal">
              Graphic Designer, Marketing Manager, & Full-Stack Web Developer. Bridging strategy with digital craftsmanship.
            </p>
          </FadeInWhenVisible>

          <FadeInWhenVisible delay={0.35}>
            {/* Quick stats panel with minimalist lines */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-6 border-t border-b border-zinc-200/60 py-6 max-w-3xl mx-auto">
              <div className="text-center">
                <span className="block font-display text-2xl md:text-3xl font-bold text-zinc-900">9+ Years</span>
                <span className="text-[11px] font-mono tracking-wider uppercase text-zinc-500">Design Experience</span>
              </div>
              <div className="text-center border-l border-r border-zinc-200/60">
                <span className="block font-display text-2xl md:text-3xl font-bold text-zinc-900">5+ Years</span>
                <span className="text-[11px] font-mono tracking-wider uppercase text-zinc-500">WordPress & CMS</span>
              </div>
              <div className="text-center col-span-2 md:col-span-1">
                <span className="block font-display text-2xl md:text-3xl font-bold text-zinc-900">MERN</span>
                <span className="text-[11px] font-mono tracking-wider uppercase text-zinc-500">Full-Stack Certified</span>
              </div>
            </div>
          </FadeInWhenVisible>

          <FadeInWhenVisible delay={0.45}>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => handlePageTransition("design")}
                className="px-6 py-3 bg-zinc-900 hover:bg-zinc-800 text-white rounded text-xs font-mono uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer shadow-xs hover:shadow-md"
              >
                Graphic & Marketing <ArrowRight size={13} />
              </button>
              <button
                onClick={() => handlePageTransition("web")}
                className="px-6 py-3 bg-white hover:bg-zinc-50 text-zinc-800 rounded text-xs font-mono uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer border border-zinc-200 hover:border-zinc-300"
              >
                Web Development <ArrowRight size={13} />
              </button>
            </div>
          </FadeInWhenVisible>
        </div>
      </section>

      {/* 2. Professional Bio Summary */}
      <section className="max-w-4xl mx-auto px-4">
        <FadeInWhenVisible>
          <div className="grid md:grid-cols-4 gap-8 md:gap-12 items-start">
            <div className="md:col-span-1">
              <h2 className="font-display text-xs font-semibold tracking-widest text-zinc-400 uppercase md:sticky md:top-24">
                01 / OVERVIEW
              </h2>
            </div>
            <div className="md:col-span-3 space-y-6">
              <p className="text-zinc-700 text-base leading-relaxed font-sans font-light">
                {professionalSummary.bio}
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <a
                  href={`mailto:${professionalSummary.email}`}
                  className="flex items-center gap-2 text-xs font-mono text-zinc-600 hover:text-zinc-950 transition-colors"
                >
                  <Mail size={13} />
                  {professionalSummary.email}
                </a>
              </div>
            </div>
          </div>
        </FadeInWhenVisible>
      </section>

      {/* 3. Core Experience Timeline */}
      <section className="max-w-4xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 md:gap-12 items-start">
          <div className="md:col-span-1">
            <h2 className="font-display text-xs font-semibold tracking-widest text-zinc-400 uppercase md:sticky md:top-24">
              02 / EXPERIENCE
            </h2>
          </div>
          <div className="md:col-span-3">
            <ExperienceTimeline />
          </div>
        </div>
      </section>

      {/* 4. Skills Grid Section */}
      <section className="max-w-4xl mx-auto px-4">
        <FadeInWhenVisible>
          <div className="grid md:grid-cols-4 gap-8 md:gap-12 items-start">
            <div className="md:col-span-1">
              <h2 className="font-display text-xs font-semibold tracking-widest text-zinc-400 uppercase md:sticky md:top-24">
                03 / CORE SKILLS
              </h2>
            </div>
            <div className="md:col-span-3 space-y-10">
              <div className="grid sm:grid-cols-2 gap-8">
                {skillCategories.map((category, idx) => (
                  <div key={idx} className="space-y-4">
                    <div className="flex items-center gap-2 pb-2 border-b border-zinc-100">
                      {idx === 0 && <Code size={15} className="text-zinc-500" />}
                      {idx === 1 && <Paintbrush size={15} className="text-zinc-500" />}
                      {idx === 2 && <Cpu size={15} className="text-zinc-500" />}
                      {idx === 3 && <ShieldCheck size={15} className="text-zinc-500" />}
                      <h3 className="font-display text-xs font-bold text-zinc-900 uppercase tracking-widest">
                        {category.title}
                      </h3>
                    </div>
                    <ul className="space-y-2">
                      {category.skills.map((skill, sIdx) => (
                        <li key={sIdx} className="text-xs text-zinc-600 font-mono">
                          • {skill.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeInWhenVisible>
      </section>

      {/* 5. Certifications & Education Section */}
      <section className="max-w-4xl mx-auto px-4">
        <FadeInWhenVisible>
          <div className="grid md:grid-cols-4 gap-8 md:gap-12 items-start">
            <div className="md:col-span-1">
              <h2 className="font-display text-xs font-semibold tracking-widest text-zinc-400 uppercase md:sticky md:top-24">
                04 / RECOGNITION
              </h2>
            </div>
            <div className="md:col-span-3 space-y-8">
              {/* Education block */}
              <div>
                <h3 className="text-xs font-mono tracking-widest text-zinc-400 uppercase mb-3">EDUCATION</h3>
                <div className="bg-zinc-50 rounded-lg p-5 border border-zinc-100">
                  <span className="text-[10px] font-mono text-zinc-500 block mb-1">GRADUATED • BS BUSINESS ADMINISTRATION</span>
                  <h4 className="font-display text-sm font-bold text-zinc-900 mb-1">
                    Major in Marketing Management
                  </h4>
                  <p className="text-xs text-zinc-600 font-sans">
                    Polytechnic University of the Philippines • Taguig City
                  </p>
                </div>
              </div>

              {/* Certifications block */}
              <div>
                <h3 className="text-xs font-mono tracking-widest text-zinc-400 uppercase mb-3">CERTIFICATIONS</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {certifications.map((cert, cIdx) => (
                    <div
                      key={cIdx}
                      className="p-4 bg-white rounded-lg border border-zinc-100 hover:border-zinc-200 transition-colors flex flex-col justify-center"
                    >
                      <h4 className="font-display text-xs font-bold text-zinc-900 leading-tight mb-1">
                        {cert.name}
                      </h4>
                      <p className="text-[10px] font-mono text-zinc-500 uppercase">
                        {cert.issuer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeInWhenVisible>
      </section>

    </div>
  );
}
