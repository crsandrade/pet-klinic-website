"use client";

import { ShoppingBag, Package, Bone, Pill } from 'lucide-react';

export function Products() {
  const products = [
    {
      icon: Bone,
      category: 'Alimentação',
      title: 'Rações Premium',
      description: 'Rações de alta qualidade para todas as idades e portes.',
      items: ['Ração para Filhotes', 'Ração para Adultos', 'Ração para Idosos', 'Alimentos Especiais'],
    },
    {
      icon: Pill,
      category: 'Medicamentos',
      title: 'Farmácia Veterinária',
      description: 'Medicamentos e suplementos para o seu pet.',
      items: ['Antiparasitários', 'Vitaminas', 'Antibióticos', 'Anti-inflamatórios'],
    },
    {
      icon: Package,
      category: 'Acessórios',
      title: 'Produtos de Higiene',
      description: 'Tudo para a higiene e cuidado do seu animal.',
      items: ['Shampoos', 'Condicionadores', 'Escovas', 'Cortadores de Unha'],
    },
    {
      icon: ShoppingBag,
      category: 'Diversos',
      title: 'Acessórios e Brinquedos',
      description: 'Produtos para entretenimento e conforto.',
      items: ['Brinquedos', 'Camas e Almofadas', 'Coleiras', 'Comedouros'],
    },
  ];

  return (
    <section id="products" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-orange-900 mb-4">Produtos</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Trabalhamos com as melhores marcas do mercado para oferecer produtos
            de qualidade para o seu animal de estimação.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-start mb-6">
                  <div className="bg-orange-100 rounded-lg p-4 mr-4">
                    <Icon className="w-8 h-8 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm text-orange-600 mb-1">{product.category}</p>
                    <h3 className="text-gray-900">{product.title}</h3>
                  </div>
                </div>
                <p className="text-gray-600 mb-6">{product.description}</p>
                <ul className="space-y-3">
                  {product.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-center text-gray-700">
                      <div className="w-1.5 h-1.5 bg-orange-600 rounded-full mr-3" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-12 bg-orange-600 rounded-2xl p-8 text-center text-white">
          <h3 className="text-white mb-4">Precisa de um Produto Específico?</h3>
          <p className="mb-6 text-orange-50">
            Entre em contato conosco! Podemos encomendar produtos específicos para atender
            às necessidades do seu pet.
          </p>
          <button
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="bg-white text-orange-600 px-8 py-3 rounded-lg hover:bg-orange-50 transition-colors"
          >
            Entre em Contato
          </button>
        </div>
      </div>
    </section>
  );
}
