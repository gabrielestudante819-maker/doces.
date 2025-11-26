import { Cake, Heart, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-pink-600 to-pink-700 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-white/20 p-2 rounded-full">
                <Cake className="size-6" />
              </div>
              <div>
                <h3 className="text-white">Andrade Confeitaria</h3>
                <p className="text-sm text-pink-100">Por Vitoria Lima</p>
              </div>
            </div>
            <p className="text-pink-100 text-sm">
              Transformando momentos especiais em memórias doces desde o início.
            </p>
          </div>

          <div>
            <h4 className="text-white mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-sm text-pink-100">
              <li>
                <a href="#sobre" className="hover:text-white transition-colors">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#produtos" className="hover:text-white transition-colors">
                  Nossos Produtos
                </a>
              </li>
              <li>
                <a href="#contato" className="hover:text-white transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white mb-4">Contato</h4>
            <div className="flex gap-3 mb-4">
              <a
                href="https://wa.me/5521987644036"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/20 hover:bg-white/30 p-3 rounded-full transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="size-5" />
              </a>
            </div>
            <p className="text-sm text-pink-100">
              Entre em contato conosco para encomendas e orçamentos!
            </p>
          </div>
        </div>

        <div className="border-t border-pink-500 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-pink-100">
            <p>© 2025 Andrade Confeitaria. Microempresa de Doces e Bolos. Todos os direitos reservados.</p>
            <p className="flex items-center gap-2">
              Feito com <Heart className="size-4 fill-current" /> por Vitoria Lima
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}