import { MessageCircle } from "lucide-react";

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/5500000000000?text=Ol%C3%A1%2C+vim+pelo+site+e+quero+fazer+um+pedido"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#1EBE5D] text-white p-4.5 rounded-full shadow-[0_4px_14px_0_rgba(37,211,102,0.39)] hover:shadow-[0_6px_20px_rgba(37,211,102,0.3)] transition-all duration-300 hover:scale-110 flex items-center justify-center group"
      aria-label="Contato pelo WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
      
      {/* Tooltip visible on desktop on hover */}
      <span className="absolute right-full mr-4 bg-white text-brand-chocolate text-sm font-semibold py-2 px-3.5 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap hidden md:block border border-gray-100">
        Faça seu pedido!
        <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 bg-white rotate-45 border-r border-t border-gray-100"></span>
      </span>
    </a>
  );
}
