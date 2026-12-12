import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "Compact in Claude testen | Adib IT",
  description: "Den installierten Compact-Skill in Claude mit einem fiktiven Beispiel testen und das Ergebnis prüfen.",
};

export default function ClaudeCompactPage() {
  return (
    <>
      <Navbar />
      <main lang="de" dir="ltr" className="relative overflow-hidden">
        <div className="blob b1 -left-40 -top-64 size-[600px] bg-accent opacity-20 blur-[130px]" />
        <div className="gridlines" />
        <div className="container-max relative pb-24 pt-8">
          <Link href="/skills-anleitungen" className="btn glass inline-flex rounded-full px-5 py-2.5 text-sm font-medium text-white">Alle Anleitungen</Link>
          <div className="max-w-[920px] pt-14">
            <p className="eyebrow">Anleitung · DenkFrame</p>
            <h1 className="h1-detail mb-4 mt-2">Compact in Claude testen</h1>
            <p className="lead max-w-[760px]">Was passiert, wenn du den installierten Skill <code className="font-mono text-accent">compact</code> in einem laufenden Claude-Chat auswählst? Probier es mit erfundenen Notizen aus und prüfe, welche Eckdaten Claude danach noch nennt.</p>

<section aria-labelledby="bedarf" className="mt-14"><h2 className="h2-section mb-5" id="bedarf">Was du brauchst</h2><div className="card glass rounded-3xl p-6 md:p-7"><p className="text-base leading-relaxed text-muted">Claude im Browser und einen bereits installierten Skill namens <code className="font-mono text-accent">compact</code>. In unserem Test stand er unter <strong>Plugins → Your plugins</strong> auf <strong>Added</strong>. Wenn der Eintrag fehlt, überspring den Test: Diese Anleitung setzt den installierten Skill voraus und enthält keinen Download.</p></div></section>
<section aria-labelledby="schritte" className="mt-14"><h2 className="h2-section mb-5" id="schritte">Vier Schritte zum Nachmachen</h2><ol className="grid list-none gap-5 p-0 md:grid-cols-2">
<li className="card glass rounded-3xl p-6 md:p-7"><h3 className="h3-card mb-3"><span aria-hidden="true" className="mr-2 inline-flex size-8 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-ink">1</span>Test-Chat starten</h3><p className="text-base leading-relaxed text-muted">Öffne einen neuen Chat ohne sensible Daten. Sende fiktive Notizen mit einem Termin, einem Raum, einer Teilnehmergrenze und einer offenen Frage. Lass Claude zunächst nur mit „Notiert.“ antworten.</p></li>
<li className="card glass rounded-3xl p-6 md:p-7"><h3 className="h3-card mb-3"><span aria-hidden="true" className="mr-2 inline-flex size-8 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-ink">2</span>Skill auswählen</h3><p className="text-base leading-relaxed text-muted">Tippe im Eingabefeld <code className="font-mono text-accent">/compact</code>. Wähle im Menü den Eintrag <strong>compact</strong> und sende ihn ab. Im Test war er als <strong>Compact plugin</strong> gekennzeichnet.</p></li>
<li className="card glass rounded-3xl p-6 md:p-7"><h3 className="h3-card mb-3"><span aria-hidden="true" className="mr-2 inline-flex size-8 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-ink">3</span>Auf die Bestätigung warten</h3><p className="text-base leading-relaxed text-muted">Bei uns erschien im selben Chat <strong>Compacted conversation</strong>. Claude zeigte dabei keinen separaten Zusammenfassungstext. Die ursprünglichen Notizen waren beim Zurückscrollen noch sichtbar.</p></li>
<li className="card glass rounded-3xl p-6 md:p-7"><h3 className="h3-card mb-3"><span aria-hidden="true" className="mr-2 inline-flex size-8 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-ink">4</span>Im selben Chat nachfragen</h3><p className="text-base leading-relaxed text-muted">Bitte Claude um die Eckdaten und die offene Frage, ohne die Antworten vorzugeben. Vergleiche seine Antwort mit deinen Notizen. Korrigiere Abweichungen, bevor du damit weiterarbeitest.</p></li></ol></section>
<section aria-labelledby="beispiel" className="mt-14"><h2 className="h2-section mb-5" id="beispiel">Ein Beispiel zum Kopieren</h2><div className="card glass rounded-3xl p-6 md:p-7"><h3 className="h3-card mb-3">Testnotizen</h3><div className="my-3 break-words border-l-2 border-accent pl-4 text-base leading-relaxed text-foreground">Fiktiver E-Book-Workshop: Dienstag um 17 Uhr, etwa 45 Minuten, Raum B. Höchstens zwölf Plätze, vier Leih-Tablets. Der Aushang darf entworfen, aber noch nicht veröffentlicht werden. Offen: Wer lädt am Montag die Tablets? Antworte erst einmal nur mit „Notiert.“</div><h3 className="h3-card mb-3 mt-6">Rückfrage nach <code className="font-mono text-accent">/compact</code></h3><div className="my-3 break-words border-l-2 border-accent pl-4 text-base leading-relaxed text-foreground">Was ist für den Workshop beschlossen und was ist noch offen? Nenne die Eckdaten und die Grenze für den Aushang. Erfinde nichts.</div></div></section>
<section aria-labelledby="grenzen" className="mt-14"><h2 className="h2-section mb-5" id="grenzen">Was der Test zeigt, und was nicht</h2><div className="card glass rounded-3xl p-6 md:p-7"><p className="text-base leading-relaxed text-muted">Im Test nannte Claude unter anderem wieder Dienstag um 17 Uhr, Raum B, zwölf Plätze und vier Leih-Tablets. Auch die Regel zum Aushang und die offene Frage zum Aufladen blieben erhalten.</p><p className="text-base leading-relaxed text-muted mt-4">Komprimierung kann den Arbeitskontext verkürzen. Wir haben hier weder Tokens vorher und nachher gezählt noch eine Kostenersparnis gemessen. Der Skill gibt dir keine Extra-Tokens. Der gleichnamige Befehl in <a className="text-accent underline underline-offset-4" href="https://code.claude.com/docs/en/context-window">Claude Code</a> ist nicht der Gegenstand dieses Browser-Tests.</p></div></section>

          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
