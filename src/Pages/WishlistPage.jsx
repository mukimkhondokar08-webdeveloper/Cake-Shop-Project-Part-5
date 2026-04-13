import React, { useEffect, useState } from 'react'
import { motion } from "framer-motion";
import { FiChevronRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'

const WishlistPage = () => {
  const [wishlist, setWishlist] = useState([]);

  const images = {
    heroBg: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?q=80&w=2000&auto=format&fit=crop",
  };

  useEffect(() => {
    const load = () => {
      try {
        const stored = localStorage.getItem("wishlist");
        setWishlist(stored ? JSON.parse(stored) : []);
      } catch {
        setWishlist([]);
      }
    };
    load();
    const handler = () => load();
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  const removeFromWishlist = (id) => {
    try {
      const newList = wishlist.filter((it) => String(it.id) !== String(id));
      setWishlist(newList);
      localStorage.setItem("wishlist", JSON.stringify(newList));
    } catch {
      // ignore
    }
  };

  return (
    <>
    <Navbar/>
    
    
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
            Wishlist
          </h1>
          <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase">
            <span className="cursor-pointer hover:text-[#B87352] transition-colors">
              Home
            </span>
            <FiChevronRight className="text-gray-400" />
            <span className="text-[#B87352]">Wishlist</span>
          </div>
        </motion.div>
      </section>
        {/* Wishlist Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-2xl font-bold mb-6">Your Wishlist</h2>
          {wishlist.length === 0 ? (
            <div className="text-center text-gray-500">No products in wishlist.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlist.map((item) => (
                <div key={item.id} className="bg-white border border-gray-200 rounded-lg p-4 flex gap-4 items-center">
                  <Link to={`/product/${item.id}`} className="w-24 h-24 flex-shrink-0 overflow-hidden rounded">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </Link>
                  <div className="flex-1">
                    <Link to={`/product/${item.id}`} className="text-sm font-medium text-gray-900 hover:underline">{item.name}</Link>
                    <div className="text-sm text-[#B87352] font-bold mt-2">${Number(item.price || 0).toFixed(2)}</div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <button onClick={() => removeFromWishlist(item.id)} className="text-sm text-gray-500 hover:text-red-500">Remove</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <ToastContainer />
    
      <Footer/>
    
    <Footer/>
    </>
  )
}

export default WishlistPage