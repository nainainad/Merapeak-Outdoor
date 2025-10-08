import React from 'react';

const Footer: React.FC = () => {

  return (
    <footer className="bg-black text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* logo, sedikit deskripsi toko dan kontak */}
          <div>
            <h3 className="text-xl font-bold mb-3">GoCamping</h3>
            <p className="text-gray-300 text-sm mb-4">
              Penyedia alat camping berkualitas dengan sistem sewa yang mudah dan terpercaya.
            </p>
            <h4 className="text-xl font-semibold text-white mb-3">Kontak</h4>
            <div className="space-y-2 text-gray-300 text-sm">
              <p className="flex items-center">
                <svg className="w-5 h-5 mr-2 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.064 3.687"/>
                </svg>
                <span>0876-3456-1234</span>
              </p>
              <p className="flex items-center">
                <svg className="w-5 h-5 mr-2 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <span>gocamping@gmail.com</span>
              </p>
            </div>
          </div>
          
          {/* Alamat */}
          <div>
            <h4 className="text-xl font-semibold text-white flex items-center mb-3">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              Alamat Lengkap
            </h4>
            <div className="text-gray-300 text-sm">
              <p className="leading-relaxed">
                Jl. Raya Tangkuban Parahu No.Km.8<br />
                Cikole, Kec. Lembang<br />
                Kabupaten Bandung Barat<br />
                Jawa Barat 40391, Indonesia
              </p>
            </div>
          </div>

          {/* jam operasional */}
          <div>
            <h4 className="text-xl font-semibold text-white flex items-center mb-3">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
              </svg>
              Jam Operasional
            </h4>
            <div className="space-y-1 text-gray-300 text-sm">
              <p><span className="text-white font-medium">Senin - Jumat:</span> 08:00 - 19:00 WIB</p>
              <p><span className="text-white font-medium">Sabtu - Minggu:</span> 08:00 - 19:00 WIB</p>
              <p><span className="text-white font-medium">Hari Libur:</span> 09:00 - 17:00 WIB</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-6 pt-6 text-center text-gray-400 text-sm">
          <p>&copy;2024 GoCamping. All rights reserved. Made with ❤️ in Bandung.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;