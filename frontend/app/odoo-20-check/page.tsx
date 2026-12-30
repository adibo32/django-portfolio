import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "Odoo 20: Was bricht, was es kostet | Adib IT",
  description:
    "Statischer Check eigener Odoo-Module vor dem Upgrade auf 20.0: was nicht mehr lädt, was die Rechte-Umstellung bedeutet und was die Arbeit kostet. Testlauf mit vier erfundenen Firmen.",
};

type Finding = { sev: string; text: string };

type Case = {
  letter: string;
  company: string;
  branche: string;
  edition: string;
  module: string;
  version: string;
  ampel: "rot" | "gelb" | "gruen";
  lines: number;
  access: number;
  rules: number;
  irAccess: number;
  hours: string;
  jumps: string;
  findings: Finding[];
};

const CASES: Case[] = [
  {
    letter: "A",
    company: "Müller Elektrotechnik GmbH",
    branche: "Handwerk, Elektro",
    edition: "Odoo 18 Community, eigener Server",
    module: "me_auftrag_ext",
    version: "18.0.2.3.1",
    ampel: "rot",
    lines: 149,
    access: 6,
    rules: 3,
    irAccess: 10,
    hours: "4,5",
    jumps: "18 → 20",
    findings: [
      { sev: "hoch", text: "7 Stellen brechen im Code, darunter pytz (3×), read_group und ein toggle_active-Override." },
      { sev: "hoch", text: "Die Material-Regel nennt zwei Gruppen und nur Lesezugriff. In 20 muss beides aufgeteilt werden." },
      { sev: "mittel", text: "Die globale Firma-Regel muss als Zeile ohne Gruppe erhalten bleiben, sonst sieht eine Gruppe mehr als vorher." },
    ],
  },
  {
    letter: "B",
    company: "Nordlicht Handel GmbH & Co. KG",
    branche: "Großhandel",
    edition: "Odoo 18 Enterprise, Odoo.sh, 3 Firmen",
    module: "nh_preislogik",
    version: "18.0.4.1.0",
    ampel: "rot",
    lines: 157,
    access: 9,
    rules: 5,
    irAccess: 16,
    hours: "8,6",
    jumps: "18 → 20",
    findings: [
      { sev: "kritisch", text: "odoo.osv.expression an drei Stellen: das Modul lädt in 20 nicht mehr." },
      { sev: "kritisch", text: "Eine Zugriffszeile hat keine Gruppe, gilt heute also für alle. In 20 bedeutet leere Gruppe Einschränkung." },
      { sev: "hoch", text: "Eine Regel gilt für drei Gruppen, eine weitere nur für Schreiben und Anlegen. Beide müssen zerlegt werden." },
    ],
  },
  {
    letter: "C",
    company: "Casa Verde Gastro GmbH",
    branche: "Gastronomie, 2 Standorte",
    edition: "Odoo 17 Community, POS",
    module: "cv_kasse_bridge",
    version: "17.0.1.0.4",
    ampel: "rot",
    lines: 129,
    access: 4,
    rules: 2,
    irAccess: 6,
    hours: "6,3",
    jumps: "17 → 18 → 19 → 20",
    findings: [
      { sev: "kritisch", text: "tree-Views, seit 18 verboten. Das Modul nimmt drei Sprünge auf einmal." },
      { sev: "hoch", text: "group_operator, name_get, _sql_constraints, pytz und read_group kommen dazu." },
      { sev: "mittel", text: "numbercall und doall im Cron sind seit 18 entfernt." },
    ],
  },
  {
    letter: "D",
    company: "Rheinblick Consulting",
    branche: "Beratung",
    edition: "Odoo 19 Community",
    module: "rb_zeiten",
    version: "19.0.1.0.0",
    ampel: "gelb",
    lines: 63,
    access: 3,
    rules: 1,
    irAccess: 4,
    hours: "2,1",
    jumps: "19 → 20",
    findings: [
      { sev: "offen", text: "Kein Code-Befund. Das Modul nutzt bereits Domain, check_access und env.tz." },
      { sev: "offen", text: "Zu tun ist nur die Umstellung der Sicherheitsdateien: genau der Normalfall für ein gepflegtes Modul." },
    ],
  },
];

const AMPEL: Record<string, string> = {
  rot: "border-[#e2564a]/50 text-[#ffb4ac] bg-[#e2564a]/10",
  gelb: "border-[#e0a63a]/50 text-[#ffdfa3] bg-[#e0a63a]/10",
  gruen: "border-[#3fa86a]/50 text-[#b6f0cd] bg-[#3fa86a]/10",
};

const SEV: Record<string, string> = {
  kritisch: "text-[#ffb4ac]",
  hoch: "text-[#ffd9a8]",
  mittel: "text-muted",
  offen: "text-muted",
};

export default function Odoo20CheckPage() {
  return (
    <>
      <Navbar />
      <main lang="de" dir="ltr" className="relative overflow-hidden">
        <div className="blob b1 -left-40 -top-64 size-[600px] bg-accent opacity-20 blur-[130px]" />
        <div className="gridlines" />
        <div className="container-max relative pb-24 pt-8">
          <Link
            href="/skills-anleitungen"
            className="btn glass inline-flex rounded-full px-5 py-2.5 text-sm font-medium text-white"
          >
            Alle Anleitungen
          </Link>

          <div className="max-w-[920px] pt-14">
            <p className="eyebrow">Werkzeug · Odoo 20</p>
            <h1 className="h1-detail mb-4 mt-2">Odoo 20: Was bricht, was es kostet</h1>
            <p className="lead max-w-[780px]">
              Odoo 20 hat das Rechtesystem umgebaut: <code className="font-mono text-accent">ir.model.access</code> und{" "}
              <code className="font-mono text-accent">ir.rule</code> gibt es nicht mehr. Jedes eigene Modul mit
              Sicherheitsdateien lässt sich ohne Umstellung nicht mehr installieren. Ich lese die Module vor dem
              Upgrade und sage, was bricht, was die Umstellung bedeutet und wie viel Arbeit es wird.
            </p>
            <p className="lead mt-4 max-w-[780px]">
              Hier ein Testlauf mit vier erfundenen Firmen, vier eigenen Modulen und drei Quellversionen. Alle Firmen
              und Daten sind fiktiv.
            </p>
          </div>

          <section aria-labelledby="testlauf" className="mt-14">
            <h2 className="h2-section mb-5" id="testlauf">Der Testlauf</h2>
            <div className="grid gap-5 md:grid-cols-2">
              {CASES.map((c) => (
                <article key={c.letter} className="card glass rounded-3xl p-6 md:p-7">
                  <div className="mb-3 flex items-center gap-3">
                    <span className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] ${AMPEL[c.ampel]}`}>
                      {c.ampel}
                    </span>
                    <span className="font-mono text-xs text-muted">{c.jumps}</span>
                  </div>
                  <h3 className="h3-card mb-1">{c.company}</h3>
                  <p className="mb-4 text-sm text-muted">
                    {c.branche} · {c.edition} · Modul <span className="font-mono">{c.module}</span> v{c.version}
                  </p>
                  <dl className="mb-4 grid grid-cols-3 gap-3 border-y border-white/10 py-3">
                    <div>
                      <dt className="text-xs text-muted">Zeilen</dt>
                      <dd className="text-lg font-semibold">{c.lines}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted">Rechte-Zeilen</dt>
                      <dd className="text-lg font-semibold">{c.access} + {c.rules}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted">danach</dt>
                      <dd className="text-lg font-semibold">{c.irAccess} Zeilen</dd>
                    </div>
                  </dl>
                  <ul className="space-y-2 text-sm leading-relaxed">
                    {c.findings.map((f) => (
                      <li key={f.text} className="flex gap-2">
                        <span className={`w-[74px] shrink-0 whitespace-nowrap pt-[3px] font-mono text-[11px] uppercase tracking-wide ${SEV[f.sev]}`}>{f.sev}</span>
                        <span className="text-muted">{f.text}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-sm text-muted">
                    Aufwand: <strong className="text-white">{c.hours} Stunden</strong>
                  </p>
                </article>
              ))}
            </div>
            <p className="mt-5 text-sm text-muted">
              Zusammen 21,5 Stunden für 498 Zeilen Modulcode, Spanne 15 bis 30 Stunden. Die Schätzung ist offengelegt:
              2 Stunden Grundaufwand je Modul, 1 Stunde je 500 Zeilen, 1,5 Stunden je kritischem Befund.
            </p>
          </section>

          <section aria-labelledby="abdeckung" className="mt-14">
            <h2 className="h2-section mb-5" id="abdeckung">Welche Sprünge geprüft werden</h2>
            <div className="card glass overflow-x-auto rounded-3xl p-6 md:p-7">
              <table className="w-full text-left text-sm">
                <thead className="text-muted">
                  <tr>
                    <th className="pb-3 pr-4 font-medium">Sprung</th>
                    <th className="pb-3 pr-4 font-medium">Regeln</th>
                    <th className="pb-3 font-medium">Stand</th>
                  </tr>
                </thead>
                <tbody className="align-top">
                  <tr className="border-t border-white/10">
                    <td className="py-3 pr-4 font-mono">17.0 → 18.0</td>
                    <td className="py-3 pr-4">8</td>
                    <td className="py-3 text-muted">in Odoo-Quellen belegt</td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <td className="py-3 pr-4 font-mono">18.0 → 19.0</td>
                    <td className="py-3 pr-4">5</td>
                    <td className="py-3 text-muted">in Odoo-Quellen belegt</td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <td className="py-3 pr-4 font-mono">19.0 → 20.0</td>
                    <td className="py-3 pr-4">13, davon 3 als Hinweis</td>
                    <td className="py-3 text-muted">in Odoo-Quellen belegt, die Hinweise sind Community-Angaben</td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <td className="py-3 pr-4 font-mono">16.0 → 17.0 und älter</td>
                    <td className="py-3 pr-4">0</td>
                    <td className="py-3 text-muted">noch nicht abgedeckt, ein Kunde auf 16.0 bekommt einen Hinweis statt einer Entwarnung</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section aria-labelledby="grenzen" className="mt-14">
            <h2 className="h2-section mb-5" id="grenzen">Was der Check nicht macht</h2>
            <div className="card glass rounded-3xl p-6 md:p-7">
              <p className="text-base leading-relaxed text-muted">
                Es läuft kein Odoo-Server und keine Datenbank. Der Check liest Quellcode und schreibt die neue
                Sicherheitsdatei, er hebt keine Datenbank. Ob eine Methode noch existiert, aber anders arbeitet, und
                ob nach der Umstellung ein Portalnutzer mehr sieht als vorher, zeigt erst ein Test auf einer Kopie der
                Datenbank. Genau dieser zweite Teil ist im Kundenprojekt der wichtige.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Die Stundenzahlen sind eine Schätzung mit offengelegter Formel, keine Zusage.
              </p>
            </div>
          </section>

          <section className="mt-14">
            <div className="card glass rounded-3xl p-6 md:p-7">
              <h2 className="h3-card mb-3">Ihr Odoo steht vor einem Upgrade?</h2>
              <p className="mb-5 max-w-[680px] text-base leading-relaxed text-muted">
                Schicken Sie mir die Liste Ihrer eigenen Module und die Version, auf der Sie sind. Sie bekommen eine
                Einschätzung, was bricht, was die Umstellung der Rechte bedeutet und mit welchem Aufwand zu rechnen ist.
              </p>
              <Link href="/contact" className="btn inline-flex rounded-full px-6 py-3 font-semibold">
                Kontakt aufnehmen
              </Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
