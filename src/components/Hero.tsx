import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Download, ArrowUpRight } from "lucide-react";
import { LanguageToggle } from "./LanguageToggle";

export function Hero() {
  const { t } = useTranslation();
  const { scrollYProgress } = useScroll();

  const badgeY = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, -20]),
    { stiffness: 120, damping: 20 }
  );

  return (
    <section className="grid md:grid-cols-2 h-full">
      <div className="flex flex-col justify-between p-8 md:p-12">
        <div className="flex items-center justify-between">
          <span className="font-semibold tracking-wide text-lg">
            {t("appName")}
          </span>
          <LanguageToggle />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="text-bussal-ink/40 mb-4">{t("hero.eyebrow")}</p>

          <h1 className="text-4xl md:text-5xl font-semibold leading-tight max-w-md">
            {t("hero.heading")}
          </h1>
        </motion.div>

        <div className="flex items-center justify-between flex-wrap gap-4">
          <motion.a
            href="#portfolio"
            whileHover={{ x: 4 }}
            transition={{ type: "spring", stiffness: 250 }}
            className="flex items-center gap-2 text-sm text-bussal-ink/70 hover:text-bussal-ink"
          >
            {t("hero.explore")}
            <ArrowUpRight size={16} />
          </motion.a>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, type: "spring", stiffness: 80, damping: 20 }}
        className="relative min-h-[280px] h-full"
      >
        <motion.img
          src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=80"
          alt=""
          className="absolute inset-0 h-full w-full rounded-3xl object-cover will-change-transform"
        />
        <motion.div
          style={{ y: badgeY }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, type: "spring", stiffness: 120 }}
          className="absolute bottom-6 end-6 flex items-center gap-2 rounded-[var(--radius-pill)] bg-bussal-white/95 px-4 py-2.5 text-sm font-medium shadow-lg backdrop-blur-sm"
        >
          {t("hero.catalog")}
          <Download size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}

