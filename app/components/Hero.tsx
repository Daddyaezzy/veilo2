'use client';

import { Container } from './Container';
import { motion } from 'framer-motion';
import { GridBeams } from './GridBeams';
import { ShieldCheck, Zap, Lock } from 'lucide-react';

const stats = [
  { label: 'TPS', value: '4,821' },
  { label: 'Latency', value: '12ms', highlight: true },
  { label: 'Active Pools', value: '84' },
  { label: 'Total Value', value: '$12.4M' },
];

const systemLogs = [
  "> Decryption key fragment found...",
  "> Initializing handshake...",
  "> Syncing with Solana mainnet...",
  "> Obfuscating transaction data...",
  "> Obfuscating transaction data...",
  "> Generating ephemeral address...",
  "> Verifying zero-knowledge proof..."
];

export function Hero() {
  return (
    <div className="relative min-h-screen bg-black overflow-hidden flex flex-col justify-center pt-32 pb-12 sm:pt-40">
      {/* Background Grid & Beams */}
      <div className="absolute inset-0 pointer-events-none">
          {/* Explicit SVG Grid for maximum visibility */}
          <div className="absolute top-0 left-0 w-1/2 h-[70%] opacity-30 [mask-image:linear-gradient(to_bottom_right,black_40%,transparent_80%)]">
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
      <GridBeams />
      
      {/* Radial Gradient Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(25,25,25,1)_0%,rgba(0,0,0,1)_80%)] -z-10" />

      <Container className="relative z-10 w-full flex-grow flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Text & CTA */}
          <div className="flex flex-col justify-center pt-10 sm:pt-15">
             <motion.h1 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-5xl sm:text-6xl lg:text-7xl font-medium tracking-tight text-white leading-[0.95]"
             >
               The Privacy <br />
               Layer of Solana.
             </motion.h1>
             
             <motion.p 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.2 }}
               className="mt-6 sm:mt-8 text-lg sm:text-xl text-zinc-400 font-light"
             >
               Disconnect your wallet from your actions.
             </motion.p>
             
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.4 }}
               className="mt-8 sm:mt-12 flex flex-wrap gap-4"
             >
                <div className="flex items-center gap-2 px-6 py-3 border border-white/20 text-white rounded text-base sm:text-lg font-light hover:bg-white/5 transition-colors cursor-default">
                  <ShieldCheck className="w-5 h-5" /> Audited
                </div>
                <div className="flex items-center gap-2 px-6 py-3 border border-white/20 text-white rounded text-base sm:text-lg font-light hover:bg-white/5 transition-colors cursor-default">
                  <Zap className="w-5 h-5" /> Fast
                </div>
                <div className="flex items-center gap-2 px-6 py-3 border border-white/20 text-white rounded text-base sm:text-lg font-light hover:bg-white/5 transition-colors cursor-default">
                  <Lock className="w-5 h-5" /> Private
                </div>
             </motion.div>
          </div>

          {/* Right Column: System Log & Security */}
          <div className="lg:absolute w-full top-50 right-0 flex flex-col gap-6 sm:gap-8 justify-center lg:items-end mt-8 lg:mt-0">
             
             {/* System Log */}
             <motion.div
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 0.6 }}
               className="bg-black/80 border border-white/10 p-6 w-full max-w-md backdrop-blur-sm relative"
             >
                <h3 className="text-[#00FF00] text-xs font-mono uppercase tracking-widest mb-4">System Log</h3>
                <div className="font-mono text-xs space-y-1">
                   {systemLogs.map((log, i) => (
                      <div key={i} className="text-[#00FF00]">
                         <span className="opacity-50 inline-block w-4">&gt;</span> 
                         <span style={{ opacity: Math.max(0.4, 1 - (systemLogs.length - 1 - i) * 0.1) }}>
                            {log.replace('> ', '')}
                         </span>
                      </div>
                   ))}
                </div>
             </motion.div>

             {/* Maximum Security Box */}
             <motion.div
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 0.8 }}
               className="bg-zinc-900/30 border border-white/10 p-8 w-full sm:w-auto max-w-xs backdrop-blur-sm text-left lg:text-right lg:self-end md:block hidden"
             >
                <h4 className="text-[#00FF00] text-sm font-mono tracking-wider mb-2">Maximum Security</h4>
                <p className="text-zinc-500 text-xs uppercase tracking-widest mb-1">Encryption Level</p>
                <p className="text-white text-3xl font-mono">AES-256</p>
             </motion.div>

          </div>
        </div>

        {/* Stats Row */}
        <div className="mt-16 w-full lg:mt-auto pt-10 border-t border-white/5 md:flex grid grid-cols-2 items-center gap-4 sm:gap-6">
           {stats.map((stat, i) => (
             <motion.div
               key={stat.label}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 1 + i * 0.1 }}
               className="border border-white/10 bg-black/50 p-4 sm:p-6"
             >
                <div className="text-zinc-500 text-[10px] sm:text-xs font-mono uppercase tracking-widest mb-2">{stat.label}</div>
                <div className={`text-2xl sm:text-3xl font-mono ${stat.highlight ? 'text-[#00FF00]' : 'text-white'}`}>
                   {stat.value}
                </div>
             </motion.div>
           ))}
        </div>
      </Container>
    </div>
  );
}
