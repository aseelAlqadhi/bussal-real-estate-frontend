import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

import { Hero } from "../components/Hero";
import { MarqueeStrip } from "../components/MarqueeStrip";
import { PortfolioSection } from "../components/PortfolioSection";
import { GalleryMapSection } from "../components/GalleryMapSection";
import { AboutSection } from "../components/AboutSection";
import { ProcessSection } from "../components/ProcessSection";
import { WhyUsSection } from "../components/WhyUsSection";
import { PropertyTypesSection } from "../components/PropertyTypesSection";
import { FaqSection } from "../components/FaqSection";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/navbar";

export default function Home() {
  const location = useLocation();
  const heroPanelRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroPanelRef,
    offset: ["start start", "end start"],
  });

  // Inset still animates 0 -> 14 for the shrink effect.
  const rawInset = useTransform(scrollYProgress, [0, 1], [0, 14]);
  const inset = useSpring(rawInset, { stiffness: 120, damping: 24, mass: 0.5 });

  // Radius now goes 28px -> 42px, so corners are ALWAYS rounded,
  // just a bit more rounded once the panel settles down.
  const clipPath = useTransform(
    inset,
    (v) => `inset(${v}% ${v}% ${v}% ${v}% round ${28 + v}px)`
  );

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.97]);

  useEffect(() => {
    if (location.hash !== "#gallery") return;

    const scrollWhenReady = () => {
      const gallery = document.getElementById("gallery");

      if (gallery) {
        gallery.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

        return;
      }

      requestAnimationFrame(scrollWhenReady);
    };

    scrollWhenReady();
  }, [location]);

  return (
    // <div className="min-h-screen bg-bussal-sand py-8 md:py-10">
    <div className="min-h-screen bg-bussal-sand py-3 md:pt-10">
      <div className="mx-auto max-w-[1800px] px-4">
        <Navbar />

        <motion.div
          ref={heroPanelRef}
          style={{ clipPath, scale }}
          className="mt-8 lg:mt-12 bg-[#F7F5F2] shadow-xl overflow-hidden mb-8 h-screen"
        >
          <div className="p-2 xl:p-4 h-full">
            <Hero />
          </div>
        </motion.div>

        <div className="flex flex-col gap-6">
          <MarqueeStrip />
          <PortfolioSection />
          <GalleryMapSection />
          <ProcessSection />
          <PropertyTypesSection />
          <AboutSection />
          <WhyUsSection />
          <FaqSection />
          <Footer />
        </div>
      </div>
    </div>
  );
}