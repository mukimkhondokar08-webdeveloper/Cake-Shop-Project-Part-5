import React from 'react';
import { motion } from 'framer-motion';

const BlogsSection = () => {
  // --- Development Best Practice: Data Array ---
  // Storing content in an array keeps the component clean and makes it easy 
  // to swap with actual API data later.
  const blogsData = [
    {
      id: 1,
      date: { day: '31', month: 'JUL' },
      category: 'NEWS',
      title: 'Sweet Potato Cake',
      excerpt: 'Where Can I Get Some? The new site provides a closer look at our agency — what connects us, what excites us,...',
      // Using high-quality Unsplash placeholders that match the dark, moody food aesthetic
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop', 
    },
    {
      id: 2,
      date: { day: '31', month: 'JUL' },
      category: 'NEWS',
      title: 'Salted Caramel Pear Cake',
      excerpt: 'Where Can I Get Some? The new site provides a closer look at our agency — what connects us, what excites us,...',
      image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 3,
      date: { day: '31', month: 'JUL' },
      category: 'NEWS',
      title: 'Butter Pecan Cupcakes',
      excerpt: 'Where Can I Get Some? The new site provides a closer look at our agency — what connects us, what excites us,...',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop',
    },
  ];

  // --- Framer Motion Variants ---
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Delays the animation of each card slightly
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: 'easeOut' } 
    },
  };

  return (
    <section className="w-full bg-white py-16 md:py-24 font-sans">
      <div className="container mx-auto px-4 md:px-8 max-w-[1400px]">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-12 md:mb-16">
          <h2 className="text-xl md:text-2xl font-semibold text-[#1a1a1a] uppercase tracking-[0.15em]">
            Our Blogs
          </h2>
        </div>

        {/* Blog Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }} // Triggers animation when scrolled into view
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
        >
          {blogsData.map((blog) => (
            <motion.article 
              key={blog.id} 
              variants={cardVariants}
              className="flex flex-col group cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden w-full aspect-[4/3] bg-gray-100">
                
                {/* Image with subtle zoom on hover */}
                <img 
                  src={blog.image} 
                  alt={blog.title} 
                  className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                  loading="lazy"
                />

                {/* Exact Date Badge Replica */}
                <div className="absolute top-4 left-4 bg-white flex flex-col items-center justify-center py-2 px-3.5 z-10 shadow-sm">
                  <span className="text-sm font-bold text-black leading-none mb-1">
                    {blog.date.day}
                  </span>
                  {/* The small dividing line between day and month */}
                  <span className="w-4 border-b-2 border-black mb-1"></span>
                  <span className="text-[10px] font-bold text-black tracking-[0.2em] leading-none uppercase">
                    {blog.date.month}
                  </span>
                </div>
              </div>

              {/* Text Content */}
              <div className="flex flex-col items-center text-center mt-6 px-2">
                
                <span className="text-xs text-[#999999] font-medium tracking-widest uppercase mb-2.5 transition-colors group-hover:text-[#C0936A]">
                  {blog.category}
                </span>
                
                <h3 className="text-[17px] font-bold text-[#222222] mb-3 transition-colors group-hover:text-[#C0936A]">
                  {blog.title}
                </h3>
                
                <p className="text-[13px] text-[#888888] leading-relaxed max-w-sm">
                  {blog.excerpt}
                </p>
                
              </div>
            </motion.article>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default BlogsSection;