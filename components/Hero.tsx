
'use client';

import { useEffect, useState } from 'react';

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isClient, setIsClient] = useState(false);

  // Generate consistent particle data
  const getParticleData = () => {
    const particles = [];
    for (let i = 0; i < 50; i++) {
      // Use index-based seed for consistent positioning
      const seed1 = (i * 12345) % 10000 / 100;
      const seed2 = (i * 67890) % 10000 / 100;
      const seed3 = (i * 54321) % 7000 / 1000 + 3;
      const seed4 = (i * 98765) % 5000 / 1000;
      
      particles.push({
        left: seed1,
        top: seed2,
        duration: seed3,
        delay: seed4
      });
    }
    return particles;
  };

  const particles = getParticleData();

  useEffect(() => {
    setIsClient(true);
    
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section className="min-h-screen relative overflow-hidden flex items-center justify-center">
      {/* Dynamic Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-slate-900 to-black">
        {/* Animated Gradient Orbs */}
        <div 
          className="absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-r from-cyan-500/30 to-blue-600/30 rounded-full blur-3xl animate-pulse"
          style={isClient ? {
            transform: `translate(${mousePosition.x * 0.1}px, ${mousePosition.y * 0.1}px)`
          } : {}}
        ></div>
        <div 
          className="absolute -bottom-40 -right-40 w-96 h-96 bg-gradient-to-r from-purple-500/20 to-pink-600/20 rounded-full blur-3xl animate-pulse"
          style={isClient ? {
            transform: `translate(-${mousePosition.x * 0.05}px, -${mousePosition.y * 0.05}px)`,
            animationDelay: '1s'
          } : { animationDelay: '1s' }}
        ></div>
        <div 
          className="absolute top-1/2 left-1/2 w-80 h-80 bg-gradient-to-r from-emerald-500/15 to-teal-600/15 rounded-full blur-3xl animate-ping"
          style={isClient ? {
            transform: `translate(-50%, -50%) translate(${mousePosition.x * 0.03}px, ${mousePosition.y * 0.03}px)`,
            animationDuration: '4s'
          } : {
            transform: 'translate(-50%, -50%)',
            animationDuration: '4s'
          }}
        ></div>
      </div>

      {/* Floating Particles */}
      {isClient && (
        <div className="absolute inset-0">
          {particles.map((particle, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full opacity-20"
              style={{
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                animation: `float ${particle.duration}s ease-in-out infinite`,
                animationDelay: `${particle.delay}s`
              }}
            />
          ))}
        </div>
      )}

      {/* Animated Grid Lines */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path 
                d="M 60 0 L 0 0 0 60" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1"
                className="text-cyan-400"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Animated Tech Wires */}
      <div className="absolute inset-0">
        <svg className="w-full h-full opacity-30">
          <g className="animate-pulse">
            <path
              d="M0,200 Q300,100 600,200 T1200,200"
              stroke="url(#wire-gradient)"
              strokeWidth="2"
              fill="none"
              className="animate-dash"
            />
            <path
              d="M0,400 Q400,300 800,400 T1600,400"
              stroke="url(#wire-gradient-2)"
              strokeWidth="1"
              fill="none"
              className="animate-dash-slow"
            />
          </g>
          <defs>
            <linearGradient id="wire-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
            <linearGradient id="wire-gradient-2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Floating Code Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/5 text-cyan-400/40 text-sm font-mono animate-float-up">
          {'{ code: "innovation" }'}
        </div>
        <div className="absolute top-1/2 right-1/4 text-purple-400/30 text-sm font-mono animate-float-down">
          const future = await build();
        </div>
        <div className="absolute bottom-1/3 left-1/3 text-emerald-400/35 text-sm font-mono animate-float-right">
          npm run universe
        </div>
        <div className="absolute top-1/3 right-1/5 text-pink-400/25 text-sm font-mono animate-float-left">
          {'<Developer />'}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div className="text-center lg:text-left">
          <div className="inline-block mb-4">
            <span className="text-cyan-400 text-sm font-mono bg-cyan-400/10 px-4 py-2 rounded-full border border-cyan-400/30 backdrop-blur-sm">
              <i className="ri-terminal-line mr-2"></i>
              Software Engineer
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="text-white">Hi, I'm</span>
            <span className="block text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text animate-gradient-flow">
              Alex Johnson
            </span>
          </h1>
          
          <h2 className="text-xl md:text-2xl text-gray-300 mb-8 font-light">
            Crafting Digital Experiences with 
            <span className="text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text"> Innovation</span>
          </h2>
          
          <p className="text-lg text-gray-400 mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed">
            I transform complex challenges into elegant solutions, building scalable applications 
            that shape the future of technology and user experience.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="group bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 rounded-full hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 cursor-pointer whitespace-nowrap font-medium shadow-2xl hover:shadow-cyan-500/30 transform hover:scale-105 relative overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></span>
              <span className="relative flex items-center gap-2">
                <i className="ri-rocket-line text-lg"></i>
                Explore Projects
              </span>
            </button>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="group border-2 border-cyan-400/50 text-cyan-400 px-8 py-4 rounded-full hover:bg-cyan-400/10 hover:border-cyan-400 transition-all duration-300 cursor-pointer whitespace-nowrap font-medium backdrop-blur-sm transform hover:scale-105"
            >
              <span className="flex items-center gap-2">
                <i className="ri-message-line text-lg group-hover:animate-pulse"></i>
                Get In Touch
              </span>
            </button>
          </div>
        </div>
        
        <div className="relative flex justify-center">
          {/* Floating Tech Icons with Orbiting Animation */}
          <div className="absolute animate-orbit-slow">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-2xl transform -translate-x-24 -translate-y-24">
              <i className="ri-code-s-slash-line text-2xl text-white"></i>
            </div>
          </div>
          <div className="absolute animate-orbit-reverse">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center shadow-2xl transform translate-x-28 -translate-y-16">
              <i className="ri-terminal-box-line text-xl text-white"></i>
            </div>
          </div>
          <div className="absolute animate-orbit-fast">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center shadow-2xl transform -translate-x-32 translate-y-20">
              <i className="ri-database-2-line text-lg text-white"></i>
            </div>
          </div>
          <div className="absolute animate-orbit-slow-reverse">
            <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center shadow-2xl transform translate-x-24 translate-y-28">
              <i className="ri-server-line text-xl text-white"></i>
            </div>
          </div>
          
          {/* Central Innovation Hub */}
          <div className="w-80 h-80 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full animate-spin-slow border-2 border-cyan-400/30 shadow-2xl"></div>
            <div className="absolute inset-4 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-full animate-pulse border border-blue-400/40 shadow-xl"></div>
            <div className="absolute inset-8 bg-gradient-to-r from-purple-500/40 to-pink-500/40 rounded-full animate-spin-reverse border border-purple-400/50 shadow-lg"></div>
            
            <div className="absolute inset-16 bg-gradient-to-br from-gray-900/90 to-slate-800/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-2xl border-2 border-cyan-400/50">
              <div className="text-center">
                <div className="relative mb-2">
                  <i className="ri-brain-line text-6xl text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text animate-pulse"></i>
                  <div className="absolute inset-0 animate-ping opacity-30">
                    <i className="ri-brain-line text-6xl text-cyan-400/50"></i>
                  </div>
                </div>
                <div className="text-white text-sm font-mono animate-typing">Future.build()</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Scroll Indicator */}
      <div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce cursor-pointer"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <div className="flex flex-col items-center gap-2 hover:text-cyan-400 transition-colors duration-300">
          <span className="text-sm font-light opacity-80">Discover More</span>
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-cyan-400 rounded-full mt-2 animate-scroll-dot"></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        @keyframes float-up {
          0%, 100% { transform: translateY(0px); opacity: 0.4; }
          50% { transform: translateY(-30px); opacity: 0.7; }
        }
        
        @keyframes float-down {
          0%, 100% { transform: translateY(0px); opacity: 0.3; }
          50% { transform: translateY(30px); opacity: 0.6; }
        }
        
        @keyframes float-right {
          0%, 100% { transform: translateX(0px); opacity: 0.35; }
          50% { transform: translateX(20px); opacity: 0.7; }
        }
        
        @keyframes float-left {
          0%, 100% { transform: translateX(0px); opacity: 0.25; }
          50% { transform: translateX(-20px); opacity: 0.5; }
        }
        
        @keyframes gradient-flow {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes orbit-slow {
          from { transform: rotate(0deg) translateX(120px) rotate(0deg); }
          to { transform: rotate(360deg) translateX(120px) rotate(-360deg); }
        }
        
        @keyframes orbit-fast {
          from { transform: rotate(0deg) translateX(140px) rotate(0deg); }
          to { transform: rotate(360deg) translateX(140px) rotate(-360deg); }
        }
        
        @keyframes orbit-reverse {
          from { transform: rotate(360deg) translateX(130px) rotate(-360deg); }
          to { transform: rotate(0deg) translateX(130px) rotate(0deg); }
        }
        
        @keyframes orbit-slow-reverse {
          from { transform: rotate(360deg) translateX(110px) rotate(-360deg); }
          to { transform: rotate(0deg) translateX(110px) rotate(0deg); }
        }
        
        @keyframes dash {
          0% { stroke-dasharray: 0, 1000; }
          50% { stroke-dasharray: 100, 1000; }
          100% { stroke-dasharray: 0, 1000; }
        }
        
        @keyframes dash-slow {
          0% { stroke-dasharray: 0, 800; }
          50% { stroke-dasharray: 80, 800; }
          100% { stroke-dasharray: 0, 800; }
        }
        
        @keyframes typing {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0.7; }
        }
        
        @keyframes scroll-dot {
          0% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(12px); opacity: 0.5; }
          100% { transform: translateY(0); opacity: 1; }
        }
        
        .animate-float-up { animation: float-up 4s ease-in-out infinite; }
        .animate-float-down { animation: float-down 5s ease-in-out infinite; }
        .animate-float-right { animation: float-right 6s ease-in-out infinite; }
        .animate-float-left { animation: float-left 4.5s ease-in-out infinite; }
        .animate-gradient-flow { 
          background-size: 200% 200%;
          animation: gradient-flow 3s ease-in-out infinite;
        }
        .animate-orbit-slow { animation: orbit-slow 20s linear infinite; }
        .animate-orbit-fast { animation: orbit-fast 15s linear infinite; }
        .animate-orbit-reverse { animation: orbit-reverse 18s linear infinite; }
        .animate-orbit-slow-reverse { animation: orbit-slow-reverse 22s linear infinite; }
        .animate-dash { animation: dash 4s ease-in-out infinite; }
        .animate-dash-slow { animation: dash-slow 6s ease-in-out infinite; }
        .animate-typing { animation: typing 2s ease-in-out infinite; }
        .animate-scroll-dot { animation: scroll-dot 2s ease-in-out infinite; }
        .animate-spin-slow { animation: spin 8s linear infinite; }
        .animate-spin-reverse { animation: spin 6s linear infinite reverse; }
      `}</style>
    </section>
  );
}
