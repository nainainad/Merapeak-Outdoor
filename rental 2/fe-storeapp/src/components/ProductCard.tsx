// C:\Users\Asus\rental\fe-storeapp\src\components\ProductCard.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isSelected?: boolean;
  onToggleSelect?: (product: Product) => void;
  showDetailButton?: boolean;
  showSelectionControls?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isSelected = false,
  onToggleSelect,
  showDetailButton = false,
  showSelectionControls = true
}) => {
  const navigate = useNavigate();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  // --- PERBAIKAN 1: Logika pemilihan dipusatkan di sini ---
  const handleToggleSelection = () => {
    // Cek stok hanya jika mencoba memilih produk baru
    if (product.stock === 0 && !isSelected) {
      alert('Maaf, produk ini sedang tidak tersedia (stok kosong). Silakan pilih produk lain atau coba lagi nanti.');
      return;
    }

    // Panggil fungsi onToggleSelect jika ada
    if (onToggleSelect) {
      onToggleSelect(product);
    }
  };

  const handleButtonClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation(); // Mencegah event 'click' menyebar ke card parent
    handleToggleSelection(); // Memanggil fungsi terpusat
  };

  const handleDetailClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation(); // Mencegah event 'click' menyebar ke card parent
    navigate(`/product/${product.id}`);
  };

  // --- PERBAIKAN 2: Card click handler yang lebih intuitif ---
  // Menghapus `e.target === e.currentTarget` agar klik di mana saja pada kartu bisa berfungsi
  const handleCardClick = () => {
    if (showSelectionControls && onToggleSelect) {
      handleToggleSelection(); // Memanggil fungsi terpusat
    }
  };

  const buttonText = isSelected ? 'Terpilih' : (product.stock === 0 ? 'Stok Kosong' : 'Pilih Produk');

  const buttonClass = `px-4 py-2 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-md text-sm ${
    product.stock === 0 && !isSelected
      ? 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-60'
      : isSelected
        ? 'bg-gradient-to-r from-gray-800 to-black text-white border-2 border-gray-600'
        : 'bg-gradient-to-r from-white to-gray-100 hover:from-gray-100 hover:to-gray-200 text-black border-2 border-black hover:border-gray-800'
  }`;

  return (
    <div
      className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border ${
        isSelected && showSelectionControls ? 'ring-4 ring-gray-400 ring-opacity-50 border-gray-400' : 'border-gray-200'
      } ${product.stock === 0 ? 'opacity-75' : ''} ${showSelectionControls ? 'cursor-pointer' : ''}`}
      onClick={handleCardClick} // Event handler utama untuk kartu
    >
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-32 sm:h-40 md:h-48 object-cover transition-transform duration-300 hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>

        <div className="absolute top-2 left-2">
          <div className={`px-3 py-1 rounded-full text-xs font-bold ${
            product.stock === 0
              ? 'bg-red-500 text-white'
              : product.stock <= 2
                ? 'bg-yellow-500 text-white'
                : 'bg-green-500 text-white'
          }`}>
            {product.stock === 0 ? 'Kosong' : `Stok: ${product.stock}`}
          </div>
        </div>

        {isSelected && onToggleSelect && showSelectionControls && (
          <div className="absolute top-2 right-2">
            <div className="bg-gradient-to-r from-gray-800 to-black text-white rounded-full w-6 h-6 flex items-center justify-center animate-pulse">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        )}

        <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded-full text-xs font-semibold">
          {formatPrice(product.price)}/hari
        </div>
      </div>

      <div className="p-3 sm:p-4 md:p-6">
        <h3 className="text-sm sm:text-base md:text-xl font-bold text-gray-800 mb-2">
          {product.name}
        </h3>

        <div className="flex items-center mb-2 text-gray-500 text-xs">
          <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          <span>Disewa {product.rentCount || 0} kali</span>
        </div>

        {product.capacity && (
          <div className="flex items-center mb-2 text-gray-600 text-xs">
            <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-3.314-2.686-6-6-6s-6 2.686-6 6v2m16 0H1" />
            </svg>
            <span>{product.capacity}</span>
          </div>
        )}

        <p className="text-gray-600 mb-3 text-xs sm:text-sm leading-relaxed line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-lg sm:text-xl md:text-2xl font-bold text-black">
              {formatPrice(product.price)}
            </span>
            <span className="text-gray-500 text-xs">per hari</span>
          </div>

          <div className="flex flex-col gap-2">
            {showDetailButton && (
              <button
                onClick={handleDetailClick}
                className="bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white px-3 py-1 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-md text-xs"
              >
                Detail
              </button>
            )}
            {showSelectionControls && onToggleSelect && (
              <button
                onClick={handleButtonClick}
                disabled={product.stock === 0 && !isSelected}
                className={buttonClass}
              >
                {buttonText}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;