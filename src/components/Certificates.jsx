import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

const Certificates = ({ certificates = [] }) => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="certificates" className="cert-minimal-section relative z-10">
      <div className="cert-header-minimal">
        <h2 className="serif-luxury text-4xl text-white mb-2">Achievements</h2>
        <p className="text-zinc-500 text-sm tracking-widest uppercase">Certifications & Awards</p>
      </div>

      <div className="cert-scroll-container">
        {(certificates || []).map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="cert-card-minimal group"
            onClick={() => setSelectedImage(item.image)}
          >
            <div className="cert-image-wrapper-minimal">
              <img 
                src={item.image || "https://images.unsplash.com/photo-1589330694653-968536136d7a?q=80&w=1200&auto=format&fit=crop"} 
                alt={item.title} 
                className="cert-img-minimal"
              />
              <div className="cert-image-overlay-minimal">
                <ZoomIn size={24} className="text-white" />
                <span className="text-[10px] font-bold tracking-widest text-white uppercase ml-2">View Full Size</span>
              </div>
            </div>

            <div className="cert-content-minimal">
              <span className="text-[#9b87f5] text-[9px] font-bold uppercase tracking-widest">{item.org}</span>
              <h3 className="text-white text-sm font-bold mt-1 mb-2 truncate">{item.title}</h3>
              <div className="flex items-center justify-between">
                <span className="text-zinc-400 text-[9px]">{item.date}</span>
                <span className="text-zinc-400 text-[8px] font-mono">{item.id}</span>
              </div>

            </div>
          </motion.div>
        ))}
      </div>

      {/* FULL SIZE IMAGE POPUP */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="cert-modal-overlay"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="cert-modal-content"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="cert-modal-close"
                onClick={() => setSelectedImage(null)}
              >
                <X size={24} />
              </button>
              <img src={selectedImage} alt="Certificate Full Size" className="cert-modal-img" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;
