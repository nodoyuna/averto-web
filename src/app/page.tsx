import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ValueProposition from "@/components/ValueProposition";
import Problems from "@/components/Problems";
import HowItWorks from "@/components/HowItWorks";
import Modules from "@/components/Modules";
import Integrations from "@/components/Integrations";
import Security from "@/components/Security";
import TargetAudience from "@/components/TargetAudience";
import Results from "@/components/Results";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ValueProposition />
        <Problems />
        <HowItWorks />
        <Modules />
        <Integrations />
        <Security />
        <TargetAudience />
        <Results />
        <FAQ />
        <FinalCTA />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
