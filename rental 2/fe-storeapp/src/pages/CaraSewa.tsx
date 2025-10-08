import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const CaraSewa: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main>
        {/* Langkah-langkah sewa */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-black mb-12 text-center">Langkah-Langkah Sewa</h2>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                {[
                  {
                    no: 1,
                    title: "Pilih Produk",
                    desc: "Browse katalog kami dan pilih peralatan camping yang Anda butuhkan. Bisa memilih beberapa produk sekaligus."
                  },
                  {
                    no: 2,
                    title: "Isi Formulir Booking",
                    desc: "Lengkapi data diri dan detail sewa. Tidak perlu membuat akun, cukup isi formulir sederhana."
                  },
                  {
                    no: 3,
                    title: "Konfirmasi Booking",
                    desc: "Review semua detail booking Anda dan konfirmasi pesanan. Anda akan menerima email konfirmasi segera."
                  },
                  {
                    no: 4,
                    title: "Ambil Barang & Bayar",
                    desc: "Datang ke toko sesuai jadwal yang dipilih untuk mengambil barang dan melakukan pembayaran (COD)."
                  },
                  {
                    no: 5,
                    title: "Kembalikan Barang",
                    desc: "Kembalikan barang dalam kondisi baik sesuai durasi sewa yang telah ditentukan."
                  }
                ].map((step) => (
                  <div key={step.no} className="flex flex-col items-center text-center p-6 bg-gray-100 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                    <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center text-2xl font-bold mb-4">
                      {step.no}
                    </div>
                    <h3 className="text-lg font-bold text-black mb-2">{step.title}</h3>
                    <p className="text-gray-700 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Terms & Conditions */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-black mb-12 text-center">Syarat & Ketentuan</h2>
              
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-bold text-black mb-4">Ketentuan Umum</h3>
                    <ul className="space-y-3 text-gray-600">
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>Durasi booking maksimal 3 hari</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>Pembayaran dilakukan saat pengambilan barang (COD)</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>Wajib membawa identitas diri saat pengambilan</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>Booking dapat dibatalkan maksimal 2 jam sebelum jadwal pengambilan</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-black mb-4">Tanggung Jawab Penyewa</h3>
                    <ul className="space-y-3 text-gray-600">
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>Menjaga kondisi barang selama masa sewa</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>Bertanggung jawab atas kerusakan atau kehilangan</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>Mengembalikan barang tepat waktu</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>Membersihkan peralatan sebelum dikembalikan</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-black mb-4">Denda & Sanksi</h3>
                    <ul className="space-y-3 text-gray-600">
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>Keterlambatan pengembalian: 10% dari harga sewa per hari</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>Kerusakan ringan: 25% dari harga barang</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>Kerusakan berat: 75% dari harga barang</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>Kehilangan: 100% dari harga barang</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-black mb-4">Kebijakan Lainnya</h3>
                    <ul className="space-y-3 text-gray-600">
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>Jam operasional: Senin-Minggu 08:00-19:00 WIB</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>Tersedia layanan pengiriman dalam kota (biaya tambahan)</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>Diskon tersedia untuk sewa maksimal (3 hari)</span>
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-black rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span>Barang yang disewakan sudah diasuransikan</span>
                      </li>
                    </ul>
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

export default CaraSewa;