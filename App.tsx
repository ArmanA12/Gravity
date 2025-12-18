import React, { useState, useEffect, Suspense, lazy, useRef } from 'react';
import { useInView } from 'framer-motion';
import { Hero } from './components/Hero';
import { CustomCursor } from './components/CustomCursor';
import Background3D from './components/Background3D';
import { Menu, X, Loader2 } from 'lucide-react';

// Lazy Loaded Sections
const Work = lazy(() => import('./components/Work').then(m => ({ default: m.Work })));
const Projects = lazy(() => import('./components/Projects').then(m => ({ default: m.Projects })));
const Skills = lazy(() => import('./components/Skills').then(m => ({ default: m.Skills })));
const Services = lazy(() => import('./components/Services').then(m => ({ default: m.Services })));
const Timeline = lazy(() => import('./components/Timeline').then(m => ({ default: m.Timeline })));
const Testimonials = lazy(() => import('./components/Testimonials').then(m => ({ default: m.Testimonials })));
const Contact = lazy(() => import('./components/Contact').then(m => ({ default: m.Contact })));
const Footer = lazy(() => import('./components/Footer').then(m => ({ default: m.Footer })));

const SectionLoader = () => (
  <div className="w-full h-[60vh] flex flex-col items-center justify-center opacity-20 border-t border-white/5">
    <Loader2 className="animate-spin text-white mb-4" size={24} />
    <span className="font-mono text-[10px] tracking-[0.4em] uppercase">Loading_Node...</span>
  </div>
);

// High-performance wrapper that only mounts content when it enters viewport buffer
const LazySection = ({ id, children, minHeight = "80vh" }: { id: string, children: React.ReactNode, minHeight?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "400px 0px" });

  return (
    <section id={id} ref={ref} style={{ minHeight: isInView ? 'auto' : minHeight }}>
      <Suspense fallback={<SectionLoader />}>
        {isInView ? children : null}
      </Suspense>
    </section>
  );
};

const App: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navItems = React.useMemo(() => [
    { id: 'hero', label: 'PERSPECTIVE', num: '01' },
    { id: 'work', label: 'SELECTED', num: '02' },
    { id: 'projects', label: 'ARCHIVE', num: '03' },
    { id: 'services', label: 'SYSTEMS', num: '04' },
    { id: 'about', label: 'JOURNAL', num: '05' },
    { id: 'contact', label: 'TRANSMIT', num: '06' },
  ], []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { rootMargin: '-45% 0px -45% 0px' });

    document.querySelectorAll('section[id]').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen text-white font-sans bg-black selection:bg-white selection:text-black">
      <CustomCursor />
      
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Background3D />
      </div>

      <div className="bg-noise z-[9999]"></div>
      
      <div className="fixed top-8 right-8 z-[100] md:hidden mix-blend-difference">
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2">
          {mobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      <div className="flex flex-col md:flex-row min-h-screen relative z-10">
        <aside className={`fixed md:sticky top-0 left-0 w-full md:w-72 h-screen bg-black md:bg-transparent border-r border-white/5 z-50 flex flex-col justify-between p-10 transition-transform duration-1000 cubic-bezier(0.16, 1, 0.3, 1) ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-3 mb-1">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <h1 className="text-2xl font-bold tracking-[-0.05em]">PETER.SYS</h1>
            </div>
            <p className="text-[9px] font-mono text-neutral-600 tracking-[0.3em] uppercase">Architecture & Eng.</p>

            <nav className="mt-20 flex flex-col gap-8">
              {navItems.map((item) => (
                <button 
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="flex items-center gap-6 group text-left cursor-none"
                >
                  <span className={`font-mono text-[9px] transition-colors duration-500 ${activeSection === item.id ? 'text-white' : 'text-neutral-700'}`}>
                    {item.num}
                  </span>
                  <span className={`text-xs tracking-[0.4em] uppercase transition-all duration-500 ${activeSection === item.id ? 'text-white translate-x-2' : 'text-neutral-500 group-hover:text-white group-hover:translate-x-2'}`}>
                    {item.label}
                  </span>
                </button>
              ))}
            </nav>
          </div>

          <div className="space-y-8">
            <div className="flex flex-col gap-1">
               <span className="text-[8px] font-mono text-neutral-600 tracking-widest uppercase">Connectivity</span>
               <div className="flex items-center gap-2">
                 <div className="w-1 h-1 bg-white rounded-full animate-pulse"></div>
                 <span className="text-[10px] font-mono text-white tracking-widest">ENCRYPTED_IDLE</span>
               </div>
            </div>
            <div className="h-px bg-white/10 w-full"></div>
            <div className="text-[9px] font-mono text-neutral-700">©2024 V.01</div>
          </div>
        </aside>

        <main className="flex-1 w-full bg-transparent">
          <section id="hero"><Hero /></section>
          <LazySection id="work" minHeight="100vh"><Work /></LazySection>
          <LazySection id="projects" minHeight="400vh"><Projects /></LazySection>
          <LazySection id="skills" minHeight="40vh"><Skills /></LazySection>
          <LazySection id="services" minHeight="80vh"><Services /></LazySection>
          <LazySection id="about" minHeight="100vh"><Timeline /></LazySection>
          <LazySection id="testimonials" minHeight="60vh"><Testimonials /></LazySection>
          <LazySection id="contact" minHeight="80vh"><Contact /></LazySection>
          <Suspense fallback={null}><Footer /></Suspense>
        </main>
      </div>
    </div>
  );
};

export default App;