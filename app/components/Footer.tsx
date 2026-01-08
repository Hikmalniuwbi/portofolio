import { Facebook, Linkedin, Instagram } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-zinc-100 dark:bg-black py-12 px-4 border-t border-zinc-200 dark:border-zinc-900">
       <div className="container mx-auto max-w-6xl flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-foreground rounded-sm grid grid-cols-2 gap-0.5 p-0.5">
                <div className="bg-background rounded-xs"></div>
                <div className="bg-background rounded-xs"></div>
                <div className="bg-background rounded-xs"></div>
                <div className="bg-background rounded-xs"></div>
            </div>
            <span className="text-foreground font-bold">Hikmal</span>
          </div>

          <div className="flex gap-8 text-sm text-muted font-medium">
            <Link href="https://twitter.com" className="hover:text-foreground transition-colors">Twitter</Link>
            <Link href="https://linkedin.com" className="hover:text-foreground transition-colors">LinkedIn</Link>
            <Link href="https://dribbble.com" className="hover:text-foreground transition-colors">Dribbble</Link>
          </div>

          <div className="flex gap-4">
               <Link href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white dark:bg-zinc-900 rounded-full text-muted hover:text-foreground hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-all duration-300">
                  <Facebook size={18} />
               </Link>
               <Link href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white dark:bg-zinc-900 rounded-full text-muted hover:text-foreground hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-all duration-300">
                  <Linkedin size={18} />
               </Link>
               <Link href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white dark:bg-zinc-900 rounded-full text-muted hover:text-foreground hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-all duration-300">
                  <Instagram size={18} />
               </Link>
          </div>

          <div className="text-muted text-xs md:ml-auto md:w-auto w-full text-center md:text-right mt-4 md:mt-0">
            © 2024 Hikmal. Hak cipta dilindungi.
          </div>
       </div>
    </footer>
  );
}
