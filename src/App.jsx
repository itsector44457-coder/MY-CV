import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowDown, Settings } from 'lucide-react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import AdminPanel from './components/AdminPanel';
import Header from './components/Header';
import PhotoLightbox from './components/PhotoLightbox';

// Pages
import HomePage from './pages/HomePage';
import AboutPageView from './pages/AboutPageView';
import WorkPage from './pages/WorkPage';
import ContactPage from './pages/ContactPage';







/* ====================================================
   📦 DEFAULT PORTFOLIO DATA
   ==================================================== */
const DEFAULT_DATA = {
  welcome: {
    subtitle: 'welcome to my',
    title: 'PORTFOLIO',
    scrollHint: 'scroll to explore',
  },
  profile: {
    name: 'VIJAY SINGH SENGAR',
    photo: '/profile.png',
    roles: ['Data Scientist', 'MERN Stack Developer', 'AI Builder'],
    availability: 'Available',
    quote: 'Building AI-powered products that solve real-world problems.',
    philosophy: 'To become a top Data Scientist and build impactful AI-powered SaaS products that solve real-world problems through innovation, analytics, and automation.',
    about: `Hello,\n\nI am an aspiring Data Scientist and MERN Stack Developer with strong skills in frontend development, backend APIs, AI integration, and real-world SaaS product development.\n\nPassionate about building AI-powered solutions, analytics platforms, and automation systems. Experienced in developing scalable web applications, AI-integrated products, and problem-solving through data-driven approaches.`,
    heroHeadline: 'DATA SCIENTIST',
    heroFocus:
      'Building intelligent systems through high-precision data modeling and modern ML/MERN stacks.',
  },
  education: [
    { year: 'Present', title: 'Bachelor of Computer Applications (BCA)', place: 'IPS Academy, Rajendra Nagar, Indore (2nd Year)' },
  ],
  journey: [
    {
      year: 'Present',
      duration: 'Ongoing',
      title: 'Aspiring Data Scientist & AI Builder',
      tag: 'Growth Phase',
      desc: 'Building impactful AI-powered SaaS products that solve real-world problems through innovation, analytics, and automation.',
      icon: '⭐',
    },
    {
      year: 'Past',
      duration: 'Internships',
      title: 'Web Development Internships',
      tag: 'Experience Phase',
      desc: 'Completed JavaScript, HTML/CSS, and React.js Internships at Indori Coding. Gained hands-on experience in component-based architecture and frontend UI.',
      icon: '💻',
    },
    {
      year: 'Past',
      duration: 'Certification',
      title: 'AI Data Analyst',
      tag: 'Learning Phase',
      desc: 'Completed Forage AI Data Analyst Certificate virtual experience program.',
      icon: '🚀',
    }
  ],
  softwares: [
    { label: 'Python', abbr: 'Py', color: '#4B8BBE', dots: 5 },
    { label: 'React.js', abbr: 'Re', color: '#61DAFB', dots: 5 },
    { label: 'Node.js', abbr: 'No', color: '#339933', dots: 4 },
    { label: 'Next.js', abbr: 'Nx', color: '#000000', dots: 4 },
    { label: 'MongoDB', abbr: 'Db', color: '#47A248', dots: 4 },
    { label: 'Pandas', abbr: 'Pd', color: '#150458', dots: 4 },
    { label: 'SQL', abbr: 'SQL', color: '#336791', dots: 4 },
  ],
  personalSkills: [
    { title: 'Fast Learner', image: '' },
    { title: 'Problem Solving', image: '' },
    { title: 'AI Integration', image: '' },
    { title: 'Creative Thinking', image: '' },
    { title: 'UI Designing', image: '' },
    { title: 'Debugging', image: '' },
    { title: 'Building Real Products', image: '' },
    { title: 'Solo & Team Collaboration', image: '' },
    { title: 'Consistency', image: '' },
  ],
  contact: {
    phone: '+91 00000 00000',
    email: 'kt103263@gmail.com',
    linkedin: 'linkedin.com/in/vijay-singh-sengar-9309533a9',
    github: 'github.com/itsector44457-coder',
    address: 'Indore, Madhya Pradesh, India',
    web3formsKey: '',
  },
  nameReveal: {
    revealName: 'VIJAY SINGH SENGAR',
    taglines: ['Data Scientist', 'MERN Stack Developer', 'AI Builder'],
    marquee: 'SCALING AI • CRAFTING CODE • BUILDING PRODUCTS • '
  },


  projects: [
    {
      id: '01',
      title: 'Acadexis',
      slug: 'acadexis',
      category: 'AI-Powered Coaching Management SaaS Platform',
      year: '2024',
      isFeatured: true,
      clientName: 'Acadexis',
      completionDate: '2024',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop',
      description: 'Built a SaaS-based coaching management system for handling student management, finance, and operations. Developed AI-powered features including chatbot, performance prediction, and AI timetable generation.',
      tags: ['React.js', 'MongoDB', 'Cloudinary', 'AI Integrations'],
      metrics: [
        { label: 'Multi-tenant', value: 'Yes' },
        { label: 'AI Features', value: 'Integrated' },
        { label: 'Architecture', value: 'Scalable' }
      ],
      features: [
        'AI Chatbot',
        'Student Performance Prediction',
        'AI Timetable Generation',
        'Multi-tenant Architecture'
      ],
      github: '#',
      demo: '#',
      size: 'large',
    },
    {
      id: '02',
      title: 'Viral Clip Finder AI',
      category: 'AI Tool',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
      description: 'Developed an AI-based platform for discovering trending and viral clips. Focused on user experience and smart content discovery.',
      tags: ['JavaScript', 'React.js', 'AI Tools'],
      github: '#',
      demo: '#',
      size: 'medium',
    },
    {
      id: '03',
      title: 'Student Loan Management System',
      category: 'Web Application',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
      description: 'Built a complete student loan management web application with full functionality, implementing data management, authentication, and user workflows.',
      tags: ['MERN Stack'],
      github: '#',
      demo: '#',
      size: 'medium',
    },
    {
      id: '04',
      title: 'Roasahab Wear',
      category: 'E-Commerce Website',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop',
      description: 'Developed a modern e-commerce platform with responsive UI and product management features. Focused on frontend design and seamless user experience.',
      tags: ['React.js', 'Node.js', 'MongoDB'],
      github: '#',
      demo: '#',
      size: 'medium',
    },
    {
      id: '05',
      title: 'Live Tracker App',
      category: 'Tracking Application',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop',
      description: 'Built a real-time tracking application for tracking location through mobile devices. Worked on live data flow and tracking functionality.',
      tags: ['MERN Stack'],
      github: '#',
      demo: '#',
      size: 'medium',
    },
    {
      id: '06',
      title: 'Free New Movie Streaming',
      category: 'Streaming Platform',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1200&auto=format&fit=crop',
      description: 'Created a movie streaming platform with modern UI and streaming features.',
      tags: ['MERN Stack'],
      github: '#',
      demo: '#',
      size: 'medium',
    }
  ],
  certificates: [
    {
      title: "Forage AI Data Analyst Certificate",
      org: "Forage",
      date: "2024",
      id: "AI-DA-2024",
      skills: ["AI", "Data Analytics"],
      image: "https://images.unsplash.com/photo-1589330694653-968536136d7a?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "React.js Internship",
      org: "Indori Coding",
      date: "2024",
      id: "REACT-INT",
      skills: ["React.js", "Frontend Architecture"],
      image: "https://images.unsplash.com/photo-1589330694653-968536136d7a?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "JavaScript Internship",
      org: "Indori Coding",
      date: "2024",
      id: "JS-INT",
      skills: ["JavaScript", "Web Development"],
      image: "https://images.unsplash.com/photo-1589330694653-968536136d7a?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "HTML/CSS Internship",
      org: "Indori Coding",
      date: "2024",
      id: "HTML-INT",
      skills: ["HTML", "CSS", "Responsive UI"],
      image: "https://images.unsplash.com/photo-1589330694653-968536136d7a?q=80&w=1200&auto=format&fit=crop",
    }
  ]
};


/* ====================================================
   🚀 MAIN APP
   ==================================================== */
export default function App() {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('portfolioData_v3');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        
        // Migrate personalSkills from array of strings to array of objects
        if (parsed.personalSkills && typeof parsed.personalSkills[0] === 'string') {
          parsed.personalSkills = parsed.personalSkills.map(skill => ({ title: skill, image: '' }));
        }

        // Deep merge with DEFAULT_DATA to ensure new keys exist
        return {
          ...DEFAULT_DATA,
          ...parsed,
          projects: parsed.projects || DEFAULT_DATA.projects,
          journey: parsed.journey || DEFAULT_DATA.journey,
          certificates: parsed.certificates || DEFAULT_DATA.certificates,
          softwares: parsed.softwares || DEFAULT_DATA.softwares,
          personalSkills: parsed.personalSkills || DEFAULT_DATA.personalSkills,
          nameReveal: parsed.nameReveal || DEFAULT_DATA.nameReveal,
          contact: { ...DEFAULT_DATA.contact, ...parsed.contact },
          profile: { ...DEFAULT_DATA.profile, ...parsed.profile },
        };
      } catch (e) {
        console.error("Failed to parse local storage", e);
      }
    }
    return DEFAULT_DATA;
  });


  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  const saveToLocal = () => {
    localStorage.setItem('portfolio_data_v3', JSON.stringify(data));
    alert('Portfolio Updated Successfully! 🎉');
    setIsAdminOpen(false);
  };

  const resetToDefault = () => {
    if (confirm('Are you sure? This will wipe all your custom edits.')) {
      setData(DEFAULT_DATA);
      localStorage.removeItem('portfolio_data_v3');
    }
  };

  return (
    <BrowserRouter>
      {/* Admin Toggle Button */}
      <button 
        onClick={() => setIsAdminOpen(true)}
        style={{
          position: 'fixed', bottom: '20px', right: '20px', zIndex: 999,
          background: '#fff', color: '#000', width: '45px', height: '45px',
          borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(0,0,0,0.3)', border: 'none', cursor: 'pointer'
        }}
      >
        <Settings size={20} />
      </button>

      {/* Admin Panel Overlay */}
      {isAdminOpen && (
        <AdminPanel 
          data={data} 
          setData={setData} 
          onSave={saveToLocal} 
          onReset={resetToDefault}
          onClose={() => setIsAdminOpen(false)} 
        />
      )}

      {/* Global Background Effects */}
      <div className="pointer-events-none fixed inset-0 bg-[#050505]" style={{ zIndex: -2 }} />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(155,135,245,0.15),transparent_60%)]" style={{ zIndex: -1 }} />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(155,135,245,0.1),transparent_60%)]" style={{ zIndex: -1 }} />
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" style={{ zIndex: -1 }} />

      {/* Navigation Header */}
      <Header />

      {/* Router View */}
      <Routes>
        <Route path="/" element={<HomePage data={data} />} />
        <Route path="/about" element={<AboutPageView data={data} />} />
        <Route path="/projects" element={<WorkPage data={data} />} />
        <Route path="/contact" element={<ContactPage data={data} />} />
      </Routes>

      {/* Global Lightbox */}
      {lightboxPhoto && <PhotoLightbox photo={lightboxPhoto} onClose={() => setLightboxPhoto(null)} />}
    </BrowserRouter>
  );
}
