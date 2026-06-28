import { motion } from 'framer-motion';
import { ArrowDown, BookOpenText, Download } from 'lucide-react';
import { pdfPath } from '../data/bookContent';

export default function Hero() {
  return (
    <section id="home" className="relative z-10 min-h-screen px-5 pb-16 pt-28 sm:pt-32 lg:px-8">
      <div className="islamic-pattern absolute inset-x-0 top-0 h-[42rem] opacity-[0.09]" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:min-h-[calc(100vh-8rem)] lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <div className="gold-divider mb-8 font-serif text-xl">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.32em] text-goldSoft/85">A guided reflection book</p>
          <h1 className="font-serif text-5xl font-bold leading-[0.95] text-pearl sm:text-6xl md:text-7xl xl:text-8xl">
            Qur’an Light For The Heart
          </h1>
          <p className="mt-5 text-lg font-medium text-goldSoft">By Feroze Basha</p>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-cream/82 sm:text-xl">
            A journey through the words of Allah — explained with clarity, reflection, and daily-life guidance.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#reader"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-gold px-6 py-4 font-semibold text-ink shadow-glow transition hover:-translate-y-0.5 hover:bg-goldSoft"
            >
              <BookOpenText className="h-5 w-5" aria-hidden="true" />
              Read the Book
            </a>
            <a
              href={pdfPath}
              download
              className="inline-flex items-center justify-center gap-3 rounded-full border border-pearl/18 bg-pearl/10 px-6 py-4 font-semibold text-pearl transition hover:-translate-y-0.5 hover:border-gold/45 hover:bg-pearl/16"
            >
              <Download className="h-5 w-5" aria-hidden="true" />
              Download PDF
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 34, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-[25rem]"
        >
          <div className="absolute -inset-8 rounded-[2rem] border border-gold/10 bg-gold/8 blur-3xl" aria-hidden="true" />
          <div className="islamic-pattern absolute -inset-5 rounded-[2rem] border border-gold/15 opacity-30" aria-hidden="true" />
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative overflow-hidden rounded-[1.8rem] border border-gold/35 bg-[linear-gradient(145deg,rgba(255,248,235,0.95),rgba(245,234,210,0.86)_48%,rgba(216,180,95,0.78))] p-5 shadow-sacred"
          >
            <div className="islamic-pattern absolute inset-0 opacity-[0.16]" aria-hidden="true" />
            <div className="relative min-h-[34rem] rounded-[1.25rem] border border-emeraldDeep/20 bg-[linear-gradient(160deg,#09231d,#0f4d3f_55%,#112c42)] p-8 text-center">
              <div className="mx-auto mb-8 h-20 w-20 rounded-full border border-gold/45 bg-gold/15 p-4 shadow-glow">
                <div className="grid h-full w-full place-items-center rounded-full border border-gold/45 font-serif text-3xl text-goldSoft">
                  ن
                </div>
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-goldSoft/75">Reflection Series</p>
              <h2 className="mt-8 font-serif text-5xl font-bold leading-none text-pearl">
                Qur’an Light
                <span className="block text-4xl text-goldSoft">For The Heart</span>
              </h2>
              <div className="mx-auto my-9 h-px w-28 bg-gradient-to-r from-transparent via-gold to-transparent" />
              <p className="mx-auto max-w-[15rem] text-sm leading-6 text-cream/82">
                Plain meaning, key lessons, practical guidance, real-life reflection, and dua.
              </p>
              <p className="absolute inset-x-0 bottom-8 text-sm font-semibold uppercase tracking-[0.24em] text-goldSoft/85">
                Feroze Basha
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-sm font-medium text-cream/60 transition hover:text-goldSoft md:inline-flex"
      >
        Continue
        <ArrowDown className="h-4 w-4" aria-hidden="true" />
      </a>
    </section>
  );
}
