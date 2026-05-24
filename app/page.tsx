"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="min-h-screen overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1920&q=80"
            alt="Gaming Background"
            fill
            className="object-cover opacity-40"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
        </div>

        {/* Animated Particles */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-purple-500 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                opacity: Math.random() * 0.5 + 0.2,
              }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <h1 className="text-7xl md:text-9xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 text-glow tracking-tight">
            DARK RANGERS
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Enter a world where shadows hold power and legends are forged. 
            Join the elite ranks of the Dark Rangers and conquer the unknown.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="https://youtu.be/OFLMCyiG5VY?si=yBjTRQXOGNeAueo2"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-bold text-lg text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50 box-glow"
            >
              <span className="relative z-10 flex items-center gap-2">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                WATCH TRAILER
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
            <button className="px-8 py-4 border-2 border-purple-500 rounded-full font-bold text-lg text-purple-400 hover:bg-purple-500/20 transition-all duration-300 hover:scale-105">
              JOIN NOW
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-32 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=1920&q=80"
            alt="Features Background"
            fill
            className="object-cover opacity-20"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 text-glow">
            GAME FEATURES
          </h2>
          <p className="text-gray-400 text-center mb-16 text-lg max-w-2xl mx-auto">
            Experience next-generation gaming with cutting-edge features
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "⚔️",
                title: "Epic Combat",
                desc: "Master intense battles with fluid combat mechanics and devastating combos",
              },
              {
                icon: "🌍",
                title: "Open World",
                desc: "Explore vast landscapes filled with secrets, dungeons, and legendary creatures",
              },
              {
                icon: "🎭",
                title: "Custom Heroes",
                desc: "Create and customize your unique ranger with endless possibilities",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="group p-8 bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-2xl border border-purple-500/30 backdrop-blur-sm transition-all duration-500 hover:scale-105 hover:border-purple-500/60 box-glow"
                style={{
                  transform: `translateY(${scrollY * 0.05 * (i + 1)}px)`,
                  opacity: 1 - Math.min(scrollY * 0.001, 0.3),
                }}
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-purple-300">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="relative py-32 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1920&q=80"
            alt="Gallery Background"
            fill
            className="object-cover opacity-15"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/90" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-500 text-glow-accent">
            SCREENSHOTS
          </h2>
          <p className="text-gray-400 text-center mb-16 text-lg">
            Glimpses into the Dark Rangers universe
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "https://images.unsplash.com/photo-1552820728-8b83bb6b2b0e?w=600&q=80",
              "https://images.unsplash.com/photo-1493711662062-fa541f7f3d24?w=600&q=80",
              "https://images.unsplash.com/photo-1542751110-97427bbecf20?w=600&q=80",
              "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&q=80",
              "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&q=80",
              "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&q=80",
            ].map((src, i) => (
              <div
                key={i}
                className="relative aspect-video rounded-xl overflow-hidden group cursor-pointer"
              >
                <Image
                  src={src}
                  alt={`Screenshot ${i + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1920&q=80"
            alt="CTA Background"
            fill
            className="object-cover opacity-30"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-purple-900/50 to-black" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 text-glow">
            READY TO JOIN?
          </h2>
          <p className="text-xl text-gray-300 mb-10 leading-relaxed">
            The darkness awaits. Become a legend. Your journey begins now.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-10 py-5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-bold text-xl text-white transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50 box-glow">
              PLAY FREE NOW
            </button>
            <Link
              href="https://youtu.be/OFLMCyiG5VY?si=yBjTRQXOGNeAueo2"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-5 border-2 border-pink-500 rounded-full font-bold text-xl text-pink-400 hover:bg-pink-500/20 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              WATCH TRAILER
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-4 border-t border-purple-900/30">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 mb-4">
            DARK RANGERS
          </h3>
          <p className="text-gray-500 mb-6">© 2024 Dark Rangers. All rights reserved.</p>
          <div className="flex justify-center gap-6">
            {["Twitter", "Discord", "YouTube", "Instagram"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}