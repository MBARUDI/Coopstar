"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { faqs } from "@/lib/data";

// JSON-LD para FAQ Schema (inserido via dangerouslySetInnerHTML)
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

interface AccordionItemProps {
  faq: (typeof faqs)[0];
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}

function AccordionItem({ faq, isOpen, onToggle, index }: AccordionItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      className={`border rounded-[1.5rem] overflow-hidden transition-all duration-300 ${
        isOpen
          ? "border-accent/30 bg-accent/5 shadow-soft-md"
          : "border-neutral-100 bg-white hover:border-accent/20 hover:shadow-soft-sm"
      }`}
    >
      <button
        id={`faq-btn-${faq.id}`}
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${faq.id}`}
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset rounded-2xl"
      >
        <span className="font-semibold text-neutral-900 text-base pr-4">
          {faq.question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="shrink-0"
        >
          <ChevronDown
            size={20}
            className={`transition-colors ${
              isOpen ? "text-accent" : "text-neutral-400"
            }`}
            aria-hidden="true"
          />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`faq-panel-${faq.id}`}
            role="region"
            aria-labelledby={`faq-btn-${faq.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <p className="px-6 pb-6 text-neutral-600 leading-relaxed text-sm">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>("f1");

  const toggle = (id: string) => setOpenId(openId === id ? null : id);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-32 bg-white"
    >
      {/* JSON-LD FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Dúvidas Frequentes"
          title="Perguntas"
          highlight="Respondidas"
          subtitle="Tudo que você precisa saber antes de fechar com a Coopstar Express."
        />

        {/* Ícone decorativo */}
        <div className="flex justify-center mb-12">
          <div className="w-20 h-20 bg-accent/10 rounded-3xl flex items-center justify-center">
            <HelpCircle size={40} className="text-accent" aria-hidden="true" />
          </div>
        </div>

        <div className="space-y-3" role="list">
          {faqs.map((faq, index) => (
            <div key={faq.id} role="listitem">
              <AccordionItem
                faq={faq}
                isOpen={openId === faq.id}
                onToggle={() => toggle(faq.id)}
                index={index}
              />
            </div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-10 text-center text-neutral-600"
        >
          Não encontrou sua resposta?{" "}
          <a
            href="#contato"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contato")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-accent font-semibold hover:underline focus-visible:underline"
          >
            Fale com a gente
          </a>
        </motion.p>
      </div>
    </section>
  );
}
