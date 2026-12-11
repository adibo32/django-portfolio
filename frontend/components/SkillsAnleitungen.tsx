"use client";

import Link from "next/link";
import { useContext } from "react";
import { ArrowRight, Clock } from "@phosphor-icons/react";
import { LanguageContext } from "@/app/layout";

const COPY = {
  de: {
    eyebrow: "Skills & Anleitungen",
    title: "Skills & Anleitungen",
    intro:
      "Schritt-für-Schritt-Anleitungen und Claude-Skills aus meinen Videos. Jede Anleitung hat ihre eigene Seite mit einem festen Link.",
    tag: "Anleitung",
    cardTitle: "Videos mit Claude schneiden",
    cardDesc:
      "Von der Claude-Installation bis zum fertigen Reel: 6 Schritte, 5 Werkzeuge und 3 Prompts zum Kopieren.",
    cardLink: "Anleitung lesen",
    moreTitle: "Weitere folgen",
    moreDesc:
      "Neue Anleitungen und Skills zu Claude und KI-Werkzeugen kommen hierhin.",
  },
  en: {
    eyebrow: "Skills & guides",
    title: "Skills & Guides",
    intro:
      "Step-by-step guides and Claude skills from my videos. Every guide has its own page with a permanent link.",
    tag: "Guide",
    cardTitle: "Editing videos with Claude",
    cardDesc:
      "From installing Claude to the finished reel: 6 steps, 5 tools and 3 prompts to copy.",
    cardLink: "Read the guide",
    moreTitle: "More coming soon",
    moreDesc: "New guides and skills about Claude and AI tools will land here.",
  },
  fr: {
    eyebrow: "Skills & guides",
    title: "Skills & Guides",
    intro:
      "Des guides pas à pas et des skills Claude tirés de mes vidéos. Chaque guide a sa propre page avec un lien permanent.",
    tag: "Guide",
    cardTitle: "Monter des vidéos avec Claude",
    cardDesc:
      "De l'installation de Claude au reel terminé : 6 étapes, 5 outils et 3 prompts à copier.",
    cardLink: "Lire le guide",
    moreTitle: "D'autres suivront",
    moreDesc:
      "De nouveaux guides et skills sur Claude et les outils IA arriveront ici.",
  },
  ar: {
    eyebrow: "مهارات وأدلة",
    title: "المهارات والأدلة",
    intro:
      "أدلة خطوة بخطوة ومهارات Claude من فيديوهاتي. كل دليل له صفحته الخاصة برابط ثابت.",
    tag: "دليل",
    cardTitle: "مونتاج الفيديو مع Claude",
    cardDesc:
      "من تثبيت Claude إلى الفيديو الجاهز: 6 خطوات و5 أدوات و3 أوامر للنسخ.",
    cardLink: "اقرأ الدليل",
    moreTitle: "المزيد قريبًا",
    moreDesc: "أدلة ومهارات جديدة حول Claude وأدوات الذكاء الاصطناعي تأتي هنا.",
  },
};

const ENTRIES = [
  { href: "/anleitungen/claude-videoschnitt", key: "schnitt" },
];

export function SkillsAnleitungen() {
  const { language } = useContext(LanguageContext);
  const t = COPY[language];

  return (
    <div className="relative overflow-hidden">
      <div className="blob b1 -left-40 -top-64 size-[600px] bg-accent opacity-20 blur-[130px]" />
      <div className="gridlines" />
      <div className="container-max relative pb-24 pt-8">
        <div className="rise-1">
          <div className="max-w-[760px] pt-14">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1 className="h1-detail mb-4 mt-2">{t.title}</h1>
            <p className="lead">{t.intro}</p>
          </div>

          <div className="grid gap-5 pt-14 md:grid-cols-2">
            {ENTRIES.map((e) => (
              <Link
                key={e.href}
                href={e.href}
                className="card glass group rounded-3xl p-8"
              >
                <p className="eyebrow">{t.tag}</p>
                <h2 className="h3-card mb-2.5">{t.cardTitle}</h2>
                <p className="text-base leading-[1.55] text-muted">
                  {t.cardDesc}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 font-semibold text-accent">
                  {t.cardLink}
                  <ArrowRight
                    size={16}
                    weight="bold"
                    className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                  />
                </span>
              </Link>
            ))}

            <div className="rounded-3xl border border-dashed border-border p-8">
              <p className="eyebrow">
                <Clock size={13} className="mr-1 inline-block" />
              </p>
              <h2 className="h3-card mb-2.5 text-muted">{t.moreTitle}</h2>
              <p className="text-base leading-[1.55] text-muted">
                {t.moreDesc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
