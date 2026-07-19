import React, { useState } from 'react';
import { X, Trash2, ShoppingCart, ExternalLink, MessageSquare, Copy, Check, Send } from 'lucide-react';
import { CartItem } from '../types';
import { formatIDR } from './ProductCard';
import { motion, AnimatePresence } from 'motion/react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [activeCheckoutTab, setActiveCheckoutTab] = useState<'shopee-direct' | 'shopee-chat' | 'whatsapp'>('shopee-direct');
  const [copied, setCopied] = useState(false);
  
  if (!isOpen) return null;

  const totalPrice = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  // Generates formatted text for Shopee Chat or WhatsApp order
  const generateOrderText = () => {
    let text = `*FORMAT ORDER - KATALOG TOKOKU*\n`;
    text += `-----------------------------------\n`;
    cartItems.forEach((item, index) => {
      text += `${index + 1}. ${item.product.title}\n`;
      text += `   Jumlah: ${item.quantity}x | Harga: ${formatIDR(item.product.price)}\n`;
      text += `   Link Shopee: ${item.product.shopeeUrl}\n\n`;
    });
    text += `-----------------------------------\n`;
    text += `*Total Belanja:* ${formatIDR(totalPrice)}\n\n`;
    text += `Halo Kak, saya tertarik membeli produk di atas melalui Shopee. Mohon bantuannya untuk proses selanjutnya. Terima kasih!`;
    return text;
  };

  const handleCopyOrder = () => {
    navigator.clipboard.writeText(generateOrderText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsAppOrder = () => {
    const text = encodeURIComponent(generateOrderText());
    // Fallback default admin WhatsApp number
    const whatsappNumber = '628123456789'; 
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/50 backdrop-blur-xs"
        />

        {/* Drawer Container */}
        <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="w-screen max-w-md bg-white flex flex-col shadow-2xl h-full"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-[#EE4D2D]/10 text-[#EE4D2D]">
                  <ShoppingCart className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-gray-900">Keranjang Belanja</h2>
                  <p className="text-xs text-gray-500">{cartItems.length} Produk Terpilih</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all cursor-pointer"
              >
                <X className="w-5.5 h-5.5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6">
                  <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center text-gray-300 mb-4">
                    <ShoppingCart className="w-8 h-8" />
                  </div>
                  <h3 className="font-semibold text-gray-700 text-sm mb-1">Keranjang masih kosong</h3>
                  <p className="text-xs text-gray-400 max-w-xs">
                    Jelajahi katalog kami dan tambahkan produk yang kamu inginkan ke keranjang belanja!
                  </p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <motion.div
                    key={item.product.id}
                    layout
                    className="flex gap-3 p-3 rounded-xl border border-gray-100 shadow-2xs hover:border-gray-200/80 transition-all"
                  >
                    {/* Item Image */}
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-50 shrink-0">
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Item details */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <h4 className="font-semibold text-gray-800 text-xs sm:text-sm truncate">
                          {item.product.title}
                        </h4>
                        <div className="text-xs text-[#EE4D2D] font-bold mt-0.5">
                          {formatIDR(item.product.price)}
                        </div>
                      </div>

                      {/* Quantity & Delete Controls */}
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50 p-0.5">
                          <button
                            disabled={item.quantity <= 1}
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                            className="w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold text-gray-500 hover:bg-white disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer"
                          >
                            -
                          </button>
                          <span className="w-8 text-center text-xs font-bold text-gray-700">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                            className="w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold text-gray-500 hover:bg-white cursor-pointer"
                          >
                            +
                          </button>
                        </div>

                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-rose-500 hover:bg-rose-50 transition-all cursor-pointer"
                          title="Hapus Produk"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Checkout Options Panel (Visible only if cart has items) */}
            {cartItems.length > 0 && (
              <div className="border-t border-gray-100 bg-gray-50 p-5 space-y-4">
                {/* Total */}
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-600">Total Belanja ({cartItems.length} barang):</span>
                  <span className="text-lg font-extrabold text-[#EE4D2D]">
                    {formatIDR(totalPrice)}
                  </span>
                </div>

                {/* Tab buttons for different Shopee integrations */}
                <div className="grid grid-cols-3 gap-1 bg-gray-200/70 rounded-xl p-1 text-[11px] font-bold text-gray-600">
                  <button
                    onClick={() => setActiveCheckoutTab('shopee-direct')}
                    className={`py-1.5 px-1 rounded-lg text-center transition-all cursor-pointer ${
                      activeCheckoutTab === 'shopee-direct' ? 'bg-white text-[#EE4D2D] shadow-xs' : 'hover:bg-white/40'
                    }`}
                  >
                    Beli Langsung
                  </button>
                  <button
                    onClick={() => setActiveCheckoutTab('shopee-chat')}
                    className={`py-1.5 px-1 rounded-lg text-center transition-all cursor-pointer ${
                      activeCheckoutTab === 'shopee-chat' ? 'bg-white text-[#EE4D2D] shadow-xs' : 'hover:bg-white/40'
                    }`}
                  >
                    Shopee Chat
                  </button>
                  <button
                    onClick={() => setActiveCheckoutTab('whatsapp')}
                    className={`py-1.5 px-1 rounded-lg text-center transition-all cursor-pointer ${
                      activeCheckoutTab === 'whatsapp' ? 'bg-white text-[#EE4D2D] shadow-xs' : 'hover:bg-white/40'
                    }`}
                  >
                    WhatsApp
                  </button>
                </div>

                {/* Selected Tab Content */}
                <div className="bg-white rounded-xl border border-gray-150 p-3.5 space-y-3">
                  {activeCheckoutTab === 'shopee-direct' && (
                    <div className="space-y-2.5">
                      <p className="text-[11px] text-gray-500 leading-normal">
                        Silakan klik tombol di bawah untuk membuka halaman produk langsung di Shopee dan melakukan checkout.
                      </p>
                      <div className="space-y-1.5 max-h-[140px] overflow-y-auto pr-1">
                        {cartItems.map((item) => (
                          <a
                            key={item.product.id}
                            href={item.product.shopeeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-2 rounded-lg border border-gray-100 hover:border-[#EE4D2D]/30 hover:bg-[#EE4D2D]/3 text-xs text-gray-700 font-semibold transition-all"
                          >
                            <span className="truncate max-w-[180px]">{item.product.title} ({item.quantity}x)</span>
                            <span className="text-[#EE4D2D] flex items-center gap-1 shrink-0 font-bold">
                              Beli di Shopee <ExternalLink className="w-3 h-3" />
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeCheckoutTab === 'shopee-chat' && (
                    <div className="space-y-3">
                      <p className="text-[11px] text-gray-500 leading-normal">
                        Salin format pesanan ini dan kirimkan ke chat toko kami di Shopee untuk proses checkout manual oleh admin.
                      </p>
                      <button
                        onClick={handleCopyOrder}
                        className={`w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          copied
                            ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                            : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                        }`}
                      >
                        {copied ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>Format Pesanan Disalin!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            <span>Salin Format Pesanan</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  {activeCheckoutTab === 'whatsapp' && (
                    <div className="space-y-3">
                      <p className="text-[11px] text-gray-500 leading-normal">
                        Kirimkan format order berisi daftar belanjaan ini beserta link Shopee langsung ke WhatsApp admin untuk pemesanan cepat.
                      </p>
                      <button
                        onClick={handleWhatsAppOrder}
                        className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs transition-all cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        <span>Kirim Order ke WhatsApp</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Empty Cart Button */}
                <button
                  onClick={onClearCart}
                  className="w-full text-center py-2 text-xs font-medium text-gray-400 hover:text-rose-500 transition-colors cursor-pointer"
                >
                  Kosongkan Semua Keranjang
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
