import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Users, Shield, Landmark, FileText, Phone } from 'lucide-react';
import { staggerContainer, staggerItem } from './Reveal';

export function WhyUsSection() {
  const { t } = useTranslation();
  const features = [
    { icon: Users, title: t('whyUs.diversityTitle'), body: t('whyUs.diversityBody') },
    { icon: Shield, title: t('whyUs.safetyTitle'), body: t('whyUs.safetyBody') },
    { icon: Landmark, title: t('whyUs.currencyTitle'), body: t('whyUs.currencyBody') },
    { icon: FileText, title: t('whyUs.visaTitle'), body: t('whyUs.visaBody') },
  ];

  return (
    <section id="contact" className="rounded-[var(--radius-panel)] bg-bussal-white p-8 md:p-12">
      <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
        <h2 className="text-2xl md:text-3xl font-semibold max-w-md">{t('whyUs.title')}</h2>
        <button className="rounded-[var(--radius-pill)] bg-bussal-ink text-bussal-white px-5 py-3 text-sm font-medium flex items-center gap-2 shrink-0">
          <Phone size={14} /> {t('contactUs')}
        </button>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="grid sm:grid-cols-2 md:grid-cols-4 gap-8"
      >
        {features.map((f, i) => (
          <motion.div key={i} variants={staggerItem}>
            <f.icon size={22} className="mb-3 text-bussal-ink/70" />
            <h3 className="font-semibold mb-2">{f.title}</h3>
            <p className="text-sm text-bussal-ink/60 leading-relaxed">{f.body}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
