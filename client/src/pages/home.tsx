import { useState } from "react";
import Header from "@/components/header";
import Hero from "@/components/hero";
import Portfolio from "@/components/portfolio";
import Quiz from "@/components/quiz";
import Testimonials from "@/components/testimonials";
import CaseStudies from "@/components/case-studies";
import ConsultationBooking from "@/components/consultation-booking";
import CostCalculator from "@/components/cost-calculator";
import Manufacturing from "@/components/manufacturing";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import CallbackModal from "@/components/callback-modal";

export default function Home() {
  const [isCallbackModalOpen, setIsCallbackModalOpen] = useState(false);
  const [callbackCategory, setCallbackCategory] = useState<string>();
  const [callbackQuizResult, setCallbackQuizResult] = useState<string>();

  const openCallback = (category?: string, quizResult?: string) => {
    setCallbackCategory(category);
    setCallbackQuizResult(quizResult);
    setIsCallbackModalOpen(true);
  };

  const closeCallback = () => {
    setIsCallbackModalOpen(false);
    setCallbackCategory(undefined);
    setCallbackQuizResult(undefined);
  };

  return (
    <div className="min-h-screen bg-soft-beige">
      <Header onOpenCallback={() => openCallback()} />
      <Hero onOpenCallback={() => openCallback()} />
      <Portfolio onOpenCallback={(category) => openCallback(category)} />
      <Quiz onOpenCallback={(quizResult) => openCallback(undefined, quizResult)} />
      <Testimonials />
      <CaseStudies />
      <ConsultationBooking />
      <CostCalculator />
      <Manufacturing />
      <Contact />
      <Footer />
      <CallbackModal 
        isOpen={isCallbackModalOpen}
        onClose={closeCallback}
        category={callbackCategory}
        quizResult={callbackQuizResult}
      />
    </div>
  );
}
