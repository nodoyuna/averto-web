import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre Averto",
  description: "Averto nace para eliminar fricción operativa en originación y administración de crédito.",
};

export default function SobreAvertoPage() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <section className="section-padding bg-white border-b border-[#e2e8f0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-[#1a1a2e] mb-6">
                Sobre Averto
              </h1>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <div className="prose prose-lg">
                <p className="text-xl text-[#374151] leading-relaxed mb-8">
                  Averto nace para eliminar fricción operativa en originación y administración de crédito. Construimos herramientas que funcionan en producción, con enfoque en control, velocidad y auditoría.
                </p>

                <h2 className="text-2xl font-bold text-[#1a1a2e] mb-4">Nuestra misión</h2>
                <p className="text-[#374151] leading-relaxed mb-8">
                  Digitalizar la operación de crédito en Latinoamérica. Queremos que las instituciones financieras puedan originar, aprobar, firmar y administrar créditos con la misma eficiencia que un banco digital, pero sin necesidad de construir tecnología desde cero.
                </p>

                <h2 className="text-2xl font-bold text-[#1a1a2e] mb-4">Qué nos diferencia</h2>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#0f4c75]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-[#0f4c75]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1a1a2e]">Implementación rápida</h3>
                      <p className="text-[#374151]">No prometemos proyectos de 12 meses. Nuestro MVP se implementa en semanas.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#0f4c75]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-[#0f4c75]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1a1a2e]">Enfoque en auditoría</h3>
                      <p className="text-[#374151]">Todo queda registrado. Construimos pensando en reguladores y auditorías.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#0f4c75]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-[#0f4c75]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1a1a2e]">Hecho para equipos reales</h3>
                      <p className="text-[#374151]">Entendemos la operación porque trabajamos con instituciones que operan crédito todos los días.</p>
                    </div>
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-[#1a1a2e] mb-4">Respaldado por JAAK</h2>
                <p className="text-[#374151] leading-relaxed">
                  Averto utiliza la tecnología de verificación de identidad y firma electrónica de JAAK, líder en México con certificaciones ISO 27001 e ISO 9001. Esto garantiza que tu operación cumple con los más altos estándares de seguridad y validez legal.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-[#f8fafc]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1a1a2e] mb-6">
                ¿Listo para conocernos?
              </h2>
              <p className="text-lg text-[#374151] mb-8">
                Agenda una demo y platiquemos sobre tu operación.
              </p>
              <a
                href="/#contacto"
                className="inline-block bg-[#0f4c75] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#1b6a9c] transition-colors"
              >
                Agendar demo
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
