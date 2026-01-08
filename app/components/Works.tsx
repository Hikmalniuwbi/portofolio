import Link from 'next/link';

export default function Works() {
  return (
    <section className="py-24 px-4" id="works">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
             <h2 className="text-sm font-mono text-muted mb-4 tracking-wider uppercase">Karya Pilihan</h2>
             <h3 className="text-3xl md:text-4xl font-bold text-foreground">Eksplorasi & Studi Kasus</h3>
          </div>
          <Link href="/works" className="group flex items-center gap-2 text-foreground border-b border-zinc-300 dark:border-zinc-700 pb-1 hover:border-foreground transition-all">
            <span>Lihat Semua Karya</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Project 1 */}
            <div className="group cursor-pointer">
                <div className="aspect-[4/3] bg-gradient-to-br from-zinc-100 to-white dark:from-zinc-800 dark:to-black rounded-3xl overflow-hidden relative border border-black/5 dark:border-white/5 mb-6 group-hover:border-black/10 dark:group-hover:border-white/10 transition-colors">
                    <div className="absolute inset-0 bg-black/5 dark:bg-zinc-900/20 group-hover:bg-transparent transition-colors duration-500" />
                    <div className="absolute inset-0 flex items-center justify-center">
                         <div className="text-zinc-300 dark:text-zinc-700 font-bold text-6xl opacity-20 select-none group-hover:scale-110 transition-transform duration-700">01</div>
                    </div>
                </div>
                <h4 className="text-xl font-bold text-foreground mb-2 group-hover:text-muted transition-colors">E-Commerce Redesign</h4>
                <p className="text-muted text-sm">UI Design, UX Research</p>
            </div>
            
            {/* Project 2 */}
            <div className="group cursor-pointer">
                <div className="aspect-[4/3] bg-gradient-to-br from-teal-100 to-white dark:from-teal-900/50 dark:to-black rounded-3xl overflow-hidden relative border border-black/5 dark:border-white/5 mb-6 group-hover:border-black/10 dark:group-hover:border-white/10 transition-colors">
                     <div className="absolute inset-0 bg-black/5 dark:bg-zinc-900/20 group-hover:bg-transparent transition-colors duration-500" />
                     <div className="absolute inset-0 flex items-center justify-center">
                         <div className="text-teal-200 dark:text-teal-900 font-bold text-6xl opacity-30 select-none group-hover:scale-110 transition-transform duration-700">02</div>
                    </div>
                </div>
                <h4 className="text-xl font-bold text-foreground mb-2 group-hover:text-muted transition-colors">Finance App</h4>
                 <p className="text-muted text-sm">Mobile Design, Prototyping</p>
            </div>

            {/* Project 3 */}
            <div className="group cursor-pointer">
                <div className="aspect-[4/3] bg-gradient-to-br from-purple-100 to-white dark:from-purple-900/50 dark:to-black rounded-3xl overflow-hidden relative border border-black/5 dark:border-white/5 mb-6 group-hover:border-black/10 dark:group-hover:border-white/10 transition-colors">
                     <div className="absolute inset-0 bg-black/5 dark:bg-zinc-900/20 group-hover:bg-transparent transition-colors duration-500" />
                     <div className="absolute inset-0 flex items-center justify-center">
                         <div className="text-purple-200 dark:text-purple-900 font-bold text-6xl opacity-30 select-none group-hover:scale-110 transition-transform duration-700">03</div>
                    </div>
                </div>
                <h4 className="text-xl font-bold text-foreground mb-2 group-hover:text-muted transition-colors">Brand Identity</h4>
                 <p className="text-muted text-sm">Branding, Art Direction</p>
            </div>
        </div>
      </div>
    </section>
  );
}
