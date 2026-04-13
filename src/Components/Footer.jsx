import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaTwitter, FaDribbble, FaBehance, FaInstagram } from 'react-icons/fa';
import { SlArrowUp } from 'react-icons/sl';

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);

  // --- Scroll to Top Logic ---
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // --- Data Structures (Clean Code Practice) ---
  const footerLinks = [
    {
      title: 'Help & Information',
      links: ['Support Center', 'Delivery & Returns', 'Terms & Conditions', 'Products Return', 'Wholesale Policy'],
    },
    {
      title: 'Quick Shop',
      links: ['Pagination', 'About Us', 'Contact Us', 'Investors Site', 'Term of use'],
    },
    {
      title: 'Categories',
      links: ['Croissant', 'Donuts', 'Dough', 'Flour', 'Pies Sweet'],
    },
  ];

  const socialLinks = [
    { icon: <FaTwitter size={15} />, url: '#' },
    { icon: <FaDribbble size={15} />, url: '#' },
    { icon: <FaBehance size={15} />, url: '#' },
    { icon: <FaInstagram size={15} />, url: '#' },
  ];

  // Using reliable public URLs for standard payment badges to match the full-color design exactly
  const paymentMethods = [
    { name: 'Visa', src: 'https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png' },
    { name: 'PayPal', src: 'https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg' },
    { name: 'Maestro', src: 'https://upload.wikimedia.org/wikipedia/commons/f/fd/Maestro_logo.svg' },
    { name: 'Mastercard', src: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg' },
    { name: 'Discover', src: 'https://upload.wikimedia.org/wikipedia/commons/1/12/Discover_Card_logo.svg' },
  ];

  // --- Animation Variants ---
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <footer className="w-full bg-[#F8F9FA] pt-20 pb-8 font-sans relative text-[#222]">
      <div className="container mx-auto px-6 md:px-10 lg:px-16 max-w-[1500px]">
        
        {/* --- Top Section (4 Columns) --- */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 mb-20"
        >
          {/* Column 1: Brand & Socials */}
          <motion.div variants={itemVariants} className="flex flex-col pr-8">
            {/* Logo Approximation (In a real app, use your SVG logo here) */}
            <h2 className="text-4xl font-extrabold tracking-tight mb-5 select-none" style={{ fontFamily: 'cursive' }}>
              Cakozy
            </h2>
            <p className="text-[14px] text-[#666] leading-[1.8] mb-8 max-w-[250px]">
              Sophisticated simplicity for the independent mind.
            </p>
            <div className="flex items-center gap-5">
              {socialLinks.map((social, index) => (
                <a 
                  key={index} 
                  href={social.url} 
                  className="text-[#222] hover:text-[#BB845B] transition-colors duration-300"
                  aria-label="Social Link"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Columns 2, 3, 4: Dynamic Links */}
          {footerLinks.map((column, index) => (
            <motion.div key={index} variants={itemVariants} className="flex flex-col">
              <h3 className="text-[16px] font-bold mb-6 tracking-wide">
                {column.title}
              </h3>
              <ul className="flex flex-col gap-3.5">
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a 
                      href="#" 
                      className="text-[14px] text-[#666] hover:text-black transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* --- Bottom Section (Copyright & Payments) --- */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-200/80 gap-6"
        >
          {/* Copyright Text */}
          <p className="text-[13px] text-[#666]">
            © Copyright {new Date().getFullYear()} | <span className="text-black font-medium">CakozyStore</span> By EngoTheme. Powered by Shopify.
          </p>

          {/* Payment Badges */}
          <div className="flex items-center gap-2">
            {paymentMethods.map((method, index) => (
              <div 
                key={index} 
                className="w-10 h-6 bg-white border border-gray-200 rounded-sm flex items-center justify-center p-1"
              >
                <img 
                  src={method.src} 
                  alt={`${method.name} accepted`} 
                  className="max-w-full max-h-full object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </motion.div>

      </div>

      {/* --- Floating Action Button (Scroll to Top) --- */}
      {/* Positioned absolute within the footer relative container per standard design layouts */}
      <button
        onClick={scrollToTop}
        className={`absolute right-6 -top-6 lg:right-12 lg:-top-6 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-[0_5px_15px_rgba(0,0,0,0.08)] text-black hover:bg-black hover:text-white transition-all duration-300 ${
          isVisible ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none translate-y-4'
        }`}
        aria-label="Scroll to top"
      >
        <SlArrowUp size={16} strokeWidth={20} />
      </button>

    </footer>
  );
};

export default Footer;