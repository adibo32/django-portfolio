"use client";

import { motion } from "motion/react";
import { usePages } from "@/lib/usePages";
import {
  Gear,
  Database,
  Plug,
  Sparkle,
  CheckCircle,
} from "@phosphor-icons/react";

const META = [
  { icon: Gear, highlight: true },
  { icon: Database, highlight: false },
  { icon: Plug, highlight: true },
  { icon: Sparkle, highlight: false },
];

const TECH_LABELS = [
  "Odoo 16",
  "Python 3.12",
  "Django / Flask",
  "PostgreSQL",
  "REST APIs",
  "Lobster Platform",
  "Docker",
  "Git / Odoo.sh",
];

export function Services() {
  const t = usePages().skillsPage;
  const services = t.items.map((it, i) => ({ id: i, ...it, icon: META[i].icon, highlight: META[i].highlight }));
  return (
    <section id="services" className="py-20 md:py-32 bg-surface">
      <div className="container-max">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-3xl"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-accent mb-4 inline-block">
            {t.eyebrow}
          </span>
          <h2 className="heading-lg mb-4">
            {t.title}
          </h2>
          <p className="text-lg text-muted">
            {t.text}
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`p-8 rounded-xl border transition-all ${
                  service.highlight
                    ? "border-accent/50 bg-gradient-to-br from-accent/5 to-transparent"
                    : "border-border hover:border-accent/30"
                }`}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 rounded-lg bg-accent/10">
                    <Icon size={24} className="text-accent" weight="bold" />
                  </div>
                  {service.highlight && (
                    <span className="text-xs font-mono uppercase tracking-widest text-accent mt-1">
                      {t.core}
                    </span>
                  )}
                </div>

                <h3 className="heading-md mb-3">{service.title}</h3>
                <p className="text-muted mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Use Cases */}
                <div className="space-y-2">
                  {service.useCases.map((useCase: string) => (
                    <div key={useCase} className="flex items-center gap-2">
                      <CheckCircle
                        size={16}
                        className="text-accent flex-shrink-0"
                      />
                      <span className="text-sm text-foreground">
                        {useCase}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Tech Stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 pt-16 border-t border-border"
        >
          <h3 className="heading-md mb-6">{t.techTitle}</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {TECH_LABELS.map((label, i) => ({ label, category: t.categories[i] })).map((tech) => (
              <div
                key={tech.label}
                className="p-4 rounded-lg bg-background border border-border text-center"
              >
                <div className="font-semibold text-foreground">
                  {tech.label}
                </div>
                <div className="text-xs text-muted mt-1">{tech.category}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
