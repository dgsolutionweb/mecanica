import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Carlos Silva',
      role: 'Empresário',
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
      text: 'O nível de profissionalismo é impressionante. Diagnóstico preciso e solução definitiva. Meu carro saiu parecendo zero km.',
      stars: 5
    },
    {
      name: 'Ana Ferreira',
      role: 'Arquiteta',
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      text: 'Ambiente limpo, organizado e atendimento impecável. A transparência no orçamento me conquistou. Recomendo de olhos fechados.',
      stars: 5
    },
    {
      name: 'Roberto Mendes',
      role: 'Engenheiro',
      image: 'https://randomuser.me/api/portraits/men/85.jpg',
      text: 'Já passei por diversas oficinas, mas nenhuma com esse padrão de qualidade. A equipe técnica é extremamente qualificada.',
      stars: 5
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-dark text-white relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-secondary font-bold uppercase tracking-[0.2em] text-sm mb-3 block">Depoimentos</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Aprovação de Quem <br/>Exige Qualidade</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white/5 backdrop-blur-sm p-8 border border-white/10 hover:bg-white/10 transition-colors duration-300">
              <div className="flex justify-between items-start mb-6">
                <div className="flex gap-1">
                  {[...Array(testimonial.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-secondary fill-secondary" />
                  ))}
                </div>
                <Quote className="w-8 h-8 text-white/20" />
              </div>
              
              <p className="text-gray-300 mb-8 leading-relaxed italic font-light">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-secondary"
                />
                <div>
                  <h4 className="font-bold text-white">{testimonial.name}</h4>
                  <p className="text-xs text-gray-400 uppercase tracking-wider">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
