import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, Download, Building2 } from "lucide-react";
import { staggerContainer, staggerItem } from "./Reveal";
import { Link } from "react-router-dom";

interface TypeCard {
  key: string;
  image?: string;
  span?: string;
}

const cards: TypeCard[] = [
  {
    key: "villas",
    image:
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80",
  },
  {
    key: "penthouses",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  },
  {
    key: "apartments",
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
  },
  {
    key: "townhouses",
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
  },
  {
    key: "waterfront",
    image:
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80",
  },
  {
    key: "beachfront",
    image:
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800&q=80",
  },
  {
    key: "holiday",
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
  },
  {
    key: "golf",
    image:
      "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=800&q=80",
  },
  {
    key: "desert",
    image:
      "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?w=800&q=80",
  },
  {
    key: "commercial",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
  },
  {
    key: "investment",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
  },
  {
    key: "eco",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
  },
];

export function PropertyTypesSection() {
  const { t } = useTranslation();

  return (
    <section
      id="gallery"
      className="rounded-[var(--radius-panel)] bg-bussal-white p-6 md:p-10"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, margin: "-80px" }}
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 auto-rows-[140px] gap-3"
      >
        {/* ---------- FIRST 6 CARDS ---------- */}

        {cards.slice(0, 6).map((c, i) => (
          <motion.div
            key={c.key}
            variants={staggerItem}
            className={`relative rounded-2xl overflow-hidden group ${
              i === 2 ? "row-span-2" : ""
            }`}
          >
            <img
              src={c.image}
              alt=""
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

            {c.key === "villas" ? (

  <Link
    to="/villas"
    className="absolute top-3 end-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-bussal-ink hover:bg-bussal-teal hover:text-white transition-colors"
  >
    <ArrowUpRight size={14} />
  </Link>

) : c.key === "waterfront" ? (

  <Link
    to="/waterfront"
    className="absolute top-3 end-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-bussal-ink hover:bg-bussal-teal hover:text-white transition-colors"
  >
    <ArrowUpRight size={14} />
  </Link>

) : (

  <div className="absolute top-3 end-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-bussal-ink">
    <ArrowUpRight size={14} />
  </div>

)}

            <span className="absolute bottom-3 start-3 text-white font-medium text-sm">
              {t(`types.${c.key}`)}
            </span>
          </motion.div>
        ))}

        {/* ---------- CENTER CARD ---------- */}

        <motion.div
          variants={staggerItem}
          className="row-span-2 rounded-2xl bg-bussal-sand flex flex-col items-center justify-center text-center p-4 gap-3"
        >
          <Building2 size={26} className="text-bussal-teal" />

          <p className="text-sm text-bussal-ink/70 max-w-[160px]">
            {t("types.title")}
          </p>

          <button className="rounded-[var(--radius-pill)] bg-bussal-ink text-bussal-white px-4 py-2 text-xs font-medium flex items-center gap-2">
            <Download size={12} />
            {t("types.catalog")}
          </button>
        </motion.div>

        {/* ---------- LAST 6 CARDS ---------- */}

        {cards.slice(6).map((c, i) => (
          <motion.div
            key={c.key}
            variants={staggerItem}
            className={`relative rounded-2xl overflow-hidden group ${
              i === 0 ? "row-span-2" : ""
            }`}
          >
            <img
              src={c.image}
              alt=""
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

            <div className="absolute top-3 end-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-bussal-ink">
              <ArrowUpRight size={14} />
            </div>

            <span className="absolute bottom-3 start-3 text-white font-medium text-sm">
              {t(`types.${c.key}`)}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}