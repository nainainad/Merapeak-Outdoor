import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const KontakPage: React.FC = () => {
  const handleWhatsAppClick = () => {
    const phoneNumber = '6287634561234';
    const message = 'Halo! Saya tertarik untuk menyewa alat camping. Bisa bantu saya?';
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <Header />
      
      <main> 
        {/* Detailed Information */}
        <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Left Column - Contact & Store Information */}
              <div className="space-y-8">
                {/* CTA Section */}
                <div className="bg-gradient-to-r from-black via-gray-900 to-black text-white p-8 rounded-3xl shadow-2xl">
                  <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                    Hubungi Kami
                  </h2>
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    Siap membantu petualangan camping Anda! Hubungi kami untuk konsultasi dan booking.
                  </p>
                  <button 
                    onClick={handleWhatsAppClick}
                    className="group bg-white hover:bg-gray-100 text-black font-bold px-8 py-4 rounded-2xl text-lg transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center justify-center w-full"
                  >
                    <svg className="w-6 h-6 mr-3 group-hover:rotate-12 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.384"/>
                    </svg>
                    Chat WhatsApp Sekarang
                  </button>
                </div>

                {/* Store Information */}
                <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
                  <h2 className="text-3xl font-bold text-gray-800 mb-8 flex items-center">
                    <svg className="w-8 h-8 mr-3 text-black" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" clipRule="evenodd" />
                    </svg>
                    Informasi Toko
                  </h2>
                  
                  <div className="space-y-8">
                    {/* Address */}
                    <div className="group">
                      <div className="flex items-start space-x-4">
                        <div className="w-14 h-14 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                          <svg className="w-7 h-7 text-black" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-800 mb-3">Alamat Lengkap</h3>
                          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                            <p className="text-gray-700 leading-relaxed font-medium">
                              📍 <strong>GoCamping Store</strong><br />
                              Jl. Raya Tangkuban Parahu No.Km.8<br />
                              Cikole, Kec. Lembang<br />
                              Kabupaten Bandung Barat<br />
                              Jawa Barat 40391, Indonesia
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Operating Hours */}
                    <div className="group">
                      <div className="flex items-start space-x-4">
                        <div className="w-14 h-14 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                          <svg className="w-7 h-7 text-black" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-800 mb-3">Jam Operasional</h3>
                          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                            <div className="space-y-2 text-gray-700">
                              <div className="flex justify-between items-center">
                                <span className="font-medium">Senin - Jumat:</span>
                                <span className="font-bold text-black">08:00 - 19:00 WIB</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="font-medium">Sabtu - Minggu:</span>
                                <span className="font-bold text-black">08:00 - 19:00 WIB</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="font-medium">Hari Libur Nasional:</span>
                                <span className="font-bold text-black">09:00 - 17:00 WIB</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Google Maps */}
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-gray-800 flex items-center">
                  <svg className="w-8 h-8 mr-3 text-black" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  Lokasi Kami
                </h2>
                
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
                  <div className="relative">
                    <iframe 
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.0894842487473!2d107.57503741431158!3d-6.875133568736444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e1b76d0b6b45%3A0x5c3b9b8b8b8b8b8b!2sJl.%20Raya%20Tangkuban%20Parahu%20No.Km.8%2C%20Cikole%2C%20Kec.%20Lembang%2C%20Kabupaten%20Bandung%20Barat%2C%20Jawa%20Barat%2040391!5e0!3m2!1sen!2sid!4v1635123456789!5m2!1sen!2sid"
                      width="100%" 
                      height="450" 
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy" 
                      referrerPolicy="no-referrer-when-downgrade"
                      title="GoCamping Store Location"
                      className="rounded-t-3xl"
                    ></iframe>
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none rounded-t-3xl"></div>
                  </div>
                  
                  <div className="p-6 bg-gradient-to-r from-gray-50 to-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-xl font-bold text-gray-800 mb-1">GoCamping Store</h4>
                        <p className="text-gray-600 flex items-center">
                          <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                          </svg>
                          Lembang, Bandung Barat
                        </p>
                      </div>
                      <button
                        onClick={() => window.open('https://goo.gl/maps/example', '_blank')}
                        className="bg-gradient-to-r from-black to-gray-800 hover:from-gray-800 hover:to-black text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
                      >
                        Buka di Google Maps
                      </button>
                    </div>
                  </div>
                </div>  
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default KontakPage;