// import { useTranslation } from "react-i18next";
// import { useRef, useState, useEffect } from "react";
// import {
//   MapPin,
//   BedDouble,
//   Bath,
//   Ruler,
//   DollarSign,
// } from "lucide-react";
// import { motion } from "framer-motion";
// import { Navbar } from "../components/navbar";

// // Each home gets its own set of room photos — exterior, bedroom, kitchen, bathroom.
// // Every card's array is independent, so add/remove/reorder freely per home.
// const homePhotos: string[][] = [
//   [
//     "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1000&q=80", // exterior
//     "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1000&q=80", // bedroom
//     "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=1000&q=80", // kitchen
//     "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=1000&q=80", // bathroom
//   ],
//   [
//     "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1000&q=80", // exterior
//     "https://images.unsplash.com/photo-1616627561950-9f746e330187?w=1000&q=80", // bedroom
//     "https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?w=1000&q=80", // kitchen
//     "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1000&q=80", // bathroom
//   ],
// ];

// interface ScrollCarouselProps {
//   photos: string[];
//   label: string;
// }

// // Every ScrollCarousel instance owns its own `index` state, so each
// // card scrolls through its own photos completely independently.
// function ScrollCarousel({ photos, label }: ScrollCarouselProps) {
//   const [index, setIndex] = useState(0);
//   const [isHovered, setIsHovered] = useState(false);
//   const lastTrigger = useRef(0);
//   const touchStartX = useRef<number | null>(null);

//   const goNext = () => setIndex((prev) => (prev + 1) % photos.length);
//   const goPrev = () =>
//     setIndex((prev) => (prev - 1 + photos.length) % photos.length);
//   const goTo = (i: number) => setIndex(i);

//   // Autoplay: advances to the next photo every 3s, starting as soon as
//   // the card mounts. Pauses while the card is hovered so the user can
//   // actually look at whatever photo they landed on. Restarts its timer
//   // whenever `index` changes (including manual dot clicks), so a click
//   // right before the interval fires doesn't get overridden immediately.
//   useEffect(() => {
//     if (isHovered || photos.length <= 1) return;

//     const id = setInterval(goNext, 3000);
//     return () => clearInterval(id);
//   }, [isHovered, photos.length, index]);

//   // Trackpad / mouse wheel horizontal scroll
//   const handleWheel = (e: React.WheelEvent) => {
//     const now = Date.now();
//     if (now - lastTrigger.current < 400) return; // throttle so one swipe = one photo
//     if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 15) {
//       lastTrigger.current = now;
//       e.deltaX > 0 ? goNext() : goPrev();
//     }
//   };

//   // Touch swipe (mobile / trackpad)
//   const handleTouchStart = (e: React.TouchEvent) => {
//     touchStartX.current = e.touches[0].clientX;
//   };
//   const handleTouchEnd = (e: React.TouchEvent) => {
//     if (touchStartX.current === null) return;
//     const diff = touchStartX.current - e.changedTouches[0].clientX;
//     if (Math.abs(diff) > 40) {
//       diff > 0 ? goNext() : goPrev();
//     }
//     touchStartX.current = null;
//   };

//   return (
//     <div
//       className="relative overflow-hidden touch-pan-y"
//       onWheel={handleWheel}
//       onTouchStart={handleTouchStart}
//       onTouchEnd={handleTouchEnd}
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//     >
//       <motion.img
//         key={index}
//         src={photos[index]}
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 0.5, ease: "easeInOut" }}
//         className="h-72 w-full object-cover select-none"
//         draggable={false}
//       />
//       <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-black/0" />

//       <div className="absolute top-5 start-5 rounded-full bg-white px-4 py-2 text-sm font-medium text-bussal-ink shadow-md">
//         {label}
//       </div>

//       {/* Dots — clickable, jump straight to that photo */}
//       <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
//         {photos.map((_, i) => (
//           <button
//             key={i}
//             type="button"
//             aria-label={`Show photo ${i + 1}`}
//             onClick={(e) => {
//               e.stopPropagation();
//               goTo(i);
//             }}
//             className={`h-2 w-2 rounded-full transition ${
//               i === index ? "bg-white" : "bg-white/40 hover:bg-white/70"
//             }`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }

// export default function WaterfrontPage() {
//   const { t } = useTranslation();

//   // Scroll to the very top the instant this page mounts.
//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   const homes = t("waterfrontPage.homes", {
//     returnObjects: true,
//   }) as any[];

//   return (
//     <div className="min-h-screen bg-bussal-sand pt-28 pb-10 px-6">
//       <Navbar />

//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="mt-10 mb-12 rounded-[var(--radius-panel)] bg-white/70 px-6 py-8 shadow-sm ring-1 ring-bussal-ink/5 md:px-10 md:py-10">
//           <div className="flex items-center gap-2">
//             <span className="h-1.5 w-1.5 rounded-full bg-bussal-ink/40" />
//             <p className="text-xs font-medium uppercase tracking-[0.25em] text-bussal-ink/50">
//               {t("waterfrontPage.header.collection")}
//             </p>
//           </div>

//           <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
//             <h1 className="text-4xl font-bold tracking-tight text-bussal-ink md:text-5xl">
//               {t("waterfrontPage.title")}
//             </h1>

//             <span className="w-fit rounded-full bg-bussal-ink px-4 py-1.5 text-sm font-medium text-white">
//               {t("waterfrontPage.header.availableListings_other", {
//                 count: homes?.length ?? 0,
//               })}
//             </span>
//           </div>

//           <div className="mt-6 h-px w-full bg-bussal-ink/10" />

//           <p className="mt-6 max-w-2xl text-base text-bussal-ink/60 md:text-lg">
//             {t("waterfrontPage.header.description")}
//           </p>
//         </div>

//         {/* Cards */}
//         <div className="grid gap-10 lg:grid-cols-2">
//           {homes.map((home, index) => (
//             <motion.div
//               key={index}
//               whileHover={{ y: -8 }}
//               transition={{ duration: 0.3 }}
//               className="group overflow-hidden rounded-[32px] bg-white shadow-xl ring-1 ring-bussal-ink/5 transition hover:shadow-2xl"
//             >
//               {/* Scroll left/right on the photo to browse this home's rooms */}
//               <ScrollCarousel
//                 photos={homePhotos[index] ?? homePhotos[0]}
//                 label={t("waterfrontPage.title")}
//               />

//               {/* Content */}
//               <div className="p-8">
//                 <h2 className="mb-8 text-3xl font-semibold text-bussal-ink">
//                   {home.name}
//                 </h2>

//                 <div className="grid grid-cols-2 gap-6">
//                   <div className="flex gap-3">
//                     <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-bussal-sand">
//                       <DollarSign className="text-bussal-ink" size={18} />
//                     </div>
//                     <div>
//                       <p className="text-sm text-bussal-ink/50">
//                         {t("waterfrontPage.labels.price")}
//                       </p>
//                       <p className="font-medium text-bussal-ink">
//                         {home.price}
//                       </p>
//                     </div>
//                   </div>

//                   <div className="flex gap-3">
//                     <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-bussal-sand">
//                       <Ruler className="text-bussal-ink" size={18} />
//                     </div>
//                     <div>
//                       <p className="text-sm text-bussal-ink/50">
//                         {t("waterfrontPage.labels.area")}
//                       </p>
//                       <p className="font-medium text-bussal-ink">
//                         {home.area}
//                       </p>
//                     </div>
//                   </div>

//                   <div className="flex gap-3">
//                     <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-bussal-sand">
//                       <MapPin className="text-bussal-ink" size={18} />
//                     </div>
//                     <div>
//                       <p className="text-sm text-bussal-ink/50">
//                         {t("waterfrontPage.labels.location")}
//                       </p>
//                       <p className="font-medium text-bussal-ink">
//                         {home.location}
//                       </p>
//                     </div>
//                   </div>

//                   <div className="flex gap-3">
//                     <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-bussal-sand">
//                       <BedDouble className="text-bussal-ink" size={18} />
//                     </div>
//                     <div>
//                       <p className="text-sm text-bussal-ink/50">
//                         {t("waterfrontPage.labels.bedrooms")}
//                       </p>
//                       <p className="font-medium text-bussal-ink">
//                         {home.bedrooms}
//                       </p>
//                     </div>
//                   </div>

//                   <div className="flex gap-3">
//                     <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-bussal-sand">
//                       <Bath className="text-bussal-ink" size={18} />
//                     </div>
//                     <div>
//                       <p className="text-sm text-bussal-ink/50">
//                         {t("waterfrontPage.labels.bathrooms")}
//                       </p>
//                       <p className="font-medium text-bussal-ink">
//                         {home.bathrooms}
//                       </p>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Button */}
//                 <button
//                   className="
//                     mt-10
//                     w-full
//                     rounded-full
//                     bg-bussal-ink
//                     py-3.5
//                     font-semibold
//                     text-white
//                     transition
//                     hover:scale-[1.02]
//                     hover:bg-black
//                   "
//                 >
//                   {t("contactUs")}
//                 </button>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }



import { useTranslation } from "react-i18next";
import { useRef, useState, useEffect } from "react";
import {
  MapPin,
  BedDouble,
  Bath,
  Ruler,
  DollarSign,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "../components/navbar";

// Each home gets its own set of room photos — exterior, bedroom, kitchen, bathroom.
// Every card's array is independent, so add/remove/reorder freely per home.
const homePhotos: string[][] = [
  [
    "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1000&q=80", // exterior
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1000&q=80", // bedroom
    "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=1000&q=80", // kitchen
    "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=1000&q=80", // bathroom
  ],
  [
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1000&q=80", // exterior
    "https://images.unsplash.com/photo-1616627561950-9f746e330187?w=1000&q=80", // bedroom
    "https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?w=1000&q=80", // kitchen
    "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1000&q=80", // bathroom
  ],
];

interface ScrollCarouselProps {
  photos: string[];
  label: string;
}

// Variants let framer-motion accept a function driven by `custom`,
// which inline initial/animate/exit props don't support type-wise.
const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? "100%" : "-100%" }),
  center: { x: 0 },
  exit: (dir: number) => ({ x: dir > 0 ? "-100%" : "100%" }),
};

// Every ScrollCarousel instance owns its own `index` state, so each
// card scrolls through its own photos completely independently.
function ScrollCarousel({ photos, label }: ScrollCarouselProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = forward (slide in from right), -1 = backward (slide in from left)
  const [isHovered, setIsHovered] = useState(false);
  const lastTrigger = useRef(0);
  const touchStartX = useRef<number | null>(null);

  const goNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % photos.length);
  };
  const goPrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };
  const goTo = (i: number) => {
    setDirection(i > index ? 1 : -1);
    setIndex(i);
  };

  // Autoplay: advances to the next photo every 3s, starting as soon as
  // the card mounts. Pauses while the card is hovered so the user can
  // actually look at whatever photo they landed on. Restarts its timer
  // whenever `index` changes (including manual dot clicks), so a click
  // right before the interval fires doesn't get overridden immediately.
  useEffect(() => {
    if (isHovered || photos.length <= 1) return;

    const id = setInterval(goNext, 3000);
    return () => clearInterval(id);
  }, [isHovered, photos.length, index]);

  // Trackpad / mouse wheel horizontal scroll
  const handleWheel = (e: React.WheelEvent) => {
    const now = Date.now();
    if (now - lastTrigger.current < 400) return; // throttle so one swipe = one photo
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 15) {
      lastTrigger.current = now;
      e.deltaX > 0 ? goNext() : goPrev();
    }
  };

  // Touch swipe (mobile / trackpad)
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      diff > 0 ? goNext() : goPrev();
    }
    touchStartX.current = null;
  };

  return (
    <div
      className="relative h-72 overflow-hidden touch-pan-y"
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.img
          key={index}
          src={photos[index]}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="absolute inset-0 h-72 w-full object-cover select-none"
          draggable={false}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-black/0" />

      <div className="absolute top-5 start-5 rounded-full bg-white px-4 py-2 text-sm font-medium text-bussal-ink shadow-md">
        {label}
      </div>

      {/* Dots — clickable, jump straight to that photo */}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {photos.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Show photo ${i + 1}`}
            onClick={(e) => {
              e.stopPropagation();
              goTo(i);
            }}
            className={`h-2 w-2 rounded-full transition ${
              i === index ? "bg-white" : "bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function WaterfrontPage() {
  const { t } = useTranslation();

  // Scroll to the very top the instant this page mounts.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const homes = t("waterfrontPage.homes", {
    returnObjects: true,
  }) as any[];

  return (
    <div className="min-h-screen bg-bussal-sand pt-28 pb-10 px-6">
      <Navbar />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mt-10 mb-12 rounded-[var(--radius-panel)] bg-white/70 px-6 py-8 shadow-sm ring-1 ring-bussal-ink/5 md:px-10 md:py-10">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-bussal-ink/40" />
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-bussal-ink/50">
              {t("waterfrontPage.header.collection")}
            </p>
          </div>

          <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h1 className="text-4xl font-bold tracking-tight text-bussal-ink md:text-5xl">
              {t("waterfrontPage.title")}
            </h1>

            <span className="w-fit rounded-full bg-bussal-ink px-4 py-1.5 text-sm font-medium text-white">
              {t("waterfrontPage.header.availableListings_other", {
                count: homes?.length ?? 0,
              })}
            </span>
          </div>

          <div className="mt-6 h-px w-full bg-bussal-ink/10" />

          <p className="mt-6 max-w-2xl text-base text-bussal-ink/60 md:text-lg">
            {t("waterfrontPage.header.description")}
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-10 lg:grid-cols-2">
          {homes.map((home, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="group overflow-hidden rounded-[32px] bg-white shadow-xl ring-1 ring-bussal-ink/5 transition hover:shadow-2xl"
            >
              {/* Scroll left/right on the photo to browse this home's rooms */}
              <ScrollCarousel
                photos={homePhotos[index] ?? homePhotos[0]}
                label={t("waterfrontPage.title")}
              />

              {/* Content */}
              <div className="p-8">
                <h2 className="mb-8 text-3xl font-semibold text-bussal-ink">
                  {home.name}
                </h2>

                <div className="grid grid-cols-2 gap-6">
                  <div className="flex gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-bussal-sand">
                      <DollarSign className="text-bussal-ink" size={18} />
                    </div>
                    <div>
                      <p className="text-sm text-bussal-ink/50">
                        {t("waterfrontPage.labels.price")}
                      </p>
                      <p className="font-medium text-bussal-ink">
                        {home.price}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-bussal-sand">
                      <Ruler className="text-bussal-ink" size={18} />
                    </div>
                    <div>
                      <p className="text-sm text-bussal-ink/50">
                        {t("waterfrontPage.labels.area")}
                      </p>
                      <p className="font-medium text-bussal-ink">
                        {home.area}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-bussal-sand">
                      <MapPin className="text-bussal-ink" size={18} />
                    </div>
                    <div>
                      <p className="text-sm text-bussal-ink/50">
                        {t("waterfrontPage.labels.location")}
                      </p>
                      <p className="font-medium text-bussal-ink">
                        {home.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-bussal-sand">
                      <BedDouble className="text-bussal-ink" size={18} />
                    </div>
                    <div>
                      <p className="text-sm text-bussal-ink/50">
                        {t("waterfrontPage.labels.bedrooms")}
                      </p>
                      <p className="font-medium text-bussal-ink">
                        {home.bedrooms}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-bussal-sand">
                      <Bath className="text-bussal-ink" size={18} />
                    </div>
                    <div>
                      <p className="text-sm text-bussal-ink/50">
                        {t("waterfrontPage.labels.bathrooms")}
                      </p>
                      <p className="font-medium text-bussal-ink">
                        {home.bathrooms}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Button */}
                <button
                  className="
                    mt-10
                    w-full
                    rounded-full
                    bg-bussal-ink
                    py-3.5
                    font-semibold
                    text-white
                    transition
                    hover:scale-[1.02]
                    hover:bg-black
                  "
                >
                  {t("contactUs")}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}