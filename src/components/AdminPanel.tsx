import React, { useState } from 'react';
import { X, Plus, Edit2, Trash2, RotateCcw, AlertCircle, Save, Sparkles } from 'lucide-react';
import { Product, Category } from '../types';
import { formatIDR } from './ProductCard';
import { motion, AnimatePresence } from 'motion/react';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onAddProduct: (p: Product) => void;
  onUpdateProduct: (p: Product) => void;
  onDeleteProduct: (id: string) => void;
  onResetProducts: () => void;
}

const CATEGORIES: Category[] = ['Fashion', 'Elektronik', 'Rumah Tangga', 'Kecantikan', 'Aksesoris'];

const DEFAULT_FORM_STATE = {
  title: '',
  price: 0,
  category: 'Fashion' as Category,
  imageUrl: '',
  shopeeUrl: '',
  description: '',
  rating: 4.8,
  salesCount: 100,
};

export default function AdminPanel({
  isOpen,
  onClose,
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onResetProducts,
}: AdminPanelProps) {
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState(DEFAULT_FORM_STATE);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  if (!isOpen) return null;

  const handleEditClick = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      title: product.title,
      price: product.price,
      category: product.category as Category,
      imageUrl: product.imageUrl,
      shopeeUrl: product.shopeeUrl,
      description: product.description,
      rating: product.rating || 4.8,
      salesCount: product.salesCount || 100,
    });
    setErrorMessage('');
    setSuccessMessage('');
  };

  const handleCancelEdit = () => {
    setEditingProduct(null);
    setFormData(DEFAULT_FORM_STATE);
    setErrorMessage('');
    setSuccessMessage('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    // Validation
    if (!formData.title || !formData.imageUrl || !formData.shopeeUrl || !formData.description) {
      setErrorMessage('Semua bidang (kecuali rating & penjualan) wajib diisi.');
      return;
    }

    if (formData.price <= 0) {
      setErrorMessage('Harga produk harus lebih besar dari Rp 0.');
      return;
    }

    if (!formData.shopeeUrl.startsWith('http://') && !formData.shopeeUrl.startsWith('https://')) {
      setErrorMessage('Link Shopee harus diawali dengan http:// atau https://');
      return;
    }

    if (editingProduct) {
      // Update
      const updated: Product = {
        ...editingProduct,
        title: formData.title,
        price: Number(formData.price),
        category: formData.category,
        imageUrl: formData.imageUrl,
        shopeeUrl: formData.shopeeUrl,
        description: formData.description,
        rating: Number(formData.rating),
        salesCount: Number(formData.salesCount),
      };
      onUpdateProduct(updated);
      setSuccessMessage('Produk berhasil diperbarui!');
      setTimeout(() => {
        handleCancelEdit();
      }, 1200);
    } else {
      // Add New
      const newProduct: Product = {
        id: `prod-${Date.now()}`,
        title: formData.title,
        price: Number(formData.price),
        category: formData.category,
        imageUrl: formData.imageUrl,
        shopeeUrl: formData.shopeeUrl,
        description: formData.description,
        isAvailable: true,
        rating: Number(formData.rating),
        salesCount: Number(formData.salesCount),
      };
      onAddProduct(newProduct);
      setSuccessMessage('Produk baru berhasil ditambahkan!');
      setFormData(DEFAULT_FORM_STATE);
      setTimeout(() => {
        setSuccessMessage('');
      }, 3000);
    }
  };

  const handleUsePlaceholderImage = () => {
    const placeholders = [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80', // watch
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&auto=format&fit=crop&q=80', // glasses
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80', // headphones
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80', // shoe
    ];
    const random = placeholders[Math.floor(Math.random() * placeholders.length)];
    setFormData(prev => ({ ...prev, imageUrl: random }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <div onClick={onClose} className="fixed inset-0 bg-black/60 backdrop-blur-xs" />

      {/* Modal Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative bg-white rounded-3xl overflow-hidden shadow-2xl max-w-5xl w-full max-h-[90vh] flex flex-col md:flex-row z-10"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-1.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-800 transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Form Section */}
        <div className="md:w-1/2 p-6 sm:p-8 border-b md:border-b-0 md:border-r border-gray-150 overflow-y-auto max-h-[45vh] md:max-h-none">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-[#EE4D2D] text-white flex items-center justify-center">
              <Plus className="w-4 h-4" />
            </div>
            <h3 className="font-extrabold text-lg text-gray-900">
              {editingProduct ? 'Edit Informasi Produk' : 'Tambah Produk Baru'}
            </h3>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Title */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Nama Produk</label>
              <input
                type="text"
                placeholder="Contoh: Baju Kemeja Flanel Slimfit"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm placeholder-gray-400 focus:outline-hidden focus:ring-2 focus:ring-[#EE4D2D]/20 focus:border-[#EE4D2D] transition-all"
              />
            </div>

            {/* Price & Category */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Harga (IDR)</label>
                <input
                  type="number"
                  placeholder="Rp"
                  value={formData.price || ''}
                  onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                  className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm placeholder-gray-400 focus:outline-hidden focus:ring-2 focus:ring-[#EE4D2D]/20 focus:border-[#EE4D2D] transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Kategori</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as Category })}
                  className="w-full px-3.5 py-2 border border-gray-200 rounded-xl bg-white text-sm focus:outline-hidden focus:ring-2 focus:ring-[#EE4D2D]/20 focus:border-[#EE4D2D] transition-all"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Image URL & Placeholder generator */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">URL Gambar Produk</label>
                <button
                  type="button"
                  onClick={handleUsePlaceholderImage}
                  className="flex items-center gap-1 text-[11px] font-bold text-[#EE4D2D] hover:underline"
                >
                  <Sparkles className="w-3 h-3" />
                  Gunakan Contoh Gambar
                </button>
              </div>
              <input
                type="text"
                placeholder="https://images.unsplash.com/..."
                value={formData.imageUrl}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm placeholder-gray-400 focus:outline-hidden focus:ring-2 focus:ring-[#EE4D2D]/20 focus:border-[#EE4D2D] transition-all"
              />
            </div>

            {/* Shopee URL */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Link Shopee Produk / Toko</label>
              <input
                type="text"
                placeholder="https://shopee.co.id/Nama-Produk-i.shopid.prodid"
                value={formData.shopeeUrl}
                onChange={(e) => setFormData({ ...formData, shopeeUrl: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm placeholder-gray-400 focus:outline-hidden focus:ring-2 focus:ring-[#EE4D2D]/20 focus:border-[#EE4D2D] transition-all"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Deskripsi Produk</label>
              <textarea
                placeholder="Tuliskan spesifikasi produk, bahan, ukuran, dan detail penting lainnya secara lengkap..."
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm placeholder-gray-400 focus:outline-hidden focus:ring-2 focus:ring-[#EE4D2D]/20 focus:border-[#EE4D2D] transition-all"
              />
            </div>

            {/* Error / Success Message */}
            {errorMessage && (
              <div className="flex items-start gap-2 text-rose-600 bg-rose-50 p-3 rounded-xl text-xs font-semibold border border-rose-100">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}
            {successMessage && (
              <div className="flex items-start gap-2 text-emerald-600 bg-emerald-50 p-3 rounded-xl text-xs font-semibold border border-emerald-100">
                <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{successMessage}</span>
              </div>
            )}

            {/* Action buttons for form */}
            <div className="flex gap-2.5 pt-2">
              {editingProduct && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="flex-1 py-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-bold transition-all cursor-pointer"
                >
                  Batal Edit
                </button>
              )}
              <button
                type="submit"
                className="flex-2 py-2.5 rounded-xl bg-[#EE4D2D] hover:bg-[#d73f21] text-white text-xs font-extrabold flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>{editingProduct ? 'Simpan Perubahan' : 'Tambahkan Ke Katalog'}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Existing Products List Dashboard */}
        <div className="md:w-1/2 p-6 sm:p-8 flex flex-col overflow-y-auto max-h-[45vh] md:max-h-none">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-extrabold text-lg text-gray-900 flex items-center gap-2">
              <span>Daftar Produk ({products.length})</span>
            </h3>
            
            {/* Reset Button */}
            <button
              onClick={() => {
                if (window.confirm('Apakah Anda yakin ingin menyetel ulang katalog ke daftar bawaan? Semua modifikasi Anda akan terhapus.')) {
                  onResetProducts();
                }
              }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-bold text-gray-500 hover:text-[#EE4D2D] border border-gray-200 hover:border-[#EE4D2D]/30 hover:bg-[#EE4D2D]/3 rounded-lg transition-all cursor-pointer"
              title="Reset ke Produk Bawaan"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          <p className="text-[11px] text-gray-500 mb-4 leading-normal">
            Di bawah ini adalah semua produk yang saat ini muncul di katalog halaman utama. Anda dapat mengedit detail atau menghapusnya kapan saja.
          </p>

          <div className="space-y-3 flex-grow overflow-y-auto max-h-[300px] md:max-h-[380px] pr-1">
            {products.length === 0 ? (
              <div className="text-center py-10 border border-dashed border-gray-200 rounded-2xl bg-gray-50 text-gray-400">
                <AlertCircle className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                <p className="text-xs">Belum ada produk di katalog Anda.</p>
              </div>
            ) : (
              products.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between gap-3 p-2.5 rounded-xl border border-gray-100 hover:border-gray-200 hover:bg-gray-50/50 transition-all"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={p.imageUrl}
                      alt={p.title}
                      referrerPolicy="no-referrer"
                      className="w-11 h-11 rounded-lg object-cover bg-gray-50 shrink-0 border border-gray-100"
                    />
                    <div className="min-w-0">
                      <h4 className="font-bold text-gray-800 text-xs truncate max-w-[150px] sm:max-w-[200px]">
                        {p.title}
                      </h4>
                      <div className="flex items-center gap-2 text-[10px] text-gray-500 font-medium mt-0.5">
                        <span className="text-[#EE4D2D] font-bold">{formatIDR(p.price)}</span>
                        <span>•</span>
                        <span>{p.category}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleEditClick(p)}
                      className="p-1.5 text-gray-500 hover:text-amber-500 hover:bg-amber-50 rounded-lg transition-all cursor-pointer"
                      title="Edit Detail"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm(`Hapus "${p.title}" dari katalog?`)) {
                          onDeleteProduct(p.id);
                        }
                      }}
                      className="p-1.5 text-gray-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all cursor-pointer"
                      title="Hapus"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
