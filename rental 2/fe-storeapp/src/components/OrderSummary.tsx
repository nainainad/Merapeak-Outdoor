import React, { useState } from 'react';
import type { OrderForm } from '../types';
import ApiService from '../services/api';

interface OrderSummaryProps {
  orderData: OrderForm;
  onBack: () => void;
  onConfirm: () => void;
}

const OrderSummary: React.FC<OrderSummaryProps> = ({ orderData, onBack, onConfirm }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const calculateItemTotal = (product: any, quantity: number, duration: number) => {
    return product.price * quantity * duration;
  };

  const calculateGrandTotal = () => {
    return orderData.selectedProducts.reduce((total, item) => {
      return total + calculateItemTotal(item.product, item.quantity, item.duration);
    }, 0);
  };

  const handleConfirmOrder = async () => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await ApiService.createOrder(orderData);
      
      console.log('Order berhasil dikirim:', response);
      
      const message = response.message || 'Pesanan Anda sedang diproses, tunggu email konfirmasi dari kami!';
      setSuccessMessage(message);
      setSubmitSuccess(true);
      
      setTimeout(() => {
        onConfirm();
      }, 3000);
      
    } catch (error) {
      console.error('Error submitting order:', error);
      let errorMessage = 'Terjadi kesalahan saat mengirim pesanan. Silakan coba lagi.';
      
      if (error instanceof Error) {
        errorMessage = error.message;
      }
      
      setSubmitError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-black/60 via-black/50 to-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-3xl max-w-lg w-full p-8 text-center shadow-2xl transform animate-pulse">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            Booking Berhasil!
          </h3>
          
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
            <p className="text-green-800 font-semibold mb-2">
              {successMessage}
            </p>
          </div>
          
          <div className="space-y-2 text-sm text-gray-600 mb-6">
            <p>✓ Data pesanan telah tersimpan</p>
            <p>✓ Email konfirmasi sedang dikirim</p>
            <p>✓ Tim kami akan menghubungi Anda</p>
          </div>
          
          <div className="flex items-center justify-center space-x-2 text-gray-500">
            <div className="animate-spin rounded-full h-4 w-4 border-2 border-gray-300 border-t-green-500"></div>
            <span className="text-sm">Mengalihkan...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-black/60 via-black/50 to-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-black to-gray-900 text-white rounded-t-3xl">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
            Konfirmasi Pesanan
          </h2>
          <button 
            onClick={onBack}
            className="text-gray-300 hover:text-white text-2xl font-bold transition-colors"
          >
            ×
          </button>
        </div>

        <div className="p-6">
          {submitError && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6 flex items-center">
              <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clipRule="evenodd" />
              </svg>
              <span>{submitError}</span>
            </div>
          )}

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 mb-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
              <svg className="w-6 h-6 mr-3 text-black" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
              Data Pemesan
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 font-medium">Nama Lengkap</p>
                <p className="text-lg text-gray-800 font-semibold">{orderData.namaLengkap}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-medium">Email</p>
                <p className="text-lg text-gray-800 font-semibold">{orderData.email || 'Tidak ada'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-medium">No. Telepon</p>
                <p className="text-lg text-gray-800 font-semibold">{orderData.noTelepon}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-medium">Tanggal Ambil</p>
                <p className="text-lg text-gray-800 font-semibold">
                  {new Date(orderData.tanggalAmbil).toLocaleDateString('id-ID', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-medium">Jam Ambil Barang</p>
                <p className="text-lg text-gray-800 font-semibold">{orderData.jamAmbil} WIB</p>
              </div>
              {orderData.alamat && (
                <div className="md:col-span-2">
                  <p className="text-sm text-gray-600 font-medium">Alamat</p>
                  <p className="text-lg text-gray-800">{orderData.alamat}</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 mb-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
              <svg className="w-6 h-6 mr-3 text-black" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 2L3 7v11a2 2 0 002 2h10a2 2 0 002-2V7l-7-5zM8 15v-3a2 2 0 114 0v3H8z" clipRule="evenodd" />
              </svg>
              Detail Pesanan
            </h3>
            <div className="space-y-4">
              {orderData.selectedProducts.map((item, index) => (
                <div key={`${item.product.id}-${index}`} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
                  <div className="flex items-center space-x-4">
                    <img 
                      src={item.product.image} 
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-800">{item.product.name}</h4>
                      <p className="text-sm text-gray-600">{item.product.description}</p>
                      <div className="flex items-center space-x-4 mt-2">
                        <span className="text-xs font-medium text-gray-700 bg-gray-200 px-3 py-1 rounded-full">
                          Qty: {item.quantity}
                        </span>
                        <span className="text-xs font-medium text-gray-700 bg-gray-200 px-3 py-1 rounded-full">
                          {item.duration} hari
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">
                      {formatPrice(item.product.price)} × {item.quantity} × {item.duration}
                    </p>
                    <p className="font-bold text-lg text-black">
                      {formatPrice(calculateItemTotal(item.product, item.quantity, item.duration))}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-6 rounded-2xl border-2 border-gray-200 mb-6">
            <div className="flex justify-between items-center">
              <span className="text-xl font-bold text-gray-800">Total Keseluruhan:</span>
              <span className="text-2xl font-bold text-black">
                {formatPrice(calculateGrandTotal())}
              </span>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              *Harga sudah termasuk perawatan dan pembersihan peralatan
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 p-6 rounded-2xl mb-6">
            <div className="flex items-start space-x-3">
              <svg className="w-6 h-6 text-blue-500 mt-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clipRule="evenodd" />
              </svg>
              <div>
                <h4 className="font-bold text-blue-800 mb-2">Informasi Pembayaran</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Pembayaran dilakukan saat pengambilan barang (COD)</li>
                  <li>• Wajib membawa identitas diri yang valid</li>
                  <li>• Kami akan menghubungi Anda untuk konfirmasi dalam 1-2 jam</li>
                  <li>• Pastikan nomor telepon aktif dan mudah dihubungi</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-end">
            <button
              type="button"
              onClick={onBack}
              disabled={isSubmitting}
              className="px-8 py-3 border border-gray-300 text-gray-700 rounded-2xl hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
            >
              Kembali & Edit
            </button>
            <button
              onClick={handleConfirmOrder}
              disabled={isSubmitting}
              className="px-8 py-4 bg-gradient-to-r from-black to-gray-800 hover:from-gray-800 hover:to-black text-white rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center min-w-[200px]"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-3"></div>
                  Mengirim Pesanan...
                </>
              ) : (
                <>
                  <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Konfirmasi & Kirim Pesanan
                </>
              )}
            </button>
          </div>

          <div className="mt-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
            <p className="text-xs text-gray-600 text-center">
              Dengan mengirim pesanan ini, Anda menyetujui syarat & ketentuan yang berlaku.
              Pesanan dapat dibatalkan maksimal 2 jam sebelum jadwal pengambilan.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;