import { Button } from "./ui/button";
import { ArrowRight, MessageCircle } from "lucide-react";
import logoImg from "figma:asset/f010d7a16d5ab5735021a8be0693452b5535b6fd.png";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block">
              <span className="bg-pink-100 text-pink-700 px-4 py-2 rounded-full">
                🎂 Doces Artesanais
              </span>
            </div>
            
            <h1 className="text-pink-600">
              O Sabor do Afeto em Cada Doce.
            </h1>
            
            <p className="text-gray-600">
              Bolos Personalizados, Docinhos Tradicionais e Ovos de Páscoa Recheados que tornam seus momentos inesquecíveis.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700"
                onClick={() => document.getElementById('produtos')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Ver Catálogo Completo
                <ArrowRight className="ml-2 size-5" />
              </Button>
              
              <Button
                size="lg"
                variant="outline"
                className="border-green-600 text-green-600 hover:bg-green-50"
                onClick={() => window.open('https://wa.me/5521987644036', '_blank')}
              >
                <MessageCircle className="mr-2 size-5" />
                Fale Conosco no WhatsApp
              </Button>
            </div>
            
            <div className="flex items-center gap-8 pt-4">
              <div>
                <p className="text-pink-600">500+</p>
                <p className="text-sm text-gray-600">Pedidos Realizados</p>
              </div>
              <div>
                <p className="text-pink-600">100%</p>
                <p className="text-sm text-gray-600">Satisfação Garantida</p>
              </div>
              <div>
                <p className="text-pink-600">5★</p>
                <p className="text-sm text-gray-600">Avaliação Média</p>
              </div>
            </div>
          </div>
          
          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-tr from-pink-200 to-purple-200 rounded-full transform scale-110 blur-2xl opacity-30"></div>
            <div className="relative bg-white p-8 rounded-3xl shadow-2xl">
              <img
                src={logoImg}
                alt="Andrade Confeitaria Logo"
                className="w-full max-w-md h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 text-6xl opacity-20 animate-bounce">🍰</div>
      <div className="absolute bottom-20 right-10 text-6xl opacity-20 animate-bounce delay-75">🎂</div>
    </section>
  );
}