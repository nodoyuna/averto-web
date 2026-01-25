import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Seguridad",
  description: "Averto está diseñado para operación financiera: trazabilidad, acceso controlado y evidencias.",
};

const securityFeatures = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: "RBAC por roles",
    description: "Control de accesos granular. Define qué puede ver y hacer cada usuario según su rol en la organización.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: "Multi-tenant",
    description: "Separación completa por organización. Cada institución opera aislada con su configuración y datos.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: "Audit log",
    description: "Historial inmutable de todas las acciones. Quién hizo qué, cuándo y desde dónde.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Trazabilidad de identidad",
    description: "Evidencias de verificación de identidad y firma electrónica vinculadas a cada operación.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
      </svg>
    ),
    title: "Exportación de datos",
    description: "Exporta tus datos en cualquier momento. Backups automáticos y recuperación disponible.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    title: "Cifrado de datos",
    description: "Datos cifrados en tránsito y en reposo. Conexiones seguras con TLS 1.3.",
  },
];

export default function SeguridadPage() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <section className="section-padding bg-white border-b border-[#e2e8f0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-[#1a1a2e] mb-6">
                Seguridad
              </h1>
              <p className="text-xl text-[#374151] leading-relaxed">
                Averto está diseñado para operación financiera: trazabilidad, acceso controlado y evidencias.
              </p>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {securityFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="bg-[#f8fafc] rounded-xl p-6 border border-[#e2e8f0]"
                >
                  <div className="w-14 h-14 bg-[#0f4c75]/10 rounded-xl flex items-center justify-center text-[#0f4c75] mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-bold text-[#1a1a2e] mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-[#374151] text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-[#f8fafc]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-[#1a1a2e] mb-6">
                ¿Necesitas más información técnica?
              </h2>
              <p className="text-lg text-[#374151] mb-8">
                Solicita nuestra hoja técnica de seguridad con detalles de infraestructura, cumplimiento y controles.
              </p>
              <a
                href="/#contacto"
                className="inline-block bg-[#0f4c75] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#1b6a9c] transition-colors"
              >
                Solicitar hoja técnica
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
