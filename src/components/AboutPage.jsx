import { motion } from "framer-motion";
import {
  Sparkles,
  Code2,
  Brain,
  Globe,
  Layers3,
  BarChart3,
  BrainCircuit,
  Target,
} from "lucide-react";
import ProfileSidebar from "./ProfileSidebar";

const ABOUT_FEATURES = [
  {
    icon: BarChart3,
    title: "Data Driven",
    text: "Turning complex data into actionable insights",
  },
  {
    icon: BrainCircuit,
    title: "AI Solutions",
    text: "Building intelligent systems that solve real problems",
  },
  {
    icon: Target,
    title: "Impact Focused",
    text: "Delivering high-impact solutions for growth",
  },
];

function aboutBodyText(about) {
  if (!about) return "";
  return about
    .replace(/^Hello,?\s*/i, "")
    .replace(/^\n+/, "")
    .trim();
}

const AboutPage = ({ profile, journey, skills, contact = {} }) => {
  const bio = aboutBodyText(profile.about);

  return (
    <main id="about" className="relative overflow-hidden bg-[#050505] text-white py-20 scroll-mt-8">
      {/* Ambient Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(139,92,246,0.15),transparent_35%)]" />

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Profile + ABOUT ME — dashboard row */}
      <section className="relative z-10 px-6 pt-10 pb-8 md:px-16 md:pt-14 md:pb-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(280px,360px)_minmax(0,1fr)] lg:items-start xl:grid-cols-[minmax(300px,380px)_minmax(0,1fr)]">
            <div className="order-1 min-w-0 lg:sticky lg:top-24 lg:max-h-[calc(100vh-5rem)] lg:self-start lg:overflow-y-auto lg:overflow-x-hidden lg:pr-1">
              <ProfileSidebar profile={profile} contact={contact} />
            </div>

            <div className="order-2 min-w-0">
              <motion.article
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="about-me-hero-card p-8 md:p-10 lg:p-12"
              >
                <div className="relative z-10">
                  {/* Title row: watermark + heading | quote */}
                  <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
                    <div className="relative min-h-[4.5rem] flex-1 pr-0 lg:min-h-[5.5rem] lg:pr-8">
                      <span className="about-me-watermark" aria-hidden>
                        WHO I AM
                      </span>
                      <h2 className="relative z-10 serif-luxury text-3xl tracking-tight text-[#f5f0e8] sm:text-4xl md:text-[2.75rem]">
                        ABOUT ME
                      </h2>
                      <div className="relative z-10 mt-3 h-[3px] w-14 rounded-full bg-[#8b5cf6]" />
                    </div>

                    <div className="about-me-quote-box shrink-0 lg:max-w-[22rem]">
                      <div className="flex gap-3">
                        <span
                          className="text-2xl leading-none text-[#a78bfa]"
                          aria-hidden
                        >
                          &#10077;
                        </span>
                        <p className="text-[12px] leading-relaxed text-zinc-400 md:text-[13px]">
                          {profile.quote ||
                            "Turning data into intelligence and ideas into impact."}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Bio */}
                  <div className="mt-10 max-w-3xl lg:mt-12">
                    <p className="text-lg font-semibold text-[#a78bfa] md:text-xl">
                      Hello,
                    </p>
                    <p className="mt-4 text-sm leading-[1.75] text-zinc-300 md:text-[15px] md:leading-8">
                      {bio}
                    </p>
                  </div>

                  {/* Feature highlights */}
                  <div className="mt-12 flex flex-col gap-8 border-t border-white/[0.06] pt-10 sm:flex-row sm:flex-wrap sm:justify-between lg:gap-6">
                    {ABOUT_FEATURES.map(({ icon: Icon, title, text }) => (
                      <div
                        key={title}
                        className="flex w-full items-start gap-4 sm:w-[calc(50%-12px)] lg:w-auto lg:flex-1"
                      >
                        <div className="about-me-feature-icon shrink-0">
                          <Icon size={18} strokeWidth={2} />
                        </div>
                        <div>
                          <h3 className="text-[12px] font-bold uppercase tracking-wide text-[#f5f0e8] md:text-[13px]">
                            {title}
                          </h3>
                          <p className="mt-1 text-[11px] leading-relaxed text-zinc-500 md:text-[12px]">
                            {text}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.article>
            </div>
          </div>
        </div>
      </section>



      {/* PHILOSOPHY */}
      <section className="relative z-10 px-6 py-36 text-center md:px-16">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-[40px] border border-white/10 bg-white/[0.03] p-14 backdrop-blur-xl"
          >
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#9b87f5]/10 text-[#d8b4fe]">
              <Sparkles size={34} />
            </div>

            <h2
              className="mt-10 text-3xl md:text-5xl font-black leading-tight text-[#f5f0e8] lg:text-6xl serif-luxury"
            >
              “{profile.quote || "Great digital products are not just built — they are experienced."}”
            </h2>

            <p className="mx-auto mt-10 max-w-3xl text-lg leading-9 text-zinc-400">
              {profile.philosophy}
            </p>

          </motion.div>
        </div>
      </section>
    </main>
  );
}

export default AboutPage;
