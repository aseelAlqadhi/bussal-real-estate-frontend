import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useTranslation } from "react-i18next";

export function ProcessSection() {
  // const { t } = useTranslation();
  const { t, i18n } = useTranslation();

  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  // Horizontal movement
  const leftX = useTransform(scrollYProgress, [0, 0.45], [0, 180]);
  const rightX = useTransform(scrollYProgress, [0, 0.45], [0, -180]);
  const topY = useTransform(scrollYProgress, [0, 0.45], [0, -120]);

  // Merge into one circle
  const leftScale = useTransform(scrollYProgress, [0.45, 0.75], [1, 0]);
  const rightScale = useTransform(scrollYProgress, [0.45, 0.75], [1, 0]);
  const topScale = useTransform(scrollYProgress, [0.45, 0.75], [1, 0]);

  const centerScale = useTransform(scrollYProgress, [0.45, 0.8], [0, 1]);

  const textOpacity = useTransform(scrollYProgress, [0.55, 0.7], [0, 1]);

  const buttonOpacity = useTransform(scrollYProgress, [0.8, 1], [0, 1]);
const circleTextOpacity = useTransform(
  scrollYProgress,
  [0.15, 0.35],
  [0, 1]
);
  return (
    <section
      ref={ref}
      className="relative h-[220vh]"
    >
      <div className="sticky top-0 flex h-screen items-center justify-center">

        <div className="rounded-[40px] bg-bussal-dark w-full h-[88vh] relative overflow-hidden">

          <h2 className="text-white text-center text-5xl mt-16">
            
            {t("process.title")}
          </h2>

          <div className="absolute inset-0 flex items-center justify-center">

            {/* LEFT */}

            <motion.div
              style={{
                x: leftX,
                scale: leftScale,
              }}
              className="absolute w-72 h-72 rounded-full border border-white/40 flex items-center justify-center"
            >

              <motion.span
  style={{ opacity: circleTextOpacity }}
  className="text-white text-center px-10"
>
  {t("process.step1")}
</motion.span>
            </motion.div>

            {/* TOP */}

            <motion.div
              style={{
                y: topY,
                scale: topScale,
              }}
              className="absolute w-72 h-72 rounded-full border border-white/40 flex items-center justify-center"
            >
              <motion.span
                  style={{ opacity: circleTextOpacity }}
                  className="text-white text-center px-10"
                >
                  {t("process.step2")}
                </motion.span>
            </motion.div>

            {/* RIGHT */}

            <motion.div
              style={{
                x: rightX,
                scale: rightScale,
              }}
              className="absolute w-72 h-72 rounded-full border border-white/40 flex items-center justify-center"
            >
              <motion.span
                  style={{ opacity: circleTextOpacity }}
                  className="text-white text-center px-10"
                >
                  {t("process.step3")}
                </motion.span>
            </motion.div>

            {/* FINAL CIRCLE */}

            <motion.div
              style={{
                scale: centerScale,
              }}
              className="absolute w-72 h-72 rounded-full border border-white flex items-center justify-center"
            >
  
              <motion.span
  style={{ opacity: textOpacity }}
  className="text-white text-xl font-medium"
>
  {i18n.language === "ar"
    ? "الملكية الذكية"
    : "Smart Ownership"}
</motion.span>
            </motion.div>

          </div>

          <motion.button
            style={{
              opacity: buttonOpacity,
            }}
            className="absolute bottom-14 left-1/2 -translate-x-1/2 rounded-full bg-white text-black px-6 py-3"
          >
            {t("types.catalog")}
          </motion.button>

        </div>

      </div>
    </section>
  );
}