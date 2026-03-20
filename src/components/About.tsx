import Image from "next/image";
import { Heart } from "lucide-react";

export default function About() {
  return (
    <section className="py-24 bg-brand-rose/10" id="sobre">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
          <div className="w-full md:w-1/2 relative">
            <div className="relative h-[400px] md:h-[550px] w-full rounded-[2rem] overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1556910103-1c02745a872f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Gi Sousa preparando doces"
                fill
                className="object-cover"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-2 md:-right-6 bg-brand-white p-5 rounded-2xl shadow-xl border border-brand-rose/20 max-w-[220px]">
              <div className="flex items-center gap-3 text-brand-pink mb-2">
                <Heart className="w-6 h-6 fill-current" />
              </div>
              <p className="text-brand-chocolate font-bold text-sm">Feito com muito amor, de forma 100% artesanal</p>
            </div>
          </div>
          
          <div className="w-full md:w-1/2 mt-12 md:mt-0">
            <span className="text-brand-gold uppercase tracking-[0.2em] text-sm font-semibold mb-4 block">Nossa História</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-chocolate mb-6 leading-tight">
              Muito prazer, eu sou a <span className="text-brand-pink">Gi Sousa</span>
            </h2>
            <div className="text-brand-brown/80 space-y-4 text-lg font-light leading-relaxed">
              <p>
                A confeitaria sempre foi a minha maior paixão. Desde pequena, via como um simples bolo era capaz de reunir a família e arrancar sorrisos autênticos.
              </p>
              <p>
                A <strong className="font-semibold text-brand-chocolate">Delícias da Gi Sousa</strong> nasceu desse desejo: transformar ingredientes selecionados em verdadeiras obras de arte comestíveis que marcam os seus melhores momentos.
              </p>
              <p>
                Nossa produção é totalmente focada em qualidade. Cada docinho, cada fatia de bolo leva um toque especial e muito carinho, feito especialmente para você.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
