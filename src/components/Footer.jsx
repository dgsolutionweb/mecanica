import React from 'react';
import { Facebook, Instagram, Linkedin, Send } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="mb-6">
              <img src="/logo.png" alt="Oficina Premium" className="h-16 w-auto object-contain" />
            </div>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Sua oficina de confiança para manutenção automotiva de qualidade. Cuidamos do seu carro com excelência e transparência.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-secondary hover:text-white transition-all duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-secondary hover:text-white transition-all duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-secondary hover:text-white transition-all duration-300">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white border-b-2 border-secondary inline-block pb-2">Links Rápidos</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-slate-400 hover:text-secondary transition-colors block py-1">Início</a></li>
              <li><a href="#services" className="text-slate-400 hover:text-secondary transition-colors block py-1">Serviços</a></li>
              <li><a href="#about" className="text-slate-400 hover:text-secondary transition-colors block py-1">Sobre Nós</a></li>
              <li><a href="#testimonials" className="text-slate-400 hover:text-secondary transition-colors block py-1">Depoimentos</a></li>
              <li><a href="#contact" className="text-slate-400 hover:text-secondary transition-colors block py-1">Contato</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white border-b-2 border-secondary inline-block pb-2">Serviços</h4>
            <ul className="space-y-3">
              <li className="text-slate-400 py-1">Troca de Óleo</li>
              <li className="text-slate-400 py-1">Mecânica Geral</li>
              <li className="text-slate-400 py-1">Diagnóstico Eletrônico</li>
              <li className="text-slate-400 py-1">Suspensão e Freios</li>
              <li className="text-slate-400 py-1">Revisão Preventiva</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-white border-b-2 border-secondary inline-block pb-2">Newsletter</h4>
            <p className="text-slate-400 mb-6">
              Receba dicas de manutenção e ofertas exclusivas.
            </p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Seu email"
                className="bg-white/5 text-white px-4 py-3 rounded-none border border-white/10 focus:outline-none focus:border-secondary transition-colors"
              />
              <button
                type="submit"
                className="bg-secondary hover:bg-secondary-hover text-white font-bold py-3 px-4 rounded-none transition-colors uppercase tracking-wider text-sm flex items-center justify-center gap-2"
              >
                <span>Inscrever-se</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} Oficina Premium. Todos os direitos reservados.
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-secondary transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-secondary transition-colors">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
