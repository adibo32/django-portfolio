import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SkillsAnleitungen } from "@/components/SkillsAnleitungen";

export const metadata = {
  title: "Skills & Anleitungen | Adib",
  description:
    "Schritt-für-Schritt-Anleitungen und Claude-Skills aus den DenkFrame-Videos. Jede Anleitung hat ihre eigene Seite mit festem Link.",
};

export default function SkillsAnleitungenPage() {
  return (
    <>
      <Navbar />
      <main>
        <SkillsAnleitungen />
      </main>
      <Footer />
    </>
  );
}
