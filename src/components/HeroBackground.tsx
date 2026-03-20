"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const images = [
  // Chocolate cake with drip
  "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
  // Elegant strawberry cake
  "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
  // Gourmet dessert presentation
  "https://images.unsplash.com/photo-1621303837174-89787a7d4729?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
];

export default function HeroBackground() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000); // Troca a imagem a cada 5 segundos
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-brand-chocolate">
      {images.map((src, index) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity duration-[2000ms] ease-in-out ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <Image
            src={src}
            alt="Bolos artesanais"
            fill
            className={`object-cover object-center ${
              index === current ? "animate-slow-zoom" : ""
            }`}
            priority={index === 0}
          />
        </div>
      ))}
      
      {/* Overlay gradiente premium animado */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#2D1A13]/90 via-[#2D1A13]/60 to-brand-rose/20 mix-blend-multiply z-20 pointer-events-none" />
      
      {/* Efeitos de luz / partículas orgânicas em movimento */}
      <div className="absolute top-1/4 left-1/4 w-72 md:w-96 h-72 md:h-96 bg-brand-pink/30 rounded-full blur-[100px] animate-blob mix-blend-screen z-20 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 md:w-96 h-72 md:h-96 bg-brand-gold/30 rounded-full blur-[100px] animate-blob animation-delay-2000 mix-blend-screen z-20 pointer-events-none" />
    </div>
  );
}
