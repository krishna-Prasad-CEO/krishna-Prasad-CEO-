
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { TextPlugin } from 'gsap/TextPlugin';
import { USER_DATA } from '../constants';

gsap.registerPlugin(TextPlugin);

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const nameContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Initial Reveal Timeline
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

      // Hidden startup state
      tl.set(".hero-part", { opacity: 0, scale: 1.2, filter: 'blur(20px)' })
        .set(".hud-line", { scaleX: 0 })
        .set(".core-orb", { scale: 0, rotation: -180 });

      // Sequence
      tl.to(".core-orb", { scale: 1, rotation: 0, duration: 2, ease: "elastic.out(1, 0.5)" })
        .to(".hud-line", { scaleX: 1, duration: 1.5, stagger: 0.1 }, "-=1.5")
        .to(".hero-part", { 
          opacity: 1, 
          scale: 1, 
          filter: 'blur(0px)', 
          duration: 2, 
          stagger: 0.2 
        }, "-=1");

      // 2. Interactive Neural Core (SVG Animation)
      gsap.to(".core-inner-ring", { rotation: 360, duration: 20, repeat: -1, ease: "none" });
      gsap.to(".core-outer-ring", { rotation: -360, duration: 30, repeat: -1, ease: "none" });

      // 3. Mouse Influence (3D Depth)
      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        const xPos = (clientX / window.innerWidth - 0.5) * 2;
        const yPos = (clientY / window.innerHeight - 0.5) * 2;

        // Neural Core Tilt
        gsap.to(coreRef.current, {
          rotationY: xPos * 25,
          rotationX: -yPos * 25,
          x: xPos * 30,
          y: yPos * 30,
          duration: 1.5,
          ease: "power2.out"
        });

        // Name Parallax
        gsap.to(".name-layer-1", { x: xPos * 40, y: yPos * 20, duration: 1.2 });
        gsap.to(".name-layer-2", { x: xPos * -30, y: yPos * -15, duration: 1.4 });
        gsap.to(".name-layer-3", { x: xPos * 60, y: yPos * 40, duration: 1.6 });

        // HUD subtle drift
        gsap.to(".hud-overlay", { x: xPos * 10, y: yPos * 10, duration: 2 });
      };

      window.addEventListener('mousemove', handleMouseMove);

      // 4. Text Scrambling / Data Feeds
      const scramble = (target: string, duration: number = 2) => {
        const el = document.querySelector(target);
        if (!el) return;
        const originalText = el.getAttribute('data-text') || el.textContent || "";
        // Fix: scrambleText is a premium GSAP plugin (ScrambleTextPlugin). 
        // Using standard TextPlugin for text animation instead to fix the TypeScript error.
        gsap.to(el, {
          duration: duration,
          text: {
            value: originalText
          }
        });
      };

      // Periodic data updates
      const dataInterval = setInterval(() => {
        const nodes = document.querySelectorAll('.data-feed');
        nodes.forEach(node => {
          const val = Math.floor(Math.random() * 1000).toString(16).toUpperCase();
          (node as HTMLElement).innerText = `0x${val}`;
        });
      }, 500);

      // 5. Scroll "Disassembly" Effect
      gsap.to(".hero-interface", {
        y: -150,
        opacity: 0,
        scale: 0.9,
        filter: "blur(30px)",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom center",
          scrub: 1
        }
      });

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        clearInterval(dataInterval);
      };
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen bg-[#020202] overflow-hidden flex items-center justify-center font-sync select-none">
      
      {/* BACKGROUND DEPTH LAYERS */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,243,255,0.05)_0%,transparent_70%)] opacity-50"></div>
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
        {/* Scanning Beam */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#00f3ff44] to-transparent animate-scan"></div>
      </div>

      <div className="hero-interface relative z-10 w-full h-full flex items-center justify-center perspective-2000">
        
        {/* INTERACTIVE NEURAL CORE */}
        <div ref={coreRef} className="core-orb absolute w-[600px] h-[600px] pointer-events-none opacity-40 md:opacity-100">
          <svg viewBox="0 0 400 400" className="w-full h-full">
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            {/* Inner Ring */}
            <circle cx="200" cy="200" r="100" fill="none" stroke="#00f3ff" strokeWidth="0.5" strokeDasharray="10 5" className="core-inner-ring" filter="url(#glow)"/>
            {/* Outer Ring */}
            <circle cx="200" cy="200" r="180" fill="none" stroke="#ff00e5" strokeWidth="0.5" strokeDasharray="5 15" className="core-outer-ring" opacity="0.5"/>
            {/* Connections */}
            {[...Array(8)].map((_, i) => (
              <line key={i} x1="200" y1="200" x2={200 + 150 * Math.cos(i * Math.PI/4)} y2={200 + 150 * Math.sin(i * Math.PI/4)} stroke="#00f3ff22" strokeWidth="0.5" />
            ))}
            {/* Center Core */}
            <circle cx="200" cy="200" r="10" fill="#00f3ff" className="animate-pulse shadow-[0_0_20px_#00f3ff]" />
          </svg>
        </div>

        {/* FRAGMENTED IDENTITY REVEAL */}
        <div ref={nameContainerRef} className="relative z-20 flex flex-col items-center justify-center text-center">
          
          <div className="name-layer-1 hero-part text-4xl md:text-7xl text-white font-bold tracking-tighter mix-blend-difference mb-2">
            KRISHNA
          </div>
          
          <div className="name-layer-2 hero-part text-6xl md:text-[10rem] text-[#00f3ff] neon-text font-bold tracking-tighter leading-none relative">
            PRASAD
            <div className="absolute -top-4 -right-12 text-[10px] text-white/20 font-mono tracking-[1em] uppercase hidden md:block">
              IDENT_VERIFIED
            </div>
          </div>
          
          <div className="name-layer-3 hero-part text-3xl md:text-6xl text-white/30 tracking-[1.5em] mt-4 flex items-center gap-8">
            <div className="hud-line h-px w-24 bg-white/20 origin-right"></div>
            <span>S</span>
            <div className="hud-line h-px w-24 bg-white/20 origin-left"></div>
          </div>

          {/* ASYMMETRICAL ROLE CALLOUTS */}
          <div className="mt-20 space-y-4">
             <div className="hero-part px-8 py-3 glass border border-[#00f3ff33] backdrop-blur-xl relative overflow-hidden group">
                <div className="text-[9px] font-mono text-[#00f3ff] mb-1 tracking-widest text-left">CURRENT_DEPLOYMENT:</div>
                <div className="text-sm md:text-xl text-white font-bold tracking-widest uppercase">
                  {USER_DATA.role}
                </div>
                {/* Glitch Overlay */}
                <div className="absolute inset-0 bg-[#00f3ff22] translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500"></div>
             </div>
          </div>
        </div>

        {/* HUD OVERLAY PANELS */}
        <div className="hud-overlay absolute inset-0 pointer-events-none z-30 font-mono">
          
          {/* Top Left Status */}
          <div className="absolute top-12 left-12 space-y-2 opacity-40">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#00f3ff] animate-pulse"></span>
              <span className="text-[10px] text-white tracking-widest">NEURAL_LINK: ACTIVE</span>
            </div>
            <div className="text-[9px] text-gray-500">SYNCING REALITY // 0xAF239</div>
          </div>

          {/* Bottom Left Stats */}
          <div className="absolute bottom-12 left-12 border-l border-white/20 pl-4 space-y-1 opacity-40">
            <div className="text-[9px] text-[#00f3ff]">LATENCY: 12ms</div>
            <div className="text-[9px] text-white">CORE_LOAD: 42%</div>
            <div className="text-[9px] text-gray-500 flex gap-2">ADDR: <span className="data-feed">0x7F</span></div>
          </div>

          {/* Right Floating Console */}
          <div className="absolute top-1/2 right-12 -translate-y-1/2 text-right space-y-6 hidden lg:block opacity-60">
             <div className="space-y-1">
                <div className="text-[8px] text-[#ff00e5] tracking-widest">MODULE_A</div>
                <div className="text-xs text-white">AGENTIC_ORCHESTRATOR</div>
             </div>
             <div className="space-y-1">
                <div className="text-[8px] text-[#00f3ff] tracking-widest">MODULE_B</div>
                <div className="text-xs text-white">SYSTEM_DESIGNER</div>
             </div>
             <div className="space-y-1">
                <div className="text-[8px] text-gray-500 tracking-widest">MODULE_C</div>
                <div className="text-xs text-white">LLM_ARCHITECT</div>
             </div>
          </div>
        </div>

      </div>

      {/* CALL TO ACTION */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-40 text-center">
        <div className="enter-prompt text-[#00f3ff] font-mono text-[10px] tracking-[1.2em] uppercase opacity-50 cursor-pointer hover:opacity-100 transition-opacity">
           INITIALIZE CORE
        </div>
        <div className="mt-4 h-16 w-[1px] bg-gradient-to-b from-[#00f3ff] to-transparent mx-auto"></div>
      </div>

      <style>{`
        @keyframes scan {
          0% { top: 0; }
          100% { top: 100%; }
        }
        .animate-scan {
          animation: scan 8s linear infinite;
        }
        .perspective-2000 {
          perspective: 2000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
      `}</style>
    </section>
  );
};

export default Hero;
