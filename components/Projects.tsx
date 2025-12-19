
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  const horizontalRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray('.project-slide');
      
      const scrollTween = gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          snap: 1 / (sections.length - 1),
          start: "top top",
          end: () => `+=${horizontalRef.current?.offsetWidth}`,
        }
      });

      // Cinematic entrance for each slide content
      sections.forEach((section: any) => {
          const content = section.querySelector('.slide-content');
          const image = section.querySelector('.project-image');
          
          gsap.from(content, {
              x: 200,
              opacity: 0,
              scale: 0.9,
              duration: 1,
              ease: "power2.out",
              scrollTrigger: {
                  trigger: section,
                  containerAnimation: scrollTween,
                  start: "left center",
                  toggleActions: "play none none reverse"
              }
          });

          gsap.from(image, {
              filter: "brightness(0) blur(20px)",
              scale: 1.5,
              duration: 1.5,
              ease: "expo.out",
              scrollTrigger: {
                  trigger: section,
                  containerAnimation: scrollTween,
                  start: "left center"
              }
          });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} id="projects" className="bg-black overflow-hidden h-screen flex flex-col justify-center relative">
      <div className="absolute top-20 left-12 z-20">
        <h2 className="text-6xl md:text-8xl font-sync font-bold tracking-tighter text-white/10 uppercase select-none">DEPLOYMENTS</h2>
      </div>

      <div className="px-12 mb-8 flex justify-between items-end relative z-20">
        <div className="space-y-2">
          <h2 className="text-5xl font-sync font-bold tracking-tighter text-white uppercase">Mission Select</h2>
          <div className="flex items-center gap-4">
            <div className="h-0.5 w-12 bg-[#00f3ff]"></div>
            <p className="text-[#00f3ff] font-mono tracking-[0.4em] uppercase text-[10px] neon-text">Strategic Operation Assets</p>
          </div>
        </div>
        <div className="hidden md:block">
           <div className="p-4 border border-white/10 bg-white/5 font-mono text-[10px] text-gray-400 uppercase tracking-widest backdrop-blur-md">
              <span className="text-[#00f3ff] animate-pulse mr-2">●</span> {PROJECTS.length} Systems Identified
           </div>
        </div>
      </div>

      <div 
        ref={horizontalRef} 
        className="flex h-[75vh] relative z-10"
        style={{ width: `${PROJECTS.length * 100}vw` }}
      >
        {PROJECTS.map((project) => (
          <div key={project.id} className="project-slide w-screen h-full flex items-center justify-center px-6 md:px-24">
            <div className="slide-content grid md:grid-cols-2 gap-12 w-full max-w-7xl items-center glass p-10 md:p-16 border-white/5 group hover:border-[#00f3ff22] transition-all duration-700 relative overflow-hidden">
              {/* Animated corner accents */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#00f3ff] group-hover:w-16 group-hover:h-16 transition-all"></div>
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#ff00e5] group-hover:w-16 group-hover:h-16 transition-all"></div>

              <div className="relative overflow-hidden aspect-video bg-black shadow-2xl">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="project-image w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 scale-110 group-hover:scale-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                <div className="absolute top-6 left-6 font-sync font-bold text-6xl text-[#00f3ff] opacity-20 group-hover:opacity-100 transition-opacity neon-text">{project.id}</div>
              </div>
              
              <div className="space-y-8">
                <div className="space-y-4">
                  <div className="px-3 py-1 bg-[#00f3ff22] text-[#00f3ff] font-mono text-[10px] tracking-widest uppercase inline-block border border-[#00f3ff55]">
                    {project.category}
                  </div>
                  <h3 className="text-4xl lg:text-5xl font-sync font-bold tracking-tighter leading-none group-hover:text-[#00f3ff] transition-colors">{project.title}</h3>
                </div>
                <p className="text-gray-400 text-lg leading-relaxed font-light">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-3">
                  {project.tech.map(t => (
                    <span key={t} className="text-[10px] font-mono px-4 py-1.5 bg-white/5 border border-white/10 text-gray-500 uppercase tracking-widest group-hover:border-[#00f3ff33] group-hover:text-white transition-all">{t}</span>
                  ))}
                </div>
                <div className="pt-6">
                    <a 
                      href={project.link === '#' ? undefined : project.link} 
                      target="_blank"
                      className={`group/btn relative inline-flex items-center gap-4 px-12 py-5 border ${project.link === '#' ? 'border-gray-800 text-gray-600' : 'border-[#00f3ff] text-[#00f3ff]'} font-bold tracking-[0.4em] overflow-hidden transition-all ${project.link !== '#' ? 'hover:bg-[#00f3ff] hover:text-black' : 'cursor-not-allowed'}`}
                    >
                      <span className="relative z-10">{project.link === '#' ? 'COMING SOON' : 'ACCESS MODULE'}</span>
                      {project.link !== '#' && (
                        <svg className="w-4 h-4 relative z-10 group-hover/btn:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                      )}
                    </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-10 left-0 w-full flex justify-center gap-4 px-12 z-20">
         {PROJECTS.map((_, i) => (
             <div key={i} className="h-1 flex-1 max-w-[100px] bg-white/10 relative overflow-hidden">
                <div className="h-full bg-[#00f3ff] w-0 transition-all duration-300"></div>
             </div>
         ))}
      </div>
    </div>
  );
};

export default Projects;
