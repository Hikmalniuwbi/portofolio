'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, CodeXml } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="fixed w-full z-50 top-0 start-0 glass">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4 md:px-8">
        <Link href="/" className="flex items-center space-x-3 rtl:space-x-reverse group">
        <CodeXml  size={32} strokeWidth={2.5} className="text-foreground group-hover:text-muted transition-colors" />
        </Link>
        <div className="flex md:order-2 items-center gap-3 rtl:space-x-reverse">
            <ThemeToggle />
            <button type="button" className="text-white bg-zinc-900 hover:bg-zinc-800 dark:text-black dark:bg-white dark:hover:bg-zinc-200 focus:ring-4 focus:outline-none focus:ring-zinc-300 dark:focus:ring-zinc-800 font-bold rounded-full text-sm px-6 py-2.5 text-center transition-all duration-300 transform hover:scale-105 active:scale-95 hidden md:block">
              Hubungi Kami
            </button>
            <button 
              onClick={toggleMenu}
              type="button" 
              className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-muted rounded-lg md:hidden hover:bg-zinc-100 dark:hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-200 dark:focus:ring-zinc-700 transition-colors"
              aria-controls="navbar-default" 
              aria-expanded={isMenuOpen}
            >
              <span className="sr-only">Buka menu utama</span>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        <div className={`${isMenuOpen ? 'block' : 'hidden'} w-full md:block md:w-auto md:order-1`} id="navbar-default">
          <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white/50 dark:bg-zinc-900/50 md:bg-transparent md:dark:bg-transparent md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 backdrop-blur-sm md:backdrop-blur-none transition-all">
            <li>
              <Link href="#works" className="block py-2 px-3 text-muted rounded-sm hover:bg-zinc-100 dark:hover:bg-zinc-800 md:hover:bg-transparent md:hover:text-foreground md:p-0 transition-colors">
                Karya
              </Link>
            </li>
            <li>
              <Link href="#about" className="block py-2 px-3 text-muted rounded-sm hover:bg-zinc-100 dark:hover:bg-zinc-800 md:hover:bg-transparent md:hover:text-foreground md:p-0 transition-colors">
                Tentang
              </Link>
            </li>
            <li>
              <Link href="#contact" className="block py-2 px-3 text-muted rounded-sm hover:bg-zinc-100 dark:hover:bg-zinc-800 md:hover:bg-transparent md:hover:text-foreground md:p-0 transition-colors">
                Kontak
              </Link>
            </li>
            {/* Mobile-only CTA button */}
             <li className="md:hidden mt-2">
                <button type="button" className="w-full text-white bg-zinc-900 hover:bg-zinc-800 dark:text-black dark:bg-white dark:hover:bg-zinc-200 font-bold rounded-lg text-sm px-5 py-2.5 text-center transition-colors">
                  Hubungi Kami
                </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
