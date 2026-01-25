import Header from "@/components/Header";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Contacta a Averto. Agenda una demo de 20 minutos y conoce cómo podemos digitalizar tu operación de crédito.",
};

export default function ContactoPage() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <section className="section-padding bg-white border-b border-[#e2e8f0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-[#1a1a2e] mb-6">
                Contacto
              </h1>
              <p className="text-xl text-[#374151] leading-relaxed">
                Agenda una demo de 20 minutos. Te mostramos el flujo completo y te decimos qué se implementa en 8 semanas.
              </p>
            </div>
          </div>
        </section>

        <ContactForm />

        <section className="section-padding bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-[#f8fafc] rounded-xl p-6 border border-[#e2e8f0]">
                  <div className="w-12 h-12 bg-[#0f4c75]/10 rounded-xl flex items-center justify-center text-[#0f4c75] mb-4">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-[#1a1a2e] mb-2">Email</h3>
                  <a href="mailto:hola@averto.solutions" className="text-[#0f4c75] hover:underline">
                    hola@averto.solutions
                  </a>
                </div>

                <div className="bg-[#f8fafc] rounded-xl p-6 border border-[#e2e8f0]">
                  <div className="w-12 h-12 bg-[#0f4c75]/10 rounded-xl flex items-center justify-center text-[#0f4c75] mb-4">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-[#1a1a2e] mb-2">Horario de atención</h3>
                  <p className="text-[#374151]">Lunes a Viernes, 9:00 - 18:00 (CDMX)</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
