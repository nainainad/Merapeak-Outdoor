import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Product, OrderForm, SelectedProduct } from '../types';
import { getProducts } from '../data/products';
import ApiService from '../services/api';
import Sidebar from '../components/common/Sidebar';
import Header from '../components/common/Header';
import { DashboardProvider } from '../components/dashboard/DashboardContext';

const ManualOrderPage: React.FC = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
  const [productDetails, setProductDetails] = useState<{[key: number]: {quantity: number; duration: number}}>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Customer form data
  const [formData, setFormData] = useState({
    namaLengkap: '',
    email: '',
    noTelepon: '',
    alamat: '',
    tanggalAmbil: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0], // Tomorrow
    jamAmbil: '09:00',
  });

  const [errors, setErrors] = useState<{[key: string]: string}>({});

  useEffect(() => {
    const loadProducts = async () => {
      setIsLoading(true);
      try {
        const productsData = await getProducts();
        setProducts(productsData);
      } catch (err) {
        console.error('Error loading products:', err);
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, []);

  const handleProductToggle = (product: Product) => {
    setSelectedProducts(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) {
        // Remove product
        const newSelected = prev.filter(p => p.id !== product.id);
        // Remove from productDetails
        const newDetails = { ...productDetails };
        delete newDetails[product.id];
        setProductDetails(newDetails);
        return newSelected;
      } else {
        // Add product
        setProductDetails(prev => ({
          ...prev,
          [product.id]: { quantity: 1, duration: 1 }
        }));
        return [...prev, product];
      }
    });
  };

  const handleProductDetailChange = (productId: number, field: 'quantity' | 'duration', value: number) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    if (field === 'quantity' && value > product.stock) {
      alert(`Jumlah yang dipilih melebihi stok tersedia (${product.stock})`);
      return;
    }

    if (field === 'duration' && value > 3) {
      alert('Durasi sewa maksimal 3 hari');
      return;
    }

    if (value < 1) return;

    setProductDetails(prev => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        [field]: value
      }
    }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.namaLengkap.trim()) {
      newErrors.namaLengkap = 'Nama lengkap wajib diisi';
    }

    if (!formData.email || !formData.email.trim()) {
      newErrors.email = 'Email wajib diisi';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Format email tidak valid';
    }

    if (!formData.noTelepon.trim()) {
      newErrors.noTelepon = 'Nomor telepon wajib diisi';
    } else if (!/^(\+62|62|0)[0-9]{8,13}$/.test(formData.noTelepon.replace(/\s/g, ''))) {
      newErrors.noTelepon = 'Format nomor telepon tidak valid';
    }

    if (!formData.tanggalAmbil) {
      newErrors.tanggalAmbil = 'Tanggal ambil wajib diisi';
    } else {
      const selectedDate = new Date(formData.tanggalAmbil);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (selectedDate <= today) {
        newErrors.tanggalAmbil = 'Tanggal ambil minimal besok';
      }

      const maxDate = new Date();
      maxDate.setDate(maxDate.getDate() + 7);
      if (selectedDate > maxDate) {
        newErrors.tanggalAmbil = 'Tanggal ambil maksimal 7 hari ke depan';
      }
    }

    if (selectedProducts.length === 0) {
      newErrors.products = 'Pilih minimal 1 produk';
    }

    const invalidDuration = Object.values(productDetails).some(detail => detail.duration < 1 || detail.duration > 3);
    if (invalidDuration) {
      newErrors.duration = 'Durasi sewa harus antara 1-3 hari';
    }

    const stockError = selectedProducts.some(product => {
      const details = productDetails[product.id];
      return details && details.quantity > product.stock;
    });

    if (stockError) {
      newErrors.stock = 'Jumlah yang dipilih melebihi stok tersedia';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateTotal = () => {
    return selectedProducts.reduce((total, product) => {
      const details = productDetails[product.id];
      if (!details) return total;
      return total + (product.price * details.quantity * details.duration);
    }, 0);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const selectedProductsWithDetails: SelectedProduct[] = selectedProducts.map(product => ({
        product,
        quantity: productDetails[product.id].quantity,
        duration: productDetails[product.id].duration,
      }));

      const orderData: OrderForm = {
        ...formData,
        selectedProducts: selectedProductsWithDetails,
      };

      const response = await ApiService.createOrder(orderData);

      console.log('Order berhasil dibuat:', response);
      setSubmitSuccess(true);

      setTimeout(() => {
        navigate('/admin/orders');
      }, 2000);

    } catch (error) {
      console.error('Error creating order:', error);
      let errorMessage = 'Terjadi kesalahan saat membuat pesanan. Silakan coba lagi.';

      if (error instanceof Error) {
        errorMessage = error.message;
      }

      setSubmitError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getDateOptions = () => {
    const options = [];
    const today = new Date();

    for (let i = 1; i <= 7; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() + i);
      const dateString = date.toISOString().split('T')[0];
      const displayString = date.toLocaleDateString('id-ID', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      options.push({
        value: dateString,
        display: displayString,
      });
    }

    return options;
  };

  const timeOptions = [];
  for (let hour = 8; hour <= 19; hour++) {
    const timeString = `${hour.toString().padStart(2, '0')}:00`;
    timeOptions.push(timeString);
  }

  return (
    <DashboardProvider>
      <div className="flex h-screen bg-gray-100">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-y-auto p-6">
            {submitSuccess ? (
              <div className="max-w-2xl mx-auto">
                <div className="bg-white rounded-xl p-8 text-center shadow-lg">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Pesanan Berhasil Dibuat!</h2>
                  <p className="text-gray-600 mb-6">Pesanan telah ditambahkan ke daftar pesanan dan akan segera diproses.</p>
                  <div className="flex items-center justify-center space-x-2 text-gray-500">
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-gray-300 border-t-green-500"></div>
                    <span className="text-sm">Mengalihkan ke daftar pesanan...</span>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">Buat Pesanan Manual</h1>
                  <p className="text-gray-600">Buat pesanan baru untuk customer secara manual</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Product Selection */}
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Pilih Produk</h2>

                    {isLoading ? (
                      <div className="text-center py-8">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                        <p className="text-gray-600">Memuat produk...</p>
                      </div>
                    ) : (
                      <div className="space-y-4 max-h-96 overflow-y-auto">
                        {products.map(product => (
                          <div key={product.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center space-x-3">
                                <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded" />
                                <div>
                                  <h3 className="font-medium text-gray-800">{product.name}</h3>
                                  <p className="text-sm text-gray-600">{product.description}</p>
                                  <p className="text-sm font-semibold text-black">{formatPrice(product.price)}/hari</p>
                                </div>
                              </div>
                              <button
                                onClick={() => handleProductToggle(product)}
                                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                                  selectedProducts.find(p => p.id === product.id)
                                    ? 'bg-red-500 text-white hover:bg-red-600'
                                    : 'bg-blue-500 text-white hover:bg-blue-600'
                                }`}
                              >
                                {selectedProducts.find(p => p.id === product.id) ? 'Hapus' : 'Pilih'}
                              </button>
                            </div>

                            {selectedProducts.find(p => p.id === product.id) && (
                              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-100">
                                <div>
                                  <label className="block text-xs font-medium text-gray-700 mb-1">Jumlah</label>
                                  <input
                                    type="number"
                                    min="1"
                                    max={product.stock}
                                    value={productDetails[product.id]?.quantity || 1}
                                    onChange={(e) => handleProductDetailChange(product.id, 'quantity', parseInt(e.target.value) || 1)}
                                    className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                  />
                                  <p className="text-xs text-gray-500 mt-1">Stok: {product.stock}</p>
                                </div>
                                <div>
                                  <label className="block text-xs font-medium text-gray-700 mb-1">Durasi (hari)</label>
                                  <input
                                    type="number"
                                    min="1"
                                    max="3"
                                    value={productDetails[product.id]?.duration || 1}
                                    onChange={(e) => handleProductDetailChange(product.id, 'duration', parseInt(e.target.value) || 1)}
                                    className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                  />
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Order Form */}
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Data Customer</h2>

                    {submitError && (
                      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
                        {submitError}
                      </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Nama Lengkap *</label>
                          <input
                            type="text"
                            name="namaLengkap"
                            value={formData.namaLengkap}
                            onChange={handleInputChange}
                            required
                            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                              errors.namaLengkap ? 'border-red-500' : 'border-gray-300'
                            }`}
                            placeholder="Masukkan nama lengkap"
                          />
                          {errors.namaLengkap && <p className="text-red-500 text-sm mt-1">{errors.namaLengkap}</p>}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                              errors.email ? 'border-red-500' : 'border-gray-300'
                            }`}
                            placeholder="nama@email.com"
                          />
                          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">No. Telepon *</label>
                          <input
                            type="tel"
                            name="noTelepon"
                            value={formData.noTelepon}
                            onChange={handleInputChange}
                            required
                            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                              errors.noTelepon ? 'border-red-500' : 'border-gray-300'
                            }`}
                            placeholder="08xx-xxxx-xxxx"
                          />
                          {errors.noTelepon && <p className="text-red-500 text-sm mt-1">{errors.noTelepon}</p>}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Tanggal Ambil *</label>
                          <select
                            name="tanggalAmbil"
                            value={formData.tanggalAmbil}
                            onChange={handleInputChange}
                            required
                            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                              errors.tanggalAmbil ? 'border-red-500' : 'border-gray-300'
                            }`}
                          >
                            <option value="">Pilih tanggal ambil</option>
                            {getDateOptions().map(option => (
                              <option key={option.value} value={option.value}>
                                {option.display}
                              </option>
                            ))}
                          </select>
                          {errors.tanggalAmbil && <p className="text-red-500 text-sm mt-1">{errors.tanggalAmbil}</p>}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Jam Ambil *</label>
                          <select
                            name="jamAmbil"
                            value={formData.jamAmbil}
                            onChange={handleInputChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                          >
                            {timeOptions.map(time => (
                              <option key={time} value={time}>
                                {time} WIB
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-2">Alamat (Opsional)</label>
                          <textarea
                            name="alamat"
                            value={formData.alamat}
                            onChange={handleInputChange}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                            placeholder="Jl. Nama Jalan, Kecamatan, Kota, Provinsi"
                          />
                        </div>
                      </div>

                      {/* Order Summary */}
                      {selectedProducts.length > 0 && (
                        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                          <h3 className="font-semibold text-gray-800 mb-3">Ringkasan Pesanan</h3>
                          <div className="space-y-2">
                            {selectedProducts.map(product => {
                              const details = productDetails[product.id];
                              if (!details) return null;
                              const subtotal = product.price * details.quantity * details.duration;
                              return (
                                <div key={product.id} className="flex justify-between text-sm">
                                  <span>{product.name} (Qty: {details.quantity}, {details.duration} hari)</span>
                                  <span className="font-medium">{formatPrice(subtotal)}</span>
                                </div>
                              );
                            })}
                            <div className="border-t border-gray-300 pt-2 mt-2">
                              <div className="flex justify-between font-bold text-lg">
                                <span>Total:</span>
                                <span>{formatPrice(calculateTotal())}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {errors.products && <p className="text-red-500 text-sm">{errors.products}</p>}
                      {errors.duration && <p className="text-red-500 text-sm">{errors.duration}</p>}
                      {errors.stock && <p className="text-red-500 text-sm">{errors.stock}</p>}

                      <div className="flex justify-end space-x-4 pt-4">
                        <button
                          type="button"
                          onClick={() => navigate('/admin/orders')}
                          className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                          disabled={isSubmitting}
                        >
                          Batal
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmitting || selectedProducts.length === 0}
                          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                        >
                          {isSubmitting && (
                            <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                          )}
                          <span>{isSubmitting ? 'Membuat Pesanan...' : 'Buat Pesanan'}</span>
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </>
            )}
          </main>
        </div>
      </div>
    </DashboardProvider>
  );
};

export default ManualOrderPage;
