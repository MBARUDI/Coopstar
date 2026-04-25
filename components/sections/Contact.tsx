"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, CheckCircle, Send } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";

interface FormState {
  name: string;
  company: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

const initialForm: FormState = {
  name: "",
  company: "",
  phone: "",
  email: "",
  service: "",
  message: "",
};

const contactInfo = [
  {
    icon: Phone,
    label: "Telefones",
    value: "(11) 5052-3563 / 5051-4442",
    href: "tel:+551150523563",
  },
  {
    icon: Mail,
    label: "E-mail",
    value: "coopstar_express@hotmail.com",
    href: "mailto:coopstar_express@hotmail.com",
  },
  {
    icon: MapPin,
    label: "Endereço",
    value: "Av. Juruçê, 898 — Moema, São Paulo-SP",
    href: "https://maps.google.com/?q=Av.+Juruçê,+898,+Moema,+São+Paulo",
  },
  {
    icon: Clock,
    label: "Funcionamento",
    value: "24h — Segunda a Segunda-feira",
    href: null,
  },
];

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: Partial<FormState> = {};
    if (!form.name.trim()) newErrors.name = "Nome é obrigatório";
    if (!form.phone.trim()) newErrors.phone = "Telefone é obrigatório";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "E-mail inválido";
    if (!form.message.trim()) newErrors.message = "Mensagem é obrigatória";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1500)); // Simula envio
    setIsLoading(false);
    setSubmitted(true);
    setForm(initialForm);
  };

  const fieldClass = (error?: string) =>
    `w-full px-5 py-4 rounded-2xl border text-base transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent bg-neutral-50
    ${error ? "border-red-300 bg-red-50" : "border-neutral-200 hover:border-neutral-300 focus:bg-white"}`;

  return (
    <section
      id="contato"
      aria-labelledby="contact-heading"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Entre em Contato"
          title="Solicite seu"
          highlight="Orçamento"
          subtitle="Preencha o formulário e retornaremos em até 2 horas com uma proposta personalizada."
        />

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Formulário */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <CheckCircle size={72} className="text-green-500" />
                </motion.div>
                <h3 className="font-display text-2xl font-bold text-neutral-900">
                  Mensagem Enviada!
                </h3>
                <p className="text-neutral-600 max-w-sm">
                  Obrigado pelo contato! Retornaremos em até 2 horas com uma
                  proposta personalizada.
                </p>
                <Button
                  variant="outline"
                  onClick={() => setSubmitted(false)}
                  className="mt-4"
                >
                  Enviar nova mensagem
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Formulário de contato"
                className="space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-bold text-neutral-600 mb-2 uppercase tracking-wide">
                      Nome <span aria-hidden="true" className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Seu nome completo"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      aria-describedby={errors.name ? "err-name" : undefined}
                      aria-invalid={!!errors.name}
                      className={fieldClass(errors.name)}
                    />
                    {errors.name && (
                      <p id="err-name" role="alert" className="mt-1 text-xs text-red-500">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-company" className="block text-sm font-bold text-neutral-600 mb-2 uppercase tracking-wide">
                      Empresa
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      autoComplete="organization"
                      placeholder="Nome da empresa (opcional)"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className={fieldClass()}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-bold text-neutral-600 mb-2 uppercase tracking-wide">
                      Telefone <span aria-hidden="true" className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="(11) 99999-9999"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      aria-describedby={errors.phone ? "err-phone" : undefined}
                      aria-invalid={!!errors.phone}
                      className={fieldClass(errors.phone)}
                    />
                    {errors.phone && (
                      <p id="err-phone" role="alert" className="mt-1 text-xs text-red-500">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-bold text-neutral-600 mb-2 uppercase tracking-wide">
                      E-mail <span aria-hidden="true" className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="seu@email.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      aria-describedby={errors.email ? "err-email" : undefined}
                      aria-invalid={!!errors.email}
                      className={fieldClass(errors.email)}
                    />
                    {errors.email && (
                      <p id="err-email" role="alert" className="mt-1 text-xs text-red-500">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-service" className="block text-sm font-bold text-neutral-600 mb-2 uppercase tracking-wide">
                    Serviço de interesse
                  </label>
                  <select
                    id="contact-service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className={`${fieldClass()} cursor-pointer`}
                  >
                    <option value="">Selecione um serviço...</option>
                    <option value="moto-frete">Moto Frete</option>
                    <option value="delivery">Delivery Dedicado</option>
                    <option value="fora-capital">Fora da Capital</option>
                    <option value="outro">Outro</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-bold text-neutral-600 mb-2 uppercase tracking-wide">
                    Mensagem <span aria-hidden="true" className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    placeholder="Descreva o que você precisa: frequência, regiões, volume estimado de entregas..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    aria-describedby={errors.message ? "err-message" : undefined}
                    aria-invalid={!!errors.message}
                    className={`resize-none ${fieldClass(errors.message)}`}
                  />
                  {errors.message && (
                    <p id="err-message" role="alert" className="mt-1 text-xs text-red-500">{errors.message}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="accent"
                  size="lg"
                  isLoading={isLoading}
                  className="w-full rounded-2xl py-8 text-lg font-bold shadow-soft-lg"
                  aria-label="Enviar mensagem de contato"
                >
                  <Send size={20} aria-hidden="true" className="mr-2" />
                  Enviar Solicitação
                </Button>

                <p className="text-xs text-neutral-400 text-center">
                  * Campos obrigatórios. Retornamos em até 2 horas.
                </p>
              </form>
            )}
          </motion.div>

          {/* Informações de contato */}
          <motion.aside
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-2 space-y-5"
            aria-label="Informações de contato"
          >
            <h3 className="font-display text-xl font-bold text-neutral-900 mb-6">
              Fale diretamente conosco
            </h3>

            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <div
                key={label}
                className="flex items-center gap-5 p-6 bg-white rounded-3xl border border-neutral-100 shadow-soft-sm group hover:shadow-soft-md transition-all duration-300"
              >
                <div className="w-10 h-10 bg-primary-600/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-accent/10 transition-colors">
                  <Icon size={18} className="text-primary-600 group-hover:text-accent transition-colors" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-0.5">
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-sm font-medium text-neutral-900 hover:text-accent transition-colors"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium text-neutral-900">{value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Mapa embed */}
            <div className="mt-6 rounded-2xl overflow-hidden border border-neutral-200 h-48">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.5!2d-46.6564!3d-23.5986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDM1JzU1LjAiUyA0NsKwMzknMjMuMCJX!5e0!3m2!1spt-BR!2sbr!4v1600000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização da Coopstar Express — Av. Juruçê, 898, Moema, São Paulo"
                aria-label="Mapa da localização da Coopstar Express"
              />
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
