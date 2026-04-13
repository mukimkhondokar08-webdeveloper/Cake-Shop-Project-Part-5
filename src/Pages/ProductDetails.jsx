
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useParams, useLocation, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiHeart,
  FiChevronLeft,
  FiChevronRight,
  FiMinus,
  FiPlus,
} from "react-icons/fi";
import { FaFire } from "react-icons/fa";
import {
  IoAirplaneOutline,
  IoShieldCheckmarkOutline,
} from "react-icons/io5";
import { BsBoxSeam, BsLock } from "react-icons/bs";
import { FaTwitter, FaFacebookF, FaPinterestP } from "react-icons/fa";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import RelatedProducts from "../Components/RelatedProduct";


// Mock Data (should match ShopProduct.jsx)
const productsData = [

];

const relatedProducts = [

];

const ProductPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  // Find local mock product (fallback)
  const mockProduct = productsData.find((p) => String(p.id) === String(id));

  // API product state — will override mockProduct when available
  const [apiProduct, setApiProduct] = useState(null);
  // DummyJSON API product state — takes top priority when available
  const [dummyProduct, setDummyProduct] = useState(null);

  // main image state: prefer navigation state image, otherwise mock or API image when available
  const [mainImage, setMainImage] = useState(() => {
    return (location && location.state && location.state.image)
      ? location.state.image
      : (mockProduct?.image || "");
  });

  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("DESCRIPTION");
  // Cart state
  const [cart, setCart] = useState(() => {
    try {
      const stored = localStorage.getItem("cart");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Update localStorage when cart changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Consolidated: when either API product loads, update mainImage if navigation didn't provide one
  useEffect(() => {
    const primary = dummyProduct ?? apiProduct;
    if (primary && !(location && location.state && location.state.image)) {
      setMainImage(primary.image || "");
    }
  }, [dummyProduct, apiProduct, location]);

  // Fetch product from FakeStore API and map it to our product shape
  useEffect(() => {
    let isMounted = true;
    if (!id) return;
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        if (!isMounted) return;
        const mapped = {
          id: data.id,
          name: data.title || data.name,
          price: Number(data.price) || 0,
          image: data.image || "",
          description: data.description || "",
          category: data.category || "",
          rating: data.rating || null,
        };
        setApiProduct(mapped);
      })
      .catch((err) => {
        // silently fail — keep using mock data
        // eslint-disable-next-line no-console
        console.warn("Failed to load product from fakestoreapi:", err);
      });
    return () => {
      isMounted = false;
    };
  }, [id]);

  // Fetch product from DummyJSON and map it. DummyJSON takes priority over FakeStore.
  useEffect(() => {
    let isMounted = true;
    if (!id) return;
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        if (!isMounted) return;
        const mapped = {
          id: data.id,
          name: data.title || data.name,
          price: Number(data.price) || 0,
          image: data.thumbnail || (data.images && data.images[0]) || "",
          images: data.images || [],
          description: data.description || "",
          category: data.category || "",
          rating: typeof data.rating !== "undefined" ? data.rating : null,
        };
        setDummyProduct(mapped);
      })
      .catch((err) => {
        // silently fail — keep using other sources
        // eslint-disable-next-line no-console
        console.warn("Failed to load product from dummyjson:", err);
      });
    return () => {
      isMounted = false;
    };
  }, [id]);

  // Final product to use in the page — DummyJSON first, then FakeStore, then mock
  const product = dummyProduct ?? apiProduct ?? mockProduct;

  // Add to wishlist: save to localStorage, show toast, then navigate to wishlist page
  const handleAddToWishlist = () => {
    try {
      const stored = localStorage.getItem("wishlist");
      const list = stored ? JSON.parse(stored) : [];
      const exists = list.find((it) => String(it.id) === String(product.id));
      if (exists) {
        toast.info("Product already in wishlist", { position: "top-center" });
        setTimeout(() => navigate("/wishlist"), 800);
        return;
      }
      const item = {
        id: product.id,
        name: product.name,
        price: product.price,
        image: mainImage || product.image || "",
      };
      list.push(item);
      localStorage.setItem("wishlist", JSON.stringify(list));
      toast.success("Added to wishlist!", { position: "top-center" });
      setTimeout(() => navigate("/wishlist"), 800);
    } catch (err) {
      // eslint-disable-next-line no-console
      console.warn("Failed to add to wishlist:", err);
      toast.error("Could not add to wishlist", { position: "top-center" });
    }
  };

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-500">Product not found.</div>
      </div>
    );
  }

  // Build images list from product data: prefer images array or swatches, fallback to single image
  const additionalImages = product.images && product.images.length > 0
    ? product.images
    : (product.swatches && product.swatches.length > 0 ? product.swatches : []);
  const productImages = additionalImages.length > 0 ? [product.image, ...additionalImages] : [product.image];

  return (
    <>
    <Navbar/>

      <div className="min-h-screen bg-white font-sans text-gray-800 selection:bg-[#B67B58] selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb & Navigation */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          className="flex justify-between items-center text-xs tracking-wider text-gray-500 mb-8 uppercase"
        >
          <div>
            <span>Home</span> <span className="mx-2">&gt;</span>{" "}
            <span className="text-gray-800 font-medium">
              {product.name}
            </span>
          </div>
          <div className="flex gap-4">
            <button className="hover:text-gray-900 transition flex items-center gap-1">
              <FiChevronLeft /> PREV
            </button>
            <button className="hover:text-gray-900 transition flex items-center gap-1">
              NEXT <FiChevronRight />
            </button>
          </div>
        </motion.div>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Images */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="flex flex-col gap-4"
          >
            <div className="bg-[#f9f9f9] aspect-[4/3] w-full relative overflow-hidden flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.img
                  key={mainImage}
                  src={mainImage}
                  alt="Product"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="object-cover w-full h-full mix-blend-multiply"
                />
              </AnimatePresence>
            </div>
            {/* Thumbnails */}
            <div className="flex gap-4">
              {productImages.map((img, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setMainImage(img);
                    setActiveTab("DESCRIPTION");
                  }}
                  className={`w-24 h-24 bg-[#f9f9f9] border-2 transition-all duration-300 ${
                    mainImage === img ? "border-[#B67B58]" : "border-transparent"
                  }`}
                >
                  <img
                    src={img}
                    alt="Thumbnail"
                    className="w-full h-full object-cover mix-blend-multiply"
                  />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Right: Details */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="flex flex-col"
          >
            <div className="flex justify-between items-start">
              <h1 className="text-3xl font-serif text-gray-900 mb-2">
                {product.name}
              </h1>
              <button
                onClick={handleAddToWishlist}
                aria-label="Add to wishlist"
                className="p-2 rounded-full border border-gray-200 hover:bg-gray-50 transition"
              >
                <FiHeart className="text-gray-500" />
              </button>
            </div>

            <div className="flex items-center gap-3 mb-6">
              {product.originalPrice && (
                <span className="text-gray-400 line-through text-lg">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
              <span className="text-[#B67B58] text-xl font-medium">
                ${product.price.toFixed(2)}
              </span>
            </div>

            <p className="text-sm text-gray-500 leading-relaxed mb-6 font-light">
              Our all-new vegan chocolate truffles comes in a variety of 5 flavors.
              All are plant based with ingredients like almonds, dates, coconut
              cream, quinoa, cocoa nibs, peanut butter and more - all of which
              are hugged by and encased in dark chocolate. BRAND Find great
              makeup offers and reduced prices on ...
            </p>

            {/* Special Offer Box */}
            <div className="border border-green-500 p-4 mb-6 relative">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white px-2 text-green-600 font-semibold text-sm">
                Special Offer
              </span>
              <ul className="text-sm text-green-600 space-y-1 font-medium">
                <li>• In Stock</li>
                <li>• Free Delivery Available*</li>
                <li>• Sale 30% Off Use Code: Deal30</li>
              </ul>
            </div>

            {/* Urgency Section */}
            <div className="mb-6">
              <p className="text-sm font-medium mb-2">
                <span className="text-gray-900">15 sold</span> in last 23 Hour
              </p>
              <p className="text-[#ff4e00] font-bold text-xs tracking-wider flex items-center gap-1 mb-2">
                <FaFire className="text-lg" /> HURRY! ONLY 43 LEFT IN STOCK
              </p>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "15%" }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-full bg-[#ff4e00]"
                ></motion.div>
              </div>
            </div>

            {/* Action Links */}
            <div className="flex gap-6 text-sm font-medium text-gray-900 border-b border-gray-200 pb-4 mb-6">
              <button className="hover:text-[#B67B58] transition">Size guide</button>
              <button className="hover:text-[#B67B58] transition">
                Delivery & Return
              </button>
              <button className="hover:text-[#B67B58] transition">
                Ask a Question
              </button>
            </div>

            {/* Add to Cart Area */}
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <div className="flex items-center border border-gray-300 w-32 justify-between">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-3 hover:bg-gray-50 transition"
                >
                  <FiMinus />
                </button>
                <span className="font-medium text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="p-3 hover:bg-gray-50 transition"
                >
                  <FiPlus />
                </button>
              </div>
              <button
                className="flex-1 bg-[#B67B58] text-white font-semibold tracking-wider text-sm uppercase hover:bg-[#9a6547] transition min-h-[48px] min-w-[150px] py-3 px-4"
                onClick={() => {
                  const cartItem = {
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image || mainImage || "",
                    quantity: Number(quantity) || 1,
                  };

                  setCart((prev) => {
                    const exists = Array.isArray(prev) && prev.find((item) => String(item.id) === String(cartItem.id));
                    let next;
                    if (exists) {
                      next = prev.map((item) =>
                        String(item.id) === String(cartItem.id)
                          ? { ...item, quantity: (Number(item.quantity) || 0) + (Number(cartItem.quantity) || 0) }
                          : item
                      );
                    } else {
                      next = Array.isArray(prev) ? [...prev, cartItem] : [cartItem];
                    }
                    try {
                      localStorage.setItem("cart", JSON.stringify(next));
                    } catch (e) {}
                    return next;
                  });

                  toast.success("Added to cart!", { position: "top-center" });
                  // small delay so toast is visible, then show cart page
                  setTimeout(() => navigate("/cart"), 450);
                }}
              >
                Add to Cart
              </button>
            </div>
            <button
              className="w-full bg-[#222] text-white py-4 font-semibold tracking-wider text-sm uppercase hover:bg-black transition mb-6"
              onClick={() => {
                toast.success("Redirecting to Buy Now page!", { position: "top-center" });
                setTimeout(() => {
                  navigate("/buynow", {
                    state: {
                      product: {
                        id: product.id,
                        name: product.name,
                        image: mainImage || product.image || "",
                        price: product.price || 0,
                        quantity,
                      },
                    },
                  });
                }, 1200);
              }}
            >
              Buy it Now
            </button>

            {/* Meta Info */}
            <div className="border-t border-gray-200 pt-6 space-y-2 text-sm">
              <p>
                <span className="font-medium text-gray-900">Real time:</span>{" "}
                <span className="text-gray-500">30 Visitor right now</span>
              </p>
              <p>
                <span className="font-medium text-gray-900">Categories :</span>{" "}
                <span className="text-gray-500">
                  Best Seller, Home page, New Arrival, Top Rate
                </span>
              </p>
            </div>
          </motion.div>
        </div>

        {/* Features Bar */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16"
        >
          {[
            { icon: <IoAirplaneOutline />, text: "WORLDWIDE SHIPPING" },
            { icon: <BsBoxSeam />, text: "FREE 60-DAY RETURNS" },
            { icon: <IoShieldCheckmarkOutline />, text: "24 MONTH WARRANTY" },
            { icon: <BsLock />, text: "100% SECURE CHECKOUT" },
          ].map((feature, idx) => (
            <div
              key={idx}
              className="border border-gray-200 py-8 px-4 flex flex-col items-center justify-center text-center gap-3 hover:border-[#B67B58] transition duration-300"
            >
              <div className="text-3xl text-[#B67B58]">{feature.icon}</div>
              <span className="text-[10px] font-bold tracking-widest text-gray-600 uppercase">
                {feature.text}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Tabs Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="mt-16 border-t border-gray-200 pt-10"
        >
          <div className="flex justify-center gap-8 border-b border-gray-200 pb-4 mb-8">
            {["DESCRIPTION", "ADDITIONAL INFORMATION", "REVIEW"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-xs font-bold tracking-widest uppercase pb-4 -mb-[17px] transition-colors duration-300 ${
                  activeTab === tab
                    ? "text-gray-900 border-b-2 border-[#B67B58]"
                    : "text-gray-400 hover:text-gray-900"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="max-w-4xl mx-auto">
            {activeTab === "DESCRIPTION" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <p className="text-center text-sm text-gray-500 font-light mb-10 leading-relaxed">
                  Our all-new vegan chocolate truffles comes in a variety of 5
                  flavors. All are plant based with ingredients like almonds,
                  dates, coconut cream, quinoa, cocoa nibs, peanut butter and
                  more - all of which are hugged by and encased in dark chocolate.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
                    <img
                      src={mainImage}
                      alt="Description"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold tracking-widest uppercase mb-4 text-gray-900">
                      BRAND
                    </h3>
                    <div className="w-8 h-[2px] bg-[#B67B58] mb-6"></div>
                    <p className="text-sm text-gray-500 font-light leading-relaxed mb-4">
                      Find great makeup offers and reduced prices on our range of
                      Mother's Day and Easter chocolates...
                    </p>
                    <p className="text-sm text-gray-500 font-light leading-relaxed">
                      Rich, aromatic and bursting with bittersweet cocoa, it's
                      delicious enjoyed on its own and pairs beautifully with
                      flavours like mint, ginger and coffee.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Social Share */}
        <div className="border-y border-gray-200 py-6 mt-16 flex justify-center gap-4">
          {[FaTwitter, FaFacebookF, FaPinterestP].map((Icon, i) => (
            <button
              key={i}
              className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:bg-[#B67B58] hover:text-white hover:border-[#B67B58] transition-all duration-300"
            >
              <Icon size={12} />
            </button>
          ))}
        </div>
        {/* Related Products */}

        <RelatedProducts/>
        
      </div>
    </div>
    <ToastContainer />
    <Footer/>
    </>
  );
};

export default ProductPage;