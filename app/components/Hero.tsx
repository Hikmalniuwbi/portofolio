import Image from 'next/image';

export default function Hero() {
  return (
    <section className="pt-32 pb-16 md:pt-48 md:pb-32 px-4" id="home">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-16">
          
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-foreground mb-8 leading-[0.9]">
              Hikmal Risqi <br className="hidden md:block"  />Rahman Fauzi
            </h1>
            <p className="text-muted text-lg md:text-2xl max-w-lg mb-10 mx-auto md:mx-0 leading-relaxed">
            Ingin Menjadi Programmer tapi malas nonton tutorial
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center md:justify-start">
        <button className="px-10 py-4 bg-foreground text-background font-bold rounded-full hover:opacity-90 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_0_40px_-10px_rgba(0,0,0,0.3)] dark:shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]">
                Lihat Portofolio
              </button>
                      <button className="px-10 py-4 bg-foreground text-background font-bold rounded-full hover:opacity-90 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_0_40px_-10px_rgba(0,0,0,0.3)] dark:shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]">

                Resume Saya
              </button>
            </div>
          </div>

          <div className="flex-1 relative w-full max-w-md md:max-w-lg aspect-square">
            <div className="absolute inset-0 bg-zinc-100 dark:bg-zinc-900 rounded-3xl overflow-hidden glass border-black/5 dark:border-white/5 shadow-2xl shadow-black/5 dark:shadow-white/5 ring-1 ring-black/5 dark:ring-white/10 group overflow-hidden">
                <Image 
                  src="/assets/profile.jpeg" 
                  alt="Hikmal Profile" 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  priority
                />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
