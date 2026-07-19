import React, { useState } from 'react';
import { X, Star, ShoppingCart, ExternalLink, Share2, Copy, Check } from 'lucide-react';
import { Product } from '../types';
import { formatIDR } from './ProductCard';
import { motion, AnimatePresence } from 'motion/react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (p: Product, quantity: number) => void;
}

export default function ProductDetailModal({ product, onClose, onAddToCart }: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [copied, setCopied] = useState(false);

  if (!product) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(product.shopeeUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-xs"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="relative bg-white rounded-3xl overflow-hidden shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col md:flex-row z-10"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 backdrop-blur-xs border border-gray-100 text-gray-700 hover:text-[#EE4D2D] hover:bg-white shadow-xs transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Column: Image */}
          <div className="md:w-1/2 aspect-square md:aspect-auto md:h-full max-h-[40vh] md:max-h-none overflow-hidden bg-gray-50">
            <img
              src={product.imageUrl || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600'}
              alt={product.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Column: Information */}
          <div className="md:w-1/2 p-6 sm:p-8 flex flex-col overflow-y-auto max-h-[50vh] md:max-h-[90vh]">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-[#EE4D2D]/10 text-[#EE4D2D] text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                {product.category}
              </span>
              <span className="text-xs text-gray-400">
                {product.salesCount ? `${product.salesCount}+ Terjual` : 'Produk Baru'}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug mb-3">
              {product.title}
            </h2>

            {/* Ratings & Price */}
            <div className="flex items-center gap-4 mb-4 pb-4 border-b border-gray-100">
              {product.rating && (
                <div className="flex items-center gap-1 bg-amber-50 text-amber-700 px-2.5 py-1 rounded-lg text-sm font-bold">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{product.rating.toFixed(1)}</span>
                </div>
              )}
              <div className="text-2xl font-extrabold text-[#EE4D2D]">
                {formatIDR(product.price)}
              </div>
            </div>

            {/* Description */}
            <div className="mb-6 flex-grow">
              <h4 className="font-bold text-gray-800 text-sm mb-2">Deskripsi Produk</h4>
              <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">
                {product.description}
              </p>
            </div>

            {/* Actions Panel */}
            <div className="space-y-4 pt-4 border-t border-gray-100 mt-auto">
              {/* Quantity Selector */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-700">Jumlah Pembelian:</span>
                <div className="flex items-center gap-1 border border-gray-200 rounded-xl p-1 bg-gray-50">
                  <button
                    disabled={quantity <= 1}
                    onClick={() => setQuantity(prev => prev - 1)}
                    className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-gray-600 hover:bg-white disabled:opacity-40 disabled:hover:bg-transparent transition-all cursor-pointer"
                  >
                    -
                  </button>
                  <span className="w-10 text-center font-bold text-sm text-gray-800">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(prev => prev + 1)}
                    className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-gray-600 hover:bg-white transition-all cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Add to Cart */}
                <button
                  onClick={handleAddToCart}
                  className="flex items-center justify-center gap-2 py-3 px-4 bg-gray-100 hover:bg-[#EE4D2D]/10 text-gray-800 hover:text-[#EE4D2D] rounded-xl font-semibold border border-transparent hover:border-[#EE4D2D]/20 transition-all cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>+ Keranjang</span>
                </button>

                {/* Direct Shopee */}
                <a
                  href={product.shopeeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 px-4 bg-[#EE4D2D] hover:bg-[#d73f21] text-white rounded-xl font-bold shadow-md shadow-[#EE4D2D]/25 transition-all cursor-pointer"
                >
                  <span>Beli Sekarang di Shopee</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              {/* Share & Copy Row */}
              <div className="flex items-center justify-between gap-2 pt-2 text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <Share2 className="w-3.5 h-3.5" />
                  Bagikan link produk:
                </span>
                <button
                  onClick={handleCopyLink}
                  className="flex items-center gap-1 py-1.5 px-3 rounded-lg bg-gray-50 hover:bg-gray-100 hover:text-[#EE4D2D] font-medium transition-all cursor-pointer border border-gray-100"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="text-emerald-600">Disalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Salin Link Shopee</span>
                    </>
                  )}
                </button>
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
