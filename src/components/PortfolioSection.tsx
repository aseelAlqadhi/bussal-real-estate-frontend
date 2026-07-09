import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight } from 'lucide-react';
import { staggerContainer, staggerItem } from './Reveal';

const properties = [
  {
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',

    titleEn: 'Luxury Residential Tower',
    titleAr: 'برج سكني فاخر',

    locationEn: 'Riyadh • Al Yasmin District',
    locationAr: 'الرياض • حي الياسمين',

    price: 'SAR 1.45M',
    area: '240 م²',

    bedroomsEn: '4 Bedrooms',
    bedroomsAr: '  4 غرف نوم',

    completionEn: 'Q4 2027',
    completionAr: 'الربع الرابع 2027',
  },
  {
    image:
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80',

    titleEn: 'Sea View Premium Apartments',
    titleAr: 'شقق فاخرة بإطلالة بحرية',

    locationEn: 'Jeddah • Al Shati District',
    locationAr: 'جدة • حي الشاطئ',

    price: 'SAR 980K',
    area: '185 م²',

    bedroomsEn: '3 Bedrooms',
    bedroomsAr: '  3 غرف نوم',

    completionEn: 'Ready to Move',
    completionAr: 'جاهز للسكن',
  },
];

export function PortfolioSection() {
  const { t, i18n } = useTranslation();

  const isArabic = i18n.language === 'ar';

  // const [tab, setTab] = useState<
  //   'apartments' | 'villas' | 'forRent'
  // >('apartments');

  return (
    <motion.section
      id="types"
      className="rounded-[var(--radius-panel)] bg-bussal-dark text-bussal-white p-8 md:p-12"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <h2 className="text-2xl md:text-3xl font-semibold">
          {t('portfolio.title')}
        </h2>

        {/* <div className="flex gap-1 rounded-[var(--radius-pill)] bg-white/10 p-1">
          {(['apartments', 'villas', 'forRent'] as const).map((key) => (
            <button
              key={key}
              // onClick={() => setTab(key)}
              className={`rounded-[var(--radius-pill)] px-4 py-1.5 text-sm transition-colors ${
                tab === key
                  ? 'bg-bussal-white text-bussal-ink'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              {t(`portfolio.${key}`)}
            </button>
          ))}
        </div> */}
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="grid md:grid-cols-2 gap-5"
      >
        {properties.map((property, i) => (
          <motion.div
            key={i}
            variants={staggerItem}
            className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-panel)] group cursor-pointer"
          >
            {/* Image */}
            <img
              src={property.image}
              alt={isArabic ? property.titleAr : property.titleEn}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent transition-all duration-500 group-hover:from-black/90" />

            {/* Arrow */}
            <div className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-lg transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={18} />
            </div>

            {/* Default Title */}
            <div className="absolute bottom-6 left-6 transition-all duration-500 group-hover:opacity-0">
              <h3 className="text-2xl font-semibold">
                {isArabic ? property.titleAr : property.titleEn}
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
                group-hover:translate-y-0"
            >
              <span className="mb-2 text-sm text-white/70">
                {isArabic ? property.locationAr : property.locationEn}
              </span>

              <h3 className="mb-4 text-3xl font-bold">
                {isArabic ? property.titleAr : property.titleEn}
              </h3>
              <div className="mb-6 grid grid-cols-2 gap-3">
                {/* Starting Price */}
                <div className="rounded-lg bg-white p-2.5 flex flex-col items-center justify-center text-center">
                  <div className="text-[10px] font-medium uppercase tracking-wide text-black/60">
                    {isArabic ? 'السعر الابتدائي' : 'Starting Price'}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-black">
                    {property.price}
                  </div>
                </div>
                {/* Area */}
                <div className="rounded-lg bg-white p-2.5 flex flex-col items-center justify-center text-center">
                  <div className="text-[10px] font-medium uppercase tracking-wide text-black/60">
                    {isArabic ? 'المساحة' : 'Area'}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-black">
                    {property.area}
                  </div>
                </div>

                {/* Bedrooms */}
                <div className="rounded-lg bg-white p-2.5 flex flex-col items-center justify-center text-center">
                  <div className="text-[10px] font-medium uppercase tracking-wide text-black/60">
                    {isArabic ? 'غرف النوم' : 'Bedrooms'}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-black">
                    {isArabic
                      ? property.bedroomsAr
                      : property.bedroomsEn}
                  </div>
                </div>

                               {/* Completion */}
                <div className="rounded-lg bg-white p-2.5 flex flex-col items-center justify-center text-center">
                  <div className="text-[10px] font-medium uppercase tracking-wide text-black/60">
                    {isArabic ? 'موعد التسليم' : 'Completion'}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-black">
                    {isArabic
                      ? property.completionAr
                      : property.completionEn}
                  </div>
                </div>

              </div>

              <button className="w-fit rounded-full bg-white px-6 py-3 font-medium text-black transition-colors duration-300 hover:bg-gray-200">
                {isArabic ? 'عرض التفاصيل' : 'View Details'}
              </button>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}