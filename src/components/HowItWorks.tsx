import { MousePointerClick, MessageCircle, Truck } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: <MousePointerClick className="w-10 h-10 text-brand-pink drop-shadow-sm" />,
      title: "Escolha seu doce",
      description: "Navegue pelo nosso menu e escolha as delícias que mais combinam com o seu momento especial.",
    },
    {
      icon: <MessageCircle className="w-10 h-10 text-brand-pink drop-shadow-sm" />,
      title: "Fale no WhatsApp",
      description: "Clique no botão e envie sua mensagem. Nossa equipe vai te atender com todo o carinho e atenção.",
    },
    {
      icon: <Truck className="w-10 h-10 text-brand-pink drop-shadow-sm" />,
      title: "Receba em casa",
      description: "Pronto! Agora é só aguardar o seu pedido chegar fresquinho e delicioso na sua porta.",
    }
  ];

  return (
    <section className="py-24 bg-background relative overflow-hidden" id="como-funciona">
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-rose/5 rounded-full blur-[80px]" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-gold/5 rounded-full blur-[80px]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <span className="text-brand-gold uppercase tracking-[0.2em] text-sm font-semibold mb-3 block">Passo a Passo</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-chocolate mb-6">
            Como Funciona
          </h2>
          <p className="text-brand-brown/80 max-w-2xl mx-auto text-lg font-light">
            Fazer o seu pedido é muito simples e rápido. Veja como garantir suas delícias em instantes:
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-start gap-12 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-[48px] left-[16%] right-[16%] h-[2px] z-0 border-t-2 border-dashed border-brand-pink/30"></div>
          
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center w-full md:w-1/3 relative z-10 group">
              <div className="w-24 h-24 bg-brand-white rounded-full shadow-lg border-2 border-brand-pink/20 flex items-center justify-center mb-8 bg-[#FFFBF9] group-hover:-translate-y-2 group-hover:shadow-brand-pink/30 group-hover:border-brand-pink/50 transition-all duration-300">
                {step.icon}
              </div>
              <h3 className="text-2xl font-serif font-bold text-brand-chocolate mb-4">{step.title}</h3>
              <p className="text-brand-brown/70 font-light leading-relaxed px-4">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
