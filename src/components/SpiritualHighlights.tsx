import { motion } from 'framer-motion';
import { highlightCards } from '../data/bookContent';

export default function SpiritualHighlights() {
  return (
    <section id="highlights" className="relative z-10 px-5 py-20 sm:py-24 lg:px-8">
      <div className="islamic-pattern absolute inset-0 opacity-[0.045]" aria-hidden="true" />
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="gold-divider justify-center font-serif text-lg">Spiritual Highlights</p>
          <h2 className="mt-6 font-serif text-4xl font-bold text-pearl sm:text-5xl">Knowledge that becomes remembrance</h2>
        </motion.div>

        <div className="relative mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {highlightCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.07 }}
                className="glass-panel rounded-2xl p-7 transition duration-300 hover:-translate-y-1 hover:border-gold/35"
              >
                <div className="mb-8 flex items-center justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-full border border-gold/35 bg-gold/12 text-goldSoft">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-serif text-4xl text-gold/25">0{index + 1}</span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-pearl">{card.title}</h3>
                <p className="mt-4 leading-7 text-cream/76">{card.body}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
