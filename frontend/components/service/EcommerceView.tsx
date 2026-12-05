"use client";

import Image from "next/image";
import { Logo } from "@/lib/logos";
import { useTranslation } from "@/lib/useTranslation";
import {
  voltboxHomeHeight,
  voltboxHomeImage,
  voltboxHomeWidth,
} from "@/lib/voltbox-image";
import { Flow, Glyph, MiniCard, PageHead } from "./parts";

export function EcommerceView() {
  const t = useTranslation().detail.ecommerce;
  const nodes = [
    <Glyph key="i">{t.flow[0].glyph}</Glyph>,
    <Logo key="d" name="django" size={44} />,
    <Logo key="p" name="postgresql" size={44} />,
    <Glyph key="o">{t.flow[3].glyph}</Glyph>,
  ];

  return (
    <>
      <PageHead title={t.title} intro={t.intro} />

      <div className="mt-16">
        <Flow steps={t.flow.map((s, i) => ({ ...s, node: nodes[i] }))} />
      </div>

      <div className="mt-24 grid gap-5 md:grid-cols-3">
        {t.cards.map((c) => (
          <MiniCard
            key={c.title}
            title={c.title}
            text={c.text}
            className="min-h-[220px]"
          />
        ))}
      </div>

      <div
        className="card glass mt-5 rounded-3xl p-10"
        style={{
          background:
            "linear-gradient(160deg, rgba(161,139,255,0.18), rgba(34,211,238,0.06) 55%, rgba(255,255,255,0.03))",
        }}
      >
        <div className="max-w-[680px]">
          <h3 className="h3-card mb-2.5 !text-[26px]">{t.exampleTitle}</h3>
          <p className="text-base leading-[1.55] text-muted">
            {t.exampleText}
          </p>
          <a
            href="https://voltbox.pythonanywhere.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn glass mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white"
          >
            {t.live} ↗
          </a>
        </div>
        <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
          <Image
            src={voltboxHomeImage}
            alt="Voltbox"
            width={voltboxHomeWidth}
            height={voltboxHomeHeight}
            sizes="(min-width: 1024px) 1100px, 100vw"
            className="block h-auto w-full"
          />
        </div>
      </div>
    </>
  );
}
