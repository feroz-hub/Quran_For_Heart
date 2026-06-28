import { BookHeart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-pearl/10 px-5 py-12 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <div className="flex flex-col items-center gap-3 sm:items-start">
          <div className="grid h-11 w-11 place-items-center rounded-full border border-gold/35 bg-gold/12 text-goldSoft">
            <BookHeart className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-serif text-2xl font-semibold text-pearl">Qur’an Light For The Heart</h2>
            <p className="mt-1 text-sm text-cream/62">Feroze Basha</p>
          </div>
        </div>
        <div className="max-w-xl">
          <p className="font-serif text-xl text-goldSoft">O Allah, make this work beneficial and accepted. Ameen.</p>
          <p className="mt-3 text-sm text-cream/55">© 2025 Feroze Basha. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
