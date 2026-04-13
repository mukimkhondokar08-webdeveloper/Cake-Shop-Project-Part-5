import React from "react";
import { motion } from "framer-motion";
import { FiSearch, FiChevronRight } from "react-icons/fi";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

// --- Mock Data ---
const accentColor = "#b77556"; // Matches the copper/brown text in the design

const categories = ["Croissant", "Donuts", "Dough", "Flour", "Pure Sweet"];

const tags = ["BIRTHDAY", "BUTTER", "CAKE", "CRUNCH", "CUPCAKES"];

const recentPosts = [
  {
    id: 101,
    title: "Sweet Potato Cake",
    date: "21 JULY, 2022",
    comments: "0 Comments",
    img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=150&auto=format&fit=crop",
  },
  {
    id: 102,
    title: "Salted Caramel Pear Cake",
    date: "21 JULY, 2022",
    comments: "0 Comments",
    img: "https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?q=80&w=150&auto=format&fit=crop",
  },
  {
    id: 103,
    title: "Butter Pecan Cupcakes",
    date: "21 JULY, 2022",
    comments: "0 Comments",
    img: "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?q=80&w=150&auto=format&fit=crop",
  },
  {
    id: 104,
    title: "10 Cupcakes To Bake This Fall",
    date: "21 JULY, 2022",
    comments: "0 Comments",
    img: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?q=80&w=150&auto=format&fit=crop",
  },
  {
    id: 105,
    title: "Cupcakes With Cream Cheese",
    date: "21 JULY, 2022",
    comments: "0 Comments",
    img: "https://images.unsplash.com/photo-1599785209707-35d6447ab0ee?q=80&w=150&auto=format&fit=crop",
  },
];

const blogPosts = [
  {
    id: 1,
    date: { day: "31", month: "JUL" },
    category: "NEWS",
    title: "Sweet Potato Cake",
    excerpt: "Where Can I Get Some? The new site provides a closer look at our agency — what connects us, what excites us, and ultimately what has...",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    date: { day: "31", month: "JUL" },
    category: "NEWS",
    title: "Salted Caramel Pear Cake",
    excerpt: "Where Can I Get Some? The new site provides a closer look at our agency — what connects us, what excites us, and ultimately what has...",
    image: "https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    date: { day: "31", month: "JUL" },
    category: "NEWS",
    title: "Butter Pecan Cupcakes",
    excerpt: "Where Can I Get Some? The new site provides a closer look at our agency — what connects us, what excites us, and ultimately what has...",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop", // Bread/Pecan proxy
  },
  {
    id: 4,
    date: { day: "31", month: "JUL" },
    category: "NEWS",
    title: "10 Cupcakes To Bake This Fall",
    excerpt: "Where Can I Get Some? The new site provides a closer look at our agency — what connects us, what excites us, and ultimately what has...",
    image: "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 5,
    date: { day: "31", month: "JUL" },
    category: "NEWS",
    title: "Cupcakes With Cream Cheese",
    excerpt: "Where Can I Get Some? The new site provides a closer look at our agency — what connects us, what excites us, and ultimately what has...",
    image: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 6,
    date: { day: "31", month: "JUL" },
    category: "NEWS",
    title: "Baileys Pumpkin Spice Cupcakes",
    excerpt: "Where Can I Get Some? The new site provides a closer look at our agency — what connects us, what excites us, and ultimately what has...",
    image: "https://images.unsplash.com/photo-1599785209707-35d6447ab0ee?q=80&w=800&auto=format&fit=crop",
  },
];

export default function BlogPage() {
  // --- Animation Variants ---
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <>
    <Navbar/>
    
      <div className="min-h-screen bg-white font-sans text-gray-900 pb-24">
      
      {/* ================= HERO BANNER ================= */}
      <section className="relative h-[250px] md:h-[300px] flex items-center justify-center overflow-hidden bg-[#111]">
        <img
          src="https://images.unsplash.com/photo-1550617931-e17a7b70dce2?q=80&w=2000&auto=format&fit=crop"
          alt="Hero Background"
          className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity"
        />
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center text-white flex flex-col items-center"
        >
          <h1 className="text-3xl md:text-[36px] font-bold mb-3 tracking-wide">
            News
          </h1>
          <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase">
            <span className="cursor-pointer hover:text-[#b77556] transition-colors">
              Home
            </span>
            <FiChevronRight className="text-gray-400 text-sm" />
            <span>News</span>
          </div>
        </motion.div>
      </section>

      {/* ================= MAIN CONTENT AREA ================= */}
      <div className="max-w-[1300px] mx-auto px-5 lg:px-8 pt-16 flex flex-col lg:flex-row gap-12 xl:gap-16">
        
        {/* === SIDEBAR (Left on Desktop, Top on Mobile) === */}
        <aside className="w-full lg:w-[300px] shrink-0 flex flex-col gap-12">
          
          {/* Search Box */}
          <div className="flex w-full">
            <input
              type="text"
              placeholder="Search..."
              className="flex-1 border border-gray-200 px-4 py-2.5 text-[13px] text-gray-700 focus:outline-none focus:border-black"
            />
            <button className="bg-black text-white px-5 flex items-center justify-center hover:bg-gray-800 transition">
              <FiSearch />
            </button>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-[12px] font-bold tracking-[0.15em] uppercase mb-5">
              Categories
            </h3>
            <ul className="flex flex-col">
              {categories.map((cat, i) => (
                <li
                  key={i}
                  className="py-3 text-[13px] text-gray-500 hover:text-black cursor-pointer transition border-b border-dashed border-gray-300 last:border-0"
                >
                  {cat}
                </li>
              ))}
            </ul>
          </div>

          {/* Recent Posts */}
          <div>
            <h3 className="text-[12px] font-bold tracking-[0.15em] uppercase mb-6">
              Recent Posts
            </h3>
            <div className="flex flex-col gap-5">
              {recentPosts.map((post) => (
                <div key={post.id} className="flex gap-4 group cursor-pointer">
                  <div className="w-[70px] h-[70px] shrink-0 overflow-hidden bg-gray-100">
                    <img
                      src={post.img}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex flex-col justify-center">
                    <span className="text-[9px] text-gray-400 uppercase tracking-widest mb-1 block">
                      {post.date}
                    </span>
                    <h4 className="text-[13px] font-bold leading-tight mb-1 group-hover:text-[#b77556] transition">
                      {post.title}
                    </h4>
                    <span className="text-[10px] text-gray-400">
                      {post.comments}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div>
            <h3 className="text-[12px] font-bold tracking-[0.15em] uppercase mb-5">
              Tags
            </h3>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag, i) => (
                <button
                  key={i}
                  className="border border-gray-200 text-[10px] text-gray-500 font-medium uppercase tracking-widest px-4 py-2 hover:border-black hover:text-black transition"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Mock Shopify Ad Banner */}
          <div className="w-full bg-[#008060] text-white p-6 flex flex-col items-center text-center cursor-pointer shadow-sm hover:shadow-md transition">
            <h2 className="text-xl font-bold mb-2 flex items-center gap-2">
              <span className="bg-white text-[#008060] rounded-full w-5 h-5 flex items-center justify-center text-xs font-black">S</span> 
              shopify
            </h2>
            <h3 className="text-2xl font-bold leading-tight mb-4">
              Sell online with<br/>Shopify
            </h3>
            <p className="text-[11px] mb-6 text-green-100">
              Trusted by over <strong>1,700,000</strong><br/>businesses worldwide
            </p>
            {/* Mock Dashboard Graphic */}
            <div className="w-full h-24 bg-white/10 rounded-t-md border border-white/20 mb-4 p-2 relative overflow-hidden">
                <div className="w-full h-2 bg-white/20 rounded-full mb-2"></div>
                <div className="w-1/2 h-2 bg-white/20 rounded-full"></div>
            </div>
            <button className="bg-white text-[#008060] text-[12px] font-bold px-6 py-2 rounded mb-2">
              Start free trial
            </button>
            <span className="text-[8px] text-green-200">
              Try Shopify free for 14 days, no credit card required.
            </span>
          </div>

        </aside>

        {/* === MAIN BLOG GRID (Right on Desktop) === */}
        <motion.main
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 h-fit"
        >
          {blogPosts.map((post) => (
            <motion.article key={post.id} variants={fadeInUp} className="flex flex-col group cursor-pointer">
              
              {/* Image Container with Badge */}
              <div className="relative w-full aspect-[4/3] bg-gray-100 mb-5 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                {/* White Date Badge Over Image */}
                <div className="absolute top-4 left-4 w-12 h-12 bg-white rounded-full flex flex-col items-center justify-center shadow-md z-10">
                  <span className="text-[14px] font-bold text-black leading-none mb-[2px]">
                    {post.date.day}
                  </span>
                  <span className="text-[8px] font-bold text-black uppercase tracking-widest leading-none">
                    {post.date.month}
                  </span>
                </div>
              </div>

              {/* Text Content */}
              <div className="flex flex-col items-start pr-4">
                <span className="text-[#b77556] text-[10px] font-bold tracking-[0.2em] uppercase mb-2">
                  {post.category}
                </span>
                
                <h2 className="text-[18px] md:text-[20px] font-bold text-black leading-tight mb-3 group-hover:text-[#b77556] transition-colors">
                  {post.title}
                </h2>
                
                <p className="text-[13px] text-gray-500 leading-relaxed font-light mb-5">
                  {post.excerpt}
                </p>
                
                <button className="text-[10px] font-bold uppercase tracking-[0.2em] text-black border-b-[2px] border-black pb-1 hover:text-[#b77556] hover:border-[#b77556] transition-all duration-300">
                  Read more
                </button>
              </div>

            </motion.article>
          ))}
        </motion.main>

      </div>
    </div>
    
    
    
    <Footer/>

    </>
  );
}