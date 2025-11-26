import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { MessageCircle } from "lucide-react";

import ovosColherImg from "figma:asset/6ed234f93b5ced00ab2197cfd829457389d32fcd.png";
import boloTianaImg from "figma:asset/d743b4e1e50a94829abd7fc28d899cee0b31c02c.png";
import boloToyStoryImg from "figma:asset/5a360bca0792545a2ad074db858f820b7d45819c.png";
import boloFloresRosaImg from "figma:asset/cdebc4b4bc3c69c34210c67f660ca192ab8ec576.png";
import boloFloresRoxoImg from "figma:asset/1bc6606bfb2c9651bdae4fddde57f2ff1f9fb278.png";

export function Products() {
  const products = [
    {
      id: 1,
      name: "Ovos de Colher Gourmet",
      description: "A explosão de sabor da Páscoa (e fora dela!). Casca de chocolate recheada com cremes especiais e coberturas irresistíveis. Peça o seu!",
      image: ovosColherImg,
      badge: "Mais Vendido",
      price: "Sob Consulta"
    },
    {
      id: 2,
      name: "Bolos Personalizados - Temas Infantis",
      description: "O bolo que celebra o tema dos seus sonhos! Com decoração em chantininho ou cobertura cremosa, criamos o bolo perfeito para sua festa de aniversário.",
      image: boloTianaImg,
      badge: "Destaque",
      price: "A partir de R$ 150,00"
    },
    {
      id: 3,
      name: "Bolos Personalizados - Toy Story",
      description: "Bolos temáticos especiais! Com decoração personalizada e sabores deliciosos. Ideal para festas inesquecíveis.",
      image: boloToyStoryImg,
      badge: null,
      price: "A partir de R$ 150,00",
      note: "Personalizamos conforme seu tema"
    },
    {
      id: 4,
      name: "Bolos Decorados - Flores Artesanais",
      description: "Elegância e sofisticação! Bolos com flores de glacê feitas à mão e degradê delicado. Perfeitos para celebrações especiais.",
      image: boloFloresRosaImg,
      badge: "Elegante",
      price: "A partir de R$ 180,00",
      note: "Com topo personalizado"
    },
    {
      id: 5,
      name: "Bolos Ombré com Flores",
      description: "Design moderno com efeito degradê e flores de glacê em tons de roxo. Uma obra de arte comestível para seu evento especial.",
      image: boloFloresRoxoImg,
      badge: null,
      price: "A partir de R$ 180,00",
      note: "Decoração artesanal exclusiva"
    }
  ];

  const handleWhatsAppClick = (productName: string) => {
    const message = encodeURIComponent(`Olá! Gostaria de fazer um orçamento para: ${productName}`);
    window.open(`https://wa.me/5521987644036?text=${message}`, '_blank');
  };

  return (
    <section id="produtos" className="py-16 md:py-24 bg-gradient-to-b from-pink-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-block bg-pink-100 text-pink-700 px-4 py-2 rounded-full mb-4">
            🎂 Nossos Produtos
          </span>
          <h2 className="text-gray-900 mb-4">
            Destaques da Nossa Vitrine
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore nossa seleção especial de doces artesanais, criados com ingredientes premium e muito amor.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative h-64 overflow-hidden">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                {product.badge && (
                  <Badge className="absolute top-4 right-4 bg-pink-600 hover:bg-pink-700">
                    {product.badge}
                  </Badge>
                )}
              </div>
              
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-sm text-gray-600">{product.description}</p>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div>
                    <p className="text-pink-600">{product.price}</p>
                    {product.note && (
                      <p className="text-xs text-gray-500 mt-1">{product.note}</p>
                    )}
                  </div>
                  
                  <Button
                    size="sm"
                    className="bg-green-600 hover:bg-green-700"
                    onClick={() => handleWhatsAppClick(product.name)}
                  >
                    <MessageCircle className="mr-2 size-4" />
                    Encomendar
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Não encontrou o que procura? Entre em contato conosco!
          </p>
          <Button
            size="lg"
            variant="outline"
            className="border-pink-600 text-pink-600 hover:bg-pink-50"
            onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Ver Mais Informações
          </Button>
        </div>
      </div>
    </section>
  );
}