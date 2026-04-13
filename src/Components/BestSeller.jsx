import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiShoppingBag, FiSearch } from 'react-icons/fi';

// --- MOCK DATA (Food Products) ---
const products = [
  {
    id: 1,
    name: 'Incredible Cotton (Chocolates)',
    price: '$42.00',
    image: 'https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Incredible Copper Pants (Truffles)',
    price: '$9.00',
    oldPrice: '$30.00',
    image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Party Cupcake',
    price: '$19.00',
    image: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: 4,
    name: 'Cereal Donut',
    price: '$8.00',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: 5,
    name: 'Cherry Cake',
    price: '$34.00',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: 6,
    name: 'Custard Bun',
    price: '$26.00',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?q=80&w=500&auto=format&fit=crop',
    swatches: ['bg-[#d2691e]', 'bg-[#8b4513]', 'bg-[#f4a460]', 'bg-[#cd853f]'],
  },
  {
    id: 7,
    name: 'Black Forest Cake',
    price: '$45.00',
    oldPrice: '$60.00',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: 8,
    name: 'Macarons',
    price: '$31.00',
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: 9,
    name: 'Cupcake Queen',
    price: '$27.00',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=500&auto=format&fit=crop',
    swatches: ['bg-[#e8b5a2]', 'bg-[#d97c5e]', 'bg-[#8c4b38]'],
  },
  {
    id: 10,
    name: 'Ergonomic Granite Chair (Cookie Stack)',
    price: '$18.00',
    oldPrice: '$30.00',
    image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?q=80&w=500&auto=format&fit=crop',
    badge: 'Expired',
  },
  {
    id: 11,
    name: 'Happy Birthday Cake',
    price: '$55.00',
    image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: 12,
    name: 'Circular Saws (Choco Muffin)',
    price: '$19.00',
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?q=80&w=500&auto=format&fit=crop',
  },
];

// --- FRAMER MOTION VARIANTS ---
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const BestSellers = () => {
  const [activeTab, setActiveTab] = useState('NEW ARRIVALS');
  const tabs = ['NEW ARRIVALS', 'BEST SELLERS', 'TOP RATES'];
  const navigate = useNavigate();

  const [productsState, setProductsState] = useState(products);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch('https://dummyjson.com/products')
      .then((res) => res.json())
      .then((data) => {
        if (!data || !data.products) return;
        const mapped = data.products.map((p) => ({
          id: p.id,
          name: p.title,
          price: `$${p.price}.00`,
          oldPrice: p.discountPercentage
            ? `$${(p.price / (1 - p.discountPercentage / 100)).toFixed(2)}`
            : undefined,
          image: p.thumbnail || (p.images && p.images[0]) || '',
          swatches: undefined,
          badge: p.stock === 0 ? 'Out of Stock' : undefined,
        }));
        setProductsState(mapped);
      })
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* --- HEADER & TABS --- */}
        <div className="text-center mb-12">
          <h2 className="text-xl md:text-2xl font-bold tracking-widest uppercase text-gray-900 mb-6">
            Our Best Seller
          </h2>
          <div className="flex flex-wrap justify-center items-center gap-3 mb-4">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 text-[10px] md:text-xs font-bold tracking-widest uppercase transition-all duration-300 border ${
                  activeTab === tab 
                    ? 'bg-[#b87333] border-[#b87333] text-white' 
                    : 'bg-transparent border-[#b87333] text-[#b87333] hover:bg-[#b87333] hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        {/* --- PRODUCT GRID --- */}
        <motion.div 
          key={activeTab}
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12"
        >
          {loading ? (
            <div className="col-span-full text-center">Loading products...</div>
          ) : error ? (
            <div className="col-span-full text-center text-red-500">Failed to load products</div>
          ) : (
            productsState.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onImageClick={() => navigate(`/product/${product.id}`, { state: { image: product.image } })}
              />
            ))
          )}
        </motion.div>
        {/* All Products Button at the bottom */}
        <div className="flex justify-center mt-12">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/shop')}
            className="w-[175px] h-[50px] bg-[#b87333] text-white font-bold rounded-[10px] shadow hover:bg-[#a05e2a] transition-colors text-xs uppercase tracking-widest flex items-center justify-center"
          >
            More Products
          </motion.button>
        </div>
      </div>
    </div>
  );
};

// --- REUSABLE PRODUCT CARD ---
const ProductCard = ({ product, onImageClick }) => {
  const navigate = useNavigate();
  const [isFav, setIsFav] = useState(false);

  return (
    <motion.div variants={itemVariants} className="flex flex-col group">
      {/* Image Container with Hover Effects */}
      <div className="relative w-full aspect-square bg-[#f8f8f8] mb-4 flex justify-center items-center overflow-hidden cursor-pointer" onClick={onImageClick}>
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-3/4 h-3/4 object-contain mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
        />
        {/* Action Icons (Slide in from right on hover) */}
        <div className="absolute right-4 top-4 flex flex-col gap-2 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-in-out">
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/product/${product.id}`, { state: { image: product.image } });
            }}
            className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-600 shadow-sm hover:bg-[#b87333] hover:text-white transition-colors"
            aria-label="View product details"
          >
            <FiHeart size={14} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); navigate(`/product/${product.id}`); }}
            className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-600 shadow-sm hover:bg-[#b87333] hover:text-white transition-colors"
            aria-label="Add to cart"
          >
            <FiShoppingBag size={14} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); navigate(`/product/${product.id}`, { state: { image: product.image } }); }}
            className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-600 shadow-sm hover:bg-[#b87333] hover:text-white transition-colors"
            aria-label="Quick view"
          >
            <FiSearch size={14} />
          </button>
        </div>
        {/* "Expired" or similar bottom badge */}
        {product.badge && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] font-medium text-gray-500 tracking-wider uppercase">
            {product.badge}
          </div>
        )}
      </div>
      {/* Product Details */}
      <div className="flex flex-col px-1">
        <h3 className="text-xs font-semibold text-gray-900 mb-1.5 truncate">
          {product.name}
        </h3>
        <div className="flex items-center gap-2 text-xs mb-3">
          <span className="text-[#b87333] font-bold tracking-wide">
            {product.price}
          </span>
          {product.oldPrice && (
            <span className="text-gray-400 line-through">
              {product.oldPrice}
            </span>
          )}
        </div>
        {/* Color / Variant Swatches */}
        {product.swatches && (
          <div className="flex items-center gap-1.5">
            {product.swatches.map((color, idx) => (
              <div 
                key={idx} 
                className={`w-3.5 h-3.5 rounded-full cursor-pointer ${color} border border-white shadow-sm ${idx === 0 ? 'ring-1 ring-offset-2 ring-gray-300' : 'hover:scale-110 transition-transform'}`}>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default BestSellers;