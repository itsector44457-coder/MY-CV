import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export default function WelcomeScreen({ welcome }) {
  return (
    <section className="min-h-screen bg-[#050505] flex flex-col items-center justify-center relative overflow-hidden text-white">
      {/* Decorative Corners */}
      <div className="absolute top-5 right-5 w-10 h-10 border-t-[1.5px] border-r-[1.5px] border-[#8b5cf6]/40 pointer-events-none" />
      <div className="absolute bottom-5 left-5 w-10 h-10 border-b-[1.5px] border-l-[1.5px] border-[#8b5cf6]/40 pointer-events-none" />
      
      {/* Grid Background */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.02]" 
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      />
      
      {/* Glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] bg-[#8b5cf6]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="text-center z-10 flex flex-col items-center relative">
        <motion.p 
          initial={{ opacity: 0, y: -10 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="text-[11px] tracking-[0.5em] text-zinc-500 italic mb-2.5 lowercase"
        >
          {welcome?.subtitle || "welcome to my"}
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="leading-[0.85] mb-1 flex flex-col sm:block"
        >
          <span className="font-serif text-[clamp(4.5rem,13vw,10rem)] font-black tracking-[-0.06em] text-[#f5f0e8] uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.05)]">
            PORT
          </span>
          <span className="font-serif text-[clamp(4.5rem,13vw,10rem)] font-black tracking-[-0.06em] italic text-[#f5f0e8] relative top-1 drop-shadow-[0_0_15px_rgba(255,255,255,0.05)]">
            FOLIO
          </span>
        </motion.div>
        
        <motion.div 
          initial={{ scaleX: 0 }} 
          animate={{ scaleX: 1 }} 
          className="w-20 h-px bg-zinc-600/50 my-4" 
        />
        
        <motion.div 
          initial={{ opacity: 0, y: 50 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1, delay: 0.35 }}
        >
          <img 
            src="/welcome-char.png" 
            alt="Character" 
            className="w-[min(300px,52vw)] h-auto block mx-auto drop-shadow-[0_20px_30px_rgba(139,92,246,0.15)] opacity-90 object-contain" 
          />
        </motion.div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        className="absolute bottom-8 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-[9px] tracking-[0.4em] uppercase text-zinc-500">
          {welcome?.scrollHint || "scroll to explore"}
        </span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ArrowDown size={14} className="text-zinc-500" />
        </motion.div>
      </motion.div>
    </section>
  );
}
