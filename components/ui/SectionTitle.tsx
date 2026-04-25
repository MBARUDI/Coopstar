"use client";

import { motion } from "framer-motion";

interface SectionTitleProps {
  badge?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionTitle({
  badge,
  title,
  highlight,
  subtitle,
  centered = true,
  light = false,
}: SectionTitleProps) {
  const textColor = light ? "text-white" : "text-neutral-900";
  const subtitleColor = light ? "text-neutral-300" : "text-neutral-600";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      className={`mb-16 ${centered ? "text-center" : "text-left"}`}
    >
      {badge && (
        <span className="inline-block mb-4 px-5 py-1.5 bg-accent/10 text-accent text-xs font-bold rounded-full uppercase tracking-widest border border-accent/10">
          {badge}
        </span>
      )}
      <h2 className={`font-display text-4xl md:text-5xl lg:text-6xl font-extrabold ${textColor} leading-[1.1] tracking-tight`}>
        {title}{" "}
        {highlight && (
          <span className="text-accent relative inline-block">
            {highlight}
            <motion.svg
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="absolute -bottom-4 left-0 h-2 md:h-3"
              viewBox="0 0 200 8"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M2 6C30 2 100 2 198 6"
                stroke="#FF6B35"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </motion.svg>
          </span>
        )}
      </h2>
      {subtitle && (
        <p className={`mt-6 text-lg md:text-xl max-w-3xl ${centered ? "mx-auto" : ""} ${subtitleColor} leading-relaxed font-medium`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
