export default function CTA() {
  return (
    <section className="py-32 px-4 text-center relative overflow-hidden" id="contact">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-zinc-100 dark:to-zinc-900/50 pointer-events-none" />
      
      <div className="container mx-auto max-w-3xl relative z-10">
        <h2 className="text-5xl md:text-7xl font-bold text-foreground mb-8 tracking-tighter leading-tight">
          Mari bangun sesuatu yang <span className="text-muted">bermakna.</span>
        </h2>
        <p className="text-muted text-xl mb-12 max-w-xl mx-auto">
          Saat ini tersedia untuk proyek freelance dan terbuka untuk peluang penuh waktu.
        </p>
        <button className="px-10 py-4 bg-foreground text-background font-bold rounded-full hover:opacity-90 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_0_40px_-10px_rgba(0,0,0,0.3)] dark:shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]">
            Mulai Proyek
        </button>
      </div>
    </section>
  );
}
