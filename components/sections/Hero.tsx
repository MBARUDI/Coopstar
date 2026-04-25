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
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 via-primary-800/60 to-transparent" />
      </div>

      {/* Floating orbs decorativos */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-primary-400/10 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-3xl">
          {/* Badge de destaque */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-accent/20 border border-accent/30 text-accent text-sm font-semibold rounded-full"
          >
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse-slow" />
            Atendendo há mais de 9 anos em São Paulo
          </motion.div>

          {/* Título principal */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
          >
            Entregas{" "}
            <span className="text-accent">Rápidas</span>,
            <br />
            <span className="text-neutral-200">Negócios em</span>
            <br />
            <span className="text-white">Movimento.</span>
          </motion.h1>

          {/* Subtítulo */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="text-neutral-300 text-xl md:text-2xl leading-relaxed mb-10 max-w-xl"
          >
            Moto frete, delivery dedicado e entregas fora da capital.
            Funcionamos{" "}
            <strong className="text-white">24 horas</strong>, segundo a
            segundo.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <Button
              variant="accent"
              size="lg"
              onClick={() => scrollTo("#contato")}
              aria-label="Solicitar orçamento gratuito"
            >
              Solicitar Orçamento Grátis
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => scrollTo("#servicos")}
              aria-label="Ver nossos serviços"
              className="border-white/40 text-white hover:bg-white hover:text-primary-900"
            >
              Ver Serviços
            </Button>
          </motion.div>

          {/* Badges de confiança */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-wrap gap-4"
          >
            {badges.map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-2 text-neutral-300 text-sm"
              >
                <div className="w-7 h-7 bg-accent/15 border border-accent/30 rounded-lg flex items-center justify-center">
                  <Icon size={14} className="text-accent" aria-hidden="true" />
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
