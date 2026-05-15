import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useMemo, useRef } from "react";
import { Sparkles, ArrowRight, ChevronDown } from "lucide-react";

const DEFAULT_TAGLINES = [
  "Full Stack Developer",
  "Creative Developer",
  "Building Cinematic Experiences",
];

const DEFAULT_MARQUEE =
  "DESIGNING FUTURE • CRAFTING CODE • SCALING AI • ";

function particleProps(i) {
  const s = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  const t = s - Math.floor(s);
  const u = Math.sin(i * 4.141 + 2.718) * 9981.371;
  const v = u - Math.floor(u);
  return {
    left: `${8 + t * 84}%`,
    top: `${5 + v * 88}%`,
    duration: 7 + (i % 6) * 0.85,
    delay: i * 0.35,
  };
}

const AnimatedNameReveal = ({ profile, nameReveal = {} }) => {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [1, 1] : [1, 4.2]
  );
  const opacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const textY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, -160]
  );
  const blurPx = useTransform(
    scrollYProgress,
    [0, 0.55],
    reduceMotion ? [0, 0] : [0, 14]
  );
  const filterBlur = useTransform(blurPx, (v) => `blur(${v}px)`);

  const displayName = (
    nameReveal?.revealName ||
    profile?.name ||
    "Portfolio"
  ).trim();
  const nameLetters = displayName.split("");

  const taglines = Array.isArray(nameReveal?.taglines)
    ? nameReveal.taglines
    : DEFAULT_TAGLINES;

  const marqueeText =
    typeof nameReveal?.marquee === "string" && nameReveal.marquee.trim()
      ? nameReveal.marquee
      : DEFAULT_MARQUEE;

  const particles = useMemo(
    () => Array.from({ length: 22 }, (_, i) => ({ i, ...particleProps(i) })),
    []
  );

  const letterEase = [0.16, 1, 0.3, 1];

  const scrollStyle = reduceMotion
    ? { scale, opacity, y: textY }
    : { scale, opacity, y: textY, filter: filterBlur };

  return (
    <section ref={containerRef} className="name-reveal-section">
      <div className="name-reveal-bg">
        <div className="reveal-grid" />
        <div className="reveal-noise" />
        <div className="reveal-glow-radial" />
        <div className="reveal-glow-radial reveal-glow-radial--secondary" />

        <div className="floating-particles" aria-hidden>
          {particles.map(({ i, left, top, duration, delay }) => (
            <motion.div
              key={i}
              className="particle"
              animate={
                reduceMotion
                  ? { opacity: 0.35, y: 0, scale: 1 }
                  : {
                      y: [0, -90, 0],
                      opacity: [0, 0.85, 0],
                      scale: [0.4, 1, 0.4],
                    }
              }
              transition={{
                duration,
                repeat: reduceMotion ? 0 : Infinity,
                delay,
                ease: "easeInOut",
              }}
              style={{ left, top }}
            />
          ))}
        </div>
      </div>

      <div className="reveal-content-wrapper">
        <motion.div style={scrollStyle} className="reveal-text-container">
          {!reduceMotion ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: letterEase }}
              className="reveal-eyebrow"
            >
              <span className="reveal-eyebrow-line" aria-hidden />
              <span>Portfolio</span>
              <span className="reveal-eyebrow-line" aria-hidden />
            </motion.div>
          ) : (
            <div className="reveal-eyebrow reveal-eyebrow--static">
              <span className="reveal-eyebrow-line" aria-hidden />
              <span>Portfolio</span>
              <span className="reveal-eyebrow-line" aria-hidden />
            </div>
          )}

          <div className="name-reveal-title name-reveal-title--enhanced" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.25em' }}>
            {displayName.split(" ").map((word, wIdx, arr) => {
              // Calculate global character index for staggered animation delays
              const previousLength = arr.slice(0, wIdx).join("").length + wIdx; 
              return (
                <span key={wIdx} style={{ display: 'inline-flex', whiteSpace: 'nowrap' }}>
                  {word.split("").map((char, cIdx) => {
                    const i = previousLength + cIdx;
                    return (
                      <motion.span
                        key={`${char}-${i}`}
                        initial={
                          reduceMotion
                            ? { opacity: 1, filter: "blur(0px)", y: 0 }
                            : { opacity: 0, filter: "blur(16px)", y: 40 }
                        }
                        animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                        transition={{
                          duration: reduceMotion ? 0 : 0.72,
                          delay: reduceMotion ? 0 : i * 0.038 + 0.35,
                          ease: letterEase,
                        }}
                        className="serif-luxury reveal-letter"
                        style={{
                          display: "inline-block",
                          ["--reveal-i"]: i,
                        }}
                      >
                        {char}
                      </motion.span>
                    );
                  })}
                </span>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduceMotion ? 0 : 1.35, duration: 0.75 }}
            className="reveal-subtitle-container"
          >
            <div className="reveal-tagline-row">
              {taglines.map((tag, idx) => (
                <motion.span
                  key={`${tag}-${idx}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: reduceMotion ? 0 : 1.45 + idx * 0.12,
                    duration: 0.55,
                    ease: letterEase,
                  }}
                  className="reveal-tagline-pill"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
            {profile?.roles?.length > 0 && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: reduceMotion ? 0 : 1.85, duration: 0.6 }}
                className="reveal-roles-line"
              >
                {profile.roles.join(" · ")}
              </motion.p>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduceMotion ? 0 : 2, duration: 0.75 }}
            className="reveal-btn-group"
          >
            <a href="#about" className="btn-reveal-glass group">
              <span className="relative z-10 flex items-center gap-2">
                About me
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
              <span className="btn-glow" />
            </a>

            <a href="#projects" className="btn-reveal-outline group">
              <span className="relative z-10 flex items-center gap-2">
                View projects
                <Sparkles size={14} className="opacity-80" />
              </span>
            </a>
          </motion.div>
        </motion.div>

        <div className="reveal-marquee" aria-hidden>
          <div className="marquee-content">
            <span className="marquee-text">{marqueeText}</span>
            <span className="marquee-text">{marqueeText}</span>
            <span className="marquee-text">{marqueeText}</span>
            <span className="marquee-text">{marqueeText}</span>
          </div>
        </div>

        {!reduceMotion && (
          <motion.div
            className="reveal-scroll-hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.4, duration: 0.8 }}
          >
            <span>Scroll</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown size={18} className="text-[#9b87f5]/80" strokeWidth={1.5} />
            </motion.div>
          </motion.div>
        )}
      </div>

      <div className="corner-border tl" />
      <div className="corner-border tr" />
      <div className="corner-border bl" />
      <div className="corner-border br" />
    </section>
  );
};

export default AnimatedNameReveal;
