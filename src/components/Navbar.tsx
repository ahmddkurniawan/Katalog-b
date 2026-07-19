import React from 'react';
import { ShoppingBag, Search, Settings, Tag } from 'lucide-react';
import { Category } from '../types';
import { motion } from 'motion/react';

interface NavbarProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: Category;
  setSelectedCategory: (c: Category) => void;
  cartCount: number;
  onCartOpen: () => void;
  onAdminOpen: () => void;
}

const CATEGORIES: Category[] = ['Semua', 'Fashion', 'Elektronik', 'Rumah Tangga', 'Kecantikan', 'Aksesoris'];

export default function Navbar({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  cartCount,
  onCartOpen,
  onAdminOpen,
}: NavbarProps) {
  return (
    <header id="app-header" className="sticky top-0 z-40 w-full bg-white border-b border-gray-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Nav Row */}
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#EE4D2D] to-[#FF7A5C] flex items-center justify-center text-white shadow-md shadow-[#EE4D2D]/20">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-tight text-gray-900 tracking-tight">Katalog Tokoku</span>
              <span className="text-[10px] font-semibold text-[#EE4D2D] tracking-wider uppercase">Shopee Integrated</span>
            </div>
          </div>

          {/* Search Bar - Desktop & Mobile */}
          <div className="flex-1 max-w-md mx-4 relative hidden sm:block">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Cari produk favoritmu di sini..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl bg-gray-50/50 text-sm placeholder-gray-400 focus:outline-hidden focus:ring-2 focus:ring-[#EE4D2D]/20 focus:border-[#EE4D2D] focus:bg-white transition-all"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            {/* Kelola Produk (Admin) Button */}
            <button
              onClick={onAdminOpen}
              className="flex items-center gap-2 px-3 py-2 rounded-xl border border-gray-200 text-gray-600 hover:text-[#EE4D2D] hover:border-[#EE4D2D] hover:bg-[#EE4D2D]/5 text-sm font-medium transition-all cursor-pointer"
              title="Kelola Produk & Link Shopee"
            >
              <Settings className="w-4 h-4" />
              <span className="hidden md:inline">Kelola Toko</span>
            </button>

            {/* Cart Button */}
            <button
              onClick={onCartOpen}
              className="relative p-2.5 rounded-xl border border-gray-200 text-gray-700 hover:text-[#EE4D2D] hover:border-[#EE4D2D] hover:bg-[#EE4D2D]/5 transition-all cursor-pointer"
              aria-label="Keranjang Belanja"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  key={cartCount}
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#EE4D2D] text-white text-[11px] font-bold rounded-full flex items-center justify-center shadow-md shadow-[#EE4D2D]/20"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar Row */}
        <div className="py-2 sm:hidden border-t border-gray-50">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Cari produk..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-9 pr-4 py-1.5 border border-gray-200 rounded-lg bg-gray-50/50 text-xs placeholder-gray-400 focus:outline-hidden focus:ring-2 focus:ring-[#EE4D2D]/20 focus:border-[#EE4D2D] focus:bg-white transition-all"
            />
          </div>
        </div>

        {/* Categories Bar */}
        <div className="border-t border-gray-50 py-3 overflow-x-auto scrollbar-none flex items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs text-gray-400 shrink-0 mr-1.5 font-medium">
            <Tag className="w-3.5 h-3.5 text-gray-400" />
            Kategori:
          </div>
          <div className="flex gap-2 shrink-0">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[#EE4D2D] text-white shadow-xs shadow-[#EE4D2D]/20'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </header>
  );
}
