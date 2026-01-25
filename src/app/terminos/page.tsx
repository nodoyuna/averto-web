import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Términos de servicio",
  description: "Términos y condiciones de uso de la plataforma Averto.",
};

export default function TerminosPage() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <section className="section-padding bg-white border-b border-[#e2e8f0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-[#1a1a2e] mb-6">
                Términos de servicio
              </h1>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto prose prose-lg">
              <p className="text-[#374151] leading-relaxed mb-6">
                Última actualización: Enero 2025
              </p>

              <h2 className="text-xl font-bold text-[#1a1a2e] mb-4">Aceptación de los términos</h2>
              <p className="text-[#374151] leading-relaxed mb-6">
                Al acceder y utilizar los servicios de Averto, aceptas estos términos de servicio. Si no estás de acuerdo con alguna parte de estos términos, no debes utilizar nuestros servicios.
              </p>

              <h2 className="text-xl font-bold text-[#1a1a2e] mb-4">Descripción del servicio</h2>
              <p className="text-[#374151] leading-relaxed mb-6">
                Averto provee software como servicio (SaaS) para la originación y administración de crédito. La plataforma incluye módulos de onboarding, expediente, aprobación, core de crédito, pagos y contratos.
              </p>

              <h2 className="text-xl font-bold text-[#1a1a2e] mb-4">Uso del servicio</h2>
              <p className="text-[#374151] leading-relaxed mb-4">
                El usuario se compromete a:
              </p>
              <ul className="list-disc pl-6 text-[#374151] mb-6 space-y-2">
                <li>Utilizar el servicio de acuerdo con las leyes aplicables</li>
                <li>Mantener la confidencialidad de sus credenciales de acceso</li>
                <li>No utilizar el servicio para fines ilícitos</li>
                <li>Proporcionar información veraz y actualizada</li>
              </ul>

              <h2 className="text-xl font-bold text-[#1a1a2e] mb-4">Responsabilidad</h2>
              <p className="text-[#374151] leading-relaxed mb-6">
                Averto no es responsable de las decisiones crediticias tomadas por la institución usuaria. La plataforma es una herramienta de gestión y las decisiones de otorgamiento, rechazo o administración de créditos son responsabilidad exclusiva de cada institución.
              </p>

              <h2 className="text-xl font-bold text-[#1a1a2e] mb-4">Integraciones</h2>
              <p className="text-[#374151] leading-relaxed mb-6">
                El servicio puede incluir integraciones con terceros proveedores (como JAAK para KYC y firma electrónica). El uso de estas integraciones está sujeto a los términos de cada proveedor y se factura según el acuerdo establecido.
              </p>

              <h2 className="text-xl font-bold text-[#1a1a2e] mb-4">Disponibilidad</h2>
              <p className="text-[#374151] leading-relaxed mb-6">
                Averto se compromete a mantener la disponibilidad del servicio según los niveles acordados en el contrato. Los términos específicos de SLA se definen en cada acuerdo comercial.
              </p>

              <h2 className="text-xl font-bold text-[#1a1a2e] mb-4">Facturación</h2>
              <p className="text-[#374151] leading-relaxed mb-6">
                Los servicios se facturan según el modelo acordado: implementación (pago único), plataforma (mensual o anual) y consumo (por transacción). Los precios y condiciones se establecen en el contrato comercial.
              </p>

              <h2 className="text-xl font-bold text-[#1a1a2e] mb-4">Propiedad intelectual</h2>
              <p className="text-[#374151] leading-relaxed mb-6">
                La plataforma Averto y su tecnología son propiedad de Averto. Los datos ingresados por el usuario permanecen siendo propiedad del usuario.
              </p>

              <h2 className="text-xl font-bold text-[#1a1a2e] mb-4">Modificaciones</h2>
              <p className="text-[#374151] leading-relaxed mb-6">
                Averto puede modificar estos términos en cualquier momento. Los cambios serán notificados con al menos 30 días de anticipación.
              </p>

              <h2 className="text-xl font-bold text-[#1a1a2e] mb-4">Contacto</h2>
              <p className="text-[#374151] leading-relaxed">
                Para cualquier consulta sobre estos términos, contacta a: <a href="mailto:legal@averto.solutions" className="text-[#0f4c75] hover:underline">legal@averto.solutions</a>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
