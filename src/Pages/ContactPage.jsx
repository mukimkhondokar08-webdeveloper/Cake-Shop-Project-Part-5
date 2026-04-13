import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  SlLocationPin, 
  SlScreenSmartphone, 
  SlEnvelopeOpen, 
  SlClock 
} from "react-icons/sl";
import { TfiEmail,} from "react-icons/tfi";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { FiChevronsRight } from "react-icons/fi";

const ContactPage = () => {
  // State for the main contact form
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // State for the newsletter form
  const [newsletterEmail, setNewsletterEmail] = useState("");

  // Handle Main Form Submit
  const handleContactSubmit = (e) => {
    e.preventDefault();
    console.log("Contact Form Submitted:", formData);
    alert("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" }); // Reset form
  };

  // Handle Newsletter Submit
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    console.log("Newsletter Subscribed:", newsletterEmail);
    alert("Subscribed to newsletter!");
    setNewsletterEmail(""); // Reset form
  };

  // Input change handler
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const images = {
   heroBg: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?q=80&w=2000&auto=format&fit=crop",};




  return (
    <>
    <Navbar/>

    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-black selection:text-white">
      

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
                   Contact Us
                 </h1>
                 <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase">
                   <span className="cursor-pointer hover:text-[#B87352] transition-colors">
                     Home
                   </span>
                   <FiChevronsRight className="text-gray-400" />
                   <span className="text-[#B87352]"> Contact Us</span>
                 </div>
               </motion.div>
             </section>
      {/* --- Main Content Section --- */}
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 pt-20 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left Column: Contact Info */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col"
          >
            <motion.h1 variants={fadeInUp} className="text-3xl font-bold mb-6 tracking-wide text-black">
              Contact Us
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-[13px] text-gray-600 leading-relaxed mb-10 pr-0 lg:pr-10">
              If you would like to know more about our policies, you can consult our Terms and Conditions. You will also be able to follow your order (tracking number will be provided in an e-mail after ordering).
              You wish to return some items? <a href="#" className="text-[#A57C52] hover:underline transition-all">Click here.</a>
            </motion.p>

            <div className="flex flex-col gap-8">
              {/* Address */}
              <motion.div variants={fadeInUp} className="flex gap-5 items-start">
                <div className="pt-1 text-gray-800">
                  <SlLocationPin size={22} strokeWidth={10} />
                </div>
                <div>
                  <h3 className="text-[15px] font-bold mb-1">Address</h3>
                  <p className="text-[13px] text-gray-500 leading-relaxed">
                    Click the icon in the bottom right of the page to talk to our agents during business hours.<br/>
                    At other times we will respond as soon as possible.
                  </p>
                </div>
              </motion.div>

              {/* Phone */}
              <motion.div variants={fadeInUp} className="flex gap-5 items-start">
                <div className="pt-1 text-gray-800">
                  <SlScreenSmartphone size={22} />
                </div>
                <div>
                  <h3 className="text-[15px] font-bold mb-1">Phone</h3>
                  <p className="text-[13px] text-gray-500">+41 71 227 76 90</p>
                </div>
              </motion.div>

              {/* Email */}
              <motion.div variants={fadeInUp} className="flex gap-5 items-start">
                <div className="pt-1 text-gray-800">
                  <SlEnvelopeOpen size={22} />
                </div>
                <div>
                  <h3 className="text-[15px] font-bold mb-1">Email</h3>
                  <p className="text-[13px] text-gray-500">help@example.com</p>
                </div>
              </motion.div>

              {/* Open Hours */}
              <motion.div variants={fadeInUp} className="flex gap-5 items-start">
                <div className="pt-1 text-gray-800">
                  <SlClock size={22} />
                </div>
                <div>
                  <h3 className="text-[15px] font-bold mb-1">Open Hours</h3>
                  <p className="text-[13px] text-gray-500 leading-relaxed">
                    Monday to Friday 09:30 - 17:30<br/>
                    Saturday & Sunday 10:00 - 15:00
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col"
          >
            <h2 className="text-3xl font-bold mb-8 tracking-wide text-black">
              Send Us An Message
            </h2>
            
            <form onSubmit={handleContactSubmit} className="flex flex-col gap-4">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name..."
                required
                className="w-full border border-gray-200 px-5 py-4 text-[13px] text-gray-800 placeholder-gray-400 focus:outline-none focus:border-black transition-colors bg-transparent"
              />
              
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your mail..."
                required
                className="w-full border border-gray-200 px-5 py-4 text-[13px] text-gray-800 placeholder-gray-400 focus:outline-none focus:border-black transition-colors bg-transparent"
              />
              
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder=""
                required
                className="w-full border border-gray-200 px-5 py-4 text-[13px] text-gray-800 placeholder-gray-400 focus:outline-none focus:border-black transition-colors bg-transparent h-[200px] resize-y"
              ></textarea>
              
              <button
                type="submit"
                className="w-full bg-black text-white font-bold text-[11px] tracking-[0.2em] uppercase py-4 mt-2 hover:bg-gray-800 transition-colors duration-300 focus:outline-none"
              >
                Send
              </button>
            </form>
          </motion.div>

        </div>
      </div>

      {/* --- Bottom Newsletter Section --- */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="border-t border-gray-200 mt-10"
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8 py-10 lg:py-14">
          <div className="flex flex-col xl:flex-row items-center justify-between gap-6 xl:gap-8">
            
            {/* Left: Icon & Title */}
            <div className="flex items-center gap-4 w-full xl:w-auto justify-center xl:justify-start">
              <TfiEmail size={38} className="text-black" strokeWidth={0.5} />
              <div className="flex flex-col">
                <span className="text-[13px] font-bold tracking-[0.05em] leading-tight text-black">
                  SIGN UP
                </span>
                <span className="text-[13px] font-bold tracking-[0.05em] leading-tight text-black">
                  FOR NEWSLETTER
                </span>
              </div>
            </div>

            {/* Middle: Divider & Text */}
            <div className="flex flex-col xl:flex-row items-center gap-6 xl:gap-8 w-full xl:w-auto text-center xl:text-left">
              {/* Vertical Divider (Hidden on mobile) */}
              <div className="hidden xl:block w-[1px] h-10 bg-gray-300"></div>
              
              <p className="text-[13px] text-gray-700 font-medium">
                Subscribe to the weekly newsletter for all the latest updates
              </p>
            </div>

            {/* Right: Input Form */}
            <form 
              onSubmit={handleNewsletterSubmit} 
              className="flex w-full xl:w-auto justify-center xl:justify-end mt-4 xl:mt-0"
            >
              <div className="flex w-full sm:w-[450px]">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Your email address..."
                  required
                  className="w-full bg-[#f4f4f4] text-[13px] text-gray-800 px-5 py-4 focus:outline-none placeholder-gray-500"
                />
                <button
                  type="submit"
                  className="bg-black text-white text-[10px] font-bold tracking-[0.2em] uppercase px-8 hover:bg-gray-800 transition-colors duration-300 flex-shrink-0"
                >
                  Submit
                </button>
              </div>
            </form>

          </div>
        </div>
      </motion.div>

    </div> 
    
    
    
    <Footer/>

    </>
  );
};

export default ContactPage;