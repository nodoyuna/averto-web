import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Producto",
  description: "Averto centraliza el ciclo completo del crédito con módulos claros y operación auditable.",
};

const modules = [
  {
    title: "Onboarding + Solicitudes",
    description: "Formularios digitales para persona física y moral. Carga de documentos, estados de solicitud y asignación de responsables. Todo en un flujo claro y repetible.",
    features: [
      "Formularios configurables",
      "Carga de documentos",
      "Estados y asignación automática",
      "Captura persona física/moral",
    ],
  },
  {
    title: "Expediente + Auditoría",
    description: "Expediente único por cliente con todas las evidencias. Bitácora completa de quién hizo qué y cuándo. Acceso instantáneo a historial.",
    features: [
      "Expediente centralizado",
      "Evidencias KYC y documentos",
      "Historial de cambios",
      "Bitácora de acciones",
    ],
  },
  {
    title: "Aprobación + Políticas",
    description: "Checklist configurable por producto. Aprobación simple o doble según el monto. Reglas automáticas para auto-rechazo.",
    features: [
      "Checklist configurable",
      "Aprobación simple o doble",
      "Reglas de auto-rechazo",
      "Motivos de decisión",
    ],
  },
  {
    title: "Core de Crédito (Lite)",
    description: "Gestión de créditos con monto, plazo y tasa. Tablas de amortización automáticas. Control de cuotas y saldo insoluto.",
    features: [
      "Monto, plazo, tasa",
      "Tabla de amortización",
      "Cuotas: pagadas, pendientes, vencidas",
      "Cálculo de saldo insoluto",
    ],
  },
  {
    title: "Pagos + Conciliación",
    description: "Registro de pagos manual o por carga de archivo. Conciliación automática por referencia, monto y fecha.",
    features: [
      "Registro manual de pagos",
      "Carga de movimientos CSV",
      "Matching automático",
      "Reporte de conciliación",
    ],
  },
  {
    title: "Contratos + Firma",
    description: "Plantillas de contrato personalizables. Generación de PDF y firma electrónica con validez legal vía JAAK.",
    features: [
      "Plantillas de contrato",
      "Generación PDF automática",
      "Firma electrónica (JAAK)",
      "Evidencia y trazabilidad",
    ],
  },
];

export default function ProductoPage() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <section className="section-padding bg-white border-b border-[#e2e8f0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-[#1a1a2e] mb-6">
                Producto
              </h1>
              <p className="text-xl text-[#374151] leading-relaxed">
                Averto centraliza el ciclo completo del crédito con módulos claros y operación auditable.
              </p>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-16">
              {modules.map((module, index) => (
                <div
                  key={index}
                  className={`flex flex-col lg:flex-row gap-8 items-center ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <div className="flex-1">
                    <h2 className="text-2xl md:text-3xl font-bold text-[#1a1a2e] mb-4">
                      {module.title}
                    </h2>
                    <p className="text-[#374151] text-lg mb-6 leading-relaxed">
                      {module.description}
                    </p>
                    <ul className="space-y-3">
                      {module.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-3">
                          <svg className="w-5 h-5 text-[#0f4c75] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          <span className="text-[#374151]">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex-1">
                    <div className="bg-[#f8fafc] rounded-2xl p-8 border border-[#e2e8f0] aspect-video flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-[#0f4c75]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                          <svg className="w-8 h-8 text-[#0f4c75]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
                          </svg>
                        </div>
                        <p className="text-[#6b7280] text-sm">Vista del módulo</p>
                      </div>
                    </div>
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
                Si tu operación crece, Averto crece contigo
              </h2>
              <p className="text-lg text-[#374151] mb-8">
                Reglas más avanzadas, integraciones bancarias, automatización y analítica.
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
