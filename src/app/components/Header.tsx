"use client";

import { useState } from 'react';
import { Menu, X, Phone, Mail, Heart } from 'lucide-react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <Heart className="w-8 h-8 text-orange-600 fill-orange-600" />
            <span className="ml-2 text-orange-900">PetKlinic</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-700 hover:text-orange-600 transition-colors">
              Início
            </a>
            <a href="#about" className="text-gray-700 hover:text-orange-600 transition-colors">
              Sobre
            </a>
            <a href="#services" className="text-gray-700 hover:text-orange-600 transition-colors">
              Serviços
            </a>
            <a href="#products" className="text-gray-700 hover:text-orange-600 transition-colors">
              Produtos
            </a>
            <a href="#testimonials" className="text-gray-700 hover:text-orange-600 transition-colors">
              Depoimentos
            </a>
            <a href="#contact" className="text-gray-700 hover:text-orange-600 transition-colors">
              Contato
            </a>
          </nav>

          {/* Contact Info Desktop */}
          <div className="hidden lg:flex items-center space-x-4">
            <a href="tel:+5511999999999" className="flex items-center text-gray-700 hover:text-orange-600 transition-colors">
              <Phone className="w-4 h-4 mr-1" />
              <span className="text-sm">(11) 99999-9999</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-orange-600 hover:bg-gray-100 transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <a href="#home" onClick={() => setIsMenuOpen(false)} className="text-gray-700 hover:text-orange-600 transition-colors text-left">
                Início
              </a>
              <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-gray-700 hover:text-orange-600 transition-colors text-left">
                Sobre
              </a>
              <a href="#services" onClick={() => setIsMenuOpen(false)} className="text-gray-700 hover:text-orange-600 transition-colors text-left">
                Serviços
              </a>
              <a href="#products" onClick={() => setIsMenuOpen(false)} className="text-gray-700 hover:text-orange-600 transition-colors text-left">
                Produtos
              </a>
              <a href="#testimonials" onClick={() => setIsMenuOpen(false)} className="text-gray-700 hover:text-orange-600 transition-colors text-left">
                Depoimentos
              </a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-gray-700 hover:text-orange-600 transition-colors text-left">
                Contato
              </a>
              <a href="tel:+5511999999999" className="flex items-center text-gray-700 hover:text-orange-600 transition-colors">
                <Phone className="w-4 h-4 mr-2" />
                (11) 99999-9999
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}