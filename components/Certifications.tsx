
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { CERTIFICATIONS } from '../constants';

const Certifications: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cert-card", {
        opacity: 0,
        y: 50,
        rotationX: 45,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%"
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-32 px-6 relative bg-black overflow-hidden perspective-1000">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#818cf808] to-transparent pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-6 mb-20">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
          <div className="text-center">
            <h2 className="text-4xl md:text-6xl font-sync font-bold tracking-tighter text-white uppercase">Validations</h2>
            <p className="text-[#818cf8] font-mono text-[10px] tracking-[0.5em] mt-2 uppercase">Certifications & Learning Path</p>
          </div>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent via-white/10 to-transparent"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {CERTIFICATIONS.map((cert, i) => (
            <div 
              key={i} 
              className="cert-card glass p-8 border border-white/5 relative group hover:border-[#818cf8] transition-all duration-500 overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#818cf805] rounded-full blur-3xl group-hover:bg-[#818cf815] transition-all"></div>
              
              <div className="flex justify-between items-start mb-10">
                <div className="w-10 h-10 border border-[#818cf833] flex items-center justify-center text-[#818cf8] group-hover:bg-[#818cf8] group-hover:text-black transition-all">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                </div>
                <div className="text-[10px] font-mono text-gray-600 uppercase tracking-widest">{cert.date}</div>
              </div>

              <div className="space-y-2">
                <div className="text-gray-500 font-mono text-[9px] uppercase tracking-tighter">ISSUER: {cert.issuer}</div>
                <h3 className="text-lg font-sync font-bold text-white tracking-tight leading-tight group-hover:text-[#818cf8] transition-colors">{cert.name}</h3>
              </div>
              
              <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center">
                 <div className="text-[8px] font-mono text-gray-700 tracking-[0.3em] uppercase">Status: Validated</div>
                 <div className="w-2 h-2 rounded-full bg-[#818cf8] animate-pulse"></div>
              </div>
            </div>
          ))}
          
          {/* Progress Card Placeholder */}
          <div className="cert-card glass p-8 border border-white/5 bg-[#818cf803] flex flex-col justify-center items-center text-center space-y-4">
             <div className="text-[#818cf8] animate-spin">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
             </div>
             <div>
                <div className="text-white font-sync text-sm font-bold uppercase">Learning Expansion</div>
                <div className="text-gray-500 font-mono text-[9px] mt-1 tracking-widest uppercase">Ongoing Specialization</div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
