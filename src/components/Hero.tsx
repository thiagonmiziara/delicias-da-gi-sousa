import { MessageCircle } from "lucide-react";
import HeroBackground from "@/components/HeroBackground";

export default function Hero() {
  return (
    <section className="relative w-full h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image Setup */}
      <HeroBackground />

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
        <span className="text-brand-gold uppercase tracking-[0.25em] text-xs md:text-sm font-semibold mb-4 md:mb-6 block">Delícias da Gi Sousa</span>
        <h1 className="text-4xl md:text-6xl lg:text-7xl text-brand-white font-serif font-bold leading-tight mb-6">
          Doces artesanais que transformam <span className="text-brand-rose italic">qualquer momento</span> em felicidade
        </h1>
        <p className="text-brand-white/90 text-lg md:text-xl font-light mb-10 max-w-2xl mx-auto">
          Encomende bolos, tortas e doces feitos com amor, ingredientes selecionados e muito carinho para adoçar o seu dia.
        </p>
        
        <a 
          href="https://wa.me/5500000000000?text=Ol%C3%A1%2C+vim+pelo+site+e+quero+fazer+um+pedido"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-3 bg-brand-rose hover:bg-brand-pink text-brand-chocolate font-semibold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-[0_0_20px_rgba(244,114,182,0.3)] hover:shadow-[0_0_30px_rgba(244,114,182,0.6)]"
        >
          <MessageCircle className="w-6 h-6" />
          <span>Fazer pedido no WhatsApp</span>
        </a>
      </div>
      
      {/* Decorative Wave at bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="block w-full h-[40px] md:h-[80px] text-background fill-current">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,120.4,192.27,112.55C235.39,107.06,278.43,84.03,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  );
}
