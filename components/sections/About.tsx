"use client";

import { motion } from "framer-motion";
import { Award, Clock, MapPin, TrendingUp } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { stats } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  Award,
  Clock,
  MapPin,
  TrendingUp,
};

export default function About() {
  return (
    <section
      id="sobre"
      aria-labelledby="about-heading"
      className="py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Texto */}
          <div>
            <SectionTitle
              badge="Quem Somos"
              title="Mais que entregas,"
              highlight="soluções"
              subtitle=""
              centered={true}
            />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="space-y-6 text-neutral-600 text-lg leading-relaxed text-center"
            >
              <p>
                A <strong className="text-primary-600">Coopstar Express</strong>{" "}
                é uma empresa especializada em serviços de entregas e coletas,
                atuando no mercado há mais de{" "}
                <strong className="text-primary-600">9 anos</strong>.
              </p>
              <p>
                Nosso propósito é ser o braço logístico do seu negócio: ágeis,
                confiáveis e disponíveis quando você mais precisa. Atendemos
                São Paulo (Capital) e toda a Grande São Paulo com uma equipe
                qualificada e comprometida com o sucesso dos nossos clientes.
              </p>
              <p>
                Funcionamos{" "}
                <strong className="text-primary-600">
                  24 horas, 7 dias por semana
                </strong>
                , incluindo feriados — com agendamento de coleta por hora
                marcada para máxima praticidade.
              </p>
            </motion.div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, i) => {
              const Icon = iconMap[stat.icon];
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group p-8 bg-white rounded-3xl border border-neutral-100 shadow-soft-sm hover:shadow-soft-lg hover:border-accent/20 transition-all duration-300"
                >
                  <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon
                      size={28}
                      className="text-accent"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="font-display text-4xl md:text-5xl font-extrabold text-primary-900 mb-2 tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-neutral-500 text-sm font-bold uppercase tracking-widest">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
