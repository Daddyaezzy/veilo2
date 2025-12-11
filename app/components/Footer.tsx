'use client';

import { Container } from './Container';
import Link from 'next/link';
import { GreenBorderBeam } from './VoidSection';
import { Mail, Github, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const XIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
  </svg>
);

const DiscordIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
     <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037 13.48 13.48 0 0 0-.59 1.227 18.3 18.3 0 0 0-5.578.01 13.48 13.48 0 0 0-.575-1.227.072.072 0 0 0-.079-.036A19.5 19.5 0 0 0 3.686 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.08.08 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.118.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
  </svg>
);

const SOCIAL_LINKS = [
  { label: 'X.COM', icon: XIcon, href: '#' },
  { label: 'EMAIL', icon: Mail, href: '#' },
  { label: 'FORUM', icon: ExternalLink, href: '#' },
  { label: 'DISCORD', icon: DiscordIcon, href: '#' },
  { label: 'GITHUB', icon: Github, href: '#' },
];

export function Footer() {
  return (
    <footer className="bg-black py-20 relative ">
       {/* <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 rotate-180 right-0 w-[70%] h-[100%] opacity-10 [mask-image:linear-gradient(to_bottom_right,black_40%,transparent_80%)]">
             <svg className="w-full h-full" aria-hidden="true">
                <defs>
                   <pattern id="hero-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M0 40L0 0L40 0" fill="none" stroke="white" strokeWidth="1" />
                   </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#hero-grid)" />
             </svg>
          </div>
      </div> */}
       <Container>
         <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 mb-20 bg-gradient-to-r mt-12 md:mt-[120px] from-black via-zinc-900 to-zinc-500 border border-zinc-500 p-8 md:p-12">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full lg:max-w-lg"
            >
              <h4 className="text-sm text-[#D5D5D5] uppercase tracking-widest mb-4">Join the Community</h4>
              <h3 className="text-3xl md:text-4xl text-white font-medium max-w-sm mb-6">
                Get the latest updates and participate in the coordination of the Velio network.
              </h3>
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
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex w-full lg:w-[40%] flex-col justify-center gap-0"
            >
              {SOCIAL_LINKS.map((item) => (
                 <Link key={item.label} href={item.href} className="flex justify-between items-center py-4 border-b border-white/40 text-lg text-zinc-300 hover:text-white group transition-colors">
                   <div className="flex items-center gap-4">
                   
                     <span>{item.label}</span>
                   </div>
                   <item.icon className="w-5 h-5" />
                 </Link>
              ))}
            </motion.div>
         </div>

        <div className="flex z-10 flex-col md:flex-row justify-between items-center border-t border-white/10 pt-8 bg-black">
           <div className="flex flex-col gap-2 text-[18px] text-white uppercase tracking-widest">
              <Link href="#">Home</Link>
              <Link href="#">About</Link>
              <Link href="#">Technology</Link>
              <Link href="#">Security</Link>
           </div>
           
           <div className="mt-8 md:mt-0">
              {/* Logo Mark */}
              <div className="bg-black rounded-full flex items-center justify-center w-[180px] h-[180px]">
              <img src="/logo.png" alt="Veilo logo" className="w-[180px] h-[180px]" />
            </div>
           </div>
        </div>
      </Container>
    </footer>
  );
}
