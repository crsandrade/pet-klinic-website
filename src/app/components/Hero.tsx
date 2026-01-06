"use client";

import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1644675272883-0c4d582528d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB2ZXRlcmluYXJpYW4lMjB3aXRoJTIwcGV0fGVufDF8fHx8MTc2NjkzMjU1M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Clínica Veterinária"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-orange-900/90 to-orange-700/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="text-white mb-4 sm:mb-6">
          Cuidando do Seu Pet com Amor e Profissionalismo
        </h1>
        <p className="text-white/90 mb-6 max-w-2xl mx-auto sm:mb-8">
          Oferecemos serviços veterinários completos com uma equipe altamente qualificada,
          dedicada ao bem-estar e saúde do seu melhor amigo.
        </p>
        <div className="flex flex-col gap-4 justify-center sm:flex-row">
          <button
            onClick={scrollToContact}
            className="w-full bg-white text-orange-600 px-6 py-3 rounded-lg hover:bg-orange-50 transition-colors shadow-lg sm:w-auto sm:px-8"
          >
            Agende uma Consulta
          </button>
          <button
            onClick={() => {
              const element = document.getElementById('services');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="w-full bg-transparent text-white px-6 py-3 rounded-lg border-2 border-white hover:bg-white/10 transition-colors sm:w-auto sm:px-8"
          >
            Conheça Nossos Serviços
          </button>
        </div>
      </div>
    </section>
  );
}
