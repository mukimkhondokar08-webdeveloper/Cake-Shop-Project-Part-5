import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiFilter, FiChevronDown, FiChevronRight, FiSearch, FiShoppingBag } from "react-icons/fi";
import { IoHeartOutline, IoSearchOutline } from "react-icons/io5";
import { HiOutlineShoppingBag } from "react-icons/hi";
import { TbGridDots } from "react-icons/tb";
import Footer from "../Components/Footer";
import Navbar from "../Components/Navbar";

// --- Mock Data ---
const mockCategories = [];
const prices = [
  "0 - $10.00",
  "$10.00 - $20.00",
  "$20.00 - $30.00",
  "$30.00 - $40.00",
  "$40.00 - $50.00",
  "$50.00+",
];
const sizes = ["S", "M", "L"];
const colors = [
  "#000000", "#40e0d0", "#ff69b4", "#8a2be2", "#87ceeb", "#ffa500", "#add8e6",
  "#ffff00", "#ffc0cb", "#ff0000", "#8b4513", "#f4a460", "#d3d3d3", "#ffdead",
  "#ffffed"
];
const tags = [
  "$10.00 - $20.00", "$20.00 - $30.00", "$30.00 - $40.00", "$40.00 - $50.00",
  "$50.00+", "0 - $10.00", "Black", "DarkTurquoise", "Large", "LightCoral",
  "LightSkyBlue", "Medium", "MediumVioletRed", "Orange", "PaleTurquoise",
  "PapayaWhip", "Peru", "Pink", "Red", "SaddleBrown", "SandyBrown", "Small",
  "Tan", "Wheat", "White", "Yellow"
];

const productsData = [];

// --- Reusable Sidebar Header ---
const SidebarHeader = ({ title }) => (
  <h3 className="flex items-center text-[10px] font-bold tracking-[0.25em] uppercase text-black mb-6">
    <span className="w-[2px] h-[14px] bg-black mr-3 inline-block"></span>
    {title}
  </h3>
);

export default function ShopPage() {
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const navigate = useNavigate();

  // Categories state (initialize with local mock, then replace from DummyJSON)
  const [categories, setCategories] = useState(mockCategories);

  // Fetch category list from DummyJSON (tries multiple response shapes)
  useEffect(() => {
    let isMounted = true;
    fetch("https://dummyjson.com/products/category-list")
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        if (!isMounted) return;
        let cats = [];
        if (Array.isArray(data)) cats = data;
        else if (Array.isArray(data.categories)) cats = data.categories;
        else if (Array.isArray(data["category-list"])) cats = data["category-list"];
        if (cats.length > 0) setCategories(cats);
      })
      .catch((err) => {
        // keep local mock categories on failure
        // eslint-disable-next-line no-console
        console.warn("Failed to load categories from DummyJSON:", err);
      });
    return () => { isMounted = false; };
  }, []);

  // Selected category for filtering ("All" shows all products)
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Pagination / list control state
  const [limit, setLimit] = useState(10);
  const [skip, setSkip] = useState(0);
  const [totalProducts, setTotalProducts] = useState(null);
  const [loading, setLoading] = useState(false);

  // Make products re-orderable so clicking an image can bring it first
  const [products, setProducts] = useState(productsData);

  // Fetch products (all or by selected category) from DummyJSON with pagination (limit & skip)
  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    const baseUrl = (selectedCategory && selectedCategory !== 'All')
      ? `https://dummyjson.com/products/category/${encodeURIComponent(selectedCategory)}`
      : 'https://dummyjson.com/products';
    const fetchUrl = `${baseUrl}?limit=${limit}&skip=${skip}`;

    fetch(fetchUrl)
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then((data) => {
        if (!isMounted || !data) return;
        let items = [];
        if (Array.isArray(data.products)) items = data.products;
        else if (Array.isArray(data)) items = data;
        else if (Array.isArray(data.products?.products)) items = data.products.products;

        if (!Array.isArray(items) || items.length === 0) {
          setProducts(productsData);
          setTotalProducts(null);
          setLoading(false);
          return;
        }

        const mapped = items.map((p) => {
          const price = Number(p.price) || 0;
          let originalPrice = null;
          if (typeof p.discountPercentage !== 'undefined' && p.discountPercentage !== null) {
            const discount = Number(p.discountPercentage) || 0;
            if (discount < 100) {
              originalPrice = Math.round((price / (1 - discount / 100)) * 100) / 100;
            }
          }
          return {
            id: p.id,
            name: p.title || p.name,
            price,
            originalPrice,
            image: p.thumbnail || (p.images && p.images[0]) || '',
            swatches: p.images && p.images.length > 1 ? p.images.slice(0, 3) : undefined,
          };
        });

        setProducts(mapped);
        // DummyJSON returns `total` when using limit/skip
        if (typeof data.total === 'number') setTotalProducts(data.total);
        else setTotalProducts(mapped.length);
        setLoading(false);
      })
      .catch((err) => {
        // keep local mock products if network fails
        // eslint-disable-next-line no-console
        console.warn('Failed to load products from DummyJSON:', err);
        setProducts(productsData);
        setTotalProducts(productsData.length);
        setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, [selectedCategory, limit, skip]);

  const bringProductFirst = (id) => {
    setProducts((prev) => {
      const idx = prev.findIndex((p) => p.id === id);
      if (idx <= 0) return prev;
      const next = [...prev];
      const [item] = next.splice(idx, 1);
      next.unshift(item);
      return next;
    });
  };

  const formatPrice = (price) => `$${price.toFixed(2)}`;

  // Animation Variants
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.05 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  const totalPages = totalProducts ? Math.max(1, Math.ceil(totalProducts / limit)) : 1;
  const currentPage = Math.floor(skip / limit) + 1;

  return (
    <>
    <Navbar/>
    
      <div className="min-h-screen bg-white font-sans text-gray-900 pb-20 selection:bg-[#B87352] selection:text-white">
      
      {/* ================= HERO BANNER ================= */}
      <section className="relative h-[250px] md:h-[300px] flex items-center justify-center overflow-hidden bg-[#1a1a1a]">
        <img
          src="https://images.unsplash.com/photo-1550617931-e17a7b70dce2?q=80&w=2000&auto=format&fit=crop"
          alt="Products Hero"
          className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity"
        />
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center text-white flex flex-col items-center"
        >
          <h1 className="text-3xl md:text-[38px] font-bold mb-3 tracking-wide">
            Products
          </h1>
          <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase">
            <span className="cursor-pointer hover:text-[#B87352] transition-colors">Home</span>
            <FiChevronRight className="text-gray-400 text-sm" />
            <span>Products</span>
          </div>
        </motion.div>
      </section>

      {/* ================= MAIN CONTENT LAYOUT ================= */}
      <div className="max-w-[1600px] mx-auto px-5 lg:px-8 pt-12 flex flex-col lg:flex-row gap-10 xl:gap-14">
        
        {/* Mobile Filter Toggle Button (Hidden on Desktop) */}
        <button 
          onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
          className="lg:hidden flex items-center justify-center gap-2 border border-black py-3 w-full font-bold text-[11px] tracking-widest uppercase hover:bg-black hover:text-white transition"
        >
          <FiFilter size={14} /> {isMobileFilterOpen ? "Close Filters" : "Show Filters"}
        </button>

        {/* === SIDEBAR === */}
        <aside className={`${isMobileFilterOpen ? 'block' : 'hidden'} lg:block w-full lg:w-[260px] shrink-0`}>
          
          {/* Categories */}
          <div className="border-b border-gray-200 pb-8 mb-8">
            <SidebarHeader title="Categories" />
            <ul className="flex flex-col gap-3">
              <li>
                <button
                  onClick={() => { setSelectedCategory('All'); setSkip(0); }}
                  className={`text-[11px] ${selectedCategory === 'All' ? 'text-black font-bold' : 'text-gray-500 hover:text-black'} cursor-pointer transition`}
                >
                  All
                </button>
              </li>
              {categories.map((cat, i) => (
                <li key={cat || i}>
                  <button
                    onClick={() => { setSelectedCategory(cat); setSkip(0); }}
                    className={`text-[11px] ${selectedCategory === cat ? 'text-black font-bold' : 'text-gray-500 hover:text-black'} cursor-pointer transition`}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Price */}
          <div className="border-b border-gray-200 pb-8 mb-8">
            <SidebarHeader title="Price" />
            <ul className="flex flex-col gap-3">
              {prices.map((price, i) => (
                <li key={i} className="flex items-center gap-3 cursor-pointer group">
                  <div className="w-[12px] h-[12px] border border-gray-300 group-hover:border-black transition"></div>
                  <span className="text-[11px] text-gray-500 group-hover:text-black transition uppercase tracking-wider">
                    {price}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Size */}
          <div className="border-b border-gray-200 pb-8 mb-8">
            <SidebarHeader title="Size" />
            <div className="flex gap-2">
              {sizes.map((size, i) => (
                <button key={i} className="border border-black text-black text-[10px] font-bold px-3 py-1.5 uppercase hover:bg-black hover:text-white transition">
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Color */}
          <div className="border-b border-gray-200 pb-8 mb-8">
            <SidebarHeader title="Color" />
            <div className="flex flex-wrap gap-2.5">
              {colors.map((color, i) => (
                <div 
                  key={i} 
                  className="w-4 h-4 rounded-full cursor-pointer hover:scale-110 transition shadow-sm border border-gray-200"
                  style={{ backgroundColor: color }}
                  title={color}
                ></div>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div className="border-b border-gray-200 pb-8 mb-8">
            <SidebarHeader title="Tags" />
            <div className="flex flex-wrap gap-2">
              {tags.map((tag, i) => (
                <button key={i} className="border border-black text-black text-[9px] font-bold tracking-wider px-3 py-1.5 hover:bg-black hover:text-white transition">
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Brand */}
          <div className="border-b border-gray-200 pb-8 mb-8">
            <SidebarHeader title="Brand" />
            <span className="text-[11px] text-gray-500 hover:text-black cursor-pointer transition">
              Galaxy
            </span>
          </div>

          {/* Shopify Mock Ad */}
          <div className="w-full bg-[#008060] text-white p-6 flex flex-col items-center text-center shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-white text-[#008060] rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-black">S</span> 
              <span className="text-lg font-bold">shopify</span>
            </div>
            <h3 className="text-xl font-bold leading-tight mb-3">
              Sell online with<br/>Shopify
            </h3>
            <p className="text-[10px] text-green-100 mb-6">
              Trusted by over <strong>1,700,000</strong><br/>businesses worldwide
            </p>
            {/* Mock Graphic inside Ad */}
            <div className="w-full bg-white rounded overflow-hidden shadow-inner mb-4">
              <div className="w-full h-20 bg-gray-100 flex items-end justify-center pb-2">
                 <div className="flex gap-2">
                    <div className="w-4 h-6 bg-gray-300 rounded-sm"></div>
                    <div className="w-4 h-10 bg-gray-400 rounded-sm"></div>
                    <div className="w-4 h-4 bg-gray-300 rounded-sm"></div>
                 </div>
              </div>
            </div>
            <button className="bg-white text-[#008060] text-[10px] font-bold uppercase tracking-widest px-6 py-2.5 rounded-sm hover:bg-gray-100 transition mb-2">
              Start free trial
            </button>
            <span className="text-[7px] text-green-200">Try Shopify free for 14 days, no credit card required.</span>
          </div>

        </aside>

        {/* === MAIN PRODUCT GRID === */}
        <div className="flex-1 flex flex-col min-w-0">
          
          {/* Top Toolbar */}
          <div className="flex justify-between items-center border-b border-gray-200 pb-4 mb-8">
            
            {/* Desktop Filter Button */}
            <button className="hidden lg:flex items-center gap-2 border border-black px-6 py-2 hover:bg-black hover:text-white transition group">
              <FiFilter size={14} />
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase mt-[1px]">Filter</span>
            </button>

            {/* Right Sorting Controls */}
            <div className="flex items-center gap-5 ml-auto lg:ml-0">
              <button className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center text-gray-700 hover:border-black hover:text-black transition">
                <TbGridDots size={14} />
              </button>
                <div className="relative flex items-center gap-1 border-b border-gray-300 pb-1 cursor-pointer group">
                  <span className="text-[10px] text-gray-500 font-medium tracking-widest uppercase">Default sorting</span>
                  <FiChevronDown size={12} className="text-gray-400" />
                </div>
                <div className="hidden md:block text-sm text-gray-600 ml-4">
                  {loading ? 'Loading...' : `Showing ${products.length}${totalProducts ? ` of ${totalProducts}` : ''}`}
                </div>
              </div>
          </div>

          {/* Products Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12"
          >
            {products.map((product, index) => (
              <motion.div key={`${product.id}-${index}`} variants={itemVariants} className="group cursor-pointer flex flex-col">
                <Link to={`/product/${product.id}`} className="flex flex-col flex-1 h-full">
                  {/* Image Container */}
                  <div className="relative aspect-square bg-[#F7F7F7] mb-4 overflow-hidden flex items-center justify-center">
                    <img
                      src={product.image}
                      alt={product.name}
                      onClick={(e) => { e.stopPropagation(); bringProductFirst(product.id); }}
                      className="w-[75%] h-[75%] object-cover mix-blend-multiply transition-transform duration-700 ease-out group-hover:scale-105 cursor-pointer"
                    />
                    {/* Expired Label */}
                    {product.isExpired && (
                      <div className="absolute bottom-3 w-full text-center z-10">
                        <span className="text-[10px] font-bold text-gray-800 tracking-widest uppercase">Expired</span>
                      </div>
                    )}
                    {/* Hover Action Buttons */}
                    <div className="absolute right-3 top-3 flex flex-col gap-2 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 z-20">
                      <button
                        className="w-8 h-8 bg-white rounded-full shadow-sm flex items-center justify-center text-gray-600 hover:text-white hover:bg-[#b87333] transition"
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          navigate(`/product/${product.id}`);
                        }}
                      >
                        <IoHeartOutline size={14} />
                      </button>

                      <button 
                      onClick={() => {
                      setIsOpen(false);
                      navigate(`/product/${product.id}`);
                      }} 
                      className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-600 shadow-sm hover:bg-[#b87333] hover:text-white transition-colors">
                      <FiShoppingBag size={14} />
                      </button>
                      <button className="w-8 h-8 bg-white rounded-full shadow-sm flex items-center justify-center text-gray-600 hover:text-black hover:bg-gray-50 transition" type="button" onClick={e => e.preventDefault()}>
                        <IoSearchOutline size={14} />
                      </button>
                    </div>
                  </div>
                  {/* Product Info */}
                  <div className="flex flex-col">
                    <h3 className="text-[11px] font-bold text-gray-900 mb-1.5 truncate">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[#B87352] text-[11px] font-bold">{formatPrice(product.price)}</span>
                      {product.originalPrice && (
                        <span className="text-gray-400 text-[10px] font-medium line-through">
                          {formatPrice(product.originalPrice)}
                        </span>
                      )}
                    </div>
                    {/* Swatches */}
                    {product.swatches && (
                      <div className="flex gap-1.5 mt-1">
                        {product.swatches.map((swatch, i) => (
                          <div key={i} className={`w-[14px] h-[14px] rounded-full overflow-hidden border ${i === 0 ? "border-[#B87352] p-[1px]" : "border-gray-200"}`}>
                            <img src={swatch} alt="swatch" className="w-full h-full rounded-full object-cover" />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* Pagination */}
          <div className="flex justify-center items-center gap-4 mt-16 pt-8 border-t border-gray-100">
            <button
              onClick={() => setSkip(Math.max(1, skip - limit))}
              disabled={skip === 0}
              className={`px-3 py-2 rounded border ${skip === 0 ? 'border-gray-200 text-gray-400 cursor-not-allowed' : 'border-[#B87352] text-[#B87352] hover:bg-[#B87352] hover:text-white'}`}
            >
              Prev
            </button>

            <div className="text-sm text-gray-600">
              Page {currentPage} of {totalPages}
            </div>

            <button
              onClick={() => setSkip(Math.min((totalPages - 1) * limit, skip + limit))}
              disabled={totalProducts !== null && (skip + limit) >= totalProducts}
              className={`px-3 py-2 rounded border ${totalProducts !== null && (skip + limit) >= totalProducts ? 'border-gray-200 text-gray-400 cursor-not-allowed' : 'border-[#B87352] text-[#B87352] hover:bg-[#B87352] hover:text-white'}`}
            >
              Next
            </button>
          </div>

        </div>
      </div>
    </div>
    
    <Footer/>
    
    
    </>
  );
}