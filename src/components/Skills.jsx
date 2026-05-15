import { motion } from "framer-motion";
import {
  Code2,
  Brain,
  Globe,
  Database,
  Terminal,
  Cpu,
  Blocks,
  Layers3,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const Skills = ({ skills = [] }) => {
  const getIcon = (index) => {
    const icons = [
      <Code2 size={22} />,
      <Brain size={22} />,
      <Globe size={22} />,
      <Database size={22} />,
      <Terminal size={22} />,
      <Cpu size={22} />,
      <Blocks size={22} />,
      <Layers3 size={22} />,
    ];

    return icons[index % icons.length];
  };

  const getBgImage = (skill, index) => {
    const images = [
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop", // Cyber setup
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop", // Abstract dark
      "https://images.unsplash.com/photo-1633412802994-5c058f151b66?q=80&w=800&auto=format&fit=crop", // AI network
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop", // Matrix code
      "https://images.unsplash.com/photo-1581291518857-48278ba3fd5c?q=80&w=800&auto=format&fit=crop", // UI wireframes
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800&auto=format&fit=crop", // Digital network
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop", // CPU chip
      "https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?q=80&w=800&auto=format&fit=crop", // Space
    ];
    
    // Simple hash to consistently map a string to an image, or fallback to index
    let hash = 0;
    for (let i = 0; i < skill.length; i++) hash += skill.charCodeAt(i);
    return images[hash % images.length];
  };

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#050505] px-6 py-32 md:px-14"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-violet-500/10 blur-[120px]" />

      <div className="absolute bottom-0 right-0 h-[250px] w-[250px] rounded-full bg-fuchsia-500/10 blur-[120px]" />

      {/* Grid Texture */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-24 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 backdrop-blur-xl"
            >
              <Sparkles size={12} className="text-violet-300" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-violet-300">
                Expertise
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-black leading-[0.9] tracking-tight text-white"
            >
              Skills &
              <br />
              Technologies
            </motion.h2>
          </div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-md text-sm md:text-base leading-relaxed text-zinc-500"
          >
            Crafting immersive web experiences with modern frameworks,
            scalable backend systems, and beautiful UI engineering.
          </motion.p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 xl:grid-cols-3">
          {skills.map((skillObj, i) => {
            const skillTitle = typeof skillObj === 'string' ? skillObj : skillObj.title;
            const customImage = typeof skillObj === 'object' && skillObj.image ? skillObj.image : null;
            
            return (
            <motion.div
              key={skillTitle || i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: i * 0.08,
                duration: 0.5,
              }}
              whileHover={{
                y: -8,
              }}
              className="group relative overflow-hidden rounded-[30px] border border-white/10 p-7 min-h-[240px] shadow-[0_10px_40px_rgba(0,0,0,0.5)] transition-all duration-500 hover:border-violet-500/30 hover:shadow-[0_20px_60px_-15px_rgba(139,92,246,0.35)]"
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-50"
                style={{ backgroundImage: `url(${customImage || getBgImage(skillTitle, i)})` }}
              />
              
              {/* Gradient Overlays for readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/20" />
              <div className="absolute inset-0 bg-gradient-to-br from-[#050505]/90 to-transparent" />

              {/* Hover Glow */}
              <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.25),transparent_60%)]" />

              {/* Floating Blur */}
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-violet-500/20 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative z-10 flex h-full flex-col justify-between">
                {/* Top */}
                <div className="flex items-start justify-between">
                  {/* Icon */}
                  <div className="flex h-16 w-16 items-center justify-center rounded-[20px] border border-white/10 bg-white/[0.03] text-violet-300 transition-all duration-500 group-hover:scale-110 group-hover:bg-violet-500/20">
                    {getIcon(i)}
                  </div>

                  {/* Arrow */}
                  <ArrowUpRight
                    size={18}
                    className="text-zinc-700 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-300"
                  />
                </div>

                {/* Bottom */}
                <div className="mt-10">
                  <p className="mb-2 text-[11px] uppercase tracking-[0.25em] text-zinc-600">
                    Technology
                  </p>

                  <h3 className="text-3xl font-black tracking-tight text-white transition-all duration-300 group-hover:text-violet-300">
                    {skillTitle}
                  </h3>

                  {/* Tech Tags */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full border border-white/10 px-2 py-1 text-[10px] text-zinc-400">
                      Modern
                    </span>

                    <span className="rounded-full border border-white/10 px-2 py-1 text-[10px] text-zinc-400">
                      Scalable
                    </span>

                    <span className="rounded-full border border-white/10 px-2 py-1 text-[10px] text-zinc-400">
                      Clean UI
                    </span>
                  </div>

                  {/* Animated Line */}
                  <div className="mt-6 h-[2px] w-full overflow-hidden rounded-full bg-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1,
                        delay: 0.2 + i * 0.08,
                      }}
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-400 to-violet-300"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )})}
        </div>
      </div>
    </section>
  );
};

export default Skills;