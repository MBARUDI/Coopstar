"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section
      id="depoimentos"
      aria-labelledby="testimonials-heading"
      className="py-24 bg-gradient-primary relative overflow-hidden"
    >
      {/* Decoração de fundo */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="O que dizem nossos clientes"
          title="Histórias de"
          highlight="Sucesso"
          subtitle="Empresas que confiam na Coopstar Express para manter seus negócios funcionando sem parar."
          light
        />

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.article
              key={testimonial.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              aria-labelledby={`testimonial-${testimonial.id}-author`}
              className="glass rounded-2xl p-8 relative"
            >
              {/* Quote icon */}
              <Quote
                size={36}
                className="text-accent/40 mb-5"
                aria-hidden="true"
              />

              {/* Estrelas */}
              <div
                className="flex gap-1 mb-5"
                role="img"
                aria-label={`Avaliação: ${testimonial.rating} de 5 estrelas`}
              >
                {Array.from({ length: testimonial.rating }).map((_, j) => (
                  <Star
                    key={j}
                    size={16}
                    className="text-amber-400 fill-amber-400"
                    aria-hidden="true"
                  />
                ))}
              </div>

              {/* Texto */}
              <blockquote className="text-neutral-200 leading-relaxed mb-8 text-base italic">
                &ldquo;{testimonial.text}&rdquo;
              </blockquote>

              {/* Autor */}
              <footer className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-full ${testimonial.color} flex items-center justify-center font-display font-bold text-white text-sm shrink-0`}
                  aria-hidden="true"
                >
                  {testimonial.initials}
                </div>
                <div>
                  <p
                    id={`testimonial-${testimonial.id}-author`}
                    className="font-semibold text-white text-sm"
                  >
                    {testimonial.name}
                  </p>
                  <p className="text-neutral-400 text-xs">
                    {testimonial.role} · {testimonial.company}
                  </p>
                </div>
              </footer>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
