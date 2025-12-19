
import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextPlugin } from 'gsap/TextPlugin';
import BootScreen from './components/BootScreen';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import AILab from './components/AILab';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Contact from './components/Contact';

gsap.registerPlugin(ScrollTrigger, TextPlugin);

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const mainRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      gsap.to(cursorRef.current, { x: e.clientX, y: e.clientY, duration: 0, ease: 'none' });
      gsap.to(ringRef.current, { x: e.clientX - 10, y: e.clientY - 10, duration: 0.15, ease: 'power2.out' });
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  useEffect(() => {
    if (!loading) {
      const ctx = gsap.context(() => {
        // Global Camera Depth Simulation
        gsap.utils.toArray('section').forEach((section: any, i) => {
            gsap.from(section, {
                opacity: 0,
                y: 100,
                scale: 0.95,
                filter: 'blur(10px)',
                duration: 1.5,
                ease: 'expo.out',
                scrollTrigger: {
                    trigger: section,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            });
        });

        // Parallax Background movement
        gsap.to(".parallax-bg", {
          yPercent: -30,
          ease: "none",
          scrollTrigger: {
            trigger: mainRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true
          }
        });

        // Interactive Cursor Hover states
        const links = document.querySelectorAll('a, button');
        links.forEach(link => {
            link.addEventListener('mouseenter', () => {
                gsap.to(ringRef.current, { scale: 2.5, borderColor: '#818cf8', duration: 0.3 });
                gsap.to(cursorRef.current, { scale: 0.5, backgroundColor: '#818cf8', duration: 0.3 });
            });
            link.addEventListener('mouseleave', () => {
                gsap.to(ringRef.current, { scale: 1, borderColor: '#00f3ff', duration: 0.3 });
                gsap.to(cursorRef.current, { scale: 1, backgroundColor: '#00f3ff', duration: 0.3 });
            });
        });
      }, mainRef);
      return () => ctx.revert();
    }
  }, [loading]);

  return (
    <div className="relative bg-[#050505] min-h-screen text-white overflow-x-hidden selection:bg-[#00f3ff] selection:text-black">
      <div ref={cursorRef} className="custom-cursor hidden md:block"></div>
      <div ref={ringRef} className="cursor-ring hidden md:block"></div>

      {loading && <BootScreen onComplete={() => setLoading(false)} />}
      
      {!loading && (
        <main ref={mainRef} className="relative z-10">
          <div className="fixed inset-0 pointer-events-none z-0">
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#00f3ff10] via-transparent to-transparent opacity-40 parallax-bg"></div>
             <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
             <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black pointer-events-none"></div>
          </div>

          <Hero />
          <About />
          <Skills />
          <Projects />
          <AILab />
          <Experience />
          <Certifications />
          <Contact />
        </main>
      )}
    </div>
  );
};

export default App;
