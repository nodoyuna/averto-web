import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Casos de uso",
  description: "Descubre cómo Averto ayuda a SOFOM, arrendadoras, factoraje y crédito por nómina a digitalizar su operación.",
};

const useCases = [
  {
    title: "SOFOM",
    subtitle: "Sociedades Financieras de Objeto Múltiple",
    description: "Originación digital + control de aprobación + expediente auditable.",
    benefits: [
      "Solicitudes digitales con captura de documentos",
      "Verificación de identidad (KYC) integrada",
      "Workflow de aprobación con roles y motivos",
      "Expediente completo para auditoría CNBV",
      "Firma electrónica de contratos",
      "Gestión de cartera y pagos",
    ],
    color: "bg-[#0f4c75]",
  },
  {
    title: "Arrendadora",
    subtitle: "Arrendamiento financiero y puro",
    description: "Formalización rápida + control de pagos + cartera visible.",
    benefits: [
      "Alta de clientes con validación de documentos",
      "Contratos de arrendamiento con firma digital",
      "Control de pagos y rentas",
      "Tabla de amortización automática",
      "Conciliación de pagos por archivo",
      "Reportes de cartera y morosidad",
    ],
    color: "bg-[#1b6a9c]",
  },
  {
    title: "Factoraje",
    subtitle: "Factoraje financiero",
    description: "Alta de clientes + validación + workflow de autorización.",
    benefits: [
      "Onboarding de cedentes y deudores",
      "Validación de documentos y facturas",
      "Checklist de aprobación configurable",
      "Contratos marco y cesiones",
      "Control de operaciones y vencimientos",
      "Conciliación de pagos",
    ],
    color: "bg-[#3282b8]",
  },
  {
    title: "Crédito por nómina",
    subtitle: "Descuento vía nómina",
    description: "Flujo simple y repetible para equipos con volumen.",
    benefits: [
      "Solicitud digital simplificada",
      "Verificación de identidad rápida",
      "Aprobación automática por reglas",
      "Firma de pagaré y contrato",
      "Integración con nómina para descuentos",
      "Gestión de cartera por empleador",
    ],
    color: "bg-[#16213e]",
  },
];

export default function CasosDeUsoPage() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <section className="section-padding bg-white border-b border-[#e2e8f0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-[#1a1a2e] mb-6">
                Casos de uso
              </h1>
              <p className="text-xl text-[#374151] leading-relaxed">
                Averto se adapta a diferentes tipos de instituciones financieras. Descubre cómo podemos ayudarte.
              </p>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {useCases.map((useCase, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl border border-[#e2e8f0] overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className={`${useCase.color} p-6`}>
                    <h2 className="text-2xl font-bold text-white mb-1">
                      {useCase.title}
                    </h2>
                    <p className="text-white/70 text-sm">{useCase.subtitle}</p>
                  </div>
                  <div className="p-6">
                    <p className="text-[#374151] text-lg mb-6">
                      {useCase.description}
                    </p>
                    <ul className="space-y-3">
                      {useCase.benefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="flex items-start gap-3">
                          <svg className="w-5 h-5 text-[#0f4c75] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          <span className="text-[#374151] text-sm">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-[#f8fafc]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1a1a2e] mb-6">
                ¿Tu caso de uso no está aquí?
              </h2>
              <p className="text-lg text-[#374151] mb-8">
                Averto es modular y configurable. Platiquemos sobre tu operación.
              </p>
              <a
                href="/#contacto"
                className="inline-block bg-[#0f4c75] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#1b6a9c] transition-colors"
              >
                Ver demo
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
