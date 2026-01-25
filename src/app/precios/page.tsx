import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Precios",
  description: "Precios transparentes para Averto. Implementación + plataforma + consumo. Cotización en el día.",
};

export default function PreciosPage() {
  const implementationFeatures = [
    "Configuración de tenant",
    "Plantillas de contrato",
    "Flujo de aprobación",
    "Capacitación equipo",
    "Soporte de implementación",
  ];

  const platformFeatures = [
    "Plataforma Averto completa",
    "Todos los módulos del MVP",
    "Usuarios ilimitados",
    "Soporte estándar",
    "Actualizaciones incluidas",
  ];

  const consumptionItems = [
    {
      item: "Verificación KYC",
      description: "INE, liveness, face match",
    },
    {
      item: "Firma electrónica",
      description: "Por documento firmado",
    },
    {
      item: "Consultas adicionales",
      description: "RENAPO, listas negras, etc.",
    },
  ];

  return (
    <>
      <Header />
      <main className="pt-16">
        <section className="section-padding bg-white border-b border-[#e2e8f0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-[#1a1a2e] mb-6">
                Precios
              </h1>
              <p className="text-xl text-[#374151] leading-relaxed">
                Averto se cobra por implementación + plataforma + consumo (KYC/firma vía JAAK).
              </p>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Implementation */}
              <div className="bg-white rounded-2xl border-2 border-[#e2e8f0] p-8 hover:border-[#0f4c75]/30 transition-colors">
                <div className="text-center mb-6">
                  <span className="inline-block bg-[#f8fafc] text-[#0f4c75] px-4 py-1 rounded-full text-sm font-medium mb-4">
                    One-time
                  </span>
                  <h2 className="text-2xl font-bold text-[#1a1a2e]">Implementación</h2>
                </div>
                <div className="text-center mb-6">
                  <p className="text-[#6b7280]">Configuración inicial</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {implementationFeatures.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-[#0f4c75] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-[#374151] text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Platform */}
              <div className="bg-white rounded-2xl border-2 border-[#0f4c75] p-8 relative">
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-[#0f4c75] text-white px-4 py-1 rounded-full text-sm font-medium">
                    Recomendado
                  </span>
                </div>
                <div className="text-center mb-6 pt-2">
                  <span className="inline-block bg-[#0f4c75]/10 text-[#0f4c75] px-4 py-1 rounded-full text-sm font-medium mb-4">
                    Mensual
                  </span>
                  <h2 className="text-2xl font-bold text-[#1a1a2e]">Plataforma</h2>
                </div>
                <div className="text-center mb-6">
                  <p className="text-[#6b7280]">Plan base para 1 operación</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {platformFeatures.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-[#0f4c75] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-[#374151] text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Consumption */}
              <div className="bg-white rounded-2xl border-2 border-[#e2e8f0] p-8 hover:border-[#0f4c75]/30 transition-colors">
                <div className="text-center mb-6">
                  <span className="inline-block bg-[#f8fafc] text-[#0f4c75] px-4 py-1 rounded-full text-sm font-medium mb-4">
                    Variable
                  </span>
                  <h2 className="text-2xl font-bold text-[#1a1a2e]">Consumo</h2>
                </div>
                <div className="text-center mb-6">
                  <p className="text-[#6b7280]">Por transacción</p>
                </div>
                <ul className="space-y-4 mb-8">
                  {consumptionItems.map((item, index) => (
                    <li key={index} className="border-b border-[#e2e8f0] pb-3 last:border-0">
                      <p className="font-medium text-[#1a1a2e]">{item.item}</p>
                      <p className="text-[#6b7280] text-sm">{item.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-[#f8fafc]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1a1a2e] mb-6">
                Cotización en el día. Sin procesos eternos.
              </h2>
              <p className="text-lg text-[#374151] mb-8">
                Te enviamos una propuesta clara en menos de 24 horas. Los precios dependen de tu volumen y necesidades específicas.
              </p>
              <a
                href="/#contacto"
                className="inline-block bg-[#0f4c75] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#1b6a9c] transition-colors"
              >
                Cotizar en 15 minutos
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
