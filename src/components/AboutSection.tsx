import { useTranslation } from "react-i18next";
import { HelpCircle } from "lucide-react";
import { Reveal, staggerContainer, staggerItem } from "./Reveal";
import { motion } from "framer-motion";

const avatars = [
  "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=200&q=80",
  "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
];

export function AboutSection() {
  const { t } = useTranslation();

  const stats = [
    { num: t("about.stat1Num"), label: t("about.stat1Label") },
    { num: t("about.stat2Num"), label: t("about.stat2Label") },
    { num: t("about.stat3Num"), label: t("about.stat3Label") },
  ];

  return (
    <section
      id="contact"
      className="rounded-[var(--radius-panel)] bg-bussal-dark overflow-hidden grid md:grid-cols-2"
    >
      {/* Left Side */}
      <div className="p-8 md:p-12 flex flex-col text-white">
        <Reveal>
          <p className="text-white/80 max-w-sm mb-6">
            {t("about.text")}
          </p>

          <div className="flex items-center gap-3 mb-10">
            <div className="flex -space-x-2">
              {avatars.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  className="h-9 w-9 rounded-full border-2 border-white object-cover"
                  alt=""
                />
              ))}
            </div>

            <span className="text-sm text-white/80">
              {t("about.team")}
            </span>
          </div>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {stats.map((s, i) => (
            <motion.div
              key={i}
              variants={staggerItem}
              className="flex items-baseline gap-6 border-t border-white/10 py-5 first:border-t-0"
            >
              <span className="text-4xl font-semibold text-white shrink-0 w-24">
                {s.num}
              </span>

              <span className="text-white/80">
                {s.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Right Side */}
      <Reveal delay={0.1} className="relative min-h-[320px]">
        <img
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=80"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute bottom-6 end-6 flex h-9 w-9 items-center justify-center rounded-full bg-dark/100">
          <HelpCircle size={16} />
        </div>

        <div className="absolute bottom-6 start-6 flex items-center gap-3 rounded-[var(--radius-panel)] bg-dark/95 p-3 max-w-xs">
          <img
            src={avatars[0]}
            className="h-10 w-10 rounded-full object-cover"
            alt=""
          />

          <div>
            <p className="text-xs text-bussal-ink/0">
              {t("about.consultTitle")}
            </p>

            <p className="text-sm font-medium text-white">
              {t("about.consultBody")}
            </p>
          </div>
        </div>

        <div className="absolute top-6 start-6 text-white font-medium bg-black/5 rounded-full px-4 py-2 text-sm">
          {t("about.tagline")}
        </div>
      </Reveal>
    </section>
  );
}