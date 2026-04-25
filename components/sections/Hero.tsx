"use client";

import { motion } from "framer-motion";
import { ChevronDown, Star, Clock, MapPin } from "lucide-react";
import Image from "next/image";
import Button from "@/components/ui/Button";

const badges = [
  { icon: Star, text: "+9 anos de experiência" },
  { icon: Clock, text: "Atendimento 24h" },
  { icon: MapPin, text: "São Paulo e Grande SP" },
];

export default function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="inicio"
      aria-label="Introdução Coopstar Express"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-hero"
    >
      {/* Background image com overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero.png"
          alt="Motoboy Coopstar Express em São Paulo"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary-950/80 via-primary-900/60 to-primary-950/80" />
      </div>

      {/* Floating orbs decorativos */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-primary-400/10 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 flex flex-col items-center text-center">
        <div className="max-w-4xl w-full flex flex-col items-center">
          {/* Badge de destaque */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-8 px-5 py-2 bg-accent/15 border border-accent/20 text-accent text-xs font-bold rounded-full tracking-widest uppercase"
          >
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            Excelência em Logística há +9 anos
          </motion.div>

          {/* Título principal */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-extrabold text-white leading-[1.1] mb-8 tracking-tight"
          >
            Entregas <span className="text-accent">Inteligentes</span>,
            <br />
            Conectando <span className="text-white">Negócios.</span>
          </motion.h1>

          {/* Subtítulo */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="text-neutral-300 text-lg md:text-xl leading-relaxed mb-12 max-w-2xl mx-auto"
          >
            Soluções completas de moto frete e delivery dedicado em São Paulo. 
            Operação <strong className="text-white">24 horas</strong> com foco total em agilidade e segurança.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-5 mb-20 justify-center"
          >
            <Button
              variant="accent"
              size="lg"
              className="rounded-2xl px-10 py-7 text-lg shadow-glow-accent"
              onClick={() => scrollTo("#contato")}
              aria-label="Solicitar orçamento gratuito"
            >
              Solicitar Orçamento
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-2xl px-10 py-7 text-lg border-white/20 text-white hover:bg-white/10"
              onClick={() => scrollTo("#servicos")}
              aria-label="Ver nossos serviços"
            >
              Nossos Serviços
            </Button>
          </motion.div>

          {/* Badges de confiança */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-wrap justify-center gap-8"
          >
            {badges.map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-3 text-neutral-400 text-sm font-medium"
              >
                <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center">
                  <Icon size={18} className="text-accent" aria-hidden="true" />
                </div>
                {text}
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{ opacity: { delay: 1 }, y: { repeat: Infinity, duration: 2, ease: "easeInOut" } }}
        onClick={() => scrollTo("#sobre")}
        aria-label="Rolar para próxima seção"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors cursor-pointer"
      >
        <ChevronDown size={32} />
      </motion.button>
    </section>
  );
}
