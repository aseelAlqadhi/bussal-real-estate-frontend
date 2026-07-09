import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, MapPin, Share2, Bell } from 'lucide-react';

const pins = [
  { top: '20%', left: '30%' },
  { top: '35%', left: '55%' },
  { top: '48%', left: '40%' },
  { top: '55%', left: '62%' },
  { top: '68%', left: '48%' },
  { top: '30%', left: '15%' },
];

export function GalleryMapSection() {
  const { t, i18n } = useTranslation();

  const isArabic = i18n.language === 'ar';

  return (
    <section className="rounded-[var(--radius-panel)] bg-bussal-white text-bussal-white p-4 md:p-6">
      <div className="grid md:grid-cols-2 gap-4">

        {/* ================= Image Card ================= */}

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="relative rounded-[var(--radius-panel)] overflow-hidden aspect-[4/3] group cursor-pointer"
        >
          {/* Image */}
          <img
            src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1200&q=80"
            alt={isArabic ? 'مجتمع سكني فاخر' : 'Luxury Community'}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent transition-all duration-500 group-hover:from-black/90" />

          {/* Arrow */}
          <div className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-lg transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight size={18} />
          </div>

          {/* Default Title */}
          <div className="absolute bottom-6 left-6 transition-all duration-500 group-hover:opacity-0">
            <h3 className="text-2xl font-semibold">
              {isArabic ? 'مجتمع سكني فاخر' : 'Signature Community'}
            </h3>
          </div>

          {/* Hover Content */}
          <div
            className="
              absolute inset-0
              flex flex-col justify-end
              p-6
              opacity-0
              translate-y-6
              transition-all
              duration-500
              group-hover:opacity-100
              group-hover:translate-y-0
            "
          >
            <span className="mb-2 text-sm text-white/70">
              {isArabic
                ? 'الرياض • مركز الملك عبدالله المالي'
                : 'Riyadh • King Abdullah Financial District'}
            </span>

            <h3 className="mb-3 text-3xl font-bold">
              {isArabic ? 'مجتمع سكني فاخر' : 'Signature Community'}
            </h3>

            <div className="grid grid-cols-2 gap-3 mb-6">

              {/* Starting Price */}
              <div className="rounded-lg bg-white p-2.5 flex flex-col items-center justify-center text-center">
                <div className="text-[10px] font-medium uppercase tracking-wide text-black/60">
                  {isArabic ? 'السعر الابتدائي' : 'Starting Price'}
                </div>
                <div className="mt-1 text-sm font-semibold text-black">
                  SAR 2.1M
                </div>
              </div>

              {/* Community */}
              <div className="rounded-lg bg-white p-2.5 flex flex-col items-center justify-center text-center">
                <div className="text-[10px] font-medium uppercase tracking-wide text-black/60">
                  {isArabic ? 'المجتمع' : 'Community'}
                </div>
                <div className="mt-1 text-sm font-semibold text-black">
                  {isArabic
                    ? 'كافد'
                    : 'KAFD'}
                </div>
              </div>

              {/* Property Types */}
              <div className="rounded-lg bg-white p-2.5 flex flex-col items-center justify-center text-center">
                <div className="text-[10px] font-medium uppercase tracking-wide text-black/60">
                  {isArabic ? 'أنواع العقارات' : 'Property Types'}
                </div>
                <div className="mt-1 text-sm font-semibold text-black">
                  {isArabic
                    ? 'فلل وشقق'
                    : 'Villas & Apartments'}
                </div>
              </div>

              {/* Status */}
              <div className="rounded-lg bg-white p-2.5 flex flex-col items-center justify-center text-center">
                <div className="text-[10px] font-medium uppercase tracking-wide text-black/60">
                  {isArabic ? 'الحالة' : 'Status'}
                </div>
                <div className="mt-1 text-sm font-semibold text-black">
                  {isArabic ? 'متاح' : 'Available'}
                </div>
              </div>

            </div>

            <button className="w-fit rounded-full bg-white px-6 py-3 font-medium text-black transition hover:bg-gray-200">
              {isArabic ? 'استكشف المجتمع' : 'Explore Community'}
            </button>
          </div>
        </motion.div>

        {/* ================= Map ================= */}

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative rounded-[var(--radius-panel)] overflow-hidden aspect-[4/3] bg-bussal-sand"
        >
          <iframe
            title={isArabic ? 'خريطة الرياض' : 'Riyadh Map'}
            src="https://www.openstreetmap.org/export/embed.html?bbox=46.55%2C24.60%2C46.80%2C24.83&layer=mapnik"
            className="absolute inset-x-0 top-0 w-full border-0 pointer-events-none"
            style={{ height: 'calc(100% + 70px)' }}
            scrolling="no"
            loading="lazy"
          />

          {/* Required OSM attribution — the default embed footer is cropped
              above, so this keeps a compliant credit visible on its own. */}
          <a
            href="https://www.openstreetmap.org/copyright"
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-2 right-2 z-10 rounded bg-white/80 px-1.5 py-0.5 text-[10px] text-bussal-ink/60 backdrop-blur hover:text-bussal-ink"
          >
            © OpenStreetMap
          </a>

          <div className="absolute top-4 left-4 rounded-[var(--radius-pill)] bg-bussal-white px-4 py-2 text-sm font-medium text-bussal-ink flex items-center gap-2 z-10">
            <MapPin size={14} />
            {t('galleryMap.findOnMap')}
          </div>

          {pins.map((p, i) => (
            <motion.span
              key={i}
              style={{ top: p.top, left: p.left }}
              whileHover={{ scale: 1.25 }}
              className="absolute -translate-x-1/2 -translate-y-full text-bussal-ink cursor-pointer drop-shadow-md"
            >
              <MapPin size={24} fill="currentColor" />
            </motion.span>
          ))}

                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,.25),transparent_70%)]" />
        </motion.div>
      </div>

      {/* Bottom CTA */}

      <div className="flex items-center justify-between mt-4 px-2 pb-2 flex-wrap gap-3">
        <p className="text-sm text-white/70">
          {t('galleryMap.cta1')}{' '}
          <span className="text-white">
            {t('galleryMap.cta2')}
          </span>
        </p>

        <div className="flex gap-3 text-white/70">
          <Bell
            size={18}
            className="cursor-pointer transition hover:text-white"
          />
          <Share2
            size={18}
            className="cursor-pointer transition hover:text-white"
          />
        </div>
      </div>
    </section>
  );
}
