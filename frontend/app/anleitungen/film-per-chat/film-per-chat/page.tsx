import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FilmPerChatGuide } from "@/components/FilmPerChatGuide";

export const metadata = {
  title: "Film per Chat: Reels mit Claude & Remotion — Anleitung | Adib",
  description:
    "Schritt-für-Schritt-Anleitung: Ein Satz wird ein 30-Sekunden-Reel. Mit 3 Werkzeugen und 3 Prompts zum Kopieren.",
};

export default function FilmPerChatPage() {
  return (
    <>
      <Navbar />
      <main>
        <FilmPerChatGuide />
      </main>
      <Footer />
    </>
  );
}
