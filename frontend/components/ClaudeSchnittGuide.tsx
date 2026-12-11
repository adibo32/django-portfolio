"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Copy, Check, YoutubeLogo } from "@phosphor-icons/react";

const PROMPTS = [
  {
    title: "1. Einrichten",
    hint: "Einmal am Anfang: Claude richtet die Grundwerkzeuge für dich ein.",
    text: "Richte in diesem leeren Ordner ein Video-Projekt ein: Remotion, FFmpeg und Whisper installieren, Ordner für Rohmaterial, Audio und Export anlegen und mir jeden Schritt kurz erklären. Zeig mir zuerst den Plan und warte auf mein OK, bevor du etwas installierst.",
  },
  {
    title: "2. Stil lernen",
    hint: "Claude schaut sich deine Referenzvideos an und merkt sich deinen Stil.",
    text: "Schau dir diese Referenzvideos an und beschreibe meinen Stil: Farben, Schrift, Tempo, Übergänge und Untertitel. Speichere das als Stil-Regeln für alle nächsten Videos.",
  },
  {
    title: "3. Schneiden",
    hint: "Dein Rohmaterial rein, fertiges Reel raus.",
    text: "Schneide aus diesem Rohmaterial ein 30-Sekunden-Reel im Hochformat: Hook in den ersten 2 Sekunden, Untertitel einbrennen, Audio auf -14 LUFS, Export 1080x1920.",
  },
];

const TOOLS_CORE = [
  {
    name: "Remotion",
    desc: "Animationen und Titel für dein Video, als Code gebaut.",
  },
  {
    name: "FFmpeg",
    desc: "Das eigentliche Schneiden: Clips, Ton und Export.",
  },
  {
    name: "Whisper",
    desc: "Erstellt deine Untertitel automatisch aus dem Ton.",
  },
];

const TOOLS_EXTRA = [
  {
    name: "HyperFrames",
    desc: "Animierte Grafiken und Frames, die dein Video lebendig machen.",
  },
  {
    name: "yt-dlp",
    desc: "Lädt Referenzvideos herunter. Nutze es nur für Videos, die du herunterladen und verwenden darfst.",
  },
];

const STEPS = [
  {
    n: "1",
    title: "Konto erstellen und Abo wählen",
    text: "Erstelle ein Konto auf claude.ai. Wichtig: Für Claude Code brauchst du ein bezahltes Abo, zum Beispiel Pro. Der kostenlose Tarif reicht für Claude Code laut Anthropic nicht aus.",
  },
  {
    n: "2",
    title: "Claude Code installieren",
    text: "Am einfachsten über die Claude-Desktop-App: herunterladen, installieren und dort den Bereich „Code“ öffnen. Alternativ geht es im Terminal, auf Windows zum Beispiel über PowerShell. Die genauen Befehle zeigt dir die offizielle Anleitung auf code.claude.com.",
  },
  {
    n: "3",
    title: "Ordner anlegen und anmelden",
    text: "Erstelle einen neuen, leeren Ordner für dein Video-Projekt und öffne Claude Code darin. Beim ersten Start öffnet sich dein Browser und du meldest dich mit deinem Claude-Konto an.",
  },
  {
    n: "4",
    title: "Werkzeuge einrichten",
    text: "Kopiere Prompt 1 in Claude. Claude installiert Remotion, FFmpeg und Whisper und legt Ordner für Rohmaterial, Audio und Export an. Du siehst vorher den Plan und gibst dein OK.",
  },
  {
    n: "5",
    title: "Deinen Stil lernen",
    text: "Lege zwei oder drei Videos in den Ordner, deren Stil du magst, und kopiere Prompt 2. Claude merkt sich Farben, Schrift, Tempo und Untertitel als Regeln für deine nächsten Videos.",
  },
  {
    n: "6",
    title: "Schneiden, prüfen, posten",
    text: "Lege dein Rohmaterial in den Ordner und kopiere Prompt 3. Claude schneidet daraus ein Reel im Hochformat. Schau es dir in Ruhe an, sag in einem Satz, was du ändern willst, und poste es erst, wenn du zufrieden bist.",
  },
];

const FLOW = [
  "Konto & Abo",
  "Installation",
  "Ordner öffnen",
  "Einrichten",
  "Stil lernen",
  "Schnitt & Export",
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

export function ClaudeSchnittGuide() {
  return (
    <div className="relative overflow-hidden">
      <div className="blob b1 -left-40 -top-64 size-[600px] bg-accent opacity-20 blur-[130px]" />
      <div className="gridlines" />
      <div className="container-max relative pb-24 pt-8">
        <Link
          href="/"
          className="btn glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white"
        >
          <ArrowLeft size={16} weight="bold" />
          Zur Startseite
        </Link>

        <div className="rise-1">
          <div className="max-w-[760px] pt-14">
            <p className="eyebrow">Anleitung</p>
            <h1 className="h1-detail mb-4 mt-2">Videos mit Claude schneiden</h1>
            <p className="lead">
              Du hast noch nie ein Video geschnitten? Kein Problem. Diese
              Anleitung führt dich Schritt für Schritt von der Installation von
              Claude bis zum fertigen Reel. Claude übernimmt die technische
              Arbeit. Du gibst die Richtung vor und prüfst am Ende alles selbst.
            </p>
          </div>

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
              Die 5 Werkzeuge im Überblick
            </h2>
            <p className="lead mb-8 max-w-[720px]">
              Prompt 1 installiert die ersten drei. HyperFrames und yt-dlp
              richtet Claude erst ein, wenn du sie brauchst.
            </p>
            <p className="eyebrow">Installiert Prompt 1</p>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {TOOLS_CORE.map((tool) => (
                <ToolCard key={tool.name} name={tool.name} desc={tool.desc} />
              ))}
            </div>
            <p className="eyebrow mt-10">Holt Claude bei Bedarf dazu</p>
            <div className="grid gap-5 md:grid-cols-2">
              {TOOLS_EXTRA.map((tool) => (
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
              Mehr brauchst du nicht. Kopiere jeden Prompt in Claude, wenn du an
              der Reihe bist.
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

          {/* YouTube CTA */}
          <section className="pt-16">
            <div className="card glass flex flex-col items-start gap-5 rounded-3xl p-8 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="h3-card mb-2">DenkFrame, KI einfach erklärt</h2>
                <p className="max-w-[560px] text-base leading-[1.55] text-muted">
                  Auf meinem YouTube-Kanal siehst du genau solche Reels und noch
                  mehr einfache Anleitungen rund um Claude und KI im Alltag.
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
