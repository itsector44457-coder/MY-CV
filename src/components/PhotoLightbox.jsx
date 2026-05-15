import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function PhotoLightbox({ photo, onClose }) {
  if (!photo) return null;
  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }} 
        onClick={onClose} 
        className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center p-4"
      >
        <motion.div 
          initial={{ scale: 0.85 }} 
          animate={{ scale: 1 }} 
          exit={{ scale: 0.85 }} 
          onClick={e => e.stopPropagation()} 
          className="relative max-h-[90vh] max-w-[90vw] border border-white/10 rounded-2xl overflow-hidden bg-black flex items-center justify-center"
        >
          <img src={photo} alt="Full Size" className="max-h-[90vh] max-w-full w-auto object-contain" />
          <button 
            onClick={onClose} 
            className="absolute top-3 right-3 bg-black/60 border border-white/10 rounded-full p-1.5 text-white hover:bg-black/80 transition-colors"
          >
            <X size={18} />
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
