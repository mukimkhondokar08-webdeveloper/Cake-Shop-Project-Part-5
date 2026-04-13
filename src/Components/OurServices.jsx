import React from "react";
import { motion } from "framer-motion";
// Using Tabler Icons as they closely match the thin-line style of your image
import { TbHeadset, TbTruckDelivery, TbShieldCheck,  TbTruckReturn } from "react-icons/tb";


const OurServices = () => {
  // Array of data makes the component functional, scalable, and easy to map over
  const servicesData = [
    {
      id: 1,
      icon: <TbHeadset />,
      title: "24/7 FRIENDLY SUPPORT",
      description: "Our support team always ready for you to 7 days a week",
    },
    {
      id: 2,
      icon: <TbTruckDelivery />,
      title: "FREE SHIPPING",
      description: "Free worldwide shipping on all area order above $100",
    },
    {
      id: 3,
      icon: <TbTruckReturn />,
      title: "7 DAYS EASY RETURN",
      description: "Product any fault within 7 days for an immediately exchange.",
    },
    {
      id: 4,
      icon: <TbShieldCheck />,
      title: "QUALITY GUARANTEED",
      description: "If your product aren't perfect, return them for a full refund",
    },
  ];

  // Framer Motion animation variants for the container (staggering children)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Delay between each item animation
      },
    },
  };

  // Framer Motion animation variants for individual items (fade up)
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    /* Background color matched to your image #b1825a */
    <section className="bg-[#b1825a] py-16 px-4 w-full">
      <motion.div
        className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-4 lg:gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }} // Animates when scrolled into view
      >
        {servicesData.map((service) => (
          <motion.div
            key={service.id}
            variants={itemVariants}
            className="flex flex-col items-center text-center text-white group cursor-pointer"
            whileHover={{ y: -5 }} // Slight lift effect on hover
          >
            {/* Icon Container with hover animation */}
            <motion.div 
              className="text-[3.5rem] mb-5 font-light"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {service.icon}
            </motion.div>

            {/* Title */}
            <h3 className="text-sm md:text-base font-bold tracking-wider mb-3">
              {service.title}
            </h3>

            {/* Description */}
            <p className="text-[14.5px] leading-relaxed max-w-[250px] opacity-90 font-medium">
              {service.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default OurServices;