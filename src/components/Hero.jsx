import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, X, Activity, Database, Cpu } from "lucide-react";

function metaLocation(contact) {
  const raw = contact?.address?.trim?.() || "";
  if (raw) return raw.split("\n")[0].trim().slice(0, 28).toUpperCase();
  return "INDIA";
}

const Hero = ({ profile = {}, contact = {} }) => {
  const [isPhotoOpen, setIsPhotoOpen] = useState(false);

  const meta = useMemo(() => {
    const name = (profile.name || "PORTFOLIO").toUpperCase();
    const loc = metaLocation(contact);
    const status = (profile.roles?.[0] || "CREATIVE").toUpperCase();
    return { name, loc, status };
  }, [profile.name, profile.roles, contact]);

  const headline = useMemo(() => {
    const raw = (profile.heroHeadline || "DATA SCIENTIST").trim();
    const parts = raw.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return {
        line1: parts[0].toUpperCase(),
        line2: parts.slice(1).join(" ").toUpperCase(),
      };
    }
    if (parts.length === 1) {
      return { line1: parts[0].toUpperCase(), line2: "" };
    }
    return { line1: "DATA", line2: "SCIENTIST" };
  }, [profile.heroHeadline]);

  const photo = profile.photo || "/profile.png";
  const focusLine =
    profile.heroFocus ||
    "Building intelligent systems through high-precision data modeling and modern ML stacks.";

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section
        id="home"
        className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-[#050505] px-5 pb-16 pt-24 text-white sm:px-8 md:px-12 lg:px-16"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="pointer-events-none absolute -right-20 top-1/4 h-96 w-96 rounded-full bg-[#8b5cf6]/12 blur-[100px]" />
        <div className="pointer-events-none absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-violet-600/10 blur-[90px]" />

        <div className="relative z-10 mx-auto w-full max-w-6xl">
          <div className="mb-14 flex items-end justify-between gap-6 md:mb-20">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-[200px] font-mono text-[9px] font-semibold uppercase leading-relaxed tracking-[0.28em] text-zinc-500 sm:max-w-[220px] sm:text-[10px]"
            >
              * SUBJECT: {meta.name}
              <br />
              * LOCATION: {meta.loc} [IND]
              <br />* STATUS: {meta.status}
            </motion.div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
              className="shrink-0 text-[#8b5cf6]/25"
              aria-hidden
            >
              <Activity size={36} strokeWidth={1} />
            </motion.div>
          </div>

          <div className="relative pb-8 md:pb-12">
            <motion.h1
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="select-none font-sans text-[clamp(2.75rem,14vw,9rem)] font-black uppercase leading-[0.82] tracking-[-0.04em] text-[#fafafa]"
            >
              {headline.line1}
              {headline.line2 ? (
                <>
                  <br />
                  <span className="bg-gradient-to-r from-[#e4e4e7] via-[#c4b5fd] to-[#fafafa] bg-clip-text italic text-transparent">
                    {headline.line2}
                  </span>
                </>
              ) : null}
            </motion.h1>

            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.55 }}
              whileHover={{ rotate: 2, scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsPhotoOpen(true)}
              className="absolute right-0 top-0 z-20 w-32 cursor-zoom-in border border-white/15 bg-[#111] p-1 shadow-[16px_16px_0_rgba(139,92,246,0.12)] transition-shadow hover:border-[#8b5cf6]/35 hover:shadow-[20px_20px_0_rgba(139,92,246,0.18)] md:top-16 md:w-44 md:p-1.5 lg:w-52"
              aria-label="Open profile photo"
            >
              <img
                src={photo}
                alt={profile.name || "Profile"}
                className="aspect-[4/5] h-40 w-full object-cover object-top md:h-56"
              />
              <span className="absolute -bottom-2 -left-2 bg-black px-2 py-0.5 font-mono text-[7px] font-bold uppercase tracking-widest text-zinc-400 ring-1 ring-white/10">
                [ IMG ]
              </span>
            </motion.button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 border-t border-white/10 pt-10 md:mt-16 md:grid-cols-3 md:gap-12 md:pt-12">
            <div className="flex flex-col gap-4">
              <span className="inline-flex w-max rounded-full border border-[#8b5cf6]/30 bg-[#8b5cf6]/10 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-[#d8b4fe]">
                Current focus
              </span>
              <p className="max-w-sm text-xs font-medium uppercase leading-relaxed tracking-wide text-zinc-400">
                {focusLine}
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <span className="inline-flex w-max rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                Stack
              </span>
              <div className="flex gap-8 text-[#8b5cf6]/40">
                <Database size={26} strokeWidth={1.15} />
                <Cpu size={26} strokeWidth={1.15} />
                <Activity size={26} strokeWidth={1.15} />
              </div>
            </div>
            <div className="flex flex-col items-start justify-center md:items-end">
              <motion.button
                type="button"
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={scrollToProjects}
                className="inline-flex items-center gap-3 border border-white/15 bg-white/[0.04] px-7 py-3.5 text-[10px] font-bold uppercase tracking-[0.28em] text-[#f5f0e8] transition-colors hover:border-[#8b5cf6]/45 hover:bg-[#8b5cf6]/10"
              >
                View projects
                <ArrowDown size={15} className="text-[#c4b5fd]" />
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {isPhotoOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Profile photo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] flex cursor-zoom-out items-center justify-center bg-black/92 p-4 backdrop-blur-md"
            onClick={() => setIsPhotoOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", damping: 26, stiffness: 320 }}
              className="relative max-h-[90vh] max-w-[min(92vw,720px)] cursor-default border border-white/10 bg-[#0a0a0a] p-2 shadow-[0_0_80px_rgba(139,92,246,0.2)]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={photo}
                alt={profile.name || "Profile full"}
                className="max-h-[82vh] w-auto max-w-full object-contain"
              />
              <button
                type="button"
                className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/80 text-white transition hover:bg-[#8b5cf6]/30"
                onClick={() => setIsPhotoOpen(false)}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Hero;
