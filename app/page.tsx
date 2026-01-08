import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import Services from './components/Services';
import Works from './components/Works';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-accent selection:text-black">
      <Navbar />
      <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <Hero />
      </div>
      <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        <Philosophy />
      </div>
      <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
        <Services />
      </div>
      <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
        <Works />
      </div>
      <div className="animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
        <CTA />
      </div>
      <Footer />
    </main>
  );
}
