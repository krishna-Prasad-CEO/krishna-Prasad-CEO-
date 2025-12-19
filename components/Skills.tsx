
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Rotate the entire grid slightly as we scroll
      gsap.to(gridRef.current, {
        rotationY: 15,
        rotationX: -10,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });

      // Individual skill card reveal
      const cards = gsap.utils.toArray('.skill-card');
      cards.forEach((card: any, i) => {
          gsap.from(card, {
            opacity: 0,
            scale: 0.5,
            z: -500,
            filter: 'blur(20px)',
            duration: 1.2,
            delay: i * 0.05,
            scrollTrigger: {
                trigger: card,
                start: "top 95%",
                toggleActions: "play none none reverse"
            }
          });

          // Floating logic
          gsap.to(card, {
            y: "random(-15, 15)",
            x: "random(-10, 10)",
            rotation: "random(-5, 5)",
            duration: "random(3, 5)",
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
          });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-48 px-6 relative overflow-hidden bg-[#050505] perspective-2000">
      <div className="max-w-7xl mx-auto text-center mb-32 relative z-10">
        <h2 className="text-6xl md:text-8xl font-sync font-bold tracking-tighter mb-6 uppercase">
          TECH <span className="text-[#00f3ff] neon-text">CONSTELLATION</span>
        </h2>
        <div className="h-px w-48 bg-gradient-to-r from-transparent via-[#00f3ff] to-transparent mx-auto mb-6"></div>
        <p className="text-gray-500 font-mono tracking-[0.5em] uppercase text-xs">Neural Synapse & Toolsets</p>
      </div>

      <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-4 gap-10 max-w-6xl mx-auto transition-transform">
        {SKILLS.map((skill, i) => (
          <div 
            key={i} 
            className="skill-card group relative h-64 bg-white/5 border border-white/10 flex flex-col items-center justify-center p-8 transition-all duration-500 hover:border-[#00f3ff] hover:bg-[#00f3ff11] hover:shadow-[0_0_50px_#00f3ff33] preserve-3d"
          >
            <div className="text-6xl mb-6 group-hover:scale-125 transition-transform duration-500 ease-out group-hover:drop-shadow-[0_0_15px_#00f3ff]">
              {skill.icon}
            </div>
            <h3 className="text-lg font-sync font-bold tracking-widest mb-2 text-white">{skill.name}</h3>
            <div className="h-0.5 w-0 group-hover:w-12 bg-[#00f3ff] transition-all duration-500"></div>
            <p className="text-[10px] text-[#00f3ff] uppercase tracking-[0.3em] mt-4 opacity-50 group-hover:opacity-100 transition-opacity">
              {skill.category}
            </p>
            
            {/* 3D background grid effect inside card */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] transition-opacity"></div>
          </div>
        ))}
      </div>

      {/* Decorative ambient background elements */}
      <div className="absolute top-1/2 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#ff00e505_0%,transparent_50%)] pointer-events-none"></div>
    </section>
  );
};

export default Skills;
