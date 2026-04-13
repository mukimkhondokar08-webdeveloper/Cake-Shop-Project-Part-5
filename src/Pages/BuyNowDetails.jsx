import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { motion, AnimatePresence } from "framer-motion";
import { IoSearchOutline, IoChevronDownOutline } from "react-icons/io5";
import { PiWarningCircleLight } from "react-icons/pi";
import { BsWallet2 } from "react-icons/bs";

const CheckoutPage = () => {
  // Functional State Management
  const navigate = useNavigate();
  const location = useLocation();
  const buyNowProduct = location?.state?.product ?? null;
  const [formData, setFormData] = useState({
    email: "",
    country: "United States",
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    zipCode: "",
    saveInfo: false,
    newsOffers: false,
  });

  const [hasAddress, setHasAddress] = useState(false);

  // Cart state from localStorage
  const [cartItems, setCartItems] = useState([]);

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

  // Include any buy-now product (passed via navigation state) in calculations
  const buyNowTotal = buyNowProduct ? (buyNowProduct.price || 0) * (buyNowProduct.quantity || 1) : 0;
  const cartSubtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const subtotal = cartSubtotal + buyNowTotal;

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Simulate calculating shipping when user enters address info
  useEffect(() => {
    if (formData.address.length > 3 && formData.zipCode.length > 3) {
      setHasAddress(true);
    } else {
      setHasAddress(false);
    }
  }, [formData.address, formData.zipCode]);

  // Framer Motion Variants
  const pageVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  // Input styling class to keep code DRY
  const inputClass =
    "w-full px-3 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-[#338eda] focus:border-transparent transition-all text-[14px] text-gray-800 placeholder-gray-500 bg-white";

  // Form validation
  const validateForm = () => {
    // Simple validation: require email, firstName, lastName, address, city, state, zipCode
    if (!formData.email || !formData.firstName || !formData.lastName || !formData.address || !formData.city || !formData.state || !formData.zipCode) {
      return false;
    }
    // Email format check (basic)
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(formData.email)) {
      return false;
    }
    return true;
  };

  // Pay Now handler
  const handlePayNow = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error("Please fill in all required fields with valid information.", { position: "top-center" });
      return;
    }
    toast.success("Payment successful! Thank you for your order.", { position: "top-center" });
    setTimeout(() => {
      localStorage.setItem("cart", JSON.stringify([]));
      navigate("/");
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full font-sans text-[#333333] flex flex-col-reverse lg:flex-row bg-white">
      {/* ================= LEFT COLUMN: FORM ================= */}
      <motion.div
        className="w-full lg:w-[55%] xl:w-[58%] flex justify-end lg:border-r border-gray-200"
        variants={pageVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="w-full max-w-[650px] p-4 sm:p-8 lg:p-10 xl:pr-14 pt-10">
          
          {/* --- CONTACT SECTION --- */}
          <motion.section variants={itemVariants} className="mb-8">
            <h2 className="text-[21px] font-normal mb-4">Contact</h2>
            <input
              type="text"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email or mobile phone number"
              className={inputClass}
            />
            <div className="flex items-center mt-3 gap-2">
              <input
                type="checkbox"
                name="newsOffers"
                id="newsOffers"
                checked={formData.newsOffers}
                onChange={handleChange}
                className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black cursor-pointer"
              />
              <label htmlFor="newsOffers" className="text-[14px] cursor-pointer">
                Email me with news and offers
              </label>
            </div>
          </motion.section>

          {/* --- DELIVERY SECTION --- */}
          <motion.section variants={itemVariants} className="mb-8">
            <h2 className="text-[21px] font-normal mb-4">Delivery</h2>
            <div className="flex flex-col gap-3.5">
              
              {/* Country Dropdown */}
              <div className="relative">
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className={`${inputClass} appearance-none cursor-pointer pt-6 pb-2`}
                >
                  <option value="United States">Bangladesh</option>
                 
                </select>
                <span className="absolute left-3 top-1.5 text-[11px] text-gray-500">Country/Region</span>
                <IoChevronDownOutline className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
              </div>

              {/* Names */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="First name (optional)"
                  className={inputClass}
                />
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Last name"
                  className={inputClass}
                />
              </div>

              {/* Address */}
              <div className="relative">
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Address"
                  className={inputClass}
                />
                <IoSearchOutline className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-lg cursor-pointer" />
              </div>

              {/* Apartment */}
              <input
                type="text"
                name="apartment"
                value={formData.apartment}
                onChange={handleChange}
                placeholder="Apartment, suite, etc. (optional)"
                className={inputClass}
              />

              {/* City, State, Zip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="City"
                  className={inputClass}
                />
                <div className="relative">
                  <select
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    className={`${inputClass} appearance-none cursor-pointer`}
                  >
                    <option value="" disabled>State</option>
                    <option value="CA">Uttara</option>
                    <option value="NY">Mirpur</option>
                    <option value="TX">Dhanmondi</option>
                  </select>
                  <IoChevronDownOutline className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                </div>
                <input
                  type="text"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleChange}
                  placeholder="ZIP code"
                  className={inputClass}
                />
              </div>

              <div className="flex items-center mt-1 gap-2">
                <input
                  type="checkbox"
                  name="saveInfo"
                  id="saveInfo"
                  checked={formData.saveInfo}
                  onChange={handleChange}
                  className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black cursor-pointer"
                />
                <label htmlFor="saveInfo" className="text-[14px] cursor-pointer">
                  Save this information for next time
                </label>
              </div>
            </div>
          </motion.section>

          {/* --- SHIPPING METHOD SECTION --- */}
          <motion.section variants={itemVariants} className="mb-8">
            <h2 className="text-[18px] font-normal mb-3">Shipping method</h2>
            <div className="w-full bg-[#f5f5f5] rounded-md p-4 flex items-center justify-center min-h-[56px] overflow-hidden">
              <AnimatePresence mode="wait">
                {!hasAddress ? (
                  <motion.p
                    key="empty"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-[14px] text-gray-500 text-center"
                  >
                    Enter your shipping address to view available shipping methods.
                  </motion.p>
                ) : (
                  <motion.div
                    key="filled"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full flex justify-between items-center"
                  >
                    <span className="text-[14px]">Standard Shipping</span>
                    <span className="text-[14px] font-medium">$5.00</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.section>

          {/* --- PAYMENT SECTION --- */}
          <motion.section variants={itemVariants} className="mb-8">
            <h2 className="text-[21px] font-normal mb-1">Payment</h2>
            <p className="text-[13px] text-gray-500 mb-4">All transactions are secure and encrypted.</p>
            
            <div className="w-full bg-[#f4f4f4] border border-gray-100 rounded-md p-10 flex flex-col items-center justify-center text-center">
              <button className="relative mb-3">
                 <BsWallet2 className="text-4xl text-gray-400" />
                 <PiWarningCircleLight className="absolute -top-1 -right-2 text-xl text-gray-500 bg-[#f4f4f4] rounded-full" />
              </button>
              <p className="text-[14px] text-gray-600">This store can't accept payments right now.</p>
            </div>

            {/* Pay Now Button */}
            <button
              className="mt-4 w-full bg-[#338eda] border border-gray-200 text-white font-medium text-[15px] py-4 rounded-md hover:bg-[#2563eb] transition-colors"
              onClick={handlePayNow}
            >
              Pay now
            </button>
          </motion.section>

          {/* --- FOOTER --- */}
          <motion.div variants={itemVariants} className="border-t border-gray-200 pt-4 mt-12 pb-10">
            <p className="text-[12px] text-gray-500">
              All rights reserved Cakozy - Cake & Bakery Responsive Shopify 2.0 Theme
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* ================= RIGHT COLUMN: ORDER SUMMARY ================= */}
      <motion.div
        className="w-full lg:w-[45%] xl:w-[42%] bg-[#fafafa] flex justify-start lg:sticky lg:top-0 lg:h-screen"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="w-full max-w-[500px] p-4 sm:p-8 lg:p-10 xl:pl-10 pt-10">
          
          {/* Product Items from Cart or Buy Now */}
          {(buyNowProduct || cartItems.length > 0) ? (
            <>
              {buyNowProduct && (
                <div key={buyNowProduct.id ?? 'buynow'} className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="w-16 h-16 bg-white border border-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
                        <img
                          src={buyNowProduct.image}
                          alt={buyNowProduct.name || "Selected product"}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="absolute -top-2 -right-2 bg-gray-600/90 text-white text-[11px] font-bold w-[22px] h-[22px] flex items-center justify-center rounded-full">
                        {buyNowProduct.quantity || 1}
                      </span>
                    </div>
                    <span className="text-[14px] font-medium text-gray-800">{buyNowProduct.name || "Selected product"}</span>
                  </div>
                  <span className="text-[14px] text-gray-800">${((buyNowProduct.price || 0) * (buyNowProduct.quantity || 1)).toFixed(2)}</span>
                </div>
              )}
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="w-16 h-16 bg-white border border-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {/* Quantity Badge */}
                      <span className="absolute -top-2 -right-2 bg-gray-600/90 text-white text-[11px] font-bold w-[22px] h-[22px] flex items-center justify-center rounded-full">
                        {item.quantity}
                      </span>
                    </div>
                    <span className="text-[14px] font-medium text-gray-800">{item.name}</span>
                  </div>
                  <span className="text-[14px] text-gray-800">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </>
          ) : (
            <div className="mb-6 text-gray-500 text-center">No products in cart.</div>
          )}

          {/* Totals */}
          <div className="flex flex-col gap-3 py-4">
            <div className="flex justify-between items-center text-[14px] text-gray-700">
              <span>Subtotal</span>
              <span className="font-medium">
                ${cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between items-center text-[14px] text-gray-700">
              <span>Shipping</span>
              {hasAddress ? (
                <span>$5.00</span>
              ) : (
                <span className="text-[12px] text-gray-500">Enter shipping address</span>
              )}
            </div>
          </div>

          {/* Final Total */}
          <div className="flex justify-between items-center pt-4 mt-2">
            <span className="text-[17px] text-gray-800">Total</span>
            <div className="flex items-baseline gap-2">
              <span className="text-[12px] text-gray-500">USD</span>
              <span className="text-[22px] font-medium text-gray-800">
                ${(
                  cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0) + (hasAddress ? 5 : 0)
                ).toFixed(2)}
              </span>
            </div>
          </div>

        </div>
      </motion.div>
      <ToastContainer />
    </div>
  );
};

export default CheckoutPage;