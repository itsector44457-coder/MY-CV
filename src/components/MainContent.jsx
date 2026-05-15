import { motion } from "framer-motion";
import {
  Sparkles,
  Phone,
  Mail,
  Code,
  MapPin,
  Globe,
  Brain,
  Users,
  MessageCircle,
  RefreshCw,
  Crown,
  Send,
  BarChart3,
  BrainCircuit,
  Target,
} from "lucide-react";

function withHttps(url) {
  if (!url || typeof url !== "string") return "";
  const t = url.trim();
  if (!t) return "";
  if (/^https?:\/\//i.test(t)) return t;
  return `https://${t}`;
}

function telHref(phone) {
  if (!phone?.trim()) return "";
  const digits = phone.replace(/[^\d+]/g, "");
  return digits ? `tel:${digits}` : "";
}

function aboutBodyText(about) {
  if (!about) return "";
  return about
    .replace(/^Hello,?\s*/i, "")
    .replace(/^\n+/, "")
    .trim();
}

const FEATURES = [
  { icon: BarChart3, title: "Data Driven", text: "Turning complex data into actionable insights" },
  { icon: BrainCircuit, title: "AI Solutions", text: "Building intelligent systems that solve real problems" },
  { icon: Target, title: "Impact Focused", text: "Delivering high-impact scalable solutions" },
];

const MainContent = ({ profile = {}, skills = [], contact = {} }) => {
  const skillIcons = {
    "Critical Thinking": <Brain size={22} strokeWidth={1.75} />,
    "Problem Solving": <Sparkles size={22} strokeWidth={1.75} />,
    Teamwork: <Users size={22} strokeWidth={1.75} />,
    Communication: <MessageCircle size={22} strokeWidth={1.75} />,
    Adaptability: <RefreshCw size={22} strokeWidth={1.75} />,
    Leadership: <Crown size={22} strokeWidth={1.75} />,
  };

  const bio = aboutBodyText(profile.about);
  const locationLine =
    typeof contact.address === "string" && contact.address.trim()
      ? contact.address.trim().split("\n")[0]
      : "India";

  const rows = [
    {
      key: "phone",
      icon: Phone,
      text: contact.phone,
      href: telHref(contact.phone),
      external: false,
    },
    {
      key: "email",
      icon: Mail,
      text: contact.email,
      href: contact.email?.trim() ? `mailto:${contact.email.trim()}` : "",
      external: false,
    },
    {
      key: "github",
      icon: Code,
      text: contact.github?.replace(/^https?:\/\//i, ""),
      href: withHttps(contact.github || ""),
      external: true,
    },
    {
      key: "loc",
      icon: MapPin,
      text: locationLine,
      href: "",
      external: false,
    },
    {
      key: "linkedin",
      icon: Globe,
      text: contact.linkedin?.replace(/^https?:\/\//i, ""),
      href: withHttps(contact.linkedin || ""),
      external: true,
    },
    {
      key: "avail",
      icon: Sparkles,
      text: profile.availability ? `Status: ${profile.availability}` : "Available for opportunities",
      href: "",
      external: false,
    },
  ].filter((r) => r.text);

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 pb-8 pt-4 md:space-y-10 md:px-6">
      <motion.section
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="card relative overflow-hidden p-8 md:p-10"
      >
        <div className="bg-text-watermark">WHO I AM</div>

        <div className="relative z-10 flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
          <div className="min-w-0 flex-1">
            <h2 className="heading-lg text-[#f5f0e8]">About Me</h2>
            <div className="mt-3 h-[3px] w-16 rounded-full bg-[#8b5cf6]" />

            <p className="mt-8 text-lg font-semibold text-[#a78bfa]">Hello,</p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 md:text-[15px] md:leading-7">
              {bio || profile.about}
            </p>
          </div>

          <div className="quote-card-futuristic w-full shrink-0 lg:max-w-[300px] xl:max-w-[340px]">
            <div className="flex gap-3">
              <span className="text-3xl leading-none text-[#8b5cf6]" aria-hidden>
                &#10077;
              </span>
              <p className="text-[12px] leading-relaxed text-zinc-300 md:text-[13px]">
                {profile.quote ||
                  "Turning data into intelligence and ideas into impact."}
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-10 flex flex-col gap-8 border-t border-white/[0.06] pt-10 sm:flex-row sm:flex-wrap sm:justify-between">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex max-w-xs items-start gap-3 sm:flex-1 sm:min-w-[180px]">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#8b5cf6]/25 bg-[#8b5cf6]/10 text-[#c4b5fd]">
                <Icon size={18} strokeWidth={2} />
              </div>
              <div>
                <h3 className="text-[12px] font-bold text-[#f5f0e8]">{title}</h3>
                <p className="mt-1 text-[11px] leading-snug text-zinc-500">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="card relative overflow-hidden p-8 md:p-10"
      >
        <h2 className="heading-lg text-[#f5f0e8]">Personal Skills</h2>
        <div className="mb-8 mt-3 h-0.5 w-12 rounded-full bg-[#8b5cf6]" />

        <div className="flex flex-wrap justify-center gap-6 sm:justify-between md:gap-8">
          {(skills.length ? skills : ["Problem Solving", "Communication"]).map((skill) => (
            <div key={skill} className="skill-item-exact group w-[calc(50%-0.75rem)] sm:w-auto">
              <div className="skill-icon-exact transition-transform duration-300 group-hover:scale-110">
                {skillIcons[skill] || <Sparkles size={22} strokeWidth={1.75} />}
              </div>
              <p className="mt-2 text-center text-[10px] font-bold leading-tight text-zinc-400 transition-colors group-hover:text-white">
                {skill.includes(" ") ? (
                  <>
                    {skill.split(" ")[0]}
                    <br />
                    {skill.split(" ").slice(1).join(" ")}
                  </>
                ) : (
                  skill
                )}
              </p>
            </div>
          ))}
        </div>

        <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#8b5cf6]/50 to-transparent opacity-60" />
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="card relative overflow-hidden p-8 md:p-10"
      >
        <h2 className="heading-lg text-[#f5f0e8]">Contact</h2>
        <div className="mb-8 mt-3 h-0.5 w-10 rounded-full bg-[#8b5cf6]" />

        <div className="contact-grid-exact">
          {rows.map(({ key, icon: Icon, text, href, external }) => {
            const inner = (
              <>
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-[#c4b5fd] ring-1 ring-white/[0.06]">
                  <Icon size={16} strokeWidth={1.85} />
                </div>
                <span className="min-w-0 truncate text-[11px] text-zinc-400 transition-colors group-hover:text-zinc-200">
                  {text}
                </span>
              </>
            );
            return href ? (
              <a
                key={key}
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex min-w-0 items-center gap-3 rounded-xl py-1 transition-colors hover:text-white"
              >
                {inner}
              </a>
            ) : (
              <div key={key} className="flex min-w-0 items-center gap-3 py-1">
                {inner}
              </div>
            );
          })}
        </div>

        <div className="paper-plane-animation text-[#8b5cf6]/30">
          <Send size={30} className="rotate-[-18deg]" strokeWidth={1.5} />
        </div>
      </motion.section>
    </div>
  );
};

export default MainContent;
