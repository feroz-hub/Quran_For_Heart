import { motion } from 'framer-motion';
import { CheckCircle2, Clock3 } from 'lucide-react';
import { progressItems } from '../data/bookContent';

export default function ProgressTimeline() {
  return (
    <section id="progress" className="relative z-10 px-5 py-20 sm:py-24 lg:px-8">
      <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" aria-hidden="true" />
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="max-w-3xl"
        >
          <p className="gold-divider font-serif text-lg">Book Progress</p>
          <h2 className="mt-6 font-serif text-4xl font-bold text-pearl sm:text-5xl">A living work of reflection</h2>
          <p className="mt-5 text-lg leading-8 text-cream/76">
            Completed sections are ready to read. Pending sections are shown with care, so the journey ahead remains clear.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {progressItems.map((item, index) => {
            const isCompleted = item.status === 'completed';
            return (
              <motion.article
                key={`${item.title}-${item.description}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.04 }}
                className={`glass-panel rounded-2xl p-6 transition hover:-translate-y-1 ${
                  isCompleted ? 'border-emeraldSoft/45' : 'border-gold/18'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border ${
                      isCompleted
                        ? 'border-emeraldSoft/55 bg-emeraldSoft/18 text-emeraldSoft'
                        : 'border-gold/35 bg-gold/12 text-goldSoft'
                    }`}
                  >
                    {isCompleted ? <CheckCircle2 className="h-5 w-5" /> : <Clock3 className="h-5 w-5" />}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-serif text-2xl font-semibold text-pearl">{item.title}</h3>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${
                          isCompleted ? 'bg-emeraldSoft/18 text-emerald-100' : 'bg-gold/12 text-goldSoft'
                        }`}
                      >
                        {isCompleted ? 'Completed' : 'Pending'}
                      </span>
                    </div>
                    <p className="mt-2 leading-7 text-cream/74">{item.description}</p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
