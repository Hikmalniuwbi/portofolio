import { Palette, Search } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <Palette size={24} className="text-white" />,
      title: "Desain Antarmuka",
      description: "Membuat antarmuka pixel-perfect dengan fokus pada tipografi, teori warna, dan sistem grid yang kuat."
    },
    {
      icon: <Search size={24} className="text-white" />,
      title: "Riset Pengalaman Pengguna",
      description: "Memahami kebutuhan pengguna melalui riset berbasis data, pengembangan persona, dan pengujian kegunaan."
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="9" x2="9" y1="21" y2="9"/></svg>, // Custom layout icon substitute
      title: "Pembuatan Prototipe",
      description: "Menghidupkan konsep dengan prototipe interaktif fidelitas tinggi yang mensimulasikan produk akhir."
    }
  ];

  return (
    <section className="py-24 px-4 relative overflow-hidden" id="services">
      {/* Background gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-zinc-400/20 dark:bg-white/5 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-zinc-400/20 dark:bg-white/5 rounded-full blur-[128px] pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="mb-16">
          <h2 className="text-sm font-mono text-zinc-500 mb-4 tracking-wider uppercase">Layanan</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-foreground max-w-2xl leading-tight">
            Membantu brand tumbuh melalui desain yang berdampak.
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div key={index} className="group glass p-8 rounded-3xl hover:bg-zinc-100/50 dark:hover:bg-white/5 transition-all duration-500 border border-black/5 dark:border-white/5 hover:border-black/10 dark:hover:border-white/10">
              <div className="w-14 h-14 bg-zinc-900 dark:bg-zinc-800 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 border border-black/5 dark:border-white/5 text-white">
                {service.icon}
              </div>
              <h3 className="text-foreground text-xl font-bold mb-4 group-hover:text-muted transition-colors">{service.title}</h3>
              <p className="text-muted leading-relaxed text-sm md:text-base group-hover:text-foreground transition-colors">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
