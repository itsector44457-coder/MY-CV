import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Projects = ({ projects = [] }) => {
  const [filter, setFilter] = useState('All');
  
  const categories = ['All', ...new Set(projects.map(p => p.category))];
  
  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="projects-section">
      {/* Background Glow */}
      <div className="bg-glow" />

      {/* Corner Borders */}
      <div className="corner-border corner-tl" />
      <div className="corner-border corner-tr" />
      <div className="corner-border corner-bl" />
      <div className="corner-border corner-br" />

      <div className="projects-container">
        {/* Heading */}
        <div className="projects-header">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="subtitle-premium"
          >
            some things i’ve built
          </motion.p>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="title-premium"
          >
            Projects
          </motion.h1>

          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            style={{ transformOrigin: 'left', width: '128px' }}
            className="title-line" 
          />

          {/* Category Filter */}
          <div className="filter-container-premium">
            {categories.map((cat, i) => (
              <motion.button
                key={cat}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + (i * 0.05) }}
                onClick={() => setFilter(cat)}
                className={`filter-btn-premium ${filter === cat ? 'active' : ''}`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Cards */}
        <motion.div layout className="projects-grid">
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="project-card-premium"
              >
                <div className="card-glow-overlay" />

                <div style={{ position: 'relative', zIndex: 10 }}>
                  {/* Number */}
                  <span className="card-id">
                    {project.id}
                  </span>

                  {/* Top */}
                  <div style={{ marginTop: '20px' }}>
                    <h2 className="card-title-premium">
                      {project.title}
                    </h2>

                    <span className="category-pill-premium">
                      {project.category}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="card-desc-premium">
                    {project.description || project.desc}
                  </p>

                  {/* Image */}
                  <div className="card-img-wrapper">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="card-img-premium"
                    />
                  </div>

                  {/* Footer */}
                  <div className="card-footer-premium">
                    <div className="tech-pills-container">
                      {(project.tags || project.tech || []).map((item) => (
                        <span
                          key={item}
                          className="tech-pill-premium"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <a href={project.demo || '#'} className="view-project-btn">
                      View Project
                      <span>↗</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Button */}
        <div className="view-all-container">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="view-all-btn-premium"
          >
            View All Projects →
          </motion.button>
        </div>
      </div>

      <style>{`
        .filter-container-premium {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 40px;
        }
        .filter-btn-premium {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #a1a1aa;
          padding: 8px 20px;
          border-radius: 999px;
          font-size: 13px;
          cursor: pointer;
          transition: 0.3s;
        }
        .filter-btn-premium:hover {
          background: rgba(255, 255, 255, 0.06);
          color: #fff;
        }
        .filter-btn-premium.active {
          background: #9b87f5;
          color: #000;
          border-color: #9b87f5;
          font-weight: 700;
        }
      `}</style>
    </section>
  );
};

export default Projects;
