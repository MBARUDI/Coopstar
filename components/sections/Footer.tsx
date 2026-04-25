"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Bike, ArrowRight, Heart } from "lucide-react";

const navLinks = [
  { href: "#sobre", label: "Quem Somos" },
  { href: "#servicos", label: "Serviços" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#faq", label: "FAQ" },
  { href: "#contato", label: "Contato" },
];

const services = [
  "Moto Frete",
  "Delivery Dedicado",
  "Entregas Expressas",
  "Fora da Capital",
  "Serviços Cartoriais",
];

export default function Footer() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer role="contentinfo" className="bg-primary-950 text-neutral-400">
      {/* CTA Banner */}
      <div className="bg-gradient-to-r from-accent to-orange-600">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-2">
              Pronto para acelerar suas entregas?
            </h2>
            <p className="text-white/80 text-sm">
              Solicite um orçamento gratuito e comece hoje mesmo.
            </p>
          </div>
          <button
            onClick={() => scrollTo("#contato")}
            aria-label="Ir para o formulário de contato"
            className="flex items-center gap-3 bg-white text-primary-950 font-extrabold px-10 py-5 rounded-2xl hover:bg-neutral-50 transition-all shadow-soft-xl hover:scale-105 active:scale-95 whitespace-nowrap"
          >
            Solicitar Agora
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </motion.div>
      </div>

      {/* Footer body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Coluna 1 - Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
                <Bike size={20} className="text-white" aria-hidden="true" />
              </div>
              <div>
                <span className="block font-display font-bold text-white text-sm leading-none">
                  COOPSTAR
                </span>
                <span className="block text-accent text-xs font-semibold tracking-widest uppercase">
                  Express
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-6 max-w-xs">
              Especialistas em entregas rápidas e confiáveis em São Paulo há
              mais de 9 anos. Disponível 24h para o seu negócio.
            </p>
            <div className="space-y-2 text-sm">
              <a
                href="tel:+551150523563"
                className="flex items-center gap-2 hover:text-white transition-colors"
                aria-label="Ligar para (11) 5052-3563"
              >
                <Phone size={14} aria-hidden="true" className="text-accent" />
                (11) 5052-3563
              </a>
              <a
                href="mailto:coopstar_express@hotmail.com"
                className="flex items-center gap-2 hover:text-white transition-colors break-all"
                aria-label="Enviar e-mail para coopstar_express@hotmail.com"
              >
                <Mail size={14} aria-hidden="true" className="text-accent" />
                coopstar_express@hotmail.com
              </a>
              <p className="flex items-start gap-2">
                <MapPin size={14} aria-hidden="true" className="text-accent mt-0.5 shrink-0" />
                Av. Juruçê, 898 — Moema, São Paulo-SP
              </p>
            </div>
          </div>

          {/* Coluna 2 - Navegação */}
          <nav aria-label="Navegação do rodapé">
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-5">
              Navegação
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="text-sm hover:text-white hover:translate-x-1 transition-all inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Coluna 3 - Serviços */}
          <nav aria-label="Serviços oferecidos">
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-5">
              Serviços
            </h3>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <a
                    href="#servicos"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo("#servicos");
                    }}
                    className="text-sm hover:text-white hover:translate-x-1 transition-all inline-block"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Coluna 4 - Atendimento */}
          <div>
            <h3 className="font-display font-bold text-white text-xs uppercase tracking-widest mb-6">
              Atendimento
            </h3>
            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" aria-hidden="true" />
                <span className="text-green-500 font-bold tracking-tight">Disponível 24h</span>
              </div>
              <p className="text-neutral-300">Segunda à Segunda</p>
              <p className="text-white font-extrabold text-2xl tracking-tight">24 HORAS</p>
              <p className="text-xs text-neutral-500 leading-relaxed">
                Agendamento com hora marcada.
                <br />
                Retorno em até 30 minutos.
              </p>
              <a
                href="tel:+551150523563"
                className="inline-flex items-center gap-2 mt-4 bg-white/5 border border-white/10 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-white/10 transition-all"
                aria-label="Ligar agora para Coopstar Express"
              >
                <Phone size={14} aria-hidden="true" className="text-accent" />
                Ligar Agora
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer bottom */}
      <div className="border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <p>
            © {new Date().getFullYear()} Coopstar Express. Todos os direitos
            reservados.
          </p>
          <p className="flex items-center gap-1.5">
            Feito com{" "}
            <Heart size={12} className="text-accent fill-accent" aria-hidden="true" />{" "}
            em São Paulo
          </p>
        </div>
      </div>
    </footer>
  );
}
