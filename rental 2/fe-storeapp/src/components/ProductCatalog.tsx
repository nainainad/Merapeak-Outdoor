// C:\Users\Asus\rental\fe-storeapp\src\components\ProductCatalog.tsx
import React, { useState, useEffect } from 'react';
import type { Product } from '../types';
import { getProducts } from '../data/products';
import ProductCard from './ProductCard';

interface ProductCatalogProps {
  selectedProducts: Product[];
  onToggleProduct: (product: Product) => void;
  onProceedToOrder: () => void;
  isFullCatalog?: boolean;
  showLimitedProducts?: boolean;
  showSelectionControls?: boolean;
}

const ProductCatalog: React.FC<ProductCatalogProps> = ({
  selectedProducts,
  onToggleProduct,
  onProceedToOrder,
  isFullCatalog = false,
  showLimitedProducts = false,
  showSelectionControls = true
}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProducts = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const productsData = await getProducts();
        setProducts(productsData);
      } catch (err) {
        console.error('Error loading products:', err);
        setError('Gagal memuat produk');
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, []);

  const isProductSelected = (product: Product) => {
    return selectedProducts.some(p => p.id === product.id);
  };

  const displayProducts = showLimitedProducts ? products.slice(0, 8) : products;

  if (isLoading) {
    return (
      <section id="products" className="py-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Produk Tersedia
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Memuat produk berkualitas tinggi untuk petualangan camping Anda
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
            {[...Array(8)].map((_, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden animate-pulse">
                <div className="aspect-square bg-gray-300"></div>
                <div className="p-6 space-y-3">
                  <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-300 rounded w-full"></div>
                  <div className="h-3 bg-gray-300 rounded w-1/2"></div>
                  <div className="h-8 bg-gray-300 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="products" className="py-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="bg-white rounded-3xl p-12 shadow-xl border border-red-200 max-w-md mx-auto">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-700 mb-3">Gagal Memuat Produk</h3>
              <p className="text-gray-500 mb-6">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="bg-gradient-to-r from-black to-gray-800 hover:from-gray-800 hover:to-black text-white px-6 py-3 rounded-2xl font-semibold transition-all duration-300"
              >
                Coba Lagi
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (products.length === 0) {
    return (
      <section id="products" className="py-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="bg-white rounded-3xl p-12 shadow-xl border border-gray-200 max-w-md mx-auto">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2 2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 009.586 13H7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-700 mb-3">Belum Ada Produk</h3>
              <p className="text-gray-500">Produk sedang dalam proses penambahan. Silakan kembali lagi nanti.</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="products" className="py-16 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            {isFullCatalog ? 'Semua Produk' : 'Produk Unggulan'}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Peralatan berkualitas tinggi untuk petualangan camping yang tak terlupakan.
            Semua produk telah teruji dan siap menemani perjalanan Anda.
          </p>
        </div>

        {/* Selection Info */}
        {showSelectionControls && selectedProducts.length > 0 && (
          <div className="mb-8 text-center">
            <div className="inline-flex items-center bg-gradient-to-r from-black to-gray-800 text-white px-6 py-3 rounded-full shadow-lg">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span className="font-semibold">{selectedProducts.length} produk terpilih</span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8 mb-12">
          {displayProducts.map((product) => (
            <div
              key={product.id}
              className="group transform transition-all duration-300 hover:-translate-y-2"
            >
              <ProductCard
                product={product}
                isSelected={isProductSelected(product)}
                onToggleSelect={onToggleProduct}
                showDetailButton={true}
                showSelectionControls={showSelectionControls}
              />
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="text-center space-y-4">
          {showSelectionControls && selectedProducts.length > 0 && (
            <button
              onClick={onProceedToOrder}
              className="bg-gradient-to-r from-black to-gray-800 hover:from-gray-800 hover:to-black text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl mr-4"
            >
              Lanjut Pesan ({selectedProducts.length} produk)
            </button>
          )}

          {showLimitedProducts && !isFullCatalog && (
            <a
              href="/catalog"
              className="inline-block bg-white border-2 border-black text-black px-8 py-4 rounded-2xl font-bold text-lg hover:bg-black hover:text-white transition-all duration-300 shadow-lg"
            >
              Lihat Semua Produk
            </a>
          )}
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-white rounded-3xl p-8 shadow-xl border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-black mb-2">{products.length}+</div>
              <div className="text-gray-600 font-semibold">Produk Tersedia</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-black mb-2">500+</div>
              <div className="text-gray-600 font-semibold">Customer Puas</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-black mb-2">4.8★</div>
              <div className="text-gray-600 font-semibold">Rating Rata-rata</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductCatalog;