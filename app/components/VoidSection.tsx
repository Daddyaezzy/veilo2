'use client';

import { Container } from './Container';
import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';

export function VoidSection() {
  return (
    <div className="py-32 relative overflow-hidden">
       <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 rotate-180 right-0 w-[70%] h-[100%] opacity-30 [mask-image:linear-gradient(to_bottom_right,black_40%,transparent_80%)]">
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
      <Container>
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-8xl font-medium text-white tracking-tight">
            The First Privacy <br />
            Layer On Solana
          </h2>
          <p className="mt-6 font-medium text-[#D5D5D5] max-w-lg mx-auto text-lg">
            Disconnect your wallet and assets solution to your balance. Experience true anonymity with zero knowledge proofs.
          </p>
        </div>

        <div className="flex justify-center w-full mb-12 md:mb-20">
             <VoidAnimation />
        </div>

        <div className="bg-gradient-to-r mt-12 md:mt-[120px] from-black via-zinc-900 to-zinc-500 border border-zinc-500 p-8 md:p-10 relative">
           <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12">
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.5 }}
               className="w-full lg:max-w-xl"
             >
               <h3 className="text-4xl sm:text-6xl md:text-8xl text-white font-medium mb-4 md:mb-6">Void Interface</h3>
               <p className="text-2xl sm:text-3xl md:text-5xl text-zinc-300 mb-6">Anonymous Yield</p>
               <p className="text-[#D5D5D5] text-sm max-w-xs mb-8">
                 Earn yield on your assets without exposing your strategies. Farm yields and provide liquidity in complete privacy.
               </p>
               <button 
                 className="group relative px-6 py-3 bg-black border border-transparent overflow-hidden text-[#00FF00] text-xs uppercase font-light tracking-widest transition-colors hover:text-white"
                 style={{ 
                   borderImage: 'linear-gradient(to right, #1a4d1a, #00FF00) 1'
                 }}
               >
                  <span className="relative z-10">INITIALIZE PROTOCOL</span>
                  <GreenBorderBeam />
               </button>
             </motion.div>
             
             {/* Abstract Graphic Placeholder */}
             <div className="h-[250px] w-[250px] sm:h-[300px] sm:w-[300px] md:h-[400px] md:w-[400px] bg-zinc-800 relative overflow-hidden self-center lg:self-auto shrink-0 border border-white/5">
                <div className="absolute inset-0 bg-linear-to-tr from-black via-zinc-900 to-zinc-800" />
                <motion.div 
                   animate={{ rotate: 360 }}
                   transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                   className="absolute inset-[10%] border border-white/5 rounded-full"
                />
             </div>
           </div>
        </div>
      </Container>
    </div>
  );
}

export function GreenBorderBeam() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <span className="absolute top-0 left-0 h-px w-[50%] bg-linear-to-r from-transparent via-[#00FF00] to-transparent animate-[border-beam-top_2s_linear_infinite]" />
      <span className="absolute top-0 right-0 w-px h-[50%] bg-linear-to-b from-transparent via-[#00FF00] to-transparent animate-[border-beam-right_2s_linear_infinite_0.5s]" />
      <span className="absolute bottom-0 right-0 h-px w-[50%] bg-linear-to-l from-transparent via-[#00FF00] to-transparent animate-[border-beam-bottom_2s_linear_infinite_1s]" />
      <span className="absolute bottom-0 left-0 w-px h-[50%] bg-linear-to-t from-transparent via-[#00FF00] to-transparent animate-[border-beam-left_2s_linear_infinite_1.5s]" />
    </div>
  );
}

// Helper to render responsive lines
function ConnectionLine({ 
  delay = 0, 
  color = "white" // "white" | "green"
}: { 
  delay?: number, 
  color?: "white" | "green" 
}) {
  const bgClass = color === "green" 
    ? "bg-linear-to-r md:bg-linear-to-r from-transparent via-[#00FF00] to-transparent" 
    : "bg-linear-to-r md:bg-linear-to-r from-transparent via-white to-transparent";

  // Vertical bg for mobile
   const bgClassVertical = color === "green" 
    ? "bg-linear-to-b from-transparent via-[#00FF00] to-transparent" 
    : "bg-linear-to-b from-transparent via-white to-transparent";

  return (
    <>
      {/* Mobile Vertical Line */}
      <div className="md:hidden relative w-px h-12 bg-white/10 overflow-hidden">
        <motion.div 
           className={`absolute inset-0 w-full h-full ${bgClassVertical}`}
           initial={{ y: '-100%' }}
           animate={{ y: '100%' }}
           transition={{ duration: 1.5, delay, repeat: Infinity, repeatDelay: 1.5, ease: 'linear' }}
         />
      </div>

      {/* Desktop Horizontal Line */}
      <div className="hidden md:block relative h-px w-16 md:w-24 bg-white/10 overflow-hidden">
        <motion.div 
           className={`absolute inset-0 w-full h-full ${bgClass}`}
           initial={{ x: '-100%' }}
           animate={{ x: '100%' }}
           transition={{ duration: 1.5, delay, repeat: Infinity, repeatDelay: 1.5, ease: 'linear' }}
         />
      </div>
    </>
  );
}

function VoidAnimation() {
  return (
    <div className="flex flex-col md:flex-row items-center gap-0 md:gap-2">
      {/* SENDER BOX */}
      <div className="relative border border-white/10 bg-black p-4 py-3 w-40 text-left">
         <div className="text-[10px] uppercase tracking-widest text-[#666] mb-1">Sender</div>
         <div className="font-mono text-lg text-white">7xKxtg...h9mK</div>
      </div>

      {/* LINE 1: Sender -> Logo */}
      <ConnectionLine delay={0} />

      {/* LOGO BOX */}
      <div className="relative border border-white/10 bg-black w-16 h-16 flex items-center justify-center shrink-0">
         {/* Veilo Logo Shape */}
           <div className="bg-black rounded-full flex items-center justify-center w-14 h-14">
              <img src="/logo.png" alt="Veilo logo" className="w-12 h-12" />
            </div>
      </div>

      {/* LINE 2: Logo -> Eye (Green Beam) */}
      <ConnectionLine delay={0.75} color="green" />

      {/* EYE BOX */}
      <div className="relative border border-white/10 bg-black w-16 h-16 flex items-center justify-center overflow-hidden shrink-0">
         {/* Green Scan Line effect on box */}
         <motion.div 
            className="absolute inset-0 bg-linear-to-b from-transparent via-[#00FF00]/10 to-transparent"
            animate={{ y: ['-100%', '100%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
         />
         <Eye className="w-6 h-6 text-white relative z-10" />
         <div className="absolute inset-0 border border-[#00FF00]/30 z-20" />
      </div>

      {/* LINE 3: Eye -> Receiver */}
      <ConnectionLine delay={1.5} />

      {/* RECEIVER BOX */}
      <div className="relative border border-white/10 bg-black p-4 py-3 w-40 text-right">
         <div className="text-[10px] uppercase tracking-widest text-[#666] mb-1">Receiver</div>
         <div className="font-mono text-lg text-white">7xKxtg...h9mK</div>
      </div>
    </div>
  );
}
