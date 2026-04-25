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
      className="py-32 bg-neutral-50 relative overflow-hidden"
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
          light={false}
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
              className="bg-white rounded-3xl p-10 relative border border-neutral-100 shadow-soft-sm hover:shadow-soft-lg transition-all duration-300"
            >
              {/* Quote icon */}
              <Quote
                size={40}
                className="text-accent mb-6 opacity-20"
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
              <blockquote className="text-neutral-600 leading-relaxed mb-8 text-lg font-medium italic">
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
                    className="font-bold text-neutral-900 text-sm"
                  >
                    {testimonial.name}
                  </p>
                  <p className="text-neutral-500 text-xs font-medium uppercase tracking-wider">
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
