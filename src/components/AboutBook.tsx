import { motion } from 'framer-motion';
import { aboutCards } from '../data/bookContent';

export default function AboutBook() {
  return (
    <section id="about" className="relative z-10 px-5 py-20 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="gold-divider justify-center font-serif text-lg">About the Book</p>
          <h2 className="mt-6 font-serif text-4xl font-bold text-pearl sm:text-5xl">Written to bring the Qur’an closer to the heart</h2>
          <p className="mt-6 text-lg leading-8 text-cream/78">
            Many people recite the Qur’an, but sometimes they struggle to understand how its guidance applies to real life.
            This book explains each verse in simple English with plain meaning, key lessons, practical application, real-world
            scenarios, and dua, so reflection can become worship and worship can become a way of living.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {aboutCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.06 }}
                className="glass-panel group rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/35 hover:bg-pearl/[0.13]"
              >
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl border border-gold/25 bg-gold/12 text-goldSoft transition group-hover:border-gold/50">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-pearl">{card.title}</h3>
                <p className="mt-3 text-sm leading-7 text-cream/72">{card.body}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
