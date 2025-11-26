import { MessageCircle } from "lucide-react";
import logoImg from "figma:asset/f010d7a16d5ab5735021a8be0693452b5535b6fd.png";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src={logoImg} 
              alt="Andrade Confeitaria Logo" 
              className="h-16 w-16 object-contain"
            />
            <div>
              <h1 className="text-pink-600">Andrade Confeitaria</h1>
              <p className="text-xs text-gray-600">Por Vitoria Lima</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <a href="#sobre" className="text-gray-700 hover:text-pink-600 transition-colors">
              Sobre Nós
            </a>
            <a href="#produtos" className="text-gray-700 hover:text-pink-600 transition-colors">
              Produtos
            </a>
            <a href="#contato" className="text-gray-700 hover:text-pink-600 transition-colors">
              Contato
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/5521987644036"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:bg-green-50 rounded-full transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle className="size-5 text-green-600" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}