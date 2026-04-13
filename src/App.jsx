import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import ProductPage from './Pages/ProductDetails'
import ShopProduct from './Pages/ShopProduct'
import WishlistPage from './Pages/WishlistPage'
import BlogsPage from './Pages/BlogsPage'
import ShoppingCart from './Pages/ShoppingCart'
import ContactPage from './Pages/ContactPage'
import AboutPage from './Pages/AboutPage'
import BuyNowDetails from './Pages/BuyNowDetails'
import ViewCartPage from './Pages/ViewCartPage'


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<ShopProduct />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path='/cart' element={<ShoppingCart/>} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/buynow" element={<BuyNowDetails />} />
        <Route path='/viewcart' element={<ViewCartPage/>} />
     
      </Routes>
    </BrowserRouter>
  )
}

export default App;
