import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import AdminPanel from './components/AdminPanel';
import { Product, CartItem, Category } from './types';
import { DEFAULT_PRODUCTS } from './data/defaultProducts';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Truck, CheckCircle, Sparkles, X, ShoppingBag, ArrowRight, Heart } from 'lucide-react';

export default function App() {
  // --- States ---
  const [products, setProducts] = useState<Product[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('Semua');
  
  // Modals & Drawers States
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Announcement Alert State
  const [isAlertVisible, setIsAlertVisible] = useState(true);
  
  // Custom Toast State
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  // --- Initial Load ---
  useEffect(() => {
    // Load products
    const savedProducts = localStorage.getItem('shopee_catalog_products');
    if (savedProducts) {
      try {
        setProducts(JSON.parse(savedProducts));
      } catch (e) {
        setProducts(DEFAULT_PRODUCTS);
      }
    } else {
      setProducts(DEFAULT_PRODUCTS);
      localStorage.setItem('shopee_catalog_products', JSON.stringify(DEFAULT_PRODUCTS));
    }

    // Load cart
    const savedCart = localStorage.getItem('shopee_catalog_cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        setCartItems([]);
      }
    }
  }, []);

  // --- Show Toast Helper ---
  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  // --- Cart Operations ---
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    const existingIndex = cartItems.findIndex(item => item.product.id === product.id);
    let updatedCart: CartItem[] = [];

    if (existingIndex > -1) {
      updatedCart = [...cartItems];
      updatedCart[existingIndex].quantity += quantity;
    } else {
      updatedCart = [...cartItems, { product, quantity }];
    }

    setCartItems(updatedCart);
    localStorage.setItem('shopee_catalog_cart', JSON.stringify(updatedCart));
    showToast(`🛒 Berhasil menambahkan ${quantity}x "${product.title}" ke keranjang!`);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    const updatedCart = cartItems.map(item => {
      if (item.product.id === productId) {
        return { ...item, quantity };
      }
      return item;
    });
    setCartItems(updatedCart);
    localStorage.setItem('shopee_catalog_cart', JSON.stringify(updatedCart));
  };

  const handleRemoveItem = (productId: string) => {
    const updatedCart = cartItems.filter(item => item.product.id !== productId);
    setCartItems(updatedCart);
    localStorage.setItem('shopee_catalog_cart', JSON.stringify(updatedCart));
    showToast('🗑️ Produk berhasil dihapus dari keranjang.');
  };

  const handleClearCart = () => {
    setCartItems([]);
    localStorage.removeItem('shopee_catalog_cart');
    showToast('✨ Keranjang belanja berhasil dikosongkan.');
  };

  // --- Admin Catalog Operations ---
  const handleAddProduct = (newProduct: Product) => {
    const updatedProducts = [newProduct, ...products];
    setProducts(updatedProducts);
    localStorage.setItem('shopee_catalog_products', JSON.stringify(updatedProducts));
  };

  const handleUpdateProduct = (updatedProduct: Product) => {
    const updatedProducts = products.map(p => p.id === updatedProduct.id ? updatedProduct : p);
    setProducts(updatedProducts);
    localStorage.setItem('shopee_catalog_products', JSON.stringify(updatedProducts));

    // Sync edited product in active cart
    const updatedCart = cartItems.map(item => {
      if (item.product.id === updatedProduct.id) {
        return { ...item, product: updatedProduct };
      }
      return item;
    });
    setCartItems(updatedCart);
    localStorage.setItem('shopee_catalog_cart', JSON.stringify(updatedCart));
  };

  const handleDeleteProduct = (productId: string) => {
    const updatedProducts = products.filter(p => p.id !== productId);
    setProducts(updatedProducts);
    localStorage.setItem('shopee_catalog_products', JSON.stringify(updatedProducts));

    // Sync deleted product in active cart
    const updatedCart = cartItems.filter(item => item.product.id !== productId);
    setCartItems(updatedCart);
    localStorage.setItem('shopee_catalog_cart', JSON.stringify(updatedCart));
    showToast('Produk berhasil dihapus dari katalog.');
  };

  const handleResetProducts = () => {
    setProducts(DEFAULT_PRODUCTS);
    localStorage.setItem('shopee_catalog_products', JSON.stringify(DEFAULT_PRODUCTS));
    showToast('Katalog berhasil disetel ulang ke default.');
  };

  // --- Filter Logic ---
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'Semua' || product.category === selectedCategory;
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-[#EE4D2D]/10 selection:text-[#EE4D2D]">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white text-xs sm:text-sm font-semibold py-3 px-5 rounded-2xl shadow-xl flex items-center gap-2 border border-slate-800"
          >
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Banner Discount Alert */}
      <AnimatePresence>
        {isAlertVisible && (
          <motion.div
            initial={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-gradient-to-r from-[#EE4D2D] via-[#FF5722] to-[#FF7A5C] text-white text-xs sm:text-sm font-bold flex items-center justify-between px-4 py-2.5 relative z-50 text-center"
          >
            <div className="flex-1 flex items-center justify-center gap-2 flex-wrap">
              <span className="bg-white/25 text-[10px] px-2 py-0.5 rounded-full uppercase">PROMO</span>
              <span>Dapatkan Gratis Ongkir Ekstra & COD dengan beli langsung lewat tombol Shopee kami! 🧡</span>
            </div>
            <button
              onClick={() => setIsAlertVisible(false)}
              className="p-1 rounded-full hover:bg-white/10 text-white/80 hover:text-white shrink-0 transition-colors cursor-pointer"
              title="Tutup banner"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navbar Component */}
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartOpen={() => setIsCartOpen(true)}
        onAdminOpen={() => setIsAdminOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        
        {/* Hero Section */}
        <section id="hero-banner" className="relative bg-white border-b border-gray-100 overflow-hidden py-12 sm:py-16">
          {/* Subtle Background Art Elements */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-72 h-72 rounded-full bg-[#EE4D2D]/3 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-amber-500/3 blur-3xl" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Column Text */}
              <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#EE4D2D]/8 text-[#EE4D2D] rounded-full text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  Katalog Resmi Tokoku
                </div>
                
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight">
                  Cari Produk Impianmu,<br className="hidden sm:inline" /> 
                  Checkout Aman di <span className="text-[#EE4D2D]">Shopee</span>
                </h1>
                
                <p className="text-sm sm:text-base text-gray-500 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  Selamat datang di katalog interaktif kami. Kami mengurasi produk-produk berkualitas tinggi yang bisa langsung kamu pesan. Tambahkan barang ke keranjang untuk mempermudah pemesanan atau klik beli langsung untuk checkout instan melalui aplikasi Shopee.
                </p>

                {/* Hero USP Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 max-w-lg mx-auto lg:mx-0">
                  <div className="flex items-center gap-2.5 p-3 rounded-xl bg-gray-50 border border-gray-100 text-left">
                    <ShieldCheck className="w-5 h-5 text-[#EE4D2D]" />
                    <div>
                      <h4 className="text-xs font-bold text-gray-800">100% Orisinal</h4>
                      <p className="text-[10px] text-gray-400">Garansi produk asli</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2.5 p-3 rounded-xl bg-gray-50 border border-gray-100 text-left">
                    <Truck className="w-5 h-5 text-[#EE4D2D]" />
                    <div>
                      <h4 className="text-xs font-bold text-gray-800">Gratis Ongkir</h4>
                      <p className="text-[10px] text-gray-400">Gunakan voucher Shopee</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 p-3 rounded-xl bg-gray-50 border border-gray-100 text-left">
                    <CheckCircle className="w-5 h-5 text-[#EE4D2D]" />
                    <div>
                      <h4 className="text-xs font-bold text-gray-800">Transaksi Aman</h4>
                      <p className="text-[10px] text-gray-400">Sistem rekening Shopee</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column Custom Banner Card */}
              <div className="lg:col-span-5 hidden lg:block">
                <div className="relative p-6 rounded-3xl bg-gradient-to-br from-[#EE4D2D]/5 to-amber-500/5 border border-[#EE4D2D]/10 overflow-hidden shadow-xs">
                  <div className="absolute top-3 right-3 text-[#EE4D2D]/15">
                    <ShoppingBag className="w-32 h-32" />
                  </div>
                  <div className="relative space-y-4">
                    <span className="text-[11px] font-bold text-[#EE4D2D] uppercase tracking-widest">Informasi Pengiriman</span>
                    <h3 className="text-lg font-extrabold text-gray-800 leading-snug">Metode Pemesanan yang Sangat Mudah & Fleksibel</h3>
                    <p className="text-xs text-gray-500 leading-normal">
                      Katalog ini dirancang khusus untuk mempermudah pembeli. Anda dapat mengumpulkan produk yang Anda sukai dari katalog kami, lalu melakukan checkout sekaligus lewat chat WhatsApp kami, atau langsung mengunjungi toko Shopee resmi kami untuk perlindungan transaksi penuh.
                    </p>
                    
                    <div className="p-3 bg-white/80 backdrop-blur-xs rounded-xl border border-gray-100 text-xs font-semibold text-gray-700 flex items-center justify-between">
                      <span>Siap berbelanja hari ini?</span>
                      <a href="#katalog-produk" className="text-[#EE4D2D] flex items-center gap-1 hover:underline">
                        Jelajahi Produk <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Products Section */}
        <section id="katalog-produk" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">Katalog Unggulan</h2>
              <p className="text-xs sm:text-sm text-gray-400 mt-1">
                Menampilkan produk terbaik kategori <span className="text-[#EE4D2D] font-bold">{selectedCategory}</span>
                {searchQuery && ` untuk pencarian "${searchQuery}"`}
              </p>
            </div>

            {/* Active Category Tag display */}
            <div className="text-xs font-semibold text-gray-500 bg-gray-100 px-3 py-1.5 rounded-lg border border-gray-200 shrink-0 self-start sm:self-auto">
              Total: {filteredProducts.length} Produk
            </div>
          </div>

          {/* Product Cards Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 p-8 shadow-xs">
              <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center text-gray-300 mx-auto mb-4">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-gray-700 text-base mb-1">Produk tidak ditemukan</h3>
              <p className="text-xs text-gray-400 max-w-sm mx-auto mb-6">
                Mohon maaf, produk dengan pencarian atau kategori ini belum tersedia. Silakan cari dengan kata kunci lain atau hubungi admin.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('Semua');
                }}
                className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-[#EE4D2D]/5 hover:text-[#EE4D2D] hover:border-[#EE4D2D]/30 border border-transparent text-gray-700 text-xs font-bold transition-all cursor-pointer"
              >
                Reset Filter & Pencarian
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={(p) => handleAddToCart(p, 1)}
                    onSelectProduct={setSelectedProduct}
                  />
                ))}
              </AnimatePresence>
            </div>
          )}

        </section>

      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* About Column */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#EE4D2D] flex items-center justify-center text-white font-bold">
                  S
                </div>
                <span className="font-extrabold text-base text-white tracking-tight">Katalog Tokoku</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Platform katalog produk online modern yang memudahkan pembeli untuk menyaring produk favorit dan melakukan pemesanan langsung melalui toko Shopee terpercaya. Belanja lebih terarah dan aman.
              </p>
            </div>

            {/* Quick Links / Disclaimer Column */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-widest">Informasi Integrasi</h3>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EE4D2D]" />
                  Checkout direct ke halaman Shopee
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EE4D2D]" />
                  Template salin format order Shopee Chat
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EE4D2D]" />
                  Integrasi kirim pesanan otomatis via WA
                </li>
              </ul>
            </div>

            {/* Shopee Disclaimer & Disclaimer Column */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-widest">Penafian (Disclaimer)</h3>
              <p className="text-[10px] text-slate-400 leading-relaxed">
                Situs ini adalah katalog independen yang dikelola untuk mempermudah kurasi produk toko kami. Logo, nama, dan merek Shopee adalah hak cipta dari Shopee Singapore Private Limited. Transaksi diselesaikan melalui sistem resmi Shopee yang aman.
              </p>
            </div>

          </div>

          <div className="border-t border-slate-800 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <div>
              &copy; {new Date().getFullYear()} Katalog Tokoku. Terintegrasi dengan Shopee. All Rights Reserved.
            </div>
            <div className="flex items-center gap-1 text-[11px]">
              Dibuat dengan penuh dedikasi untuk kesuksesan toko online-mu <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
            </div>
          </div>
        </div>
      </footer>

      {/* --- Modals and Drawers Components --- */}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Cart Drawer Slide-over */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Admin Panel Dashboard Modal */}
      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        products={products}
        onAddProduct={handleAddProduct}
        onUpdateProduct={handleUpdateProduct}
        onDeleteProduct={handleDeleteProduct}
        onResetProducts={handleResetProducts}
      />

    </div>
  );
}
