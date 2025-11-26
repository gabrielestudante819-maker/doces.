import { Heart, Award, Users, Sparkles } from "lucide-react";

export function About() {
  const features = [
    {
      icon: Heart,
      title: "Feito com Amor",
      description: "Cada doce é preparado com carinho e dedicação especial para você."
    },
    {
      icon: Award,
      title: "Qualidade Premium",
      description: "Ingredientes selecionados e receitas exclusivas para garantir o melhor sabor."
    },
    {
      icon: Users,
      title: "Atendimento Personalizado",
      description: "Trabalhamos junto com você para criar o doce perfeito para sua celebração."
    },
    {
      icon: Sparkles,
      title: "Decoração Única",
      description: "Transformamos seus sonhos em realidade com decorações personalizadas."
    }
  ];

  return (
    <section id="sobre" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-block bg-pink-100 text-pink-700 px-4 py-2 rounded-full mb-4">
            💖 Nossa História
          </span>
          <h2 className="text-gray-900 mb-6">
            Transformando Açúcar e Carinho em Arte
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            A <span className="text-pink-600">Andrade Confeitaria</span> nasceu da paixão em transformar açúcar e carinho em verdadeiras obras de arte comestíveis. Vitoria Lima e sua equipe se dedicam a cada detalhe, garantindo que o seu pedido chegue com o máximo de sabor e qualidade, pronto para celebrar a vida. De aniversários simples a grandes festas, temos o doce perfeito para você!
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="bg-gradient-to-br from-pink-500 to-pink-600 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                <feature.icon className="size-6 text-white" />
              </div>
              <h3 className="text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
