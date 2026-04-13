import React, { useEffect, useState } from 'react';
import { FiTrash2 } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

const readCartFromStorage = () => {
  try {
    const raw = localStorage.getItem('cart');
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
    if (parsed && Array.isArray(parsed.items)) return parsed.items;
    if (parsed && typeof parsed === 'object') return Object.values(parsed);
    return [];
  } catch {
    return [];
  }
};

const ShoppingCart = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState(() => readCartFromStorage());

  useEffect(() => {
    const onStorage = () => setCart(readCartFromStorage());
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Fetch remote cart from DummyJSON and merge with localStorage cart
  useEffect(() => {
    let cancelled = false;
    const local = readCartFromStorage();

    fetch('https://dummyjson.com/carts/0')
      .then((res) => (res.ok ? res.json() : Promise.reject(res)))
      .then((data) => {
        if (cancelled) return;
        const apiItems = Array.isArray(data?.products)
          ? data.products.map((p) => ({
              id: p.id,
              name: p.title || p.name || `Product ${p.id}`,
              price: Number(p.price) || 0,
              quantity: Number(p.quantity) || 1,
              image: p.thumbnail || "",
            }))
          : [];

        if (apiItems.length) {
          const map = new Map();
          (Array.isArray(local) ? local : []).forEach((item) => {
            map.set(String(item.id), {
              ...item,
              quantity: Number(item.quantity) || 1,
              price: Number(item.price) || 0,
            });
          });

          apiItems.forEach((item) => {
            const key = String(item.id);
            const existing = map.get(key);
            if (existing) {
              map.set(key, {
                ...existing,
                price: item.price || existing.price,
                name: existing.name || item.name,
                image: existing.image || item.image,
                quantity: (Number(existing.quantity) || 0) + (Number(item.quantity) || 0),
              });
            } else {
              map.set(key, item);
            }
          });

          const merged = Array.from(map.values());
          setCart(merged);
          try { localStorage.setItem('cart', JSON.stringify(merged)); } catch {}
        } else {
          setCart(local);
        }
      })
      .catch(() => {
        setCart(local);
      });

    return () => { cancelled = true; };
  }, []);

  const handleRemove = (id) => {
    setCart((prev) => {
      const next = (Array.isArray(prev) ? prev : []).filter((it) => String(it.id) !== String(id));
      try { localStorage.setItem('cart', JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const itemCount = (Array.isArray(cart) ? cart : []).reduce((s, it) => s + (Number(it.quantity) || 1), 0);
  const subtotal = (Array.isArray(cart) ? cart : []).reduce((s, it) => s + ((Number(it.price) || 0) * (Number(it.quantity) || 1)), 0);

  return (
  <>
  
  <Navbar/>
  
    <div className="min-h-screen bg-white py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-2xl font-semibold mb-6">Shopping Cart</h1>

        {(!cart || cart.length === 0) ? (
          <div className="flex flex-col items-center justify-center py-20">
            <p className="text-lg font-medium mb-6">Your shopping bag is empty</p>
            <button
              onClick={() => navigate('/shop')}
              className="bg-[#111111] text-white px-8 py-3 uppercase text-sm font-bold"
            >
              Go to the shop
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-6">
              {(cart || []).map((item) => (
                <div key={item.id} className="flex items-center gap-4 border-b pb-4">
                  <img src={item.image || 'https://via.placeholder.com/120'} alt={item.name} className="w-20 h-20 object-cover rounded" />
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900">{item.name}</div>
                    <div className="text-sm text-gray-600">Qty: {item.quantity}</div>
                    <div className="text-sm text-[#B67B58] font-bold mt-1">${(Number(item.price) || 0).toFixed(2)} <span className="text-gray-500 font-normal">x {item.quantity} = ${( (Number(item.price) || 0) * (Number(item.quantity) || 1)).toFixed(2)}</span></div>
                  </div>
                  <button onClick={() => handleRemove(item.id)} className="text-red-500 hover:bg-red-50 p-2 rounded">
                    <FiTrash2 />
                  </button>
                </div>
              ))}
            </div>

            <aside className="bg-gray-50 p-4 rounded-md h-fit">
              <div className="flex items-center justify-between mb-4">
                <span className="font-medium">Items</span>
                <span className="font-bold">{itemCount}</span>
              </div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-medium">Subtotal</span>
                <span className="text-[#B67B58] font-bold">${subtotal.toFixed(2)}</span>
              </div>
              <button onClick={() => navigate('/viewcart')} className="w-full bg-white border border-gray-300 text-gray-900 py-3 mb-3">View Cart</button>
              <button onClick={() => navigate('/buynow')} className="w-full bg-[#111111] text-white py-3">Checkout</button>
            </aside>
          </div>
        )}
      </div>
    </div>
  
  
  <Footer/>
  
  
  </>
  );
};

export default ShoppingCart;