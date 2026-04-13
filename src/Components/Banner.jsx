import React, { useState, useEffect } from "react";
import { SlArrowLeft, SlArrowRight } from "react-icons/sl";
import { motion, AnimatePresence } from "framer-motion";

// Sample slide data (You can add more objects to make the slider functional)
const slides = [
  {
    id: 1,
    title: "Macarons Lovely",
    description:
      "Good reliability and lifelong lasting time, is useful and durable. Harmless, no peculiar smell, you can feel comfortable to buy and use. Lightweight and small size, can save your space to store.",
    image:
      "https://images.unsplash.com/photo-1569864358642-9d1684040f43?q=80&w=2070&auto=format&fit=crop", // Placeholder: Replace with your transparent Macaron jar PNG
  },
  {
    id: 2,
    title: "Sweet Delights",
    description:
      "Experience the authentic taste of French pastries. Handcrafted with love, our macarons bring a burst of joy and flavor to every single bite. Perfect for gifting or treating yourself.",
    image:
      "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?q=80&w=1974&auto=format&fit=crop", // Placeholder
  },
];

const Banner = () => {
  const [current, setCurrent] = useState(0);
  const length = slides.length;

  const nextSlide = () => {
    setCurrent(current === length - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? length - 1 : current - 1);
  };

  // Auto-slide functionality (Optional)
  useEffect(() => {
    const timer = setTimeout(() => {
      nextSlide();
    }, 6000);
    return () => clearTimeout(timer);
  }, [current]);

  // Framer Motion Variants
  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.2 } },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.9, x: 50 },
    visible: { opacity: 1, scale: 1, x: 0, transition: { duration: 0.8 } },
  };

  return (
    <div className="relative w-full h-screen min-h-[600px] bg-[#f8f8f8] overflow-hidden flex items-center justify-center font-sans text-[#1a1a1a]">
      
      {/* Top Right Logo */}
      <div className="absolute top-6 right-6 md:top-10 md:right-10 z-50">
        <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#f6d7c9] flex items-center justify-center">
          <span className="text-[#e2a893] text-3xl font-serif">M</span>
        </div>
      </div>

      {/* Slider Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-2 md:left-6 z-40 p-2 text-gray-400 hover:text-black transition duration-300 ease-in-out"
        aria-label="Previous Slide"
      >
        <SlArrowLeft size={32} strokeWidth={10} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-2 md:right-6 z-40 p-2 text-gray-400 hover:text-black transition duration-300 ease-in-out"
        aria-label="Next Slide"
      >
        <SlArrowRight size={32} strokeWidth={10} />
      </button>

      {/* Slides Container */}
      <div className="w-full h-full max-w-7xl mx-auto px-10 md:px-20 relative">
        <AnimatePresence mode="wait">
          {slides.map(
            (slide, index) =>
              index === current && (
                <div
                  key={slide.id}
                  className="w-full h-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-center absolute top-0 left-0 px-12 md:px-24"
                >
                  
                  {/* Left Side: Text Content */}
                  <div className="relative z-10 flex flex-col justify-center h-full pt-20 lg:pt-0">
                    
                    {/* Simulated Watercolor Blob Background */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[150%] md:w-[150%] md:h-[180%] bg-[#f6d7c9] opacity-70 blur-[80px] rounded-full -z-10 pointer-events-none"></div>

                    <motion.div
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      variants={textVariants}
                    >
                      <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-wide mb-6">
                        {slide.title}
                      </h1>
                      <p className="text-sm md:text-base leading-relaxed text-gray-800 mb-10 max-w-lg">
                        {slide.description}
                      </p>

                      <div className="flex flex-col sm:flex-row gap-4">
                        <button className="border border-black px-8 py-3 text-xs md:text-sm font-medium tracking-[0.15em] uppercase hover:bg-black hover:text-white transition duration-300">
                          Shop Now
                        </button>
                        <button className="border border-black px-8 py-3 text-xs md:text-sm font-medium tracking-[0.15em] uppercase hover:bg-black hover:text-white transition duration-300">
                          View Collection
                        </button>
                      </div>
                    </motion.div>
                  </div>

                  {/* Right Side: Image */}
                  <motion.div
                    className="relative w-full h-[50vh] lg:h-[80vh] flex items-center justify-center z-20"
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    variants={imageVariants}
                  >
                    {/* Note: To look EXACTLY like the image, you must replace the src below with your transparent background PNG of the Macaron Jar */}
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-full h-full object-contain mix-blend-multiply drop-shadow-2xl"
                    />
                  </motion.div>
                </div>
              )
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Banner;