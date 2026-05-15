import { motion } from 'framer-motion';

export default function ThanksScreen({ contact }) {
  if (!contact) return null;
  return (
    <section className="relative h-screen w-full bg-[#050505] flex items-center justify-center overflow-hidden">
      {/* Background Decorative Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif text-[20vw] font-black text-white/[0.02] whitespace-nowrap pointer-events-none z-0">
        FAREWELL
      </div>
      
      <div className="relative z-10 max-w-[1200px] w-full px-8 sm:px-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-[#9b87f5] text-[10px] sm:text-[11px] font-bold tracking-[0.4em] sm:tracking-[0.5em] uppercase mb-4 sm:mb-5"
          >
            Thank you for exploring my work
          </motion.p>
          
          <h1 className="font-serif font-black text-[clamp(2.5rem,6vw,5rem)] leading-[1.1] tracking-[-0.04em] text-[#f5f0e8] mb-6">
            Thanks for <br/>
            <span className="text-[#c4b5fd] italic">Visiting !!</span>
          </h1>

          <div className="w-[50px] h-[2px] bg-[#9b87f5] mx-auto mb-6 rounded-full" />

          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-[550px] mx-auto mb-8 sm:mb-10">
            I'm currently open to new opportunities and collaborations.<br/>
            Let's build something extraordinary together.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-10">
            <a 
              href={`mailto:${contact.email}`} 
              className="bg-[rgba(255,255,255,0.03)] border border-white/5 px-8 sm:px-10 py-5 sm:py-6 rounded-[20px] sm:rounded-3xl no-underline transition-all duration-300 min-w-[260px] sm:min-w-[280px] hover:bg-[rgba(155,135,245,0.08)] hover:-translate-y-1 hover:border-[#8b5cf6]/30 group backdrop-blur-md"
            >
              <span className="text-zinc-500 uppercase tracking-widest text-[9px] group-hover:text-[#c4b5fd] transition-colors">Email Me</span>
              <p className="text-white font-bold text-sm mt-1.5">{contact.email}</p>
            </a>
            <a 
              href={contact.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-[rgba(255,255,255,0.03)] border border-white/5 px-8 sm:px-10 py-5 sm:py-6 rounded-[20px] sm:rounded-3xl no-underline transition-all duration-300 min-w-[260px] sm:min-w-[280px] hover:bg-[rgba(155,135,245,0.08)] hover:-translate-y-1 hover:border-[#8b5cf6]/30 group backdrop-blur-md"
            >
              <span className="text-zinc-500 uppercase tracking-widest text-[9px] group-hover:text-[#c4b5fd] transition-colors">Connect</span>
              <p className="text-white font-bold text-sm mt-1.5">LinkedIn Profile</p>
            </a>
          </div>

          <div>
            <p className="text-zinc-500 font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.2em] sm:tracking-widest">
              Handcrafted with ❤️ by Vijay Singh Sengar
            </p>
          </div>

        </motion.div>
      </div>

      {/* Floating Glow */}
      <div className="absolute bottom-[-10%] right-[-5%] w-[40vw] h-[40vw] bg-[#8b5cf6]/10 blur-[100px] rounded-full pointer-events-none" />
    </section>
  );
}
