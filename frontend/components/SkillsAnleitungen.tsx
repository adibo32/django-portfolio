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
    cards: [
      {
        title: "Videos mit Claude schneiden",
        desc: "Von der Claude-Installation bis zum fertigen Reel: 6 Schritte, 5 Werkzeuge und 3 Prompts zum Kopieren.",
      },
      {
        title: "Film per Chat: Reels mit Claude & Remotion",
        desc: "Ein Satz wird ein 30-Sekunden-Reel: 6 Schritte, 3 Werkzeuge und 3 Prompts zum Kopieren.",
      },
      {
        title: "Compact in Claude testen",
        desc: "Den installierten Compact-Skill mit fiktiven Notizen testen und die Antwort danach prüfen.",
      },
      {
        title: "Odoo 20: Was bricht, was es kostet",
        desc: "Testlauf mit vier erfundenen Firmen: was vor dem Upgrade bricht, was die Rechte-Umstellung bedeutet und wie viel Arbeit es wird.",
      },
    ],
    toolTag: "Werkzeug",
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
    cards: [
      {
        title: "Editing videos with Claude",
        desc: "From installing Claude to the finished reel: 6 steps, 5 tools and 3 prompts to copy.",
      },
      {
        title: "Film via chat: reels with Claude & Remotion",
        desc: "One sentence becomes a 30-second reel: 6 steps, 3 tools and 3 prompts to copy.",
      },
      {
        title: "Test Compact in Claude (German)",
        desc: "Test the installed Compact skill with fictional notes and check Claude’s follow-up answer.",
      },
      {
        title: "Odoo 20: what breaks, what it costs (German)",
        desc: "A test run with four fictional companies: what breaks before the upgrade, what the permission change means and how much work it is.",
      },
    ],
    toolTag: "Tool",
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
    cards: [
      {
        title: "Monter des vidéos avec Claude",
        desc: "De l'installation de Claude au reel terminé : 6 étapes, 5 outils et 3 prompts à copier.",
      },
      {
        title: "Un film par chat : reels avec Claude et Remotion",
        desc: "Une phrase devient un reel de 30 secondes : 6 étapes, 3 outils et 3 prompts à copier.",
      },
      {
        title: "Tester Compact dans Claude (en allemand)",
        desc: "Testez le skill Compact installé avec des notes fictives, puis vérifiez la réponse de Claude.",
      },
      {
        title: "Odoo 20 : ce qui casse, ce que ça coûte (en allemand)",
        desc: "Un test avec quatre entreprises fictives : ce qui casse avant la mise à niveau, ce que change la refonte des droits et le travail que cela représente.",
      },
    ],
    toolTag: "Outil",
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
    cards: [
      {
        title: "مونتاج الفيديو مع Claude",
        desc: "من تثبيت Claude إلى الفيديو الجاهز: 6 خطوات و5 أدوات و3 أوامر للنسخ.",
      },
      {
        title: "فيلم عبر الدردشة: مقاطع مع Claude وRemotion",
        desc: "جملة واحدة تتحول إلى فيديو 30 ثانية: 6 خطوات و3 أدوات و3 أوامر للنسخ.",
      },
      {
        title: "اختبار Compact في Claude (بالألمانية)",
        desc: "اختبر مهارة Compact المثبّتة بملاحظات خيالية، ثم تحقّق من إجابة Claude.",
      },
      {
        title: "Odoo 20: ما الذي يتعطل وكم يكلف (بالألمانية)",
        desc: "تجربة على أربع شركات خيالية: ما يتعطل قبل الترقية، وماذا يعني تغيير نظام الصلاحيات، وكم يستغرق العمل.",
      },
    ],
    toolTag: "أداة",
    cardLink: "اقرأ الدليل",
    moreTitle: "المزيد قريبًا",
    moreDesc: "أدلة ومهارات جديدة حول Claude وأدوات الذكاء الاصطناعي تأتي هنا.",
  },
};

const ENTRIES = [
  { href: "/anleitungen/claude-videoschnitt", card: 0 },
  { href: "/anleitungen/film-per-chat", card: 1 },
  { href: "/anleitungen/claude-compact", card: 2 },
  { href: "/odoo-20-check", card: 3 },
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
                <p className="eyebrow">{e.card === 3 ? t.toolTag : t.tag}</p>
                <h2 className="h3-card mb-2.5">{t.cards[e.card].title}</h2>
                <p className="text-base leading-[1.55] text-muted">
                  {t.cards[e.card].desc}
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
