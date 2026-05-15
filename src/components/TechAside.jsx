import { motion } from "framer-motion";
import {
  Binary,
  Code2,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const TechAside = ({ softwares = [] }) => {
  const techIcons = {
    Python: "https://cdn.simpleicons.org/python",
    TensorFlow: "https://cdn.simpleicons.org/tensorflow",
    PyTorch: "https://cdn.simpleicons.org/pytorch",
    Pandas: "https://cdn.simpleicons.org/pandas",
    Tableau: "https://cdn.simpleicons.org/tableau",
    SQL: "https://cdn.simpleicons.org/mysql",
    React: "https://cdn.simpleicons.org/react",
    NodeJS: "https://cdn.simpleicons.org/nodedotjs",
    MongoDB: "https://cdn.simpleicons.org/mongodb",
  };

  return (
    <motion.aside
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative overflow-hidden rounded-[36px] border border-white/10 bg-[#070707]/90 p-8 backdrop-blur-3xl shadow-[0_0_60px_rgba(139,92,246,0.12)]"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.25),transparent_35%)]" />
      <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-violet-500/10 blur-[120px]" />
      <div className="absolute -top-20 right-0 h-60 w-60 rounded-full bg-fuchsia-500/10 blur-[120px]" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1">
              <Sparkles size={12} className="text-violet-300" />
              <span className="text-[10px] uppercase tracking-[0.25em] text-violet-300 font-semibold">
                My Toolkit
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white leading-none">
              Tech Stack
            </h2>

            <p className="mt-2 text-sm text-zinc-500 max-w-[240px]">
              Technologies I use to craft smooth digital experiences.
            </p>
          </div>

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-violet-300 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
            <Binary size={22} />
          </div>
        </div>

        {/* Cards */}
        <div className="space-y-4">
          {softwares.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: i * 0.08,
                duration: 0.5,
              }}
              whileHover={{
                scale: 1.02,
              }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-white/[0.02] p-5 transition-all duration-500 hover:border-violet-500/30 hover:bg-white/[0.06]"
            >
              {/* Hover Glow */}
              <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.18),transparent_40%)]" />

              <div className="relative z-10 flex items-center justify-between">
                {/* Left */}
                <div className="flex items-center gap-4">
                  {/* Icon */}
                  <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-black/30">
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                    {techIcons[item.label] ? (
                      <img
                        src={techIcons[item.label]}
                        alt={item.label}
                        className="h-7 w-7 object-contain transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <Code2
                        size={20}
                        className="text-violet-300"
                      />
                    )}
                  </div>

                  {/* Info */}
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-white">
                        {item.label}
                      </h3>

                      <ArrowUpRight
                        size={14}
                        className="text-zinc-600 transition-all duration-300 group-hover:text-violet-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </div>

                    <p className="mt-1 text-xs text-zinc-500">
                      Professional Experience
                    </p>

                    {/* Progress */}
                    <div className="mt-3 flex items-center gap-3">
                      <div className="h-2 w-28 overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{
                            width: `${(item.dots / 5) * 100}%`,
                          }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 1,
                            delay: 0.3 + i * 0.1,
                          }}
                          className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-400 to-violet-300 shadow-[0_0_15px_rgba(139,92,246,0.9)]"
                        />
                      </div>

                      <span className="text-xs font-semibold text-violet-300">
                        {item.dots * 20}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Badge */}
                <div className="hidden md:flex flex-col items-end">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-600">
                    Level
                  </span>

                  <span className="mt-1 text-sm font-bold text-white">
                    {item.dots >= 4
                      ? "Advanced"
                      : item.dots >= 3
                      ? "Intermediate"
                      : "Beginner"}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.aside>
  );
};

export default TechAside;