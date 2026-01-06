"use client";

import { Heart, Phone, Mail, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-orange-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center mb-4">
              <Heart className="w-8 h-8 text-white fill-white" />
              <span className="ml-2 text-white">PetKlinic</span>
            </div>
            <p className="text-orange-100">
              Cuidando do seu pet com amor, dedicação e profissionalismo há mais de 15 anos.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => {
                    const element = document.getElementById('about');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="text-orange-100 hover:text-white transition-colors"
                >
                  Sobre Nós
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    const element = document.getElementById('services');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="text-orange-100 hover:text-white transition-colors"
                >
                  Serviços
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    const element = document.getElementById('products');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="text-orange-100 hover:text-white transition-colors"
                >
                  Produtos
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    const element = document.getElementById('contact');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="text-orange-100 hover:text-white transition-colors"
                >
                  Contato
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white mb-4">Serviços</h3>
            <ul className="space-y-2 text-orange-100">
              <li>Consultas Veterinárias</li>
              <li>Vacinação</li>
              <li>Banho e Tosa</li>
              <li>Cirurgias</li>
              <li>Emergências 24h</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-orange-300 mr-2 flex-shrink-0 mt-0.5" />
                <span className="text-orange-100">
                  Rua dos Veterinários, 123<br />
                  Centro - São Paulo, SP
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-orange-300 mr-2 flex-shrink-0" />
                <a href="tel:+5511999999999" className="text-orange-100 hover:text-white transition-colors">
                  (11) 99999-9999
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-orange-300 mr-2 flex-shrink-0" />
                <a href="mailto:contato@petklinic.com.br" className="text-orange-100 hover:text-white transition-colors">
                  contato@petklinic.com.br
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-orange-800 mt-8 pt-8 text-center">
          <p className="text-orange-100">
            © {new Date().getFullYear()} PetKlinic - Clínica Veterinária. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
