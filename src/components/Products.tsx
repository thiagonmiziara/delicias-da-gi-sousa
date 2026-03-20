import Image from "next/image";
import { MessageCircle } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Bolos Artesanais",
    description: "Massa fofinha, recheios cremosos e cobertura impecável para o seu aniversário ou comemoração.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    name: "Tortas Especiais",
    description: "Tortas de limão, morango, chocolate e outras opções com um toque refinado irresistível.",
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "Doces Gourmet",
    description: "Brigadeiros, beijinhos, surpresas de uva e doces finos feitos com os melhores ingredientes.",
    image: "https://images.unsplash.com/photo-1616035919424-cdfc52f36bde?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    name: "Kits Festa",
    description: "A combinação perfeita de doces e salgados nas proporções exatas para sua festa ser um sucesso.",
    image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  }
];

export default function Products() {
  return (
    <section className="py-24 bg-background relative" id="produtos">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-brand-gold uppercase tracking-[0.2em] text-sm font-semibold mb-3 block">Nosso Menu</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-chocolate mb-6">
            Delícias Feitas Para Você
          </h2>
          <p className="text-brand-brown/80 max-w-2xl mx-auto text-lg font-light">
            Cada doce é preparado artesanalmente para garantir o melhor sabor e a melhor experiência para você e seus convidados.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div 
              key={product.id} 
              className="bg-brand-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-brand-rose/30 flex flex-col group hover:-translate-y-2"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-8 flex flex-col flex-grow bg-white">
                <h3 className="text-2xl font-serif font-bold text-brand-chocolate mb-3">{product.name}</h3>
                <p className="text-brand-brown/70 flex-grow text-sm mb-8 leading-relaxed">{product.description}</p>
                <a 
                  href={`https://wa.me/5500000000000?text=Ol%C3%A1%2C+tenho+interesse+em+${encodeURIComponent(product.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-[#FFFBF9] hover:bg-brand-rose text-brand-chocolate font-medium py-3.5 rounded-xl transition-all duration-300 border border-brand-rose group/btn hover:shadow-md"
                >
                  <MessageCircle className="w-5 h-5 text-brand-pink group-hover/btn:scale-110 transition-transform" />
                  <span>Pedir no WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
