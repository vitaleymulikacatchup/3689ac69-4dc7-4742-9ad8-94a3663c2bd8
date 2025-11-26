import React from 'react';

const Hero = () => {
  return (
    <div className="geometric-bg min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="text-center max-w-6xl mx-auto">
        <h1 className="hero-title mb-6">
          ДЛЯ ВЧИТЕЛІВ
        </h1>
        <p className="hero-subtitle mb-12">
          ЯКІ ЦІНУЮТЬ СВІЙ ЧАС
        </p>
        
        <div className="yellow-banner mb-16">
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-black mb-2">
              ГОТОВІ УРОКИ
            </div>
            <div className="text-2xl md:text-3xl font-black mb-2">
              ЕЛЕКТРОННІ ПІДРУЧНИКИ
            </div>
            <div className="text-lg md:text-xl font-semibold">
              згідно з програмою МОН України
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;