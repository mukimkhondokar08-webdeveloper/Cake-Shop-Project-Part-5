import React, { useEffect, useRef, useState } from 'react';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { useNavigate } from 'react-router-dom';
// Swiper
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';


const RelatedProducts = () => {
  const [products, setProducts] = useState([]);
  const swiperRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;
    fetch('https://dummyjson.com/products?limit=20')
      .then((res) => (res.ok ? res.json() : Promise.reject(res)))
      .then((data) => {
        if (cancelled) return;
        if (!Array.isArray(data?.products)) return;
        const mapped = data.products.map((p) => ({
          id: p.id,
          name: p.title || p.name || `Product ${p.id}`,
          price: Number(p.price) || 0,
          image: p.thumbnail || (Array.isArray(p.images) && p.images[0]) || '',
          variants: Array.isArray(p.images) ? p.images.slice(0, 4) : [],
          extraVariants: Array.isArray(p.images) && p.images.length > 4 ? `+ ${p.images.length - 4}` : null,
        }));
        setProducts(mapped);
      })
      .catch(() => {
        // keep empty so we only show API images
        setProducts([]);
      });

    return () => { cancelled = true; };
  }, []);

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto relative group">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-2xl md:text-3xl font-bold tracking-[0.2em] text-gray-800 uppercase">
          Related Products
        </h2>
        <div className="w-24 h-[2px] bg-[#B38B6D] mx-auto mt-4"></div>
      </div>


      <button onClick={() => swiperRef.current?.slidePrev()} className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white border border-gray-200 p-2 hover:bg-gray-50 transition-colors shadow-sm">
        <IoIosArrowBack size={20} className="text-gray-600" />
      </button>
      <button onClick={() => swiperRef.current?.slideNext()} className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white border border-gray-200 p-2 hover:bg-gray-50 transition-colors shadow-sm">
        <IoIosArrowForward size={20} className="text-gray-600" />
      </button>

      {/* Product Grid */}
      {/* Swiper Slider */}
      <div>
        <Swiper
          modules={[Navigation]}
          onSwiper={(swiper) => { swiperRef.current = swiper; }}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            540: { slidesPerView: 2, spaceBetween: 20 },
            768: { slidesPerView: 3, spaceBetween: 24 },
            1024: { slidesPerView: 4, spaceBetween: 30 },
          }}
          className="px-2"
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <div className="flex flex-col group cursor-pointer">
                <div className="bg-[#F8F8F8] aspect-square flex items-center justify-center overflow-hidden mb-5">
                  <img
                    src={product.image || 'https://via.placeholder.com/600?text=No+Image'}
                    alt={product.name}
                    loading="lazy"
                    onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://via.placeholder.com/600?text=No+Image'; }}
                    className="w-4/5 h-4/5 object-contain transition-transform duration-500 group-hover:scale-110 cursor-pointer"
                    onClick={() => navigate(`/product/${product.id}`, { state: { image: product.image } })}
                  />
                </div>

                <div className="space-y-2">
                  <h3
                    className="font-bold text-gray-900 text-lg sm:text-base tracking-tight cursor-pointer"
                    onClick={() => navigate(`/product/${product.id}`, { state: { image: product.image } })}
                  >
                    {product.name}
                  </h3>
                  <p className="text-[#B38B6D] font-bold">
                    ${typeof product.price === 'number' ? product.price.toFixed(2) : product.price}
                  </p>

                  {product.variants && product.variants.length > 0 && (
                    <div className="flex items-center gap-2 mt-3">
                      {product.variants.map((v, i) => (
                        <div
                          key={i}
                          className={`w-7 h-7 rounded-full border p-0.5 overflow-hidden transition-all hover:border-[#B38B6D] ${i === 0 ? 'border-[#B38B6D]' : 'border-gray-200'}`}
                        >
                          <img src={v} alt="variant" className="w-full h-full object-cover rounded-full" />
                        </div>
                      ))}
                      {product.extraVariants && (
                        <span className="text-xs font-bold text-gray-800 ml-1">
                          {product.extraVariants}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default RelatedProducts;