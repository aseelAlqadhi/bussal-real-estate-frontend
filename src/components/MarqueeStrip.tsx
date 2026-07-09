import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import heroVideo from "../assets/vid2.mp4";

export function MarqueeStrip() {
  const { t } = useTranslation();
  const text = t('marquee');

  const sectionRef = useRef<HTMLElement>(null);

  // 0 -> 1 as the section travels from just below the viewport
  // to reaching the top of the viewport.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start start'],
  });

  // Cropped-in (18%) -> fully open (0%) clip-path inset.
  const inset = useTransform(scrollYProgress, [0, 1], [18, 0]);
  const clipPath = useTransform(inset,(v)=>`inset(${v}% ${v}% ${v}% ${v}% round 28px)`);

  // Slight zoom-out on the box + reverse zoom on the image for a "settling" feel.
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
 const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1]);
  return (
    <motion.section
      ref={sectionRef}
      style={{ clipPath, scale}}
    
      className="rounded-[var(--radius-panel)] overflow-hidden relative h-screen">
<motion.video
  src={heroVideo}
  autoPlay
  muted
  loop
  playsInline
  preload="auto"
  style={{
    scale: imgScale,
  }}
 
  className="absolute inset-0 w-full h-full object-cover"
>
  Your browser does not support the video tag.
</motion.video>
      <div className="absolute inset-0 bg-black/35" />
      <div className="absolute h-full inset-0 flex items-center overflow-hidden">
        <div className="marquee-track flex whitespace-nowrap text-white font-semibold text-2xl md:text-4xl gap-8">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="flex items-center gap-8 shrink-0">
              {text}
            </span>
          ))}
        </div>
      </div>
    </motion.section>
  );
}