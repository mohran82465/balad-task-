import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ImageSlider = ({ slides, interval = 5000 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  // Auto transition
  useEffect(() => {
    const timer = setInterval(goToNext, interval);
    return () => clearInterval(timer);
  }, [interval]);

  // Animation variants
  const lineVariants = {
    hidden: { opacity: 0, x: -40 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, delay: i * 0.3, ease: "easeOut" }, // stagger delay
    }),
    exit: { opacity: 0, x: 40, transition: { duration: 0.5 } },
  };

  return (
    <div className="relative w-full h-[500px] overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className="absolute inset-0 transition-opacity duration-700 ease-in-out"
          style={{
            backgroundImage: `url(${slide.url})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: index === currentIndex ? 1 : 0,
          }}
        />
      ))}

      {/* Arrows */}
      <div
        className="absolute left-8 top-1/2 -translate-y-1/2 text-4xl text-white cursor-pointer z-10"
        onClick={goToPrevious}
      >
        🡨
      </div>
      <div
        className="absolute right-8 top-1/2 -translate-y-1/2 text-4xl text-white cursor-pointer z-10"
        onClick={goToNext}
      >
        🡪
      </div>

      {/* Text overlay with stagger effect */}
      <div className="absolute top-1/2 left-24 -translate-y-1/2 text-white space-y-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <motion.h2
              className="text-2xl md:text-4xl font-bold"
              variants={lineVariants}
              custom={0}
            >
              {slides[currentIndex].title1}
            </motion.h2>

            <motion.h2
              className="text-2xl md:text-4xl font-bold"
              variants={lineVariants}
              custom={1}
            >
              {slides[currentIndex].title2}
            </motion.h2>

            <motion.p
              className="mt-2 text-lg md:text-2xl font-thin"
              variants={lineVariants}
              custom={2}
            >
              {slides[currentIndex].text}
            </motion.p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ImageSlider;
