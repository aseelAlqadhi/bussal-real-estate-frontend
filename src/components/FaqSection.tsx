import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Plus } from 'lucide-react';
import { Reveal } from './Reveal';

export function FaqSection() {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const questions = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6'];

  return (
    // <section className="rounded-[var(--radius-panel)] bg-gray-900 text-white p-6 md:p-10 grid md:grid-cols-[minmax(0,280px)_1fr] gap-8">
    <section className="rounded-[var(--radius-panel)] bg-bussal-dark text-white p-6 md:p-10 grid md:grid-cols-[minmax(0,280px)_1fr] gap-8">

      {/* Left Side */}
      <Reveal>
        <h2 className="text-3xl md:text-4xl font-semibold mb-4 text-white">
          {t('faq.title')}
        </h2>

        <p className="text-sm text-gray-300 max-w-xs">
          {t('faq.intro')}
        </p>
      </Reveal>

      {/* FAQ List */}
      <Reveal
        delay={0.1}
        // className="rounded-[var(--radius-panel)] bg-gray-800 p-2 md:p-4"
        className="rounded-[var(--radius-panel)] bg-white/5 backdrop-blur-sm p-2 md:p-4"
      >
        {questions.map((qKey, i) => {
          const isOpen = openIndex === i;

          return (
            <div
              key={qKey}
              className="border-b border-gray-700 last:border-b-0"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="w-full flex items-center justify-between gap-4 py-4 px-2 text-left"
              >
                <span className="font-medium text-sm md:text-base text-white">
                  {t(`faq.${qKey}`)}
                </span>

                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="shrink-0 text-gray-300"
                >
                  <Plus size={18} />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{
                      duration: 0.25,
                      ease: 'easeInOut',
                    }}
                    className="overflow-hidden"
                  >
                    <p className="px-2 pb-4 text-sm text-gray-300 leading-relaxed">
                      {t('about.text')}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </Reveal>

    </section>
  );
}