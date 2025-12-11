'use client';

import Link from 'next/link';
import { Container } from './Container';
import { Button } from './Button';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-6 left-0 right-0 z-50 pointer-events-none">
      <Container>
        <div className="bg-white pointer-events-auto flex h-20 items-center justify-between px-6 sm:px-8 shadow-sm relative">
          <div className="flex items-center gap-3">
            {/* Logo Mark - Black for white bg */}
            <div className="bg-black rounded-full flex items-center justify-center w-14 h-14">
              <img src="/logo.png" alt="Veilo logo" className="w-12 h-12" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-black">Veilo</span>
          </div>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10 text-sm font-medium text-zinc-600">
            {['Features', 'Technology', 'Security', 'Doc'].map((item) => (
              <Link key={item} href="#" className="hover:text-black transition-colors uppercase tracking-wide text-xs">
                {item}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center">
             <Button className="bg-black text-white ">
                Launch App
             </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-black"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-24 left-6 right-6 bg-white shadow-xl p-6 pointer-events-auto md:hidden rounded-2xl"
            >
              <nav className="flex flex-col gap-4">
                {['Features', 'Technology', 'Security', 'Doc'].map((item) => (
                  <Link 
                    key={item} 
                    href="#" 
                    className="text-lg font-medium text-zinc-600 hover:text-black py-2 border-b border-zinc-100"
                    onClick={() => setIsOpen(false)}
                  >
                    {item}
                  </Link>
                ))}
                <div className="pt-4">
                  <Button className="w-full bg-black text-white justify-center">
                    Launch App
                  </Button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </header>
  );
}
