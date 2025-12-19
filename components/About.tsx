
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { USER_DATA } from '../constants';

const About: React.FC = () => {
  const imageContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Bio-Scanner line animation
      gsap.to(".scanner-line", {
        top: "100%",
        duration: 3,
        repeat: -1,
        ease: "none"
      });

      // Subtle image floating
      gsap.to(".profile-frame", {
        y: -20,
        rotation: 1,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // Glow pulse
      gsap.to(".profile-glow", {
        opacity: 0.6,
        scale: 1.1,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }, imageContainerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="py-32 px-6 max-w-7xl mx-auto relative z-10 overflow-hidden">
      <div className="grid md:grid-cols-2 gap-20 items-center">
        <div className="space-y-8">
          <div className="inline-block px-4 py-1 border border-[#3b82f633] bg-[#3b82f608] text-[#3b82f6] font-mono text-[10px] tracking-[0.3em] uppercase">
            Subject_Identifier: 01
          </div>
          
          <h2 className="text-4xl md:text-7xl font-sync font-bold text-white tracking-tighter leading-none">
            THE <span className="text-[#3b82f6] neon-text-blue">ARCHITECT</span>
          </h2>
          
          <div className="space-y-6 text-gray-400 text-lg leading-relaxed font-light">
            <p className="border-l-2 border-[#3b82f6] pl-6 py-2 bg-gradient-to-r from-[#3b82f60a] to-transparent italic">
              "{USER_DATA.summary}"
            </p>
            <p className="font-mono text-sm uppercase tracking-wider text-gray-500">
              Operating at the intersection of AI innovation and high-scale engineering, I build systems that don't just solve problems—they define new paradigms. My focus lies in <span className="text-[#00f3ff] font-medium">Agentic AI</span> and robust <span className="text-white font-medium">System Architecture</span>.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
            <div className="group cursor-crosshair">
              <div className="text-3xl font-sync text-[#00f3ff] font-bold group-hover:scale-110 transition-transform origin-left">8.95</div>
              <div className="text-[10px] uppercase tracking-widest text-gray-600 font-mono mt-1">ACADEMIC_CGPA</div>
            </div>
            <div className="group cursor-crosshair">
              <div className="text-3xl font-sync text-[#3b82f6] font-bold group-hover:scale-110 transition-transform origin-left">WINNER</div>
              <div className="text-[10px] uppercase tracking-widest text-gray-600 font-mono mt-1">MAPATHON_2024</div>
            </div>
          </div>
        </div>

        <div ref={imageContainerRef} className="relative aspect-[3/4] max-w-md mx-auto md:ml-auto">
          {/* Holographic Glow */}
          <div className="profile-glow absolute inset-0 bg-[#00f3ff22] blur-[80px] rounded-full opacity-30 z-0"></div>
          
          {/* Framed Background Elements */}
          <div className="absolute -inset-4 border border-[#00f3ff22] opacity-50 z-10"></div>
          <div className="absolute -inset-8 border border-[#3b82f611] opacity-30 rotate-3 z-10"></div>
          
          {/* Main Image Container */}
          <div className="profile-frame relative w-full h-full glass border-[#00f3ff33] overflow-hidden group shadow-[0_0_50px_rgba(0,243,255,0.1)] z-20">
            <img 
              src={`https://github.com/${USER_DATA.github.split('/').pop()}.png`} 
              alt={USER_DATA.name} 
              className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:brightness-110 transition-all duration-1000"
              onError={(e) => {
                // Fallback to a high-quality cinematic placeholder if GitHub image fails
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000';
              }}
            />
            
            {/* Bio-Scanner Overlay */}
            <div className="scanner-line absolute top-0 left-0 w-full h-[2px] bg-[#00f3ff] shadow-[0_0_15px_#00f3ff] z-30 pointer-events-none"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none z-20"></div>
            
            {/* UI Corner Tags */}
            <div className="absolute top-4 left-4 font-mono text-[8px] text-[#00f3ff] opacity-80 z-30 tracking-widest bg-black/40 px-2 py-1">REF_ID: KP_ALPHA_01</div>
            <div className="absolute bottom-4 right-4 font-mono text-[8px] text-[#3b82f6] opacity-80 z-30 tracking-widest bg-black/40 px-2 py-1">DNA_SCAN: VERIFIED</div>
            
            {/* HUD Elements */}
            <div className="absolute top-1/2 left-2 -translate-y-1/2 flex flex-col gap-1 z-30">
               <div className="w-4 h-[1px] bg-[#00f3ff]"></div>
               <div className="w-2 h-[1px] bg-[#00f3ff]"></div>
               <div className="w-3 h-[1px] bg-[#00f3ff]"></div>
            </div>
          </div>

          {/* Floating Data Panel */}
          <div className="absolute -bottom-10 -left-10 p-8 glass border border-[#00f3ff33] space-y-2 backdrop-blur-2xl z-40 hidden lg:block">
             <div className="flex items-center gap-3">
                <span className="w-2 h-2 bg-[#00f3ff] rounded-full animate-pulse"></span>
                <div className="text-xs font-mono text-[#00f3ff] uppercase tracking-tighter">Current Location</div>
             </div>
             <div className="text-xl font-sync font-bold text-white uppercase">{USER_DATA.education.college.split(',').pop()?.trim() || 'INDIA'}</div>
             <div className="text-[9px] font-mono text-gray-500 uppercase tracking-widest mt-2 border-t border-white/10 pt-2">
                LAT: 11.6643° N | LONG: 78.1460° E
             </div>
          </div>
        </div>
      </div>
      <style>{`
        .neon-text-blue {
          text-shadow: 0 0 10px rgba(59, 130, 246, 0.7), 0 0 20px rgba(59, 130, 246, 0.5);
        }
      `}</style>
    </section>
  );
};

export default About;
