import React from 'react';
import { CheckCircle, ShieldCheck, Clock, Award } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-light relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <div className="lg:w-1/2 relative order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-secondary/20 rounded-full z-0"></div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/10 rounded-full z-0"></div>
              <img
                src="https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Mecânico trabalhando"
                className="w-full h-full object-cover rounded-sm shadow-2xl relative z-10 grayscale hover:grayscale-0 transition-all duration-700"
              />
              
              <div className="absolute -bottom-10 -right-10 md:bottom-10 md:-right-12 bg-white p-8 shadow-xl border-l-4 border-secondary z-20 max-w-xs animate-fade-in">
                <div className="flex items-center gap-4 mb-2">
                  <Award className="w-10 h-10 text-secondary" />
                  <div>
                    <p className="text-4xl font-bold text-primary">15+</p>
                    <p className="text-sm font-bold uppercase tracking-wider text-slate-500">Anos de Mercado</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2 order-1 lg:order-2">
            <span className="section-title">Quem Somos</span>
            <h2 className="heading-2">
              Tradição e Inovação <br/>em Mecânica Automotiva
            </h2>
            <p className="text-slate-600 mb-8 leading-relaxed text-lg">
              Fundada com o compromisso de redefinir o padrão de qualidade em serviços automotivos. Não somos apenas uma oficina, somos parceiros na manutenção do seu patrimônio.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="bg-white p-3 shadow-sm text-secondary">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">Garantia Total</h4>
                  <p className="text-sm text-slate-500">Serviços e peças com garantia estendida.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-white p-3 shadow-sm text-secondary">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">Agilidade</h4>
                  <p className="text-sm text-slate-500">Prazos cumpridos rigorosamente.</p>
                </div>
              </div>
            </div>
            
            <a
              href="#contact"
              className="btn-primary inline-block"
            >
              Conheça Nossa Oficina
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
