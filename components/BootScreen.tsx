
import React, { useEffect, useState } from 'react';
import { gsap } from 'gsap';

interface BootScreenProps {
  onComplete: () => void;
}

const BootScreen: React.FC<BootScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("INITIALIZING AI CORE...");
  
  const messages = [
    "INITIALIZING AI CORE...",
    "LOADING NEURAL NETWORKS...",
    "SYNCING SYSTEM DESIGN MODULES...",
    "FETCHING CINEMATIC ASSETS...",
    "DEPLOYING KRISHNA'S CONSCIOUSNESS...",
    "SYSTEM READY."
  ];

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 5) + 1;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        
        // Final Dramatic sequence
        const tl = gsap.timeline({
            onComplete: onComplete
        });

        tl.to(".boot-content", {
            scale: 0.9,
            duration: 0.1,
            repeat: 3,
            yoyo: true,
            ease: "none"
        })
        .to(".boot-screen", {
            duration: 0.05,
            x: 10,
            repeat: 5,
            yoyo: true,
            ease: "none"
        })
        .to("#boot-flash", {
            opacity: 1,
            duration: 0.1
        })
        .to(".boot-screen", {
            opacity: 0,
            filter: "blur(50px)",
            scale: 1.5,
            duration: 0.8,
            ease: "expo.in"
        });
      }
      setProgress(current);
      setMessage(messages[Math.min(Math.floor(current / 18), messages.length - 1)]);
    }, 40);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="boot-screen fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center font-mono overflow-hidden">
      <div className="boot-content max-w-xl w-full px-6 space-y-8 relative">
        <div className="space-y-2">
          <div className="flex justify-between text-[#00f3ff] text-sm mb-1 tracking-widest font-bold">
            <span className="animate-pulse">SYSTEM BOOT SEQUENCE</span>
            <span className="neon-text">{progress}%</span>
          </div>
          <div className="h-1.5 w-full bg-gray-900 overflow-hidden relative border border-[#00f3ff33]">
            <div 
              className="h-full bg-[#00f3ff] shadow-[0_0_20px_#00f3ff]" 
              style={{ width: `${progress}%`, transition: 'width 0.1s linear' }}
            />
          </div>
        </div>

        <div className="text-xs text-[#00f3ff88] h-48 overflow-hidden font-mono bg-white/5 p-4 border border-white/5">
          <p className="text-[#00f3ff] font-bold tracking-widest mb-2 animate-pulse"> {message}</p>
          <div className="space-y-1 opacity-50 text-[10px]">
            <p> KERNEL LOADED: 0x823A...F31</p>
            <p> AGENTIC_AI_ACTIVE: TRUE</p>
            <p> MEMORY_LATENCY: 12ms</p>
            <p> RAG_PIPELINE: CONNECTED</p>
            <p> HANDSHAKE_PROTOCOL: VERIFIED</p>
            <p> BYPASSING_LIMITERS... 100%</p>
            <p> DEPLOYING_VISUAL_INTERFACE...</p>
            <p> AUTH_TOKEN: {Math.random().toString(36).substring(7).toUpperCase()}</p>
          </div>
        </div>

        <div className="text-[10px] text-gray-600 absolute bottom-[-100px] left-0 w-full text-center uppercase tracking-[0.5em] opacity-30">
          Terminal Access Only | Krishna Prasad S
        </div>
      </div>
      
      <div className="absolute inset-0 bg-white opacity-0 pointer-events-none z-[101]" id="boot-flash"></div>
    </div>
  );
};

export default BootScreen;
