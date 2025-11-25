import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="relative bg-dark min-h-screen flex items-center">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          alt="Oficina Mecânica Premium"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark/95 via-dark/70 to-transparent"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-20">
        <div className="max-w-3xl">
          <span className="text-secondary font-bold uppercase tracking-[0.2em] text-sm mb-4 block animate-fade-in-up">
            Excelência Automotiva
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
            Performance e <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Segurança Máxima</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed font-light">
            Especialistas em mecânica de alta precisão. Cuidamos do seu veículo com a tecnologia mais avançada e uma equipe apaixonada por motores.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <a
              href="#contact"
              className="btn-primary text-center"
            >
              Agendar Serviço
            </a>
            <a
              href="#services"
              className="btn-outline text-center"
            >
              Conhecer Serviços
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
