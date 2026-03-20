import { Instagram, MessageCircle, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-chocolate text-brand-rose pt-24 pb-12 relative overflow-hidden">
      {/* Background soft glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-pink/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Final Strong CTA Section */}
        <div className="bg-brand-rose/10 border border-brand-rose/20 rounded-[2rem] p-10 md:p-16 text-center mb-24 backdrop-blur-sm relative overflow-hidden group hover:border-brand-rose/40 transition-colors duration-500">
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-rose/5 to-transparent pointer-events-none" />
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-white mb-6 leading-tight relative z-10">
            Peça agora e adoçe seu dia <span className="inline-block group-hover:scale-125 transition-transform duration-500 origin-bottom">🍰</span>
          </h2>
          <p className="text-brand-rose/80 text-lg md:text-xl mb-10 max-w-xl mx-auto font-light relative z-10">
            Não deixe para amanhã o doce que você pode comer hoje. Clique no botão abaixo e faça sua encomenda em segundos!
          </p>
          <a 
            href="https://wa.me/5500000000000?text=Ol%C3%A1%2C+estou+no+site+e+gostaria+de+fazer+um+pedido!"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-brand-rose hover:bg-brand-pink text-brand-chocolate font-bold py-5 px-10 rounded-full transition-all duration-300 transform hover:scale-105 shadow-[0_0_20px_rgba(244,114,182,0.15)] hover:shadow-[0_0_30px_rgba(244,114,182,0.4)] text-lg relative z-10"
          >
            <MessageCircle className="w-6 h-6" />
            <span>Chamar no WhatsApp</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-16 px-4">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="text-2xl font-serif font-bold text-brand-white mb-4 tracking-wider">
              Delícias da Gi Sousa
            </span>
            <p className="text-brand-rose/70 font-light max-w-xs leading-relaxed">
              Confeitaria artesanal com ingredientes selecionados para adoçar os melhores momentos da sua vida.
            </p>
          </div>

          <div className="flex flex-col items-center text-center">
            <h4 className="text-brand-gold font-semibold uppercase tracking-widest text-sm mb-6">Contatos</h4>
            <div className="space-y-4">
              <a href="#" className="flex items-center gap-3 text-brand-rose/80 hover:text-brand-white transition-colors group">
                <Instagram className="w-5 h-5 group-hover:-mt-1 transition-all" />
                <span>@deliciasdagisousa</span>
              </a>
              <a href="https://wa.me/5500000000000" className="flex items-center gap-3 text-brand-rose/80 hover:text-brand-white transition-colors group">
                <MessageCircle className="w-5 h-5 group-hover:-mt-1 transition-all" />
                <span>(00) 00000-0000</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end text-center md:text-right">
            <h4 className="text-brand-gold font-semibold uppercase tracking-widest text-sm mb-6">Informações</h4>
            <div className="space-y-4 flex flex-col items-center md:items-end">
              <div className="flex items-center gap-3 text-brand-rose/80">
                <MapPin className="w-5 h-5 flex-shrink-0" />
                <span>São Paulo, SP - Delivery local</span>
              </div>
              <div className="flex items-center gap-3 text-brand-rose/80">
                <Clock className="w-5 h-5 flex-shrink-0" />
                <span>Seg a Sáb: 09h às 19h</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-brand-rose/10 pt-8 mt-8 text-center text-brand-rose/40 text-sm font-light">
          <p>&copy; {new Date().getFullYear()} Delícias da Gi Sousa. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
