"use client";

import { motion, type Variants } from "framer-motion";
import { Bike, PackageCheck, MapPin, CheckCircle2, ArrowRight } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import { services } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  Bike,
  PackageCheck,
  MapPin,
};

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.25, 0.1, 0.25, 1] },
  },
};

export default function Services() {
  const scrollToContact = () => {
    document.querySelector("#contato")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="servicos"
      aria-labelledby="services-heading"
      className="py-24 bg-surface"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="O que oferecemos"
          title="Nossos"
          highlight="Serviços"
          subtitle="Soluções logísticas completas para empresas de todos os portes, com agilidade e confiança que o seu negócio merece."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid md:grid-cols-3 gap-8"
        >
          {services.map((service, idx) => {
            const Icon = iconMap[service.icon];
            const isHighlighted = idx === 1;

            return (
              <motion.article
                key={service.id}
                variants={cardVariants}
                aria-labelledby={`service-${service.id}-title`}
                className={`relative group rounded-3xl p-10 border transition-all duration-500 overflow-hidden
                  ${isHighlighted
                    ? "bg-neutral-900 text-white border-transparent shadow-soft-xl scale-105 z-10"
                    : "bg-white border-neutral-100 shadow-soft-sm hover:shadow-soft-lg hover:border-accent/20"
                  }`}
              >
                {/* Ícone */}
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-all duration-300 group-hover:scale-110
                    ${isHighlighted
                      ? "bg-white/10"
                      : "bg-accent/10"
                    }`}
                >
                  <Icon
                    size={28}
                    className={isHighlighted ? "text-accent" : "text-primary-600 group-hover:text-accent"}
                    aria-hidden="true"
                  />
                </div>

                {/* Conteúdo */}
                <h3
                  id={`service-${service.id}-title`}
                  className={`font-display text-xl font-bold mb-1 ${
                    isHighlighted ? "text-white" : "text-neutral-900"
                  }`}
                >
                  {service.title}
                </h3>
                <p
                  className={`text-sm font-semibold mb-4 ${
                    isHighlighted ? "text-accent" : "text-accent"
                  }`}
                >
                  {service.headline}
                </p>
                <p
                  className={`text-base leading-relaxed mb-8 ${
                    isHighlighted ? "text-neutral-300" : "text-neutral-500"
                  }`}
                >
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-8" aria-label={`Incluso em ${service.title}`}>
                  {service.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <CheckCircle2
                        size={16}
                        className={`mt-0.5 shrink-0 ${
                          isHighlighted ? "text-accent" : "text-green-500"
                        }`}
                        aria-hidden="true"
                      />
                      <span className={isHighlighted ? "text-neutral-200" : "text-neutral-600"}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  onClick={scrollToContact}
                  aria-label={`Solicitar ${service.title}`}
                  className={`group/btn flex items-center gap-2 text-sm font-semibold transition-colors
                    ${isHighlighted
                      ? "text-accent hover:text-white"
                      : "text-primary-600 hover:text-accent"
                    }`}
                >
                  {service.cta}
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover/btn:translate-x-1"
                    aria-hidden="true"
                  />
                </button>

                {/* Decorative glow */}
                {isHighlighted && (
                  <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent/10 rounded-full blur-2xl pointer-events-none" />
                )}
              </motion.article>
            );
          })}
        </motion.div>

        {/* CTA inferior */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-14 text-center"
        >
          <p className="text-neutral-600 mb-5 text-lg">
            Não encontrou o que precisa?{" "}
            <strong className="text-primary-600">Fale conosco</strong> e
            montamos uma solução personalizada.
          </p>
          <Button variant="primary" size="lg" onClick={scrollToContact}>
            Solicitar Orçamento Personalizado
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
