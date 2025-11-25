import React from 'react';
import { Phone, MapPin, Mail, Clock, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = React.useState({
    name: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const { name, phone, service, message } = formData;
    
    // Format the message for WhatsApp
    const whatsappMessage = `*Novo Agendamento via Site*\n\n*Nome:* ${name}\n*Telefone:* ${phone}\n*Serviço de Interesse:* ${service || 'Não selecionado'}\n*Mensagem:* ${message || 'Sem mensagem adicional'}`;
    
    // Encode the message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    // Replace with the actual workshop phone number (using the placeholder from the UI)
    const phoneNumber = '5511999999999';
    
    // Open WhatsApp
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  return (
    <section id="contact" className="relative bg-white">
      <div className="flex flex-col lg:flex-row h-full">
        {/* Map Section */}
        <div className="lg:w-1/2 h-96 lg:h-auto min-h-[500px] relative">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.197587029525!2d-46.65219468502223!3d-23.561349584682974!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1sen!2sbr!4v1623344556789!5m2!1sen!2sbr" 
            width="100%" 
            height="100%" 
            style={{ border: 0, filter: 'grayscale(100%) invert(90%)' }} 
            allowFullScreen="" 
            loading="lazy"
            className="absolute inset-0 w-full h-full"
            title="Localização da Oficina"
          ></iframe>
          <div className="absolute inset-0 bg-primary/10 pointer-events-none"></div>
        </div>

        {/* Form & Info Section */}
        <div className="lg:w-1/2 bg-white p-12 lg:p-24">
          <span className="section-title">Fale Conosco</span>
          <h2 className="heading-2 mb-8">Agende sua Visita</h2>
          <p className="text-slate-500 mb-12 max-w-lg">
            Entre em contato para agendar uma avaliação técnica ou tirar suas dúvidas. Nossa equipe está pronta para oferecer o melhor atendimento.
          </p>

          <form className="space-y-6 mb-16" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative">
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="peer w-full border-b border-slate-300 py-3 focus:border-secondary focus:outline-none transition-colors bg-transparent placeholder-transparent"
                  placeholder="Nome Completo"
                  required
                />
                <label 
                  htmlFor="name" 
                  className="absolute left-0 -top-3.5 text-slate-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-placeholder-shown:text-slate-400 peer-focus:-top-3.5 peer-focus:text-secondary peer-focus:text-sm"
                >
                  Nome Completo
                </label>
              </div>
              <div className="relative">
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="peer w-full border-b border-slate-300 py-3 focus:border-secondary focus:outline-none transition-colors bg-transparent placeholder-transparent"
                  placeholder="Telefone"
                  required
                />
                <label 
                  htmlFor="phone" 
                  className="absolute left-0 -top-3.5 text-slate-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-placeholder-shown:text-slate-400 peer-focus:-top-3.5 peer-focus:text-secondary peer-focus:text-sm"
                >
                  Telefone
                </label>
              </div>
            </div>

            <div className="relative">
              <select
                id="service"
                value={formData.service}
                onChange={handleChange}
                className="peer w-full border-b border-slate-300 py-3 focus:border-secondary focus:outline-none transition-colors bg-transparent text-slate-700"
              >
                <option value="" disabled>Selecione um serviço</option>
                <option value="revisao">Revisão Geral</option>
                <option value="oleo">Troca de Óleo</option>
                <option value="freios">Freios</option>
                <option value="suspensao">Suspensão</option>
                <option value="outro">Outro</option>
              </select>
            </div>

            <div className="relative">
              <textarea
                id="message"
                value={formData.message}
                onChange={handleChange}
                rows="3"
                className="peer w-full border-b border-slate-300 py-3 focus:border-secondary focus:outline-none transition-colors bg-transparent placeholder-transparent resize-none"
                placeholder="Mensagem"
              ></textarea>
              <label 
                htmlFor="message" 
                className="absolute left-0 -top-3.5 text-slate-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-placeholder-shown:text-slate-400 peer-focus:-top-3.5 peer-focus:text-secondary peer-focus:text-sm"
              >
                Mensagem (Opcional)
              </label>
            </div>

            <button
              type="submit"
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              <span>Enviar Solicitação via WhatsApp</span>
              <Send className="w-4 h-4" />
            </button>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-slate-100">
            <div>
              <h4 className="font-bold text-primary mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-secondary" />
                Endereço
              </h4>
              <p className="text-slate-500 text-sm leading-relaxed">
                Av. Paulista, 1000<br />
                Bela Vista, São Paulo - SP
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-primary mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-secondary" />
                Horário
              </h4>
              <p className="text-slate-500 text-sm leading-relaxed">
                Seg - Sex: 08:00 - 18:00<br />
                Sáb: 08:00 - 12:00
              </p>
            </div>

            <div>
              <h4 className="font-bold text-primary mb-4 flex items-center gap-2">
                <Phone className="w-5 h-5 text-secondary" />
                Contato
              </h4>
              <p className="text-slate-500 text-sm leading-relaxed">
                (11) 99999-9999<br />
                (11) 3333-3333
              </p>
            </div>

            <div>
              <h4 className="font-bold text-primary mb-4 flex items-center gap-2">
                <Mail className="w-5 h-5 text-secondary" />
                Email
              </h4>
              <p className="text-slate-500 text-sm leading-relaxed">
                contato@oficinapremium.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
