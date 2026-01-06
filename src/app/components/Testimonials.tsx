import { Star } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Maria Silva',
      pet: 'Rex (Golden Retriever)',
      rating: 5,
      comment: 'Equipe super atenciosa! Meu Rex sempre fica tranquilo durante as consultas. Os veterinários são muito competentes e carinhosos.',
      image: 'https://images.unsplash.com/photo-1648799834307-97650bbf7298?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGRvZyUyMHBvcnRyYWl0fGVufDF8fHx8MTc2Njg2MTE5NHww&ixlib=rb-4.1.0&q=80&w=200',
    },
    {
      name: 'João Santos',
      pet: 'Luna (Gato Siamês)',
      rating: 5,
      comment: 'A clínica salvou a vida da minha gatinha! Atendimento de emergência rápido e eficiente. Sou muito grato a toda equipe.',
      image: 'https://images.unsplash.com/photo-1761559828726-c0501466ac1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBwZXQlMjBjYXJlfGVufDF8fHx8MTc2Njg4NDA5MXww&ixlib=rb-4.1.0&q=80&w=200',
    },
    {
      name: 'Ana Costa',
      pet: 'Bob (Labrador)',
      rating: 5,
      comment: 'Melhor clínica veterinária da região! Preços justos, profissionais qualificados e instalações impecáveis. Super recomendo!',
      image: 'https://images.unsplash.com/photo-1648799834307-97650bbf7298?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGRvZyUyMHBvcnRyYWl0fGVufDF8fHx8MTc2Njg2MTE5NHww&ixlib=rb-4.1.0&q=80&w=200',
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-orange-900 mb-4">O Que Dizem Nossos Clientes</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A satisfação dos nossos clientes e a saúde dos pets são nossa maior recompensa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              {/* Rating */}
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              {/* Comment */}
              <p className="text-gray-700 mb-6 italic">"{testimonial.comment}"</p>

              {/* Client Info */}
              <div className="flex items-center pt-6 border-t border-gray-200">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                    <span className="text-orange-600">{testimonial.name.charAt(0)}</span>
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">Tutor de {testimonial.pet}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <p className="text-orange-600 mb-2">5.000+</p>
            <p className="text-gray-600">Pets Atendidos</p>
          </div>
          <div className="text-center">
            <p className="text-orange-600 mb-2">15+</p>
            <p className="text-gray-600">Anos de Experiência</p>
          </div>
          <div className="text-center">
            <p className="text-orange-600 mb-2">10+</p>
            <p className="text-gray-600">Veterinários</p>
          </div>
          <div className="text-center">
            <p className="text-orange-600 mb-2">24/7</p>
            <p className="text-gray-600">Atendimento</p>
          </div>
        </div>
      </div>
    </section>
  );
}
