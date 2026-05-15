import { motion } from 'framer-motion';

const Experience = ({ journey = [] }) => {
  return (
    <section id="experience" className="relative z-10 px-6 py-28 md:px-16 bg-[#050505]">
      {/* Background ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#9b87f5]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="mx-auto max-w-5xl relative z-10">
        <div className="mb-20">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-[0.4em] text-[#9b87f5] font-bold"
          >
            My Journey
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-5 text-4xl font-black uppercase text-[#f5f0e8] md:text-6xl lg:text-7xl serif-luxury"
          >
            Experience &<br />Timeline
          </motion.h2>
        </div>

        <div className="relative pl-4 md:pl-10">
          {/* Neon Spine */}
          <div className="absolute left-[7px] md:left-[19px] top-4 bottom-0 w-[2px] bg-gradient-to-b from-[#9b87f5] via-[#8b5cf6]/50 to-transparent shadow-[0_0_15px_rgba(155,135,245,0.8)]" />

          <div className="grid gap-12">
            {journey.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, type: 'spring', stiffness: 100 }}
                className="relative group"
              >
                {/* Glowing Dot on Spine */}
                <div className="absolute -left-[30px] md:-left-[42px] top-6 h-[16px] w-[16px] rounded-full bg-[#050505] border-[3px] border-[#9b87f5] shadow-[0_0_10px_rgba(155,135,245,0.8)] group-hover:scale-125 group-hover:bg-[#9b87f5] transition-all duration-300 z-10" />

                {/* Glassmorphic Card */}
                <div className="overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-br from-[#121212] to-[#050505] p-8 md:p-10 backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 hover:border-[#9b87f5]/40 hover:shadow-[0_15px_40px_-15px_rgba(155,135,245,0.2)]">
                  
                  {/* Subtle inner top highlight */}
                  <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                  <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex-1 min-w-0 pr-0 lg:pr-8">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-2xl border border-white/5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] group-hover:bg-[#9b87f5]/10 group-hover:border-[#9b87f5]/30 transition-all duration-300">
                          {item.icon || '🚀'}
                        </div>
                        <div>
                          <p className="text-xs uppercase tracking-[0.2em] text-[#9b87f5] font-bold">
                            {item.year}
                          </p>
                          <p className="mt-1 text-[10px] uppercase tracking-widest text-zinc-500 font-semibold">
                            {item.duration}
                          </p>
                        </div>
                      </div>
                      
                      <h3 className="mt-2 text-2xl md:text-3xl font-black text-[#f5f0e8] leading-tight group-hover:text-white transition-colors">
                        {item.title}
                      </h3>
                      
                      <div className="mt-4 inline-block rounded-full bg-[#9b87f5]/10 px-4 py-1.5 border border-[#9b87f5]/20">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#d8b4fe]">
                          {item.tag}
                        </span>
                      </div>
                    </div>

                    <p className="flex-1 max-w-xl text-base md:text-lg leading-relaxed text-zinc-400 lg:mt-0 mt-4 group-hover:text-zinc-300 transition-colors">
                      {item.desc || item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
