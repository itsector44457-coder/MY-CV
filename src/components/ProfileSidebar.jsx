import { motion } from "framer-motion";
import {
  Code,
  Globe,
  Mail,
  Sparkles,
  ArrowUpRight,
  Star,
  Zap,
} from "lucide-react";

function withHttps(url) {
  if (!url || typeof url !== "string") return "#";

  const t = url.trim();

  if (!t) return "#";

  if (/^https?:\/\//i.test(t)) return t;

  return `https://${t}`;
}

const ProfileSidebar = ({ profile, contact = {} }) => {
  const stats = [
    ["1+", "Years Experience"],
    ["6+", "Projects Built"],
    ["4+", "Certificates"],
  ];

  const linkedinHref = withHttps(contact.linkedin);
  const githubHref = withHttps(contact.github);

  const email = contact.email?.trim() || "";
  const mailtoHref = email ? `mailto:${email}` : "#";

  const socials = [
    {
      icon: Globe,
      href: linkedinHref,
      external: true,
      label: "LinkedIn",
    },
    {
      icon: Code,
      href: githubHref,
      external: true,
      label: "GitHub",
    },
    {
      icon: Mail,
      href: mailtoHref,
      external: false,
      label: "Email",
    },
  ];

  const quote =
    profile.quote ||
    "Building AI-powered products that solve real-world problems.";

  const roles = Array.isArray(profile.roles)
    ? profile.roles
    : [];

  return (
    <motion.aside
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative w-full overflow-hidden rounded-[38px] border border-white/10 bg-[#070707]/95 p-5 sm:p-7 xl:p-8 backdrop-blur-3xl shadow-[0_0_80px_rgba(139,92,246,0.12)]"
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.18),transparent_30%)]" />

      <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-violet-500/10 blur-[140px]" />

      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-fuchsia-500/10 blur-[140px]" />

      {/* GRID */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="relative z-10">
        {/* TOP BAR */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 backdrop-blur-xl">
            <Sparkles
              size={12}
              className="text-violet-300"
            />

            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-violet-300">
              Portfolio
            </span>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#4ade80]" />

            <span className="text-[10px] uppercase tracking-[0.18em] text-emerald-300">
              {profile.availability || "Available"}
            </span>
          </div>
        </div>

        {/* IMAGE CARD */}
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-black">
          {/* OVERLAY */}
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-black/30 to-transparent" />

          {/* GLOW */}
          <div className="absolute left-1/2 top-1/3 z-10 h-44 w-44 -translate-x-1/2 rounded-full bg-violet-500/20 blur-[100px]" />

          {/* IMAGE */}
          <img
            src={
              profile.photo ||
              "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop"
            }
            alt={profile.name || "Profile"}
            className="h-[420px] sm:h-[520px] lg:h-[580px] w-full object-cover object-top transition duration-700 hover:scale-[1.03]"
          />

          {/* FLOAT BADGE */}
          <div className="absolute right-4 top-4 z-20 rounded-2xl border border-white/10 bg-black/40 px-4 py-3 backdrop-blur-2xl">
            <div className="flex items-center gap-2">
              <Star
                size={14}
                className="text-violet-300"
              />

              <span className="text-xs text-white">
                Creative Developer
              </span>
            </div>
          </div>

          {/* CONTENT */}
          <div className="absolute bottom-0 left-0 z-20 w-full px-5 sm:px-8 pb-6 sm:pb-8 pt-24">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-[2.8rem] sm:text-[4rem] lg:text-5xl font-black leading-[0.88] tracking-tight text-white"
            >
              {profile.name}
            </motion.h1>

            {/* ROLE TAGS */}
            {roles.length > 0 && (
              <div className="mt-5 flex flex-wrap items-center gap-2 sm:gap-3">
                {roles.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-violet-500/20 bg-violet-500/10 px-3 sm:px-5 py-2 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-violet-300 backdrop-blur-xl"
                  >
                    {item}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* DIVIDER */}
        <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {stats.map(([num, text]) => (
            <motion.div
              key={text}
              whileHover={{ y: -6 }}
              className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] px-5 py-8 min-h-[145px] flex flex-col items-center justify-center text-center backdrop-blur-xl transition-all duration-500 hover:border-violet-500/30 hover:bg-violet-500/[0.05]"
            >
              <div className="absolute -top-10 -right-10 h-24 w-24 rounded-full bg-violet-500/10 blur-[60px]" />

              <div className="relative z-10">
                <h2 className="text-4xl font-black text-white">
                  {num}
                </h2>

                <p className="mt-3 text-[10px] uppercase tracking-[0.18em] leading-5 text-zinc-500">
                  {text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* DIVIDER */}
        <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* PHILOSOPHY */}
        <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.03] p-6 sm:p-8 backdrop-blur-xl">
          <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-violet-500/10 blur-[90px]" />

          <div className="relative z-10">
            <div className="mb-5 flex items-center gap-2">
              <Zap
                size={14}
                className="text-violet-300"
              />

              <span className="text-[10px] uppercase tracking-[0.22em] text-violet-300">
                Philosophy
              </span>
            </div>

            <p className="text-base leading-8 sm:leading-9 text-zinc-400">
              “{quote}”
            </p>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* SOCIALS */}
        <div className="flex items-center justify-center gap-5">
          {socials.map(
            ({
              icon: Icon,
              href,
              external,
              label,
            }) => (
              <motion.a
                whileHover={{
                  y: -5,
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                key={label}
                href={href}
                aria-label={label}
                {...(external
                  ? {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    }
                  : {})}
                className="group flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-violet-300 transition-all duration-500 hover:border-violet-500/40 hover:bg-violet-500/10"
              >
                <Icon
                  size={20}
                  className="transition-transform duration-500 group-hover:rotate-6"
                />
              </motion.a>
            )
          )}
        </div>

        {/* CTA BUTTON */}
        <motion.a
          href="#projects"
          whileHover={{
            scale: 1.02,
          }}
          whileTap={{
            scale: 0.98,
          }}
          className="group mt-12 flex w-full items-center justify-center gap-3 rounded-full border border-violet-500/20 bg-violet-500/10 px-6 py-5 text-xs sm:text-sm uppercase tracking-[0.18em] sm:tracking-[0.22em] text-white transition-all duration-500 hover:border-violet-500/40 hover:bg-violet-500/20"
        >
          Explore Portfolio

          <ArrowUpRight
            size={18}
            className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </motion.a>
      </div>
    </motion.aside>
  );
};

export default ProfileSidebar;