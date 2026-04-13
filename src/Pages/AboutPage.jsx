import React from "react";
import { motion } from "framer-motion";
import { FiChevronRight } from "react-icons/fi";
import { GiBigDiamondRing, GiSprout, GiMountainRoad } from "react-icons/gi";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

const AboutPage = () => {
  // --- Animation Variants ---
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  // --- Mock Data for Images ---
  const images = {
    heroBg: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?q=80&w=2000&auto=format&fit=crop",
    storyImg: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?q=80&w=800&auto=format&fit=crop",
    whoWeAreImg: "https://images.unsplash.com/photo-1563805042-7684c8a9e9ce?q=80&w=800&auto=format&fit=crop",
    featuresBg: "https://images.unsplash.com/photo-1505935428405-d8c16457eaf0?q=80&w=2000&auto=format&fit=crop",
    team1: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop", // Male
    team2: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop", // Female 1
    team3: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=600&auto=format&fit=crop", // Female 2
  };

  return (
    <>
    <Navbar/>

    <div className="font-sans text-gray-900 bg-white selection:bg-[#B87352] selection:text-white overflow-hidden">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative h-[300px] md:h-[400px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={images.heroBg}
            alt="About Us Hero"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center text-white flex flex-col items-center"
        >
          <h1 className="text-3xl md:text-5xl font-bold mb-4 tracking-wide">
            About Us
          </h1>
          <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase">
            <span className="cursor-pointer hover:text-[#B87352] transition-colors">
              Home
            </span>
            <FiChevronRight className="text-gray-400" />
            <span className="text-[#B87352]">About Us</span>
          </div>
        </motion.div>
      </section>

      {/* ================= OUR STORY SECTION ================= */}
      <section className="max-w-[1200px] mx-auto px-6 lg:px-8 py-20 md:py-32">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center"
        >
          {/* Left Text */}
          <div className="flex flex-col pr-0 md:pr-10">
            <motion.h2 variants={fadeInUp} className="text-3xl font-bold mb-6 text-black">
              Our Story
            </motion.h2>
            
            <motion.div variants={fadeInUp} className="flex items-center gap-4 mb-8">
              <div className="w-8 h-[2px] bg-[#B87352]"></div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">
                The high stress favourite
              </span>
            </motion.div>

            <motion.p variants={fadeInUp} className="text-[13px] text-gray-500 leading-relaxed mb-6 font-light">
              Praesent metus tellus, elementum eu, semper a, adipiscing nec, purus. Vestibulum volutpat pretium libero. In ut quam vitae odio lacinia tincidunt. Etiam ut purus mattis mauris sodales aliquam. Aenean massa.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-[13px] text-gray-500 leading-relaxed font-light">
              In dui magna, posuere eget, vestibulum et, tempor auctor, justo. Vivamus consectetuer hendrerit lacus. In hac habitasse platea dictumst. Ut tincidunt tincidunt erat. Lorem ipsum dolor sit amet, consectetuer adipiscing elit.
            </motion.p>
          </div>

          {/* Right Image */}
          <motion.div variants={fadeInUp} className="w-full h-full flex justify-center md:justify-end">
            <img
              src={images.storyImg}
              alt="Our Story"
              className="w-full max-w-[500px] aspect-square object-cover bg-gray-50"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* ================= WHO WE ARE SECTION ================= */}
      <section className="max-w-[1200px] mx-auto px-6 lg:px-8 pb-20 md:pb-32">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center"
        >
          {/* Left Image (Order 2 on mobile, Order 1 on desktop) */}
          <motion.div variants={fadeInUp} className="order-2 md:order-1 w-full h-full flex justify-center md:justify-start">
            <img
              src={images.whoWeAreImg}
              alt="Who We Are"
              className="w-full max-w-[500px] aspect-square object-cover bg-gray-50"
            />
          </motion.div>

          {/* Right Text (Order 1 on mobile, Order 2 on desktop) */}
          <div className="order-1 md:order-2 flex flex-col pl-0 md:pl-10">
            <motion.h2 variants={fadeInUp} className="text-3xl font-bold mb-6 text-black">
              Who We Are ?
            </motion.h2>

            <motion.div variants={fadeInUp} className="flex items-center gap-4 mb-8">
              <div className="w-8 h-[2px] bg-[#B87352]"></div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">
                The high stress favourite
              </span>
            </motion.div>

            <motion.p variants={fadeInUp} className="text-[13px] text-gray-500 leading-relaxed mb-6 font-light">
              Praesent metus tellus, elementum eu, semper a, adipiscing nec, purus. Vestibulum volutpat pretium libero. In ut quam vitae odio lacinia tincidunt. Etiam ut purus mattis mauris sodales aliquam. Aenean massa.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-[13px] text-gray-500 leading-relaxed font-light">
              In dui magna, posuere eget, vestibulum et, tempor auctor, justo. Vivamus consectetuer hendrerit lacus. In hac habitasse platea dictumst. Ut tincidunt tincidunt erat. Lorem ipsum dolor sit amet, consectetuer adipiscing elit.
            </motion.p>
          </div>
        </motion.div>
      </section>

      {/* ================= PARALLAX FEATURES SECTION ================= */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0 bg-black">
          <img
            src={images.featuresBg}
            alt="Features Background"
            className="w-full h-full object-cover opacity-40 mix-blend-luminosity"
          />
        </div>

        {/* Content */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 text-white"
        >
          {/* Feature 1 */}
          <motion.div variants={fadeInUp} className="flex flex-col items-center text-center px-4">
            <GiBigDiamondRing size={45} className="mb-6 stroke-[0.5]" />
            <h3 className="text-lg font-bold mb-4 tracking-wide">Design</h3>
            <p className="text-[12px] text-gray-300 leading-relaxed font-light">
              Praesent metus tellus, elementum eu, semper
              <br className="hidden md:block" /> Vestibulum volutpat pretium libero
            </p>
          </motion.div>

          {/* Feature 2 */}
          <motion.div variants={fadeInUp} className="flex flex-col items-center text-center px-4">
            <GiSprout size={45} className="mb-6 stroke-[0.5]" />
            <h3 className="text-lg font-bold mb-4 tracking-wide">Inovation</h3>
            <p className="text-[12px] text-gray-300 leading-relaxed font-light">
              Praesent metus tellus, elementum eu, semper
              <br className="hidden md:block" /> Vestibulum volutpat pretium libero
            </p>
          </motion.div>

          {/* Feature 3 */}
          <motion.div variants={fadeInUp} className="flex flex-col items-center text-center px-4">
            <GiMountainRoad size={45} className="mb-6 stroke-[0.5]" />
            <h3 className="text-lg font-bold mb-4 tracking-wide">Journey</h3>
            <p className="text-[12px] text-gray-300 leading-relaxed font-light">
              Praesent metus tellus, elementum eu, semper
              <br className="hidden md:block" /> Vestibulum volutpat pretium libero
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* ================= BEHIND THE BRANDS (TEAM) ================= */}
      <section className="max-w-[1000px] mx-auto px-6 lg:px-8 py-24 md:py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-6 text-black">Behind The Brands</h2>
          <p className="text-[12px] text-gray-500 leading-relaxed max-w-2xl mx-auto mb-8 font-light">
            We are a female-founded, 100% woman-led team of collaborative dreamers who value innovation, curiosity and free-thinking fearlessness in everything that we do. We take immeasurable pride in our work, intentionally stitching love into the very fiber and fabric of our designs. We are small, but we are a mighty group of talented individuals dedicated to bringing you otherworldly designs with imagery to match.
          </p>
          <div className="w-8 h-[2px] bg-[#B87352] mx-auto mb-16"></div>
        </motion.div>

        {/* Team Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-6"
        >
          {/* Team Member 1 */}
          <motion.div variants={fadeInUp} className="flex flex-col items-center">
            <div className="w-full aspect-[4/5] bg-gray-100 mb-6 overflow-hidden">
              <img
                src={images.team1}
                alt="Ferguson"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-in-out"
              />
            </div>
            <h4 className="text-[15px] font-bold text-black mb-1">Ferguson</h4>
            <p className="text-[11px] text-gray-400 italic font-serif">Designer</p>
          </motion.div>

          {/* Team Member 2 */}
          <motion.div variants={fadeInUp} className="flex flex-col items-center">
            <div className="w-full aspect-[4/5] bg-gray-100 mb-6 overflow-hidden">
              <img
                src={images.team2}
                alt="Sega Noren"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-in-out"
              />
            </div>
            <h4 className="text-[15px] font-bold text-black mb-1">Sega Norén</h4>
            <p className="text-[11px] text-gray-400 italic font-serif">Developer</p>
          </motion.div>

          {/* Team Member 3 */}
          <motion.div variants={fadeInUp} className="flex flex-col items-center">
            <div className="w-full aspect-[4/5] bg-gray-100 mb-6 overflow-hidden">
              <img
                src={images.team3}
                alt="Karan Ryan"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-in-out"
              />
            </div>
            <h4 className="text-[15px] font-bold text-black mb-1">Karan Ryan</h4>
            <p className="text-[11px] text-gray-400 italic font-serif">Developer</p>
          </motion.div>
        </motion.div>
      </section>

    </div>
    
    
    <Footer/>
    
    </>
  );
};

export default AboutPage;