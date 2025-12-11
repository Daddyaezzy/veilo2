'use client';

import { Container } from './Container';
import { motion } from 'framer-motion';

const features = [
  {
    id: '01',
    title: 'DISCONNECT YOUR WALLET',
    description: 'People get to disconnect their wallets and onchain identities from their actions. Veilo\'s unified shielded set is capable of supporting any asset, and enables shielded cross-chain interactions.',
  },
  {
    id: '02',
    title: 'ANONYMOUS ACTIONS',
    description: 'Buy meme coins in the privacy layer, take profit, and leave without it being connected to you. Your actions are fully exempt from your identity.',
  },
  {
    id: '03',
    title: 'SEND FUNDS PRIVATELY',
    description: 'Send funds to people without it being connected to you. Perform normal actions, fully exempt from your identity. Your data stays safe even when interacting with transparent blockchains.',
  },
];

// Animated border beam component for hover effect
function BorderBeam() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      {/* Top beam - moves left to right */}
      <span 
        className="absolute top-0 left-0 h-px w-[50%] bg-linear-to-r from-transparent via-white to-transparent"
        style={{
          animation: 'border-beam-top 2s linear infinite',
        }}
      />
      {/* Right beam - moves top to bottom */}
      <span 
        className="absolute top-0 right-0 w-px h-[50%] bg-linear-to-b from-transparent via-white to-transparent"
        style={{
          animation: 'border-beam-right 2s linear infinite',
          animationDelay: '0.5s',
        }}
      />
      {/* Bottom beam - moves right to left */}
      <span 
        className="absolute bottom-0 right-0 h-px w-[50%] bg-linear-to-l from-transparent via-white to-transparent"
        style={{
          animation: 'border-beam-bottom 2s linear infinite',
          animationDelay: '1s',
        }}
      />
      {/* Left beam - moves bottom to top */}
      <span 
        className="absolute bottom-0 left-0 w-px h-[50%] bg-linear-to-t from-transparent via-white to-transparent"
        style={{
          animation: 'border-beam-left 2s linear infinite',
          animationDelay: '1.5s',
        }}
      />
      
      {/* Inline keyframes */}
      <style jsx>{`
        @keyframes border-beam-top {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        @keyframes border-beam-right {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
        @keyframes border-beam-bottom {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-200%); }
        }
        @keyframes border-beam-left {
          0% { transform: translateY(100%); }
          100% { transform: translateY(-200%); }
        }
      `}</style>
    </div>
  );
}

export function Features() {
  return (
    <div className="py-32 relative bg-black overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          {/* Explicit SVG Grid for maximum visibility */}
          <div className="absolute bottom-0 rotate-180 right-0 w-[100%] h-[80%] opacity-30 [mask-image:linear-gradient(to_bottom_right,black_40%,transparent_80%)]">
             <svg className="w-full h-full" aria-hidden="true">
                <defs>
                   <pattern id="hero-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M0 40L0 0L40 0" fill="none" stroke="white" strokeWidth="1" />
                   </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#hero-grid)" />
             </svg>
          </div>
      </div>
       {/* Background Grid */}
       <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />

       <div className="relative z-10 w-full">
          {/* Header Section with Lines */}
          <div className="relative max-w-5xl mx-auto h-[200px] md:h-[300px] flex items-center justify-center mb-16 md:mb-24">
             
             {/* === LEFT SIDE LINES (Hidden on Mobile) === */}
             <div className="hidden md:block">
               {/* Horizontal line from left edge to corner */}
               <div className="absolute left-0 top-[70%] h-px bg-white/20" style={{ width: '20%' }} />
               {/* White Dot at corner */}
               <div className="absolute top-[70%] w-2 h-2 rounded-full border border-white/80 bg-black" style={{ left: '20%', transform: 'translate(-50%, -50%)' }} />
               {/* Vertical line going up from dot */}
               <div className="absolute w-px bg-white/20" style={{ left: '20%', top: '55%', height: '15%' }} />
               {/* Horizontal line going right to box */}
               <div className="absolute h-px bg-white/20" style={{ left: '20%', top: '55%', width: '15%' }} />
             </div>

             {/* === RIGHT SIDE LINES (Hidden on Mobile) === */}
             <div className="hidden md:block">
               {/* Horizontal line from right edge to corner */}
               <div className="absolute right-0 top-[30%] h-px bg-white/20" style={{ width: '20%' }} />
               {/* Green Dot at corner */}
               <div className="absolute top-[30%] w-2 h-2 rounded-full bg-[#22c55e]" style={{ right: '20%', transform: 'translate(50%, -50%)' }} />
               {/* Vertical line going down from dot */}
               <div className="absolute w-px bg-white/20" style={{ right: '20%', top: '30%', height: '15%' }} />
               {/* Horizontal line going left to box */}
               <div className="absolute h-px bg-white/20" style={{ right: '60%', top: '45%', width: '15%' }} />
             </div>

             {/* === CENTER CONTENT BOX === */}
             <div className="text-center z-10 bg-black py-8 px-6 md:px-20 border border-white/10 relative w-[90%] md:w-auto">
                <h2 className="text-4xl sm:text-5xl md:text-8xl font-medium tracking-tight">
                  <span className="text-white">The Future</span>
                  <br />
                  <span className="text-white/40">of Privacy</span>
                </h2>
                <p className="mt-4 md:mt-6 text-zinc-500 max-w-md mx-auto text-xs sm:text-sm">
                  Experience the next generation of secure transactions
                  with our advanced cryptographic protocols
                </p>
             </div>
          </div>

          {/* Feature Cards */}
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="group min-h-[280px] border border-white/10 bg-black pt-8 pb-12 px-4 hover:border-white/30 transition-colors relative overflow-hidden"
                >
                  {/* Animated border beam on hover */}
                  <BorderBeam />
                  
                  <div className="relative z-10">
                    <div className="text-7xl font-bold text-white mb-8">{feature.id}</div>
                    <h3 className="text-3xl font-bold text-white uppercase tracking-wider pt-18 pb-6">{feature.title}</h3>
                    <p className="text-zinc-500 text-bold leading-relaxed">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Container>
       </div>
    </div>
  );
}
