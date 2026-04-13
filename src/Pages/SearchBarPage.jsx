import React, { useState, useEffect, useRef } from 'react';
import { HiOutlineSearch } from 'react-icons/hi';
import { IoIosArrowBack } from 'react-icons/io';
import { useNavigate } from 'react-router-dom';

const SearchPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasFetched, setHasFetched] = useState(false);
  const limit = 12;

  const debounceRef = useRef(null);
  const abortRef = useRef(null);
  const navigate = useNavigate();

  // Unified fetch function using async/await and AbortController
  const fetchProducts = async (query = '') => {
    // cancel previous
    if (abortRef.current) {
      try {
        abortRef.current.abort();
      } catch (e) {}
    }
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);
    try {
      const url = query.trim() === ''
        ? `https://dummyjson.com/products?limit=${limit}`
        : `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}&limit=${limit}`;
      const res = await fetch(url, { signal: controller.signal });
      if (!res.ok) throw new Error('Network response was not ok');
      const data = await res.json();
      const list = Array.isArray(data.products) ? data.products : [];
      setProducts(list);
    } catch (err) {
      if (err.name === 'AbortError') return;
      // eslint-disable-next-line no-console
      console.error('Fetch error:', err);
      setError('Something went wrong');
      setProducts([]);
    } finally {
      setLoading(false);
      setHasFetched(true);
      abortRef.current = null;
    }
  };

  // initial load: fetch all products
  useEffect(() => {
    fetchProducts('');
    return () => {
      if (abortRef.current) abortRef.current.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // debounced search when user types (500ms)
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      fetchProducts(searchTerm);
    }, 500);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm]);

  const handleClear = () => {
    setSearchTerm('');
    setError(null);
    fetchProducts('');
  };

  return (
    <div className="p-4 bg-[#F5F5F5] max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-4">
        <button onClick={() => navigate(-0)} aria-label="Back" className="p-2 rounded bg-white border">
          <IoIosArrowBack size={18} />
        </button>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search products..."
          className="flex-1 border rounded px-3 py-2 outline-none"
        />
        <button onClick={() => fetchProducts(searchTerm)} aria-label="Search" className="p-2 ml-2 bg-gray-100 rounded">
          <HiOutlineSearch size={20} />
        </button>
        <button onClick={handleClear} className="ml-2 px-3 py-2 bg-[#B67B58] text-white rounded">
          Clear Search
        </button>
      </div>

      {loading && (
        <div className="py-6 flex justify-center">
          <div className="w-8 h-8 border-4 border-gray-200 border-t-[#B67B58] rounded-full animate-spin" />
        </div>
      )}

      {error && !loading && <div className="text-center py-6 text-red-500">Something went wrong</div>}

      {!loading && !error && hasFetched && products.length === 0 && (
        <div className="text-center py-6 text-gray-500">No products found</div>
      )}

      {!loading && !error && products.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((p) => (
            <div key={p.id} className="border rounded p-3 flex flex-col">
              <div className="aspect-[4/3] bg-gray-100 rounded overflow-hidden">
                <img src={p.thumbnail || (p.images && p.images[0])} alt={p.title} className="w-full h-full object-cover" />
              </div>
              <h3 className="mt-3 text-sm font-medium">{p.title}</h3>
              <div className="mt-auto flex items-center justify-between">
                <span className="text-[#B67B58] font-semibold">${p.price}</span>
                <button onClick={() => navigate(`/product/${p.id}`, { state: { image: p.thumbnail || (p.images && p.images[0]) } })} className="text-xs bg-[#B67B58] text-white px-3 py-1 rounded">
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchPage;