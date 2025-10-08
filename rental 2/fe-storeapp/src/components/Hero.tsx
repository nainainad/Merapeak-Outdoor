import React from 'react';

interface HeroProps {
  onStartRental: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStartRental }) => {
  return (
    <section 
      id="home"
      className="relative bg-cover bg-center bg-no-repeat min-h-screen flex items-center"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://i.pinimg.com/1200x/36/43/3d/36433d3712609845d4911d4c31b1ba64.jpg')`
      }}
    >
      <div className="container mx-auto px-4">
        <div className="max-w-2xl text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Sewa Alat Camping
            <br />
            <span className="text-gray-200">Praktis & Mudah</span>
          </h1>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={onStartRental}
              className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              Mulai Sewa Sekarang
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
