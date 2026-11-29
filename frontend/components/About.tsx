"use client";

import { motion } from "motion/react";
import { usePages } from "@/lib/usePages";
import { CheckCircle } from "@phosphor-icons/react";

export function About() {
  const t = usePages().about;
  const highlights = t.highlights;

  return (
    <section id="about" className="py-20 md:py-32 bg-surface">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Metrics */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-mono uppercase tracking-widest text-accent mb-4 inline-block">
              {t.eyebrow}
            </span>
            <h2 className="heading-lg mb-8">
              {t.title}
            </h2>

            <div className="space-y-4 mb-8">
              {highlights.map((item) => (
                <div key={item.label} className="flex gap-4">
                  <CheckCircle
                    size={24}
                    className="text-accent flex-shrink-0 mt-1"
                  />
                  <div>
                    <div className="font-bold text-foreground text-lg">
                      {item.label}
                    </div>
                    <div className="text-muted text-sm">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="prose prose-invert max-w-none text-muted space-y-4">
              <p>{t.p1}</p>
              <p>{t.p2}</p>
            </div>
          </motion.div>

          {/* Right: Skills */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-8"
          >
            {/* Skill Groups */}
            {t.groups.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-semibold uppercase tracking-widest text-accent mb-3">
                  {group.title}
                </h3>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-foreground"
                    >
                      <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Languages */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-accent mb-3">
                {t.languagesTitle}
              </h3>
              <ul className="space-y-2">
                {t.languages.map((lang) => (
                  <li
                    key={lang}
                    className="flex items-center gap-2 text-foreground"
                  >
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    {lang}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
