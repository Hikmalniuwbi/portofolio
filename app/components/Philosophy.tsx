import { MapPin, Mail } from 'lucide-react';

export default function Philosophy() {
  return (
    <section className="py-24 px-4" id="about">
      <div className="container mx-auto max-w-6xl border-t border-zinc-200 dark:border-white/10 pt-24">
        <div className="flex flex-col md:flex-row justify-between gap-16 md:gap-24">
          
          <div className="max-w-3xl">
            <h2 className="text-sm font-mono text-zinc-500 mb-8 tracking-wider uppercase">Tentang & Filosofi</h2>
            <p className="text-2xl md:text-4xl font-medium text-foreground leading-snug mb-8">
              "Desain yang baik harus tidak terlihat—meningkatkan kehidupan pengguna tanpa menghalangi."
            </p>
            <p className="text-muted text-lg leading-relaxed max-w-2xl">
              Saya berspesialisasi dalam menciptakan pengalaman digital yang tidak hanya menarik secara visual tetapi juga sangat fungsional. Saya percaya bahwa setiap piksel memiliki tujuan dan setiap interaksi harus terasa alami.
            </p>
          </div>

          <div className="flex flex-col gap-6 min-w-[200px]">
            <div>
                <h4 className="text-sm font-bold text-foreground mb-2 uppercase tracking-wide">Lokasi</h4>
                <div className="flex items-center gap-3 text-muted">
                    <MapPin size={18} />
                    <span>Pontianak, Indonesia</span>
                </div>
            </div>
            
            <div>
                <h4 className="text-sm font-bold text-foreground mb-2 uppercase tracking-wide">Kontak</h4>
                <div className="flex items-center gap-3 text-muted">
                    <Mail size={18} />
                    <a href="mailto:hikmalqi@gmail.com" className="hover:text-foreground transition-colors">hikmalqi@gmail.com</a>
                </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
