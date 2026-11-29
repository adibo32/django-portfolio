import { Navbar } from "@/components/Navbar";
import { ContactInfo } from "@/components/ContactInfo";
import { Footer } from "@/components/Footer";

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="container-max py-16 md:py-24">
        <ContactInfo />
      </main>
      <Footer />
    </>
  );
}
