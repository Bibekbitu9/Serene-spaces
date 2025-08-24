import Header from "@/components/header";
import Hero from "@/components/hero";
import Portfolio from "@/components/portfolio";
import Quiz from "@/components/quiz";
import Manufacturing from "@/components/manufacturing";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import CallbackModal from "@/components/callback-modal";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Hero />
      <Portfolio />
      <Quiz />
      <Manufacturing />
      <Contact />
      <Footer />
      <CallbackModal />
    </div>
  );
}
