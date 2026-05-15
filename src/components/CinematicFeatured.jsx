import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowUpRight, Code } from 'lucide-react';


const CinematicFeatured = ({ projects = [] }) => {
  const featured = projects.find(p => p.isFeatured) || projects[0];
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [5, -5]);

  return (
    <section ref={containerRef} className="cinematic-section" style={{ position: 'relative' }}>
      <div className="noise-overlay" />
      <div className="bg-faded-text">{featured.title}</div>
      <div className="cinematic-glow" style={{ top: '20%', right: '10%' }} />
      <div className="cinematic-glow" style={{ bottom: '10%', left: '5%' }} />

      <div className="cinematic-container">
        {/* LEFT CONTENT */}
        <div className="cinematic-info">
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="subtitle-premium"
          >
            Featured Project
          </motion.p>

          <div className="text-reveal-mask">
            <motion.h1 
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="serif-luxury md:text-[8rem] text-6xl"
            >
              {featured.title}
            </motion.h1>
          </div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="desc-premium"
          >
            {featured.description}
          </motion.p>

          {/* Features List */}
          <div className="feature-list-cinematic">
            {(featured.features || []).map((feature, i) => (
              <motion.div 
                key={feature}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + (i * 0.05) }}
                className="feature-item-cinematic"
              >
                <div className="feature-dot" />
                {feature}
              </motion.div>
            ))}
          </div>

          {/* Tech Stack */}
          <div className="tech-pills-container" style={{ marginTop: '40px' }}>
            {(featured.tags || []).map((tag, i) => (
              <motion.span 
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 + (i * 0.05) }}
                className="tech-pill-premium"
              >
                {tag}
              </motion.span>
            ))}
          </div>

          {/* Metrics */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="metrics-cinematic"
          >
            {(featured.metrics || []).map((metric) => (
              <div key={metric.label} className="metric-card-cinematic">
                <span className="metric-value">{metric.value}</span>
                <span className="metric-label">{metric.label}</span>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <div className="cta-group">
            <motion.button whileHover={{ scale: 1.05 }} className="btn-cinematic primary">
              Live Demo <ArrowUpRight size={16} />
            </motion.button>

            <motion.button whileHover={{ scale: 1.05 }} className="btn-cinematic outline">
              Github <Code size={16} />
            </motion.button>
            <motion.button whileHover={{ scale: 1.05 }} className="btn-cinematic outline">
              Case Study <ArrowUpRight size={16} />
            </motion.button>
          </div>
        </div>

        {/* RIGHT CONTENT - MOCKUP */}
        <motion.div 
          style={{ y: y1, rotateX: rotate }}
          className="mockup-container"
        >
          <div className="laptop-mockup">
            <div className="laptop-screen">
              <img src={featured.image} alt={featured.title} />
            </div>
            
            {/* Floating Widgets */}
            <motion.div 
              style={{ y: y2 }}
              className="floating-widget widget-1"
            >
              <div style={{ fontSize: '10px', color: '#71717a', marginBottom: '8px' }}>Active Users</div>
              <div style={{ fontSize: '20px', fontWeight: 900 }}>1,284</div>
              <div style={{ height: '4px', width: '100%', background: '#222', borderRadius: '2px', marginTop: '8px' }}>
                <div style={{ height: '100%', width: '70%', background: '#9b87f5', borderRadius: '2px' }} />
              </div>
            </motion.div>

            <motion.div 
              style={{ y: y1 }}
              className="floating-widget widget-2"
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: '12px', fontWeight: 700 }}>Analytics</div>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} />
              </div>
              <div style={{ marginTop: '12px', display: 'flex', gap: '4px', alignItems: 'flex-end', height: '40px' }}>
                {[40, 70, 45, 90, 65, 80].map((h, i) => (
                  <div key={i} style={{ flex: 1, height: `${h}%`, background: '#9b87f5', borderRadius: '2px', opacity: 0.3 + (i * 0.1) }} />
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CinematicFeatured;
