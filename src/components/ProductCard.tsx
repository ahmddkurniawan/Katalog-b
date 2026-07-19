import React from 'react';
import { Star, ShoppingCart, ExternalLink } from 'lucide-react';
import { Product } from '../types';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
  onSelectProduct: (p: Product) => void;
  key?: string;
}

export const formatIDR = (price: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price);
};

export default function ProductCard({ product, onAddToCart, onSelectProduct }: ProductCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -4 }}
      className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col h-full"
    >
      {/* Product Image */}
      <div 
        className="relative aspect-square overflow-hidden bg-gray-50 cursor-pointer"
        onClick={() => onSelectProduct(product)}
      >
        <img
          src={product.imageUrl || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600'}
          alt={product.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Category Badge */}
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-gray-800 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider border border-gray-100/50 shadow-xs">
          {product.category}
        </span>

        {/* Rating Overlay */}
        {product.rating && (
          <div className="absolute bottom-3 left-3 bg-black/65 backdrop-blur-xs text-white text-[11px] font-semibold px-2 py-0.5 rounded-md flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{product.rating.toFixed(1)}</span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Title */}
        <h3 
          onClick={() => onSelectProduct(product)}
          className="font-semibold text-gray-800 text-sm sm:text-base line-clamp-2 leading-snug hover:text-[#EE4D2D] cursor-pointer transition-colors min-h-[40px] mb-2"
        >
          {product.title}
        </h3>

        {/* Sales Count */}
        <div className="text-xs text-gray-400 mb-2">
          {product.salesCount ? `${product.salesCount}+ terjual` : 'Produk Baru'}
        </div>

        {/* Price & Action Row */}
        <div className="mt-auto pt-3 border-t border-gray-50 flex flex-col gap-3">
          <div className="text-base sm:text-lg font-bold text-[#EE4D2D]">
            {formatIDR(product.price)}
          </div>

          <div className="grid grid-cols-2 gap-2">
            {/* Add To Cart */}
            <button
              onClick={() => onAddToCart(product)}
              className="flex items-center justify-center gap-1.5 py-2 px-3 bg-gray-50 hover:bg-[#EE4D2D]/5 text-gray-700 hover:text-[#EE4D2D] rounded-xl text-xs font-semibold border border-gray-100 hover:border-[#EE4D2D]/30 transition-all cursor-pointer"
              title="Tambah ke Keranjang"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>+Keranjang</span>
            </button>

            {/* Direct Shopee Checkout */}
            <a
              href={product.shopeeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1 py-2 px-3 bg-[#EE4D2D] hover:bg-[#d73f21] text-white rounded-xl text-xs font-bold shadow-xs shadow-[#EE4D2D]/10 hover:shadow-md hover:shadow-[#EE4D2D]/20 transition-all cursor-pointer"
            >
              <span>Beli Shopee</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
