import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ClaudeSchnittGuide } from "@/components/ClaudeSchnittGuide";

export const metadata = {
  title: "Videos mit Claude schneiden — Anleitung | Adib",
  description:
    "Schritt-für-Schritt-Anleitung: Von der Claude-Installation bis zum fertigen Reel. Mit 5 Werkzeugen und 3 Prompts zum Kopieren.",
};

export default function ClaudeVideoschnittPage() {
  return (
    <>
      <Navbar />
      <main>
        <ClaudeSchnittGuide />
      </main>
      <Footer />
    </>
  );
}
