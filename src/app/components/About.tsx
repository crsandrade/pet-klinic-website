import { Heart, Award, Users, Clock } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  const features = [
    {
      icon: Heart,
      title: 'Amor pelos Animais',
      description: 'Tratamos cada pet com carinho e dedicação como se fossem nossos próprios.',
    },
    {
      icon: Award,
      title: 'Excelência',
      description: 'Profissionais altamente qualificados e equipamentos de última geração.',
    },
    {
      icon: Users,
      title: 'Equipe Especializada',
      description: 'Veterinários experientes e equipe treinada para diversos atendimentos.',
    },
    {
      icon: Clock,
      title: 'Disponibilidade',
      description: 'Atendimento de emergência 24 horas para cuidar do seu pet quando precisar.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1625321171045-1fea4ac688e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZXRlcmluYXJpYW4lMjBleGFtaW5pbmclMjBwZXR8ZW58MXx8fHwxNzY2OTMyMTcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Veterinário examinando pet"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-orange-600 text-white p-6 rounded-xl shadow-xl">
              <p className="text-center">
                <span className="block">Mais de</span>
                <span className="block">15 Anos</span>
              </p>
              <p className="text-center text-sm mt-2">de Experiência</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-orange-900 mb-6">Sobre a PetKlinic</h2>
            <p className="text-gray-700 mb-6">
              Somos uma clínica veterinária comprometida em proporcionar cuidados de excelência
              para o seu animal de estimação. Com mais de 15 anos de experiência, nossa equipe
              de veterinários e profissionais é dedicada ao bem-estar animal.
            </p>
            <p className="text-gray-700 mb-8">
              Oferecemos uma ampla gama de serviços, desde consultas de rotina até procedimentos
              cirúrgicos complexos, sempre com tecnologia de ponta e muito carinho.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="bg-orange-100 rounded-lg p-3">
                        <Icon className="w-6 h-6 text-orange-600" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-gray-900 mb-1">{feature.title}</h3>
                      <p className="text-gray-600 text-sm">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
