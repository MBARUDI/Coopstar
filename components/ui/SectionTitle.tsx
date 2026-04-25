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
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`mb-12 ${centered ? "text-center" : "text-left"}`}
    >
      {badge && (
        <span className="inline-block mb-3 px-4 py-1 bg-accent/10 text-accent text-sm font-semibold rounded-full uppercase tracking-wider">
          {badge}
        </span>
      )}
      <h2 className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold ${textColor} leading-tight`}>
        {title}{" "}
        {highlight && (
          <span className="text-accent relative">
            {highlight}
            <svg
              className="absolute -bottom-1 left-0 w-full"
              height="4"
              viewBox="0 0 200 4"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M0 2 Q50 0 100 2 Q150 4 200 2"
                stroke="#FF6B35"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        )}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-lg md:text-xl max-w-2xl ${centered ? "mx-auto" : ""} ${subtitleColor} leading-relaxed`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
