import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlay } from "react-icons/fa";
import { IoCloseOutline } from "react-icons/io5";

const OurStorySection = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  // You can replace this URL with the actual video URL you want to play
  const videoUrl = "https://www.youtube.com/embed/ZgQTUYjvt0M?si=HsBTR_981z-nmS1m";
  
  // Replace with your actual background image
  const bgImageUrl = "https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=2072&q=80";

  // Animation variants
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const pulseVariant = {
    pulse: {
      scale: [1, 1.1, 1],
      boxShadow: [
        "0px 0px 0px 0px rgba(255,255,255,0.7)",
        "0px 0px 0px 15px rgba(255,255,255,0)",
        "0px 0px 0px 0px rgba(255,255,255,0)"
      ],
      transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
    }
  };

  return (
    <section className="w-full flex flex-col font-sans">
      
      {/* --- TOP BLACK HEADER SECTION --- */}
      <div className="bg-black py-10 px-4 md:py-12 flex flex-col items-center justify-center text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: { transition: { staggerChildren: 0.2 } }
          }}
          className="max-w-3xl"
        >
          <motion.h2 
            variants={fadeUpVariant}
            className="text-white text-[11px] md:text-[13px] font-bold tracking-[0.2em] uppercase mb-4"
          >
            OUR STORY
          </motion.h2>
          <motion.p 
            variants={fadeUpVariant}
            className="text-[#a0a0a0] text-[10px] md:text-[12px] leading-relaxed max-w-[80%] mx-auto font-light"
          >
            Tartine is packed with carefully designed inner pages & beautiful, completely customizable homepage layouts.
          </motion.p>
        </motion.div>
      </div>

      {/* --- BOTTOM IMAGE & VIDEO BUTTON SECTION --- */}
      <div 
        className="relative w-full h-[50vh] min-h-[400px] md:h-[70vh] lg:h-[85vh] bg-cover bg-center bg-no-repeat flex items-center justify-center group overflow-hidden"
        style={{ backgroundImage: `url(${bgImageUrl})` }}
      >
        {/* Dark Overlay to make the image moody like the original */}
        <div className="absolute inset-0 bg-black/60 transition-opacity duration-500 group-hover:bg-black/50"></div>

        {/* Play Button */}
        <motion.button
          onClick={() => setIsVideoOpen(true)}
          className="relative z-10 w-16 h-16 md:w-20 md:h-20 bg-white rounded-full flex items-center justify-center text-black cursor-pointer shadow-xl hover:scale-105 transition-transform duration-300"
          variants={pulseVariant}
          animate="pulse"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Play Video"
        >
          {/* ml-1 added because play triangles optically look off-center otherwise */}
          <FaPlay className="text-xl md:text-2xl ml-1" />
        </motion.button>
      </div>

      {/* --- VIDEO MODAL (Functional Development) --- */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm px-4"
            onClick={() => setIsVideoOpen(false)} // Close when clicking outside
          >
            {/* Close Button */}
            <button 
              className="absolute top-6 right-6 md:top-10 md:right-10 text-white hover:text-gray-300 transition-colors z-[60]"
              onClick={() => setIsVideoOpen(false)}
            >
              <IoCloseOutline className="text-4xl md:text-5xl" />
            </button>

            {/* Video Container */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-5xl aspect-video bg-black rounded-lg overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()} // Prevent clicking video from closing modal
            >
              <iframe
                className="w-full h-full"
                src={videoUrl}
                title="Our Story Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default OurStorySection;