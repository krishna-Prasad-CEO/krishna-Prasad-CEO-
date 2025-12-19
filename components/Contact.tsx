
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { USER_DATA } from '../constants';

const Contact: React.FC = () => {
  const spotlightRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  
  // State for form handling
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [terminalBooted, setTerminalBooted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
        // Spotlight follow effect
        const onMouseMove = (e: MouseEvent) => {
            const rect = containerRef.current?.getBoundingClientRect();
            if (rect) {
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                gsap.to(spotlightRef.current, {
                    x: x - 250,
                    y: y - 250,
                    duration: 0.8,
                    ease: "power2.out"
                });
            }
        };

        window.addEventListener('mousemove', onMouseMove);
        
        // Typing effect for the heading
        gsap.to(".contact-heading", {
            duration: 2,
            text: "FINAL TERMINAL",
            ease: "none",
            scrollTrigger: {
                trigger: ".contact-heading",
                start: "top 90%"
            }
        });

        // Terminal appearance animation
        gsap.from(terminalRef.current, {
            scale: 0.8,
            opacity: 0,
            y: 50,
            duration: 1.2,
            ease: "expo.out",
            scrollTrigger: {
                trigger: terminalRef.current,
                start: "top 80%",
                onEnter: () => setTerminalBooted(true)
            }
        });

        return () => window.removeEventListener('mousemove', onMouseMove);
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setStatus('sending');

    setTimeout(() => {
        const subject = encodeURIComponent(`MISSION_SIGNAL: Contact from ${formState.name}`);
        const body = encodeURIComponent(
          `Project/Inquiry Signal Received.\n\n` +
          `SENDER IDENTIFIER: ${formState.name}\n` +
          `RETURN ADDRESS: ${formState.email}\n\n` +
          `TRANSMISSION PACKAGE:\n${formState.message}\n\n` +
          `-- END TRANSMISSION --`
        );
        
        window.location.href = `mailto:krishnaprasadandco12@gmail.com?subject=${subject}&body=${body}`;
        
        setStatus('sent');
        
        setTimeout(() => {
            setStatus('idle');
            setFormState({ name: '', email: '', message: '' });
        }, 5000);
    }, 1500);
  };

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center py-32 bg-[#020202] overflow-hidden">
      {/* Background Cinematic Elements */}
      <div ref={spotlightRef} className="absolute w-[500px] h-[500px] bg-[#00f3ff08] rounded-full blur-[100px] pointer-events-none z-0"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_black_90%)] z-[1]"></div>
      
      <div className="relative z-10 w-full max-w-6xl px-6">
        <div className="text-center space-y-6 mb-20">
          <h2 className="contact-heading text-5xl md:text-9xl font-sync font-bold tracking-tighter text-white uppercase min-h-[1em]"></h2>
          <div className="flex items-center justify-center gap-6">
            <div className="h-px w-24 bg-gradient-to-r from-transparent to-[#00f3ff]"></div>
            <p className="text-[#00f3ff] font-mono tracking-[1em] uppercase text-[10px] animate-pulse">Connection Established</p>
            <div className="h-px w-24 bg-gradient-to-l from-transparent to-[#00f3ff]"></div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Channel Uplink Info */}
          <div className="glass p-10 border-white/5 space-y-12 flex flex-col justify-between backdrop-blur-2xl relative overflow-hidden group min-h-[500px]">
            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-20 transition-opacity">
               <svg className="w-32 h-32 text-[#00f3ff]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            </div>

            <div className="space-y-10 relative z-10">
               <div className="space-y-2">
                 <h3 className="text-2xl font-sync font-bold tracking-widest text-[#00f3ff] uppercase">Channel Uplink</h3>
                 <div className="h-0.5 w-12 bg-[#00f3ff]"></div>
               </div>
               
               <div className="space-y-8 font-mono">
                  <div className="group/item">
                    <div className="text-gray-600 text-[10px] uppercase tracking-widest mb-2 group-hover/item:text-[#00f3ff] transition-colors"> encrypted_email</div>
                    <a href={`mailto:${USER_DATA.email}`} className="text-xl block hover:text-[#00f3ff] hover:translate-x-2 transition-all duration-300 break-all">{USER_DATA.email}</a>
                  </div>
                  <div className="group/item">
                    <div className="text-gray-600 text-[10px] uppercase tracking-widest mb-2 group-hover/item:text-[#00f3ff] transition-colors"> satellite_comms</div>
                    <a href={`tel:${USER_DATA.phone}`} className="text-xl block hover:text-[#00f3ff] hover:translate-x-2 transition-all duration-300">{USER_DATA.phone}</a>
                  </div>
                  <div className="group/item">
                    <div className="text-gray-600 text-[10px] uppercase tracking-widest mb-2 group-hover/item:text-[#00f3ff] transition-colors"> direct_link</div>
                    <a href={`https://wa.me/${USER_DATA.whatsapp.replace(/\+/g, '').replace(/\s/g, '')}`} className="text-xl block hover:text-[#00f3ff] hover:translate-x-2 transition-all duration-300">{USER_DATA.whatsapp}</a>
                  </div>
               </div>
            </div>

            <div className="flex gap-4 pt-10 border-t border-white/5 relative z-10">
               {[
                 { label: 'LI', link: USER_DATA.linkedin },
                 { label: 'GH', link: USER_DATA.github },
                 { label: 'LC', link: USER_DATA.leetcode }
               ].map((social) => (
                 <a key={social.label} href={social.link} target="_blank" className="w-12 h-12 flex items-center justify-center border border-white/10 rounded-sm hover:border-[#00f3ff] hover:bg-[#00f3ff11] hover:text-[#00f3ff] transition-all duration-300 font-mono text-xs font-bold">
                    {social.label}
                 </a>
               ))}
            </div>
          </div>

          {/* Windows Terminal Style Form */}
          <div ref={terminalRef} className="terminal-window bg-[#0c0c0c] border border-white/10 shadow-2xl relative overflow-hidden flex flex-col min-h-[500px]">
            {/* Terminal Header Bar */}
            <div className="bg-[#1e1e1e] px-4 py-2 flex items-center justify-between border-b border-white/5">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 text-[#00f3ff]">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 18H4V8h16v10zm0-14H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zM12 13H7v-2h5v2zm5 4H7v-2h10v2z"/></svg>
                </div>
                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">PowerShell - Krishna_Prasad_v4.0</span>
              </div>
              <div className="flex gap-4">
                 <div className="w-3 h-[1px] bg-gray-500 mt-2"></div>
                 <div className="w-3 h-3 border border-gray-500"></div>
                 <div className="text-gray-500 text-xs font-light">✕</div>
              </div>
            </div>

            {/* Terminal Content */}
            <div className="p-8 space-y-6 flex-1 font-mono text-xs">
              {terminalBooted && (
                <div className="space-y-4">
                  <div className="text-[#00f3ff] opacity-80 animate-pulse">
                    [SYSTEM] Terminal Handshake Verified...<br/>
                    [SYSTEM] Waiting for Input Signal...
                  </div>

                  <form className="space-y-8" onSubmit={handleSubmit}>
                    <div className="space-y-1 group">
                      <div className="flex items-center gap-2 text-gray-500">
                         <span className="text-[#00f3ff]">PS C:\Users\Guest&gt;</span>
                         <label className="uppercase tracking-widest text-[9px]">ident_name</label>
                      </div>
                      <input 
                        type="text" 
                        name="name"
                        value={formState.name}
                        onChange={handleInputChange}
                        required
                        placeholder="_" 
                        className="w-full bg-transparent border-none p-0 font-mono text-[#00f3ff] focus:outline-none placeholder:text-gray-800"
                      />
                    </div>

                    <div className="space-y-1 group">
                      <div className="flex items-center gap-2 text-gray-500">
                         <span className="text-[#00f3ff]">PS C:\Users\Guest&gt;</span>
                         <label className="uppercase tracking-widest text-[9px]">return_address</label>
                      </div>
                      <input 
                        type="email" 
                        name="email"
                        value={formState.email}
                        onChange={handleInputChange}
                        required
                        placeholder="_" 
                        className="w-full bg-transparent border-none p-0 font-mono text-[#00f3ff] focus:outline-none placeholder:text-gray-800"
                      />
                    </div>

                    <div className="space-y-1 group">
                      <div className="flex items-center gap-2 text-gray-500">
                         <span className="text-[#00f3ff]">PS C:\Users\Guest&gt;</span>
                         <label className="uppercase tracking-widest text-[9px]">transmission_package</label>
                      </div>
                      <textarea 
                        name="message"
                        value={formState.message}
                        onChange={handleInputChange}
                        required
                        rows={4} 
                        placeholder="_" 
                        className="w-full bg-transparent border-none p-0 font-mono text-[#00f3ff] focus:outline-none placeholder:text-gray-800 resize-none"
                      ></textarea>
                    </div>

                    <button 
                      type="submit"
                      disabled={status !== 'idle'}
                      className={`group relative w-full py-5 font-sync font-bold tracking-[0.4em] overflow-hidden transition-all uppercase text-[10px] ${
                        status === 'sent' 
                        ? 'bg-[#00f3ff] text-black shadow-[0_0_30px_#00f3ff66]' 
                        : 'bg-white text-black hover:bg-[#00f3ff]'
                      }`}
                    >
                      <span className="relative z-10">
                        {status === 'idle' && 'INITIATE_DEPLOYMENT()'}
                        {status === 'sending' && 'PACKAGING_SIGNAL...'}
                        {status === 'sent' && 'SIGNAL_TRANSMITTED'}
                      </span>
                    </button>
                    
                    {status === 'sending' && (
                      <div className="text-gray-600 animate-pulse text-[10px]">
                        &gt; Encrypting Data Packets...<br/>
                        &gt; Bypassing Neural Firewalls...<br/>
                        &gt; Establishing Satellite Handshake...
                      </div>
                    )}
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer Identity */}
        <div className="mt-48 text-center relative">
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] select-none pointer-events-none">
             <div className="text-[18vw] font-sync font-bold uppercase whitespace-nowrap tracking-tighter">AI ARCHITECT</div>
          </div>
          <div className="relative z-10 space-y-4">
            <div className="text-gray-400 font-sync text-2xl md:text-4xl font-bold tracking-widest uppercase">
              {USER_DATA.name}
            </div>
            <div className="flex items-center justify-center gap-4 text-gray-700 font-mono text-[8px] tracking-[1em] uppercase">
              <span>// NO_LIMITS</span>
              <span className="w-1 h-1 bg-gray-800 rounded-full"></span>
              <span>NO_COMPROMISE //</span>
            </div>
            <p className="font-mono text-[9px] text-gray-800 tracking-[1.5em] uppercase mt-4">
              &copy; MMXXV_TERMINAL_INTERFACE
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .terminal-window {
          box-shadow: 0 50px 100px -20px rgba(0, 0, 0, 0.5), 0 30px 60px -30px rgba(0, 243, 255, 0.1);
        }
      `}</style>
    </section>
  );
};

export default Contact;
