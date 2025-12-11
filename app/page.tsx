import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { VoidSection } from './components/VoidSection';
import { Footer } from './components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-grid selection:bg-[#00FF00]/20 selection:text-black">
      <Navbar />
      <Hero />
      <Features />
      <VoidSection />
      <Footer />
    </main>
  );
}
