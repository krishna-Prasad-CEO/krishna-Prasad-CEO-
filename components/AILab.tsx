
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const AILab: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    // Generate nodes and paths
    const ctx = gsap.context(() => {
      gsap.to(".pulse-node", {
        scale: 1.5,
        opacity: 0.8,
        duration: 2,
        repeat: -1,
        yoyo: true,
        stagger: { amount: 2, from: "random" },
        ease: "sine.inOut"
      });

      gsap.to(".flow-path", {
        strokeDashoffset: 0,
        duration: 3,
        repeat: -1,
        ease: "none",
        stagger: 0.2
      });
    }, svgRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="py-32 px-6 relative bg-[#050505] overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        <div className="order-2 md:order-1 relative h-[500px]">
          <svg ref={svgRef} viewBox="0 0 400 400" className="w-full h-full opacity-60">
            {/* Background connection paths */}
            {[...Array(12)].map((_, i) => (
              <path 
                key={i}
                d={`M ${Math.random()*400} ${Math.random()*400} L ${Math.random()*400} ${Math.random()*400}`}
                stroke="#00f3ff33"
                strokeWidth="1"
                fill="none"
              />
            ))}
            {/* Flowing animated paths */}
            {[...Array(5)].map((_, i) => (
              <path 
                key={i}
                className="flow-path"
                d={`M ${50 + i*60} 0 Q ${200 + i*20} 200 ${50 + i*60} 400`}
                stroke="url(#gradient-flow)"
                strokeWidth="2"
                strokeDasharray="100, 300"
                strokeDashoffset="400"
                fill="none"
              />
            ))}
            {/* Glowing nodes */}
            {[...Array(15)].map((_, i) => (
              <circle 
                key={i}
                className="pulse-node"
                cx={Math.random()*400}
                cy={Math.random()*400}
                r="4"
                fill="#00f3ff"
              />
            ))}
            <defs>
              <linearGradient id="gradient-flow" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#00f3ff" stopOpacity="0" />
                <stop offset="50%" stopColor="#00f3ff" />
                <stop offset="100%" stopColor="#00f3ff" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-48 h-48 rounded-full border border-[#00f3ff33] animate-spin-slow flex items-center justify-center">
                <div className="w-32 h-32 rounded-full border-t-2 border-[#ff00e5] animate-spin"></div>
             </div>
          </div>
        </div>

        <div className="order-1 md:order-2 space-y-8">
          <h2 className="text-4xl md:text-6xl font-sync font-bold tracking-tighter">
            INNOVATION <span className="text-[#00f3ff]">LAB</span>
          </h2>
          <div className="space-y-4">
            <p className="text-gray-400 leading-relaxed text-lg">
              Exploring the frontiers of <span className="text-white font-bold">Artificial General Intelligence</span>. My lab focuses on building autonomous systems that reason, plan, and execute with surgical precision.
            </p>
            <ul className="space-y-3 font-mono text-sm text-[#00f3ff]">
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-[#00f3ff] rounded-full"></span>
                MULTI-AGENT ORCHESTRATION (LANGGRAPH)
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-[#00f3ff] rounded-full"></span>
                RAG-DRIVEN KNOWLEDGE SYNTHESIS
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-[#00f3ff] rounded-full"></span>
                FINE-TUNED DOMAIN SPECIALISTS
              </li>
            </ul>
          </div>
          <button
  onClick={() =>
    window.open(
      "https://huggingface.co/spaces/krishna-coc/career_conversation",
      "_blank"
    )
  }
  className="px-10 py-4 glass border border-[#00f3ff33] text-[#00f3ff] font-sync font-bold text-sm tracking-widest uppercase hover:bg-[#00f3ff11] transition-all"
>
  Enter Research Portal
</button>
        </div>
      </div>
    </section>
  );
};

export default AILab;
