import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Mariana Silva",
    text: "O melhor bolo que já comi! Pedi para o aniversário da minha filha e fez o maior sucesso. Massa molhadinha e recheio na medida certa. Parabéns pelo talento Gi!",
  },
  {
    id: 2,
    name: "Carlos Almeida",
    text: "Os doces finos da Gi são de outro mundo. O brigadeiro de pistache é simplesmente maravilhoso. Recomendo de olhos fechados, minha família adorou.",
  },
  {
    id: 3,
    name: "Fernanda Costa",
    text: "Sempre que tenho uma pequena comemoração, encomendo do kit festa. É muito prático, e a apresentação é impecável. Muito capricho em cada detalhe.",
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-brand-chocolate relative overflow-hidden" id="depoimentos">
      {/* Decorative background circle */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-brand-gold uppercase tracking-[0.2em] text-sm font-semibold mb-3 block">Depoimentos</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-white mb-6">
            O Que Nossos Clientes Dizem
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-brand-white/5 backdrop-blur-md p-8 md:p-10 rounded-3xl border border-brand-white/10 hover:bg-brand-white/10 hover:-translate-y-2 transition-all duration-300">
              <div className="flex gap-1.5 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-brand-gold text-brand-gold drop-shadow-md" />
                ))}
              </div>
              <p className="text-brand-white/90 italic mb-8 font-light leading-relaxed text-lg">
                &quot;{testimonial.text}&quot;
              </p>
              <p className="text-brand-gold font-semibold tracking-wide flex items-center gap-3">
                <span className="w-6 h-[1px] bg-brand-gold/50 block"></span>
                {testimonial.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
