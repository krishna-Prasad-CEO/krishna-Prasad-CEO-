
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { USER_DATA } from '../constants';

const Experience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline for the operational history drawing effect
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
          end: "bottom 80%",
          scrub: 1,
        }
      });

      // Draw the vertical line
      tl.fromTo(lineRef.current, 
        { scaleY: 0 }, 
        { scaleY: 1, ease: "none", duration: 2 }
      );

      // Animate experience items
      gsap.utils.toArray('.exp-item').forEach((item: any, i) => {
        gsap.from(item, {
          x: -50,
          opacity: 0,
          filter: "blur(10px)",
          duration: 1,
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        });
      });

      // Academy section parallax
      gsap.from(".academy-card", {
        y: 100,
        opacity: 0,
        rotateX: -20,
        duration: 1.5,
        scrollTrigger: {
          trigger: ".academy-card",
          start: "top 90%",
        }
      });

      // Awards stagger
      gsap.from(".award-card", {
        scale: 0.9,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        scrollTrigger: {
          trigger: ".awards-grid",
          start: "top 85%",
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-32 px-6 bg-[#080808] relative overflow-hidden">
      {/* Background warp effect */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-[#818cf8] to-transparent"></div>
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-[#00f3ff] to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row gap-20">
          {/* Experience & Awards */}
          <div className="flex-1 space-y-16">
            <div className="space-y-12">
              <div className="space-y-2">
                <h2 className="text-3xl md:text-5xl font-sync font-bold tracking-widest text-[#818cf8] uppercase">Operational History</h2>
                <p className="text-gray-500 font-mono text-[10px] tracking-[0.5em] uppercase">Chronological Warp // Log_v2.05</p>
              </div>

              <div className="relative pt-4">
                {/* Timeline Line */}
                <div ref={lineRef} className="absolute top-0 left-0 w-px h-full bg-gradient-to-b from-[#818cf8] via-[#818cf8] to-transparent origin-top"></div>
                
                <div className="space-y-16">
                  {USER_DATA.experiences.map((exp, idx) => (
                    <div key={idx} className="exp-item relative pl-12">
                      {/* Node */}
                      <div className="absolute top-2 left-[-4px] w-2 h-2 bg-[#818cf8] rounded-full shadow-[0_0_15px_#818cf8] z-20"></div>
                      <div className="absolute top-2 left-[-10px] w-5 h-5 border border-[#818cf833] rounded-full animate-ping opacity-20"></div>
                      
                      <div className="text-[10px] font-mono text-[#818cf8] mb-2 tracking-tighter uppercase opacity-60 flex items-center gap-2">
                        <span className="w-4 h-px bg-[#818cf833]"></span>
                        {exp.period}
                      </div>
                      
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-xl md:text-2xl font-bold font-sync text-white uppercase group hover:text-[#818cf8] transition-colors cursor-default">
                          {exp.role}
                        </h3>
                        <span className="text-[9px] px-2 py-0.5 border border-[#818cf855] text-[#818cf8] font-mono tracking-widest">
                          {exp.type}
                        </span>
                      </div>
                      
                      <div className="text-[#818cf8] font-mono text-sm uppercase tracking-widest mb-4">
                        @ {exp.company}
                      </div>
                      
                      <p className="text-gray-400 text-sm leading-relaxed max-w-xl font-light">
                        {exp.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <h2 className="text-3xl font-sync font-bold tracking-widest text-[#00f3ff] uppercase">Distinctions</h2>
              <div className="awards-grid grid gap-6">
                {USER_DATA.awards.map((award, i) => (
                  <div key={i} className="award-card glass p-8 border-l-4 border-[#00f3ff] group hover:bg-[#00f3ff0a] transition-all hover:translate-x-2">
                    <div className="flex justify-between items-start mb-2">
                      <div className="text-xl font-bold font-sync group-hover:text-[#00f3ff] transition-colors uppercase">{award}</div>
                      <svg className="w-6 h-6 text-[#00f3ff] opacity-20 group-hover:opacity-100" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path></svg>
                    </div>
                    <div className="text-xs font-mono text-gray-500 uppercase tracking-[0.3em]">SECURE_ARCHIVE // DISTINCTION_{i + 1}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Academy */}
          <div className="flex-1 space-y-16">
            <div className="space-y-8 sticky top-32">
              <h2 className="text-3xl font-sync font-bold tracking-widest text-white uppercase">Academy</h2>
              <div className="academy-card glass p-10 space-y-8 relative overflow-hidden group perspective-1000">
                <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-10 transition-opacity">
                  <div className="text-9xl font-sync font-bold rotate-12">GCE</div>
                </div>
                
                <div className="relative z-10">
                  <div className="text-[#00f3ff] font-mono text-xs mb-3 tracking-[0.5em] uppercase animate-pulse">Institution_Identified</div>
                  <h3 className="text-3xl font-bold font-sync uppercase leading-none tracking-tighter group-hover:text-[#00f3ff] transition-colors">{USER_DATA.education.college}</h3>
                </div>

                <div className="space-y-6 relative z-10">
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-px bg-white/20"></div>
                    <div className="text-xl text-white font-mono uppercase tracking-widest">{USER_DATA.education.degree}</div>
                  </div>
                  
                  <div className="glass inline-flex items-center gap-6 px-6 py-4 border-white/5">
                    <span className="text-gray-500 text-xs font-mono uppercase tracking-widest">Core Performance:</span>
                    <span className="text-4xl font-bold text-[#00f3ff] font-sync neon-text">{USER_DATA.education.cgpa}</span>
                  </div>
                </div>

                <div className="pt-10 border-t border-white/10 relative z-10">
                  <div className="text-[10px] text-gray-500 font-mono tracking-[0.4em] mb-6 uppercase flex items-center gap-3">
                    <span className="w-2 h-2 bg-white rounded-full opacity-20"></span>
                    Language Stacks Active
                  </div>
                  <div className="flex flex-wrap gap-4">
                    {USER_DATA.languages.map(l => (
                      <span key={l} className="text-[10px] px-4 py-2 bg-white/5 border border-white/10 text-white font-mono uppercase tracking-widest hover:border-[#00f3ff] hover:text-[#00f3ff] transition-all cursor-default">
                        {l}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Extra HUD Decoration */}
              <div className="p-6 border border-white/5 font-mono text-[9px] text-gray-600 uppercase tracking-[0.5em] space-y-2">
                 <div className="flex justify-between">
                    <span>Academy_Sync:</span>
                    <span className="text-[#00f3ff]">100% Verified</span>
                 </div>
                 <div className="h-0.5 w-full bg-white/5 relative">
                    <div className="absolute top-0 left-0 h-full w-[89.5%] bg-[#00f3ff] shadow-[0_0_10px_#00f3ff]"></div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
