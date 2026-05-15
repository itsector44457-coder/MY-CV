import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation();

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] border-b border-white/10 bg-black/50 backdrop-blur-md">
      <div className="container py-6 flex justify-between items-center bg-bg-color">
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="flex items-center gap-4"
        >
          <div className="w-8 h-8 bg-black flex items-center justify-center text-white font-black text-xs">V</div>
          <span className="font-black uppercase tracking-tighter text-sm">Vijay Singh Sengar</span>
        </motion.div>
        
        <nav className="hidden md:flex items-center gap-10">
          {links.map((item, i) => {
            const isActive = location.pathname === item.path;
            return (
              <motion.div
                key={item.name}
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to={item.path}
                  className={`text-[10px] font-bold uppercase tracking-[0.2em] transition-all ${
                    isActive ? 'text-violet-400 opacity-100' : 'text-white opacity-50 hover:opacity-100'
                  }`}
                >
                  [ {item.name} ]
                </Link>
              </motion.div>
            );
          })}
        </nav>

        <div className="text-[10px] font-bold uppercase tracking-widest opacity-50 hidden md:block">
          Portfolio.25
        </div>
      </div>
    </header>
  );
};

export default Header;
