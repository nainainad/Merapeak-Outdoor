import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import type { Product, OrderForm } from '../types';
import { getProductById } from '../data/products';
import Header from '../components/Header';
import Footer from '../components/Footer';
import MultiOrderForm from '../components/MultiOrderForm';
import OrderSummary from '../components/OrderSummary';

type DetailView = 'detail' | 'order-form' | 'order-summary';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const [currentView, setCurrentView] = useState<DetailView>('detail');
  const [orderData, setOrderData] = useState<OrderForm | null>(null);
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load selected products from navigation state
  useEffect(() => {
    const navigationState = location.state as any;
    if (navigationState?.selectedProducts) {
      setSelectedProducts(navigationState.selectedProducts);
    }
  }, [location.state]);

  // Load product data from API
  useEffect(() => {
    const loadProduct = async () => {
      if (!id) {
        setError('ID produk tidak valid');
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const productData = await getProductById(parseInt(id));
        if (productData) {
          setProduct(productData);
        } else {
          setError('Produk tidak ditemukan');
        }
      } catch (err) {
        console.error('Error loading product:', err);
        setError('Gagal memuat data produk');
      } finally {
        setIsLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleToggleProduct = (productToToggle: Product) => {
    if (productToToggle.stock === 0 && !isProductSelected(productToToggle)) {
      alert('Maaf, produk ini sedang tidak tersedia (stok kosong).');
      return;
    }

    setSelectedProducts(prev => {
      const exists = prev.find(p => p.id === productToToggle.id);
      return exists 
        ? prev.filter(p => p.id !== productToToggle.id)
        : [...prev, productToToggle];
    });
  };

  const isProductSelected = (productToCheck: Product) => {
    return selectedProducts.some(p => p.id === productToCheck.id);
  };

  const handleOrder = () => {
    if (selectedProducts.length > 0) {
      setCurrentView('order-form');
    } else {
      alert('Silakan pilih minimal 1 produk untuk melanjutkan!');
    }
  };

  const handleViewCatalog = () => {
    navigate('/catalog', { 
      state: { 
        selectedProducts: selectedProducts
      } 
    });
  };

  const handleProceedToSummary = (formData: OrderForm) => {
    setOrderData(formData);
    setCurrentView('order-summary');
  };

  const handleBackToForm = () => {
    setCurrentView('order-form');
  };

  const handleConfirmOrder = () => {
    setOrderData(null);
    setSelectedProducts([]);
    setCurrentView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseForm = () => {
    setCurrentView('detail');
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="bg-white rounded-3xl p-12 shadow-xl border border-gray-200 max-w-md mx-auto">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-300 border-t-black mx-auto mb-6"></div>
            <h3 className="text-2xl font-bold text-gray-700 mb-3">Memuat Produk...</h3>
            <p className="text-gray-500">Mengambil detail produk dari server</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // Error or product not found state
  if (error || !product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="bg-white rounded-3xl p-12 shadow-xl border border-red-200 max-w-md mx-auto">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-800 mb-4">
              {error || 'Produk Tidak Ditemukan'}
            </h1>
            <p className="text-gray-600 mb-8 leading-relaxed">
              {error ? 'Terjadi kesalahan saat memuat produk.' : 'Produk yang Anda cari tidak tersedia atau mungkin sudah tidak ada.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => window.location.reload()}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-2xl font-semibold transition-all duration-300"
              >
                Coba Lagi
              </button>
              <button 
                onClick={() => navigate('/catalog')}
                className="bg-gradient-to-r from-black to-gray-800 hover:from-gray-800 hover:to-black text-white px-6 py-3 rounded-2xl font-semibold transition-all duration-300"
              >
                Kembali ke Katalog
              </button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <Header />
      
      <main>
        {/* Breadcrumb */}
        <section className="bg-white py-6 border-b border-gray-200 shadow-sm">
          <div className="container mx-auto px-4">
            <div className="flex items-center space-x-3 text-sm text-gray-600">
              <button onClick={() => navigate('/')} className="hover:text-black transition-colors font-medium">
                Beranda
              </button>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
              <button onClick={() => navigate('/catalog')} className="hover:text-black transition-colors font-medium">
                Katalog
              </button>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
              <span className="text-gray-800 font-semibold">{product.name}</span>
            </div>
          </div>
        </section>

        {/* Product Detail */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Product Image */}
              <div className="space-y-6">
                <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl border border-gray-200 relative">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Stock Badge */}
                  <div className="absolute top-4 left-4">
                    <div className={`px-4 py-2 rounded-full text-sm font-bold ${
                      product.stock === 0 
                        ? 'bg-red-500 text-white' 
                        : product.stock <= 2 
                          ? 'bg-yellow-500 text-white' 
                          : 'bg-green-500 text-white'
                    }`}>
                      {product.stock === 0 ? 'Stok Kosong' : `Stok: ${product.stock} tersedia`}
                    </div>
                  </div>

                  {/* Selection Toggle Button */}
                  <div className="absolute top-4 right-4">
                    <button
                      onClick={() => handleToggleProduct(product)}
                      disabled={product.stock === 0 && !isProductSelected(product)}
                      className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                        isProductSelected(product)
                          ? 'bg-black text-white'
                          : product.stock === 0
                            ? 'bg-gray-400 text-white cursor-not-allowed'
                            : 'bg-white text-black hover:bg-gray-100'
                      }`}
                    >
                      {isProductSelected(product) ? '✓ Terpilih' : 'Pilih'}
                    </button>
                  </div>
                </div>
                
                {/* Additional Info Cards */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl text-center shadow-lg border border-gray-100">
                    <div className="text-3xl font-bold text-black mb-1">{product.rentCount}x</div>
                    <div className="text-sm text-gray-700 font-medium">Sudah Disewa</div>
                  </div>
                  <div className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl text-center shadow-lg border border-gray-100">
                    <div className="text-3xl font-bold text-black mb-1">★ 4.8</div>
                    <div className="text-sm text-gray-700 font-medium">Rating</div>
                  </div>
                </div>
              </div>

              {/* Product Info */}
              <div className="space-y-8">
                <div>
                  <div className="flex items-center space-x-3 mb-4">
                    <span className="bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 text-sm font-semibold px-4 py-2 rounded-full shadow-sm">
                      {product.category}
                    </span>
                    <span className="text-gray-400">•</span>
                    <span className="text-sm text-gray-600 font-medium">
                      Disewa {product.rentCount} kali
                    </span>
                  </div>
                  
                  <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 leading-tight">
                    {product.name}
                  </h1>
                  
                  {product.capacity && (
                    <div className="flex items-center mb-6 text-gray-700 bg-gray-50 px-4 py-3 rounded-xl border border-gray-200">
                      <svg className="w-6 h-6 mr-3 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-3.314-2.686-6-6-6s-6 2.686-6 6v2m16 0H1" />
                      </svg>
                      <span className="font-semibold">Kapasitas: {product.capacity}</span>
                    </div>
                  )}

                  <div className="mb-8 bg-gradient-to-r from-gray-50 to-gray-100 p-6 rounded-2xl border border-gray-200">
                    <div className="text-5xl font-bold text-black mb-2">
                      {formatPrice(product.price)}
                      <span className="text-xl text-gray-600 font-normal"> / hari</span>
                    </div>
                    <p className="text-gray-600">Harga sudah termasuk perawatan dan pembersihan</p>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
                  <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                    <svg className="w-6 h-6 mr-3 text-black" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clipRule="evenodd" />
                    </svg>
                    Deskripsi
                  </h2>
                  <p className="text-gray-700 mb-4 text-lg leading-relaxed">{product.description}</p>
                  <p className="text-gray-600 leading-relaxed">{product.detailDescription}</p>
                </div>

                {/* Selection Summary */}
                {selectedProducts.length > 0 && (
                  <div className="bg-gradient-to-r from-black to-gray-900 text-white p-6 rounded-2xl shadow-xl">
                    <div className="flex items-center space-x-3 mb-4">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="font-bold text-lg">
                        {selectedProducts.length} produk terpilih
                      </span>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {selectedProducts.map(selectedProduct => (
                        <div 
                          key={selectedProduct.id}
                          className="bg-white/20 text-white px-3 py-2 rounded-full text-sm font-medium flex items-center space-x-2"
                        >
                          <span>{selectedProduct.name}</span>
                          <button
                            onClick={() => handleToggleProduct(selectedProduct)}
                            className="text-white/80 hover:text-white transition-colors ml-2 font-bold"
                            title="Hapus dari pilihan"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                    
                    <button
                      onClick={handleOrder}
                      className="w-full bg-white text-black px-6 py-3 rounded-xl font-bold transition-all duration-300 hover:bg-gray-100"
                    >
                      Lanjut Booking ({selectedProducts.length} produk)
                    </button>
                  </div>
                )}
                
                {/* Button Lihat Produk Lainnya */}
                <button
                  onClick={handleViewCatalog}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 shadow-xl flex items-center justify-center"
                >
                  <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                  Lihat Produk Lainnya {selectedProducts.length > 0 && `(${selectedProducts.length} terpilih)`}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Modals */}
      {currentView === 'order-form' && (
        <MultiOrderForm 
          selectedProducts={selectedProducts}
          onClose={handleCloseForm}
          onProceedToSummary={handleProceedToSummary}
        />
      )}

      {currentView === 'order-summary' && orderData && (
        <OrderSummary 
          orderData={orderData}
          onBack={handleBackToForm}
          onConfirm={handleConfirmOrder}
        />
      )}
    </div>
  );
};

export default ProductDetailPage;