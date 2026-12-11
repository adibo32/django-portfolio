"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Copy, Check, YoutubeLogo } from "@phosphor-icons/react";

const PROMPTS = [
  {
    title: "1. Der Regie-Prompt",
    hint: "Ein Satz genügt: Claude plant daraus das ganze Reel.",
    text: "Du bist mein Filmregisseur. Ich schreibe dir einen Satz, und du planst daraus ein 30-Sekunden-Reel im Hochformat: 4 Szenen, jede mit Bild-Idee, Text auf dem Bildschirm und Übergang. Stil: realistisches Studio, warme Farben, professionelle Montage.",
  },
  {
    title: "2. Der Szenen-Prompt",
    hint: "Claude baut daraus die Komposition in Remotion.",
    text: "Baue in meinem Remotion-Projekt eine Komposition mit 1080 x 1920 und 30 Bildern pro Sekunde. Szene 1 zeigt ein Chatfenster, Szene 2 vier Szenen-Karten, die nacheinander hereingleiten, Szene 3 eine Zeitleiste wie in einem Schnittprogramm, Szene 4 das fertige Reel in einem Handy-Rahmen. Nutze sanfte spring-Animationen.",
  },
  {
    title: "3. Der Untertitel-Prompt",
    hint: "Große Untertitel, die man auf dem Handy wirklich lesen kann.",
    text: "Erstelle große, gut lesbare Untertitel für mein Reel: maximal 4 Wörter pro Zeile, fett, weiß mit weichem Schatten, ein wichtiges Wort pro Satz farbig hervorgehoben.",
  },
];

const TOOLS = [
  {
    name: "Claude",
    desc: "Der Regisseur: plant deine Szenen, Texte und Übergänge und schreibt den Code dafür.",
  },
  {
    name: "Remotion",
    desc: "Das Schnittprogramm als Code: Szenen, Animationen und Untertitel entstehen als Komposition.",
  },
  {
    name: "FFmpeg",
    desc: "Der Export unter der Haube: macht aus der Komposition die fertige MP4-Datei.",
  },
];

const STEPS = [
  {
    n: "1",
    title: "Claude Code bereithalten",
    text: "Du brauchst Claude Code auf deinem Rechner. Falls du ihn noch nicht installiert hast, starte mit den Schritten 1 bis 3 aus der Anleitung „Videos mit Claude schneiden“ — sie ist unten verlinkt.",
  },
  {
    n: "2",
    title: "Projekt anlegen",
    text: "Öffne Claude Code in einem neuen, leeren Ordner und sag ihm, er soll ein Remotion-Video-Projekt einrichten. Claude führt den Befehl npx create-video aus und installiert alles Nötige.",
  },
  {
    n: "3",
    title: "Ein Satz: Szenen planen",
    text: "Kopiere Prompt 1 und gib Claude deinen einen Satz, zum Beispiel „Mach ein Reel über Claude im Büro“. Claude plant daraus die Szenen, Texte und Übergänge.",
  },
  {
    n: "4",
    title: "Bilder erzeugen — ein eigener Schritt",
    text: "Für jede geplante Szene lässt du dir ein realistisches Bild im KI-Bildgenerator erzeugen und legst es im Projektordner ab. Das passiert separat, nicht im selben Chat-Schritt — und braucht keine Kamera.",
  },
  {
    n: "5",
    title: "Komposition bauen und rendern",
    text: "Kopiere Prompt 2 und danach Prompt 3. Claude baut die Komposition in Remotion. Ein Befehl (npx remotion render) exportiert das fertige Video — Remotion nutzt FFmpeg im Hintergrund.",
  },
  {
    n: "6",
    title: "Prüfen, ändern, posten",
    text: "Schau dir das Reel in Ruhe an. Sag in einem Satz, was du ändern willst, und poste es erst, wenn du zufrieden bist. Fertig ist dein 30-Sekunden-Reel im Hochformat (1080 x 1920).",
  },
];

const FLOW = [
  "1 Satz",
  "Szenenplan",
  "Bilder separat",
  "Komposition",
  "Render",
  "Prüfen & Posten",
];

function PromptCard({
  title,
  hint,
  text,
}: {
  title: string;
  hint: string;
  text: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="card glass rounded-3xl p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="h3-card">{title}</h3>
          <p className="mt-1.5 text-[15px] leading-[1.5] text-muted">{hint}</p>
        </div>
        <button
          onClick={copy}
          className="btn glass inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-white"
          aria-label="Prompt kopieren"
        >
          {copied ? (
            <>
              <Check size={16} weight="bold" className="text-accent" />
              Kopiert
            </>
          ) : (
            <>
              <Copy size={16} weight="bold" />
              Kopieren
            </>
          )}
        </button>
      </div>
      <p
        className="mt-4 rounded-2xl border border-border bg-background/60 p-5 text-[15px] leading-[1.6] text-foreground"
        style={{ fontFamily: "var(--font-mono-ui), ui-monospace, monospace" }}
      >
        „{text}“
      </p>
    </div>
  );
}

function ToolCard({ name, desc }: { name: string; desc: string }) {
  return (
    <div className="card glass rounded-3xl p-7">
      <h3 className="h3-card mb-2.5">{name}</h3>
      <p className="text-base leading-[1.55] text-muted">{desc}</p>
    </div>
  );
}

export function FilmPerChatGuide() {
  return (
    <div className="relative overflow-hidden">
      <div className="blob b1 -left-40 -top-64 size-[600px] bg-accent opacity-20 blur-[130px]" />
      <div className="gridlines" />
      <div className="container-max relative pb-24 pt-8">
        <Link
          href="/skills-anleitungen"
          className="btn glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white"
        >
          <ArrowLeft size={16} weight="bold" />
          Alle Anleitungen
        </Link>

        <div className="rise-1">
          <div className="max-w-[760px] pt-14">
            <p className="eyebrow">Anleitung</p>
            <h1 className="h1-detail mb-4 mt-2">
              Film per Chat: Reels mit Claude &amp; Remotion
            </h1>
            <p className="lead">
              Du hast noch nie ein Video geschnitten? Kein Problem. Am Ende
              hast du ein 30-Sekunden-Reel, das aus einem einzigen Chat-Satz
              entstanden ist. Drei Werkzeuge arbeiten zusammen: Claude ist der
              Regisseur und plant die Szenen, Remotion ist das Schnittprogramm
              als Code, FFmpeg exportiert das fertige Video.
            </p>
          </div>

          {/* Ehrlichkeit */}
          <section className="pt-16" aria-labelledby="echt-title">
            <h2 id="echt-title" className="h2-section mb-4">
              So ehrlich ist das DenkFrame-Video dazu
            </h2>
            <p className="lead max-w-[720px]">
              Der Ablauf im Video (ein Satz im Chat, dann entsteht alles von
              selbst) ist eine Illustration und im Video auch so
              gekennzeichnet. In echt passiert es in Schritten: Claude plant
              die Szenen, die Bilder entstehen separat im Bildgenerator,
              danach baut Claude die Komposition und rendert. Das dauert
              Minuten statt Sekunden — aber keine Tage.
            </p>
          </section>

          {/* Schritt für Schritt */}
          <section className="pt-16" aria-labelledby="schritte-title">
            <h2 id="schritte-title" className="h2-section mb-8">
              Schritt für Schritt
            </h2>
            <div className="grid gap-5 md:grid-cols-2">
              {STEPS.map((s) => (
                <div key={s.n} className="card glass rounded-3xl p-7">
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-full bg-accent text-base font-bold text-accent-ink">
                      {s.n}
                    </span>
                    <h3 className="h3-card">{s.title}</h3>
                  </div>
                  <p className="mt-3 text-base leading-[1.6] text-muted">
                    {s.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Werkzeuge */}
          <section className="pt-16" aria-labelledby="tools-title">
            <h2 id="tools-title" className="h2-section mb-4">
              Die 3 Werkzeuge im Überblick
            </h2>
            <p className="lead mb-8 max-w-[720px]">
              Mehr brauchst du nicht. Alle drei richtet Claude bei der
              Einrichtung für dich ein.
            </p>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {TOOLS.map((tool) => (
                <ToolCard key={tool.name} name={tool.name} desc={tool.desc} />
              ))}
            </div>
          </section>

          {/* Prompts */}
          <section className="pt-16" aria-labelledby="prompts-title">
            <h2 id="prompts-title" className="h2-section mb-4">
              3 Prompts zum Kopieren
            </h2>
            <p className="lead mb-8 max-w-[720px]">
              Kopiere jeden Prompt in Claude, wenn du an der Reihe bist.
            </p>
            <div className="grid gap-5">
              {PROMPTS.map((p) => (
                <PromptCard
                  key={p.title}
                  title={p.title}
                  hint={p.hint}
                  text={p.text}
                />
              ))}
            </div>
          </section>

          {/* Ablauf */}
          <section className="pt-16" aria-labelledby="ablauf-title">
            <h2 id="ablauf-title" className="h2-section mb-8">
              Der ganze Ablauf auf einen Blick
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              {FLOW.map((f, i) => (
                <div key={f} className="flex items-center gap-3">
                  {i > 0 && <span className="text-xl text-accent">→</span>}
                  <span className="card glass rounded-full px-5 py-2.5 text-[15px] font-medium text-white">
                    {f}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Kosten */}
          <section className="pt-16" aria-labelledby="kosten-title">
            <h2 id="kosten-title" className="h2-section mb-4">
              Was es kostet und was du wissen musst
            </h2>
            <div className="grid gap-5 md:grid-cols-2">
              <div className="card glass rounded-3xl p-7">
                <h3 className="h3-card mb-2.5">Kosten: 0 € für den Start</h3>
                <p className="text-base leading-[1.55] text-muted">
                  Remotion ist für Einzelpersonen und kleine Teams kostenlos,
                  FFmpeg ist kostenlos und Open Source. Die realistischen
                  Bilder kommen aus einem KI-Bildgenerator, die Stimme aus
                  einer Text-zu-Sprache-Stimme oder deiner eigenen Aufnahme.
                </p>
              </div>
              <div className="card glass rounded-3xl p-7">
                <h3 className="h3-card mb-2.5">Ehrlich gesagt</h3>
                <p className="text-base leading-[1.55] text-muted">
                  OpenArt Director bleibt bequemer, weil dort alles in einem
                  Chatfenster passiert. Der eigene Weg braucht einmal die
                  Einrichtung — danach ist jeder Film eine Sache von Minuten.
                </p>
              </div>
            </div>
          </section>

          {/* YouTube CTA */}
          <section className="pt-16">
            <div className="card glass flex flex-col items-start gap-5 rounded-3xl p-8 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="h3-card mb-2">DenkFrame, KI einfach erklärt</h2>
                <p className="max-w-[560px] text-base leading-[1.55] text-muted">
                  Auf meinem YouTube-Kanal siehst du genau solche Reels und
                  noch mehr einfache Anleitungen rund um Claude und KI im
                  Alltag.
                </p>
              </div>
              <a
                href="https://www.youtube.com/@DenkFrameKI"
                target="_blank"
                rel="noopener noreferrer"
                className="btn glass inline-flex shrink-0 items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
              >
                <YoutubeLogo size={20} weight="fill" className="text-accent" />
                Zum YouTube-Kanal
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
