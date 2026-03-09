import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });

export const metadata: Metadata = {
  title: 'Ristorante Pizzeria Da Mario - Authentic Italian Cuisine in Zürich',
  description: 'Since 1995, serving authentic Italian cuisine in Zurich. Fresh ingredients, family recipes. Book your table today!',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <body className="bg-[#FAFAFA] text-[#333333] font-sans antialiased flex flex-col min-h-screen">
        <header className="fixed w-full top-0 z-50 bg-[#FAFAFA]/90 backdrop-blur-md border-b border-[#333333]/10 transition-all duration-300">
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <Link href="/" className="font-serif text-2xl font-bold tracking-tight text-[#C41E3A]">
              Da Mario
            </Link>
            <nav className="hidden md:flex gap-8 items-center font-medium text-sm tracking-wide">
              <Link href="/" className="hover:text-[#C41E3A] transition-colors">Home</Link>
              <Link href="/menu" className="hover:text-[#C41E3A] transition-colors">Menu</Link>
              <Link href="/about" className="hover:text-[#C41E3A] transition-colors">About Us</Link>
              <Link href="/gallery" className="hover:text-[#C41E3A] transition-colors">Gallery</Link>
              <Link href="/contact" className="hover:text-[#C41E3A] transition-colors">Contact</Link>
            </nav>
            <Link href="/contact" className="hidden md:inline-flex bg-[#C41E3A] text-white px-6 py-2.5 rounded-full font-medium text-sm hover:bg-[#a0162e] transition-colors shadow-sm">
              Book a Table
            </Link>
            {/* Mobile menu button could go here */}
            <button className="md:hidden text-[#333333] p-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>
            </button>
          </div>
        </header>

        <main className="flex-1 pt-20">
          {children}
        </main>

        <footer className="bg-[#333333] text-[#FAFAFA] py-16 mt-auto">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <h3 className="font-serif text-2xl font-bold mb-4 text-[#FFF8E7]">Da Mario</h3>
              <p className="text-[#FAFAFA]/70 max-w-sm mb-6 leading-relaxed">
                Authentic Italian cuisine in the heart of Zurich since 1995. Fresh ingredients, family recipes, and the warmth of Tuscany.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-[#FFF8E7] uppercase tracking-wider text-sm">Hours</h4>
              <ul className="space-y-2 text-[#FAFAFA]/70 text-sm">
                <li>Mon-Thu: 11:00-14:00, 18:00-23:00</li>
                <li>Fri-Sat: 11:00-14:00, 18:00-24:00</li>
                <li>Sun: 12:00-22:00</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-[#FFF8E7] uppercase tracking-wider text-sm">Visit Us</h4>
              <ul className="space-y-2 text-[#FAFAFA]/70 text-sm">
                <li>Bahnhofstrasse 15</li>
                <li>8001 Zürich, Switzerland</li>
                <li className="pt-2 text-[#C41E3A] font-medium">+41 44 123 45 67</li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/10 text-center text-sm text-[#FAFAFA]/50">
            &copy; {new Date().getFullYear()} Ristorante Pizzeria Da Mario. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}
