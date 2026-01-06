import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-orange-900 mb-4">Entre em Contato</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Estamos prontos para cuidar do seu pet. Entre em contato conosco para
            agendar uma consulta ou tirar suas dúvidas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-gray-900 mb-6">Informações de Contato</h3>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="bg-orange-100 rounded-lg p-3">
                      <MapPin className="w-6 h-6 text-orange-600" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="text-gray-900 mb-1">Endereço</p>
                    <p className="text-gray-600">
                      Rua dos Veterinários, 123<br />
                      Centro - São Paulo, SP<br />
                      CEP: 01234-567
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="bg-orange-100 rounded-lg p-3">
                      <Phone className="w-6 h-6 text-orange-600" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="text-gray-900 mb-1">Telefone</p>
                    <p className="text-gray-600">
                      <a href="tel:+5511999999999" className="hover:text-orange-600 transition-colors">
                        (11) 99999-9999
                      </a>
                      <br />
                      <a href="tel:+551133334444" className="hover:text-orange-600 transition-colors">
                        (11) 3333-4444
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="bg-orange-100 rounded-lg p-3">
                      <Mail className="w-6 h-6 text-orange-600" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="text-gray-900 mb-1">E-mail</p>
                    <p className="text-gray-600">
                      <a href="mailto:contato@petklinic.com.br" className="hover:text-orange-600 transition-colors">
                        contato@petklinic.com.br
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="bg-orange-100 rounded-lg p-3">
                      <Clock className="w-6 h-6 text-orange-600" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="text-gray-900 mb-1">Horário de Funcionamento</p>
                    <p className="text-gray-600">
                      Segunda a Sexta: 8h às 20h<br />
                      Sábados: 8h às 18h<br />
                      Domingos: 9h às 13h<br />
                      <span className="text-orange-600">Emergências: 24h</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Emergency Banner */}
            <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6">
              <h3 className="text-red-900 mb-2">Emergências 24 Horas</h3>
              <p className="text-red-700 mb-4">
                Em caso de emergência, ligue imediatamente:
              </p>
              <a
                href="tel:+5511999999999"
                className="inline-block bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors"
              >
                (11) 99999-9999
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-gray-900 mb-6">Envie uma Mensagem</h3>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-700 mb-2">
                  Nome Completo
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Seu nome"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-700 mb-2">
                  E-mail
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="seu@email.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-gray-700 mb-2">
                  Telefone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="(11) 99999-9999"
                />
              </div>

              <div>
                <label htmlFor="pet" className="block text-gray-700 mb-2">
                  Nome do Pet
                </label>
                <input
                  type="text"
                  id="pet"
                  name="pet"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Nome do seu pet"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-gray-700 mb-2">
                  Mensagem
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                  placeholder="Como podemos ajudar você e seu pet?"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700 transition-colors"
              >
                Enviar Mensagem
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
