import { useEffect, useState } from 'react';
import { BookOpen, Download, Menu, X } from 'lucide-react';
import { navLinks, pdfPath } from '../data/bookContent';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'border-b border-pearl/10 bg-ink/72 shadow-2xl backdrop-blur-xl' : 'bg-ink/18 backdrop-blur-md'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#home" className="flex items-center gap-3 text-pearl">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/35 bg-gold/10 shadow-glow">
            <BookOpen className="h-5 w-5 text-goldSoft" aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-xl font-semibold">Qur’an Light</span>
            <span className="block text-xs uppercase tracking-[0.24em] text-cream/70">For The Heart</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-cream/78 transition hover:text-goldSoft"
            >
              {link.label}
            </a>
          ))}
          <a
            href={pdfPath}
            download
            className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/15 px-4 py-2 text-sm font-semibold text-goldSoft transition hover:border-gold/60 hover:bg-gold/25"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            PDF
          </a>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-pearl/15 bg-pearl/8 text-pearl md:hidden"
          onClick={() => setIsOpen((value) => !value)}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-pearl/10 bg-ink/94 px-5 py-4 backdrop-blur-xl md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-xl px-3 py-3 text-sm font-medium text-cream/82 transition hover:bg-pearl/8 hover:text-goldSoft"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={pdfPath}
              download
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gold/35 bg-gold/15 px-4 py-3 text-sm font-semibold text-goldSoft"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download PDF
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
