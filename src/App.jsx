import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import QuoteBuilder from "./components/QuoteBuilder";
import Process from "./components/Process";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <QuoteBuilder />
        <Process />
        <Faq />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}