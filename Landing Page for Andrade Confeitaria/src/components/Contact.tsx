import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { MessageCircle, CreditCard, Smartphone, MapPin, Clock } from "lucide-react";

export function Contact() {
  return (
    <section id="contato" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-block bg-pink-100 text-pink-700 px-4 py-2 rounded-full mb-4">
            📞 Entre em Contato
          </span>
          <h2 className="text-gray-900 mb-4">
            Faça sua Encomenda
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Conte-nos sobre a sua celebração! Para orçamentos, dúvidas ou pedidos, fale conosco diretamente.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <Card className="border-2 border-green-100 hover:border-green-300 transition-colors">
            <CardContent className="p-6 text-center space-y-4">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <MessageCircle className="size-8 text-green-600" />
              </div>
              <div>
                <h3 className="text-gray-900 mb-2">WhatsApp</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Atendimento rápido e personalizado
                </p>
                <p className="text-green-600 mb-4">+55 21 98764-4036</p>
                <Button
                  className="w-full bg-green-600 hover:bg-green-700"
                  onClick={() => window.open('https://wa.me/5521987644036', '_blank')}
                >
                  <MessageCircle className="mr-2 size-4" />
                  Abrir WhatsApp
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-purple-100 hover:border-purple-300 transition-colors">
            <CardContent className="p-6 text-center space-y-4">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <CreditCard className="size-8 text-purple-600" />
              </div>
              <div>
                <h3 className="text-gray-900 mb-2">Formas de Pagamento</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Aceitamos diversas formas de pagamento
                </p>
                <div className="space-y-2">
                  <div className="flex items-center justify-center gap-2 text-sm text-gray-700">
                    <Smartphone className="size-4 text-teal-600" />
                    <span>PIX</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-sm text-gray-700">
                    <CreditCard className="size-4 text-blue-600" />
                    <span>Cartão de Crédito</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-sm text-gray-700">
                    <CreditCard className="size-4 text-green-600" />
                    <span>Cartão de Débito</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 max-w-4xl mx-auto">
          <Card className="bg-gradient-to-br from-pink-50 to-purple-50 border-none">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="size-5 text-pink-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-gray-900">Localização</p>
                      <p className="text-sm text-gray-600">Atendimento para toda a região do Rio de Janeiro</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="size-5 text-pink-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-gray-900">Horário de Atendimento</p>
                      <p className="text-sm text-gray-600">Segunda a Sábado: 9h às 18h</p>
                      <p className="text-sm text-gray-600">Domingo: Mediante agendamento</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-2xl shadow-sm">
                  <h3 className="text-gray-900 mb-3">💡 Dicas para seu Pedido</h3>
                  <ul className="text-sm text-gray-600 space-y-2">
                    <li>• Faça seu pedido com antecedência mínima de 48h</li>
                    <li>• Para festas grandes, reserve com 1 semana</li>
                    <li>• Consulte disponibilidade para temas especiais</li>
                    <li>• Personalizações são nosso diferencial!</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}