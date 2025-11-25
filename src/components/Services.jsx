import React from 'react';
import { Wrench, Car, Activity, Battery, Disc, Droplet, ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Droplet className="w-8 h-8" />,
      title: 'Troca de Óleo',
      description: 'Utilizamos os melhores óleos sintéticos e filtros originais para garantir a máxima longevidade e performance do motor.',
      image: '/oleo.jpeg'
    },
    {
      icon: <Disc className="w-8 h-8" />,
      title: 'Sistema de Freios',
      description: 'Manutenção de precisão em pastilhas, discos e ABS. Sua segurança é nossa prioridade absoluta.',
      image: '/freios.jpeg'
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: 'Diagnóstico Avançado',
      description: 'Scanners de última geração para identificar falhas eletrônicas com rapidez e exatidão.',
      image: '/injecao.jpeg'
    },
    {
      icon: <Car className="w-8 h-8" />,
      title: 'Suspensão e Direção',
      description: 'Revisão completa de amortecedores e alinhamento 3D para o máximo conforto e estabilidade.',
      image: '/suspensao.jpeg'
    },
    {
      icon: <Battery className="w-8 h-8" />,
      title: 'Elétrica e Baterias',
      description: 'Soluções completas para o sistema elétrico, alternadores e baterias de alta performance.',
      image: '/bateria.jpeg'
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: 'Mecânica Geral',
      description: 'Expertise em motores, correias e câmbio. A solução definitiva para problemas complexos.',
      image: '/mecanicageral.jpeg'
    }
  ];

  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 skew-x-12 opacity-50 z-0"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="section-title">Nossa Expertise</span>
            <h2 className="heading-2 mb-0">Soluções Completas <br/>para seu Veículo</h2>
          </div>
          <p className="text-slate-500 max-w-md mb-2 pb-4 border-b border-slate-200">
            Combinamos técnica apurada com peças de primeira linha para entregar resultados que superam expectativas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="group h-full relative overflow-hidden rounded-sm shadow-lg hover:shadow-2xl transition-all duration-500">
              {/* Background Image */}
              <div className="absolute inset-0">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              
              {/* Overlay - Gradient dark to see text */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 to-black/40 group-hover:via-black/80 transition-all duration-500"></div>
              
              {/* Content */}
              <div className="relative z-10 p-8 h-full flex flex-col border-b-4 border-transparent group-hover:border-secondary transition-colors duration-300">
                <div className="mb-6 text-white/90 bg-white/10 backdrop-blur-sm p-3 rounded-lg w-fit group-hover:bg-secondary group-hover:text-white transition-all duration-300">
                  {service.icon}
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:translate-x-1 transition-transform duration-300">
                  {service.title}
                </h3>
                
                <p className="text-slate-300 leading-relaxed mb-8 flex-grow group-hover:text-white transition-colors">
                  {service.description}
                </p>
                
                <div className="flex items-center text-sm font-bold text-secondary uppercase tracking-wider group-hover:text-white transition-colors cursor-pointer mt-auto">
                  <span>Saiba mais</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
