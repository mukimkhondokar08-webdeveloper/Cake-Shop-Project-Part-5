import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
// Swiper Slider imports
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

// React Icons
import { FiHeart, FiShoppingBag, FiSearch } from 'react-icons/fi';

const HotDeals = () => {
  const navigate = useNavigate();
  // Functional Data Structure
  // This makes the component dynamic. You can easily fetch this data from an API later.
  const productsData = [];

  // Framer Motion Animation Variants
  const headerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  // Theme color from your image
  const themeOrange = "#ca8a56";

  return (
    <section className="w-full py-16 md:py-24 bg-white font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- HEADER SECTION --- */}
        <motion.div 
          className="text-center mb-12 md:mb-16 flex flex-col items-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={headerVariants}
        >
          <h2 className="text-[18px] md:text-[22px] font-semibold tracking-[0.1em] text-gray-900 uppercase mb-3">
            HOT DEAL
          </h2>
          {/* Small orange underline */}
          <div className="w-12 h-[2px] mb-4" style={{ backgroundColor: themeOrange }}></div>
          <p className="text-[14px] md:text-[15px] text-gray-500 font-normal">
            Don't Miss Today's Featured Deals
          </p>
        </motion.div>

        {/* --- SLIDER SECTION --- */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            visible: { transition: { staggerChildren: 0.2 } }
          }}
        >
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            // Optional: Uncomment below if you want it to auto-play
            // autoplay={{ delay: 3500, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 30 },
            }}
            className="pb-12" // Padding bottom for potential pagination dots
          >
            {productsData.map((product) => (
              <SwiperSlide key={product.id}>
                <motion.div 
                  variants={cardVariants}
                  className="group flex flex-col"
                >
                  
                  {/* Image Container with Hover Effects */}
                  <div
                    className="relative w-full aspect-square bg-[#f8f8f8] flex items-center justify-center p-8 overflow-hidden cursor-pointer"
                    onClick={() => navigate(`/product/${product.id}`, { state: { image: product.image } })}
                  >
                    {/* Product Image */}
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-contain transition-transform duration-700 ease-out group-hover:scale-105 mix-blend-multiply"
                    />

                    {/* Hover Action Buttons (Right Side) */}
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-3 opacity-0 translate-x-5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-in-out z-10">
                      {[FiHeart, FiShoppingBag, FiSearch].map((Icon, index) => (
                        <button 
                          key={index}
                          className="w-[42px] h-[42px] bg-white rounded-full flex items-center justify-center text-gray-700 shadow-[0_3px_10px_rgba(0,0,0,0.08)] hover:bg-black hover:text-white transition-colors duration-300"
                          aria-label="Action button"
                          onClick={e => { e.stopPropagation(); if (index === 2) navigate(`/product/${product.id}`, { state: { image: product.image } }); }}
                        >
                          <Icon className="text-[18px]" strokeWidth={1.5} />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Text Container */}
                  <div className="mt-5 text-left flex flex-col gap-1.5">
                    
                    <h3 className="text-[15px] font-semibold text-gray-900 cursor-pointer hover:text-[#ca8a56] transition-colors">
                      {product.name}
                    </h3>
                    
                    <div className="flex items-center gap-2">
                      <span className="text-[15px] font-bold" style={{ color: themeOrange }}>
                        ${product.currentPrice.toFixed(2)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-[14px] text-[#999999] line-through font-medium">
                          ${product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>

                    {/* Variants (Only shows if hasVariants is true) */}
                    {product.hasVariants && product.variants && (
                      <div className="flex items-center gap-2 mt-2">
                        {product.variants.map((vImg, idx) => (
                          <div 
                            key={idx} 
                            className={`w-6 h-6 rounded-full overflow-hidden border cursor-pointer transition-colors ${idx === 0 ? 'border-[#ca8a56]' : 'border-transparent hover:border-gray-300'}`}
                          >
                            <img src={vImg} alt="variant" className="w-full h-full object-cover" />
                          </div>
                        ))}
                      </div>
                    )}
                    
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
};

export default HotDeals;