import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { IoCloseOutline } from "react-icons/io5";
import { MdKeyboardArrowRight } from "react-icons/md";
import { BiSolidUpArrow, BiSolidDownArrow } from "react-icons/bi";

const ViewCartPage = () => {
  // Theme color from the screenshot
  const themeOrange = "#bb8a65";
  const navigate = useNavigate();

  // Initial State Data
  const [cartItems, setCartItems] = useState([]);

  // Sync cartItems with localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("cart");
      setCartItems(stored ? JSON.parse(stored) : []);
    } catch {
      setCartItems([]);
    }
    // Listen for changes from other tabs/components
    const handler = () => {
      try {
        const stored = localStorage.getItem("cart");
        setCartItems(stored ? JSON.parse(stored) : []);
      } catch {
        setCartItems([]);
      }
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  // Functional Logic
  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems((prev) => {
      const updated = prev.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      );
      localStorage.setItem("cart", JSON.stringify(updated));
      return updated;
    });
  };

  const handleRemoveItem = (id) => {
    setCartItems((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      localStorage.setItem("cart", JSON.stringify(updated));
      return updated;
    });
  };

  // Derived state for Total
  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Framer Motion Variants
  const pageVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, height: 0, overflow: 'hidden' },
    visible: { opacity: 1, height: 'auto', transition: { duration: 0.3 } },
    exit: { opacity: 0, x: -50, height: 0, transition: { duration: 0.3 } }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-[#333]">
      
      {/* --- BREADCRUMB --- */}
      <div className="w-full bg-[#f9f9f9] py-4 px-4 sm:px-8 lg:px-12 flex items-center text-[13px] font-medium">
        <span className="text-gray-800 cursor-pointer hover:underline">Home</span>
        <MdKeyboardArrowRight className="mx-2 text-gray-400 text-lg" />
        <span style={{ color: themeOrange }}>Your Shopping Cart</span>
      </div>

      <motion.div 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16"
        variants={pageVariants}
        initial="hidden"
        animate="visible"
      >
        
        {/* --- DESKTOP TABLE HEADER (Hidden on mobile) --- */}
        <div className="hidden md:grid grid-cols-12 border border-gray-200 bg-white items-center py-4 text-center text-[12px] font-bold tracking-[0.15em] uppercase text-gray-900 border-b-0">
          <div className="col-span-5 text-left pl-6 border-r border-gray-200 py-1">Product Name</div>
          <div className="col-span-2 border-r border-gray-200 py-1">Price</div>
          <div className="col-span-2 border-r border-gray-200 py-1">Quantity</div>
          <div className="col-span-2 border-r border-gray-200 py-1">Total</div>
          <div className="col-span-1 py-1"></div>
        </div>

        {/* --- CART ITEMS LIST --- */}
        <div className="border border-gray-200 bg-white">
          <AnimatePresence>
            {cartItems.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="p-10 text-center text-gray-500"
              >
                Your cart is currently empty.
              </motion.div>
            ) : (
              cartItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className={`flex flex-col md:grid md:grid-cols-12 items-center py-6 px-4 md:px-0 text-center ${index !== cartItems.length - 1 ? 'border-b border-gray-200' : ''}`}
                >
                  
                  {/* Product Column */}
                  <div className="col-span-5 w-full flex items-center gap-6 md:pl-6 mb-4 md:mb-0">
                    <div className="w-20 h-20 md:w-24 md:h-24 bg-[#f8f8f8] flex items-center justify-center p-2 shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-contain mix-blend-multiply" />
                    </div>
                    <div className="text-left flex flex-col justify-center">
                      <h3 className="text-[15px] font-medium text-gray-800">{item.name}</h3>
                      {item.variant && (
                        <p className="text-[13px] text-gray-400 mt-1">{item.variant}</p>
                      )}
                    </div>
                  </div>

                  {/* Price Column (Mobile layout prepended label) */}
                  <div className="col-span-2 w-full md:w-auto flex justify-between md:justify-center items-center mb-4 md:mb-0 text-[14px] text-gray-400 font-medium">
                    <span className="md:hidden text-gray-800 text-xs font-bold uppercase">Price:</span>
                    ${item.price.toFixed(2)}
                  </div>

                  {/* Quantity Column */}
                  <div className="col-span-2 w-full md:w-auto flex justify-between md:justify-center items-center mb-4 md:mb-0">
                    <span className="md:hidden text-gray-800 text-xs font-bold uppercase">Quantity:</span>
                    {/* Exact match custom quantity input */}
                    <div className="flex border border-gray-300 w-[70px] h-[40px]">
                      <div className="flex-1 flex items-center justify-center text-[15px] font-medium">
                        {item.quantity}
                      </div>
                      <div className="flex flex-col border-l border-gray-300 w-[20px]">
                        <button 
                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          className="flex-1 flex items-center justify-center border-b border-gray-300 hover:bg-gray-100 text-[8px] text-gray-600"
                        >
                          <BiSolidUpArrow />
                        </button>
                        <button 
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          className="flex-1 flex items-center justify-center hover:bg-gray-100 text-[8px] text-gray-600"
                        >
                          <BiSolidDownArrow />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Total Column */}
                  <div className="col-span-2 w-full md:w-auto flex justify-between md:justify-center items-center mb-4 md:mb-0 text-[14px] text-gray-400 font-medium">
                    <span className="md:hidden text-gray-800 text-xs font-bold uppercase">Total:</span>
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>

                  {/* Remove Column */}
                  <div className="col-span-1 w-full md:w-auto flex justify-end md:justify-center items-center">
                    <button 
                      onClick={() => handleRemoveItem(item.id)}
                      className="text-gray-500 hover:text-red-500 transition-colors flex items-center gap-2 md:block"
                    >
                      <span className="md:hidden text-xs font-bold uppercase">Remove</span>
                      <IoCloseOutline className="text-[22px]" strokeWidth={2} />
                    </button>
                  </div>

                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        {/* --- ACTIONS SECTION --- */}
        {cartItems.length > 0 && (
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button
              className="bg-[#1a1a1a] hover:bg-black text-white text-[12px] font-bold uppercase tracking-[0.15em] py-4 px-8 transition-colors"
              onClick={() => localStorage.setItem("cart", JSON.stringify(cartItems))}
            >
              Update Cart
            </button>
            <button 
              onClick={() => navigate("/shop")}
              className="text-white text-[12px] font-bold uppercase tracking-[0.15em] py-4 px-8 hover:opacity-90 transition-opacity"
              style={{ backgroundColor: themeOrange }}
            >
              Continue Shopping
            </button>
          </div>
        )}

        {/* --- CART TOTALS SECTION --- */}
        {cartItems.length > 0 && (
          <div className="mt-12 w-full md:w-[60%] lg:w-[100%] border border-gray-200 p-8 sm:p-10">
            <h2 className="text-[13px] font-bold uppercase tracking-[0.15em] text-gray-900 mb-6">
              Cart Totals
            </h2>
            
            <div className="flex justify-between items-center border-t border-gray-200 py-6">
              <span className="text-[15px] text-gray-800">Total</span>
              <span className="text-[18px] font-bold text-black">
                ${cartTotal.toFixed(2)}
              </span>
            </div>

            <button 
              onClick={() => navigate("/buynow")}
              className="text-white text-[12px] font-bold uppercase tracking-[0.15em] py-4 px-8 mt-2 hover:opacity-90 transition-opacity w-full sm:w-auto"
              style={{ backgroundColor: themeOrange }}
            >
              Proceed to Checkout
            </button>
          </div>
        )}

      </motion.div>
    </div>
  );
};

export default ViewCartPage;